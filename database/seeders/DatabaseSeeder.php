<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('rooms')->insertOrIgnore([
            [
                'id' => 'ebf39fe6-d9b7-40e1-889c-42afec193d91',
                'name' => 'Heritage Suite',
                'description' => 'Elegant colonial-inspired interiors with modern comfort.',
                'price' => 32000,
                'capacity' => 2,
                'image_url' => '/showcase/timber-guest-room.jpg',
                'features' => json_encode(['King bed', 'Wi-Fi', 'Breakfast']),
            ],
            [
                'id' => '7bdcbe50-9d74-4c92-9590-531200e71d13',
                'name' => 'Garden Residence',
                'description' => 'Peaceful garden-facing accommodation.',
                'price' => 24500,
                'capacity' => 3,
                'image_url' => '/showcase/balcony-room.jpg',
                'features' => json_encode(['Garden view', 'Wi-Fi']),
            ],
            [
                'id' => '033236bb-e0d4-45b9-8f31-48c71f1507ca',
                'name' => 'Colonial Deluxe',
                'description' => 'Classic charm and generous living space.',
                'price' => 28500,
                'capacity' => 2,
                'image_url' => '/hotel-gallery/queenswood-cottage-room.jpg',
                'features' => json_encode(['Air conditioning', 'Wi-Fi']),
            ],
        ]);

        foreach ([
            'hotel_name' => 'Queenswood Cottage',
            'hero_title' => 'Welcome to Queenswood Cottage',
            'hero_subtitle' => 'Experience the warmth of Sri Lankan hospitality and timeless elegance.',
            'hero_video' => '/video1.mp4',
        ] as $key => $value) {
            DB::table('settings')->insertOrIgnore(compact('key', 'value'));
        }
    }
}
