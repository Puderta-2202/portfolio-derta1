<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'app');
// exclude semua path yang diawali "api/"
Route::view('/{any}', 'app')->where('any', '^(?!api).*$');
