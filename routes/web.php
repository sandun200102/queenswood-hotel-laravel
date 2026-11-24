<?php

use Illuminate\Support\Facades\Route;

foreach (['/', '/about', '/rooms', '/rooms/{room}', '/dining', '/experiences', '/gallery', '/contact', '/admin'] as $path) {
    Route::view($path, 'hotel');
}
