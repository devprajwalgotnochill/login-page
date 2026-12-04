<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;


Route::get('/greeting', function () {
    return 'Hello World';
});

// // // 
// Route::get('/users', [AuthController::class, 'index']);

// Public
Route::post("/register", [AuthController::class, "register"]);
Route::post("/login", [AuthController::class, "login"])->middleware(
    "throttle:5,1",
);

// Protected (requires "Authorization: Bearer <token>")
Route::middleware("auth:sanctum")->group(function () {
    Route::get("/me", [AuthController::class, "me"]);
    Route::post("/logout", [AuthController::class, "logout"]);
});


