<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProjectController;

// Debug helper: returns the current authenticated user (if any).
// Visit /api/debug-auth in the browser (via the Laravel host, e.g. http://127.0.0.1:8000/api/debug-auth)
// to see whether your session is authenticated and which cookies are present.
Route::get('debug-auth', function (Request $request) {
    return response()->json([
        'authenticated' => (bool) $request->user(),
        'user' => $request->user(),
    ]);
});

// If APP_DEBUG is true, expose the projects API without Sanctum to allow
// rapid local development and testing. In production, keep auth:sanctum.
if (env('APP_DEBUG', false)) {
    // GET /api/projects - Todos pueden ver
    Route::get('projects', [ProjectController::class, 'index']);
    Route::get('projects/{project}', [ProjectController::class, 'show']);
    
    // POST, PUT, DELETE - Solo usuarios con permisos (no invitados ni inspectores)
    Route::post('projects', [ProjectController::class, 'store'])
        ->middleware('role:super_admin,admin,manager,user');
    Route::put('projects/{project}', [ProjectController::class, 'update'])
        ->middleware('role:super_admin,admin,manager,user');
    Route::delete('projects/{project}', [ProjectController::class, 'destroy'])
        ->middleware('role:super_admin,admin,manager');
} else {
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('projects', [ProjectController::class, 'index']);
        Route::get('projects/{project}', [ProjectController::class, 'show']);
        
        Route::post('projects', [ProjectController::class, 'store'])
            ->middleware('role:super_admin,admin,manager,user');
        Route::put('projects/{project}', [ProjectController::class, 'update'])
            ->middleware('role:super_admin,admin,manager,user');
        Route::delete('projects/{project}', [ProjectController::class, 'destroy'])
            ->middleware('role:super_admin,admin,manager');
    });
}
