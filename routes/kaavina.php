<?php

use App\Modules\Core\Http\CoreController;
use Illuminate\Support\Facades\Route;

Route::get('/api/v1/config',[CoreController::class,'config'])->middleware('api')->name('kaavina.config');
Route::get('/kaavina/status',[CoreController::class,'status'])->name('kaavina.status');
