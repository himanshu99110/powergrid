<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin;
use App\Http\Controllers\Frontend\FormSubmissionController;
use App\Http\Controllers\Frontend\SearchController;
use Inertia\Inertia;

Route::inertia('/', 'welcome')->name('home');
Route::inertia('/teams', 'teams')->name('teams');
Route::inertia('/projects', 'projects')->name('projects');
Route::inertia('/contact-us', 'contact-us')->name('contact-us');
Route::inertia('/enquiry', 'enquiry')->name('enquiry');
Route::inertia('/about-us', 'about-us')->name('about-us');
Route::inertia('/focus-areas', 'focus-areas')->name('focus-areas');
Route::inertia('/investors', 'investors')->name('investors');
Route::inertia('/career', 'career')->name('career');
Route::inertia('/news', 'news')->name('news');
Route::inertia('/events', 'events')->name('events');
Route::get('/events/{slug}', function (string $slug) {
    return Inertia::render('event-show', [
        'slug' => $slug,
    ]);
})->name('events.show');
Route::inertia('/gallery', 'gallery')->name('gallery');
Route::get('/gallery/{slug}', function (string $slug) {
    return Inertia::render('gallery-show', [
        'slug' => $slug,
    ]);
})->name('gallery.show');
Route::inertia('/privacy-policy', 'privacy-policy')->name('privacy-policy');
Route::inertia('/terms-service', 'terms-service')->name('terms-service');
Route::inertia('/life-at-cubegrid', 'life-at-cubegrid')->name('life-at-cubegrid');
Route::get('/focus-areas/{alias}', function ($alias) {
    return inertia('focus-areas-detail', ['alias' => $alias]);
})->name('focus-areas.show');
