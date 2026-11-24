<?php

use App\Http\Controllers\HotelController;
use App\Http\Middleware\RequireHotelAdmin;
use Illuminate\Support\Facades\Route;

Route::get('public', [HotelController::class, 'site']);
Route::post('bookings', [HotelController::class, 'book'])->middleware('throttle:10,1');

Route::prefix('admin')->group(function () {
    Route::post('login', [HotelController::class, 'login'])->middleware('throttle:5,1');

    Route::middleware(RequireHotelAdmin::class)->group(function () {
        Route::get('bookings', [HotelController::class, 'bookings']);
        Route::patch('bookings/{id}', [HotelController::class, 'updateBookingStatus'])->whereUuid('id');
        Route::post('upload', [HotelController::class, 'upload']);
        Route::put('settings/{key}', [HotelController::class, 'updateSetting']);

        Route::post('{table}', [HotelController::class, 'createItem'])->whereIn('table', ['rooms', 'media', 'reviews']);
        Route::put('{table}/{id}', [HotelController::class, 'updateItem'])->whereIn('table', ['rooms', 'media', 'reviews'])->whereUuid('id');
        Route::delete('{table}/{id}', [HotelController::class, 'deleteItem'])->whereIn('table', ['rooms', 'media', 'reviews'])->whereUuid('id');
    });
});
