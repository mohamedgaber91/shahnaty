<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CarrierController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\ShipmentController;
use App\Http\Controllers\Api\TrackingController;
use App\Http\Middleware\EnsureAdmin;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:6,1');
Route::get('/track/{trackingNumber}', [TrackingController::class, 'show'])->middleware('throttle:30,1');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);

    Route::get('/shipments', [ShipmentController::class, 'index']);
    Route::post('/shipments', [ShipmentController::class, 'store']);
    Route::get('/shipments/{shipment}', [ShipmentController::class, 'show']);
    Route::get('/shipments/{shipment}/label', [ShipmentController::class, 'label']);

    Route::middleware(EnsureAdmin::class)->prefix('admin')->group(function () {
        Route::get('/carrier', [CarrierController::class, 'show']);
        Route::put('/carrier', [CarrierController::class, 'save']);
        Route::post('/carrier/test', [CarrierController::class, 'test']);
    });
});
