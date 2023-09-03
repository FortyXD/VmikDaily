<?php

use Illuminate\Support\Facades\Route;



Auth::routes(['register' => false]);

Route::get('/HasUser',[App\Http\Controllers\UserController::class,'getAuth']);
Route::post('/GetTodaySchedule',[App\Http\Controllers\ScheduleController::class,'GetTodaySchedule']);
Route::post('/CreateNewLink',[App\Http\Controllers\UseLinkController::class,'CreateNewLink']);
Route::post('/FindLink',[App\Http\Controllers\UseLinkController::class,'FindLink']);
Route::post('/DeleteLink',[App\Http\Controllers\UseLinkController::class,'DeleteLink']);
Route::post('/UpdateLink',[App\Http\Controllers\UseLinkController::class,'UpdateLink']);
Route::post('/CreateNewHomework',[App\Http\Controllers\HomeworkController::class,'CreateNewHomework']);
Route::post('/FindHomework',[App\Http\Controllers\HomeworkController::class,'FindHomework']);
Route::post('/UpdateNewHomework',[App\Http\Controllers\HomeworkController::class,'UpdateNewHomework']);
Route::post('/DeleteHomework',[App\Http\Controllers\HomeworkController::class,'DeleteHomework']);


Route::get('/GetSchedule',[App\Http\Controllers\ScheduleController::class,'GetSchedule']);
Route::get('/GetAllHomework',[App\Http\Controllers\HomeworkController::class,'GetAllHomework']);
Route::get('/UsefullLinkGet',[App\Http\Controllers\UseLinkController::class,'GetUsefullLinks']);



Route::view('/{path?}', 'layouts.app')
    ->where('path', '.*');
