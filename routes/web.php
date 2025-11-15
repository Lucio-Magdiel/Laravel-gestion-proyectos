<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    
    // UI Components Showcase
    Route::get('components-showcase', function () {
        return Inertia::render('components-showcase');
    })->name('components.showcase');

    // Projects SPA routes (index handled by existing page)
    Route::get('proyectos', function () {
        return Inertia::render('proyectos/index');
    })->name('proyectos');
    
    // Projects with card layout
    Route::get('proyectos-cards', function () {
        $projects = \App\Models\Project::all();
        return Inertia::render('proyectos/index-cards', [
            'projects' => $projects
        ]);
    })->name('proyectos.cards');

    // Simple list view
    Route::get('proyectos-lista', function () {
        return Inertia::render('proyectos-lista');
    })->name('proyectos.lista');

    // Ultra simple view
    Route::get('proyectos-simple', function () {
        return Inertia::render('proyectos-simple');
    })->name('proyectos.simple');

    // Show project page - Todos pueden ver
    Route::get('proyectos/{project}', [\App\Http\Controllers\ProjectWebController::class, 'show'])->name('proyectos.show');

    // Create project page - Solo usuarios autenticados excepto invitados
    Route::get('proyectos/create', [\App\Http\Controllers\ProjectWebController::class, 'create'])
        ->middleware('role:super_admin,admin,manager,user')
        ->name('proyectos.create');

    // Edit project page - Solo admins, managers, y dueños del proyecto
    Route::get('proyectos/{project}/edit', [\App\Http\Controllers\ProjectWebController::class, 'edit'])
        ->middleware('role:super_admin,admin,manager,user')
        ->name('proyectos.edit');

    // Admin routes - Only for super_admin and admin
    Route::middleware(['role:super_admin,admin'])->prefix('admin')->name('admin.')->group(function () {
        Route::get('/users', [\App\Http\Controllers\UserRoleController::class, 'index'])->name('users.index');
        Route::post('/users/{user}/roles/assign', [\App\Http\Controllers\UserRoleController::class, 'assignRole'])->name('users.roles.assign');
        Route::post('/users/{user}/roles/remove', [\App\Http\Controllers\UserRoleController::class, 'removeRole'])->name('users.roles.remove');
        Route::post('/users/{user}/roles/sync', [\App\Http\Controllers\UserRoleController::class, 'syncRoles'])->name('users.roles.sync');
        Route::post('/users/{user}/suspend', [\App\Http\Controllers\UserRoleController::class, 'suspend'])->name('users.suspend');
        Route::post('/users/{user}/unsuspend', [\App\Http\Controllers\UserRoleController::class, 'unsuspend'])->name('users.unsuspend');
        Route::delete('/users/{user}', [\App\Http\Controllers\UserRoleController::class, 'destroy'])->name('users.destroy');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

// In local development we may want to view the proyectos SPA without having to
// authenticate. Register lightweight unauthenticated overrides when the app
// environment is local so we can debug the frontend rendering. These routes
// will only be registered in the local environment and do not affect
// production behavior.
if (app()->environment('local')) {
    // Versiones de prueba para desarrollo
    Route::get('proyectos-lista', function () {
        return Inertia::render('proyectos-lista');
    })->name('proyectos.lista.debug');

    Route::get('proyectos-simple', function () {
        return Inertia::render('proyectos-simple');
    })->name('proyectos.simple.debug');

    Route::get('proyectos', function () {
        return Inertia::render('proyectos-simple');
    })->name('proyectos.debug');

    Route::get('proyectos/create', [\App\Http\Controllers\ProjectWebController::class, 'create'])->name('proyectos.create.debug');

    Route::get('proyectos/{project}', [\App\Http\Controllers\ProjectWebController::class, 'show'])->name('proyectos.show.debug');

    Route::get('proyectos/{project}/edit', [\App\Http\Controllers\ProjectWebController::class, 'edit'])->name('proyectos.edit.debug');
}
