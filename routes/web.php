<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'home')->name('home');
Route::inertia('/about', 'about')->name('about');
Route::inertia('/services', 'services')->name('services');
Route::inertia('/portfolio', 'portfolio')->name('portfolio');
Route::inertia('/booking', 'booking')->name('booking');
Route::inertia('/profile', 'barber-profile')->name('barber.profile');
Route::inertia('/admin', 'barber-admin')->name('barber.admin');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
