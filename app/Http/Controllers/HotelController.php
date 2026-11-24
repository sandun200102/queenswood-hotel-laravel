<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class HotelController extends Controller
{
    private const SETTINGS = [
        'hero_title', 'hero_subtitle', 'hero_video', 'hero_image', 'hotel_name',
        'google_maps_embed_url', 'google_reviews_url', 'google_rating',
        'google_review_count', 'contact_address', 'google_maps_url',
    ];

    public function site(): JsonResponse
    {
        $rooms = DB::table('rooms')->orderBy('created_at')->get()->map(function ($room) {
            $room->features = json_decode($room->features ?? '[]', true) ?? [];
            return $room;
        });

        return response()->json([
            'rooms' => $rooms,
            'media' => DB::table('media')->orderByDesc('created_at')->get(),
            'reviews' => DB::table('reviews')->orderByDesc('created_at')->get(),
            'settings' => (object) DB::table('settings')->pluck('value', 'key')->all(),
        ]);
    }

    public function book(Request $request): JsonResponse
    {
        $data = $request->validate([
            'guest_name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'phone' => ['required', 'string', 'max:40'],
            'room_id' => ['required', 'uuid'],
            'check_in' => ['required', 'date_format:Y-m-d'],
            'check_out' => ['required', 'date_format:Y-m-d', 'after:check_in'],
            'guests' => ['required', 'integer', 'between:1,20'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $id = (string) Str::uuid();
        DB::transaction(function () use ($data, $id) {
            $room = DB::table('rooms')->where('id', $data['room_id'])->lockForUpdate()->first();
            if (!$room) {
                throw ValidationException::withMessages(['room_id' => 'The selected room is unavailable.']);
            }
            DB::table('bookings')->insert(['id' => $id] + $data);
        });

        return response()->json(['id' => $id, 'message' => 'Booking request received'], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'string', 'max:1024'],
        ]);
        $email = (string) config('hotel.admin_email');
        $password = (string) config('hotel.admin_password');
        $emailMatches = hash_equals($email, $credentials['email']);
        $passwordMatches = hash_equals($password, $credentials['password']);

        if ($email === '' || $password === '' || !$emailMatches || !$passwordMatches) {
            return response()->json(['error' => 'Invalid credentials'], 401);
        }

        return response()->json([
            'token' => Crypt::encryptString('hotel-admin:'.now()->addHours(8)->timestamp),
        ]);
    }

    public function bookings(): JsonResponse
    {
        return response()->json(DB::table('bookings')->orderByDesc('created_at')->get());
    }

    public function updateBookingStatus(Request $request, string $id): JsonResponse
    {
        $data = $request->validate(['status' => ['required', 'in:pending,confirmed,cancelled']]);
        DB::table('bookings')->where('id', $id)->update($data);
        return response()->json(['ok' => true]);
    }

    public function createItem(Request $request, string $table): JsonResponse
    {
        $data = $this->itemData($request, $table);
        $id = (string) Str::uuid();
        DB::table($table)->insert(['id' => $id] + $data);
        $item = DB::table($table)->where('id', $id)->first();
        if ($table === 'rooms') {
            $item->features = json_decode($item->features ?? '[]', true) ?? [];
        }
        return response()->json($item, 201);
    }

    public function updateItem(Request $request, string $table, string $id): JsonResponse
    {
        DB::table($table)->where('id', $id)->update($this->itemData($request, $table));
        return response()->json(['ok' => true]);
    }

    public function deleteItem(string $table, string $id): JsonResponse
    {
        DB::table($table)->where('id', $id)->delete();
        return response()->json(['ok' => true]);
    }

    public function updateSetting(Request $request, string $key): JsonResponse
    {
        abort_unless(in_array($key, self::SETTINGS, true), 404);

        $rules = str_ends_with($key, '_url') || in_array($key, ['hero_video', 'hero_image'], true)
            ? $this->linkRules()
            : ['nullable', 'string', 'max:5000'];

        $data = $request->validate(['value' => $rules]);
        DB::table('settings')->upsert([
            'key' => $key,
            'value' => $data['value'] ?? '',
        ], ['key'], ['value']);

        return response()->json(['ok' => true]);
    }

    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'file', 'max:25600', 'mimetypes:image/jpeg,image/png,image/gif,image/webp,image/avif,video/mp4,video/webm,video/quicktime,video/ogg'],
        ]);

        $path = $request->file('file')->store('hotel-media', 'public');
        abort_if($path === false, 500, 'Upload could not be saved.');

        return response()->json(['url' => '/storage/'.$path]);
    }

    private function itemData(Request $request, string $table): array
    {
        $rules = match ($table) {
            'rooms' => [
                'name' => ['required', 'string', 'max:255'],
                'description' => ['nullable', 'string', 'max:20000'],
                'price' => ['required', 'numeric', 'between:0,9999999999.99'],
                'capacity' => ['required', 'integer', 'between:1,1000'],
                'image_url' => $this->linkRules(),
                'features' => ['nullable', 'array', 'max:100'],
                'features.*' => ['nullable', 'string', 'max:255'],
            ],
            'media' => [
                'title' => ['required', 'string', 'max:255'],
                'type' => ['required', 'in:image,video'],
                'url' => $this->linkRules('required'),
            ],
            'reviews' => [
                'author' => ['required', 'string', 'max:255'],
                'rating' => ['required', 'integer', 'between:1,5'],
                'comment' => ['required', 'string', 'max:20000'],
                'review_url' => $this->linkRules(),
                'published_at' => ['nullable', 'date_format:Y-m-d'],
            ],
        };

        $data = $request->validate($rules);
        if ($table === 'rooms' && array_key_exists('features', $data)) {
            $data['features'] = json_encode(array_values(array_filter(
                $data['features'] ?? [],
                fn ($feature) => $feature !== null && $feature !== ''
            )), JSON_THROW_ON_ERROR);
        }

        return $data;
    }

    private function linkRules(string $presence = 'nullable'): array
    {
        return [$presence, 'string', 'max:4000', 'regex:~^(https?://[^\s/]+|/(?![/\\\\]))[^\s]*$~i'];
    }
}
