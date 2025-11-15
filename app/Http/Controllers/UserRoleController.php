<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserRoleController extends Controller
{
    /**
     * Mostrar la página de gestión de usuarios y roles
     */
    public function index()
    {
        $users = User::with('roles')->get();
        $roles = Role::all();

        return Inertia::render('admin/users', [
            'users' => $users,
            'roles' => $roles,
        ]);
    }

    /**
     * Asignar rol a un usuario
     */
    public function assignRole(Request $request, User $user)
    {
        $request->validate([
            'role_slug' => 'required|exists:roles,slug',
        ]);

        $role = Role::where('slug', $request->role_slug)->first();
        $user->roles()->syncWithoutDetaching([$role->id]);

        return back()->with('success', 'Rol asignado correctamente');
    }

    /**
     * Remover rol de un usuario
     */
    public function removeRole(Request $request, User $user)
    {
        $request->validate([
            'role_slug' => 'required|exists:roles,slug',
        ]);

        $role = Role::where('slug', $request->role_slug)->first();
        $user->roles()->detach($role->id);

        return back()->with('success', 'Rol removido correctamente');
    }

    /**
     * Sincronizar roles de un usuario (reemplazar todos)
     */
    public function syncRoles(Request $request, User $user)
    {
        $request->validate([
            'role_slugs' => 'required|array',
            'role_slugs.*' => 'exists:roles,slug',
        ]);

        $roleIds = Role::whereIn('slug', $request->role_slugs)->pluck('id');
        $user->roles()->sync($roleIds);

        return back()->with('success', 'Roles actualizados correctamente');
    }

    /**
     * Suspender un usuario
     */
    public function suspend(User $user)
    {
        $user->update([
            'suspended' => true,
            'suspended_at' => now(),
        ]);

        return back()->with('success', 'Usuario suspendido correctamente');
    }

    /**
     * Reactivar un usuario suspendido
     */
    public function unsuspend(User $user)
    {
        $user->update([
            'suspended' => false,
            'suspended_at' => null,
        ]);

        return back()->with('success', 'Usuario reactivado correctamente');
    }

    /**
     * Eliminar un usuario
     */
    public function destroy(User $user)
    {
        // Prevenir que el usuario se elimine a sí mismo
        if ($user->id === auth()->id()) {
            return back()->withErrors(['error' => 'No puedes eliminar tu propia cuenta']);
        }

        $user->delete();

        return back()->with('success', 'Usuario eliminado correctamente');
    }
}
