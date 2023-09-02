<?php

use Illuminate\Support\Facades\Route;



Auth::routes(['register' => false]);

Route::get('/HasUser',[App\Http\Controllers\UserController::class,'getAuth']);
Route::post('/GetTodaySchedule',[App\Http\Controllers\ScheduleController::class,'GetTodaySchedule']);
Route::get('/GetSchedule',[App\Http\Controllers\ScheduleController::class,'GetSchedule']);



Route::view('/{path?}', 'layouts.app')
    ->where('path', '.*');
