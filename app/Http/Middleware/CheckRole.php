<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  $roles  Roles separados por pipe: 'admin|super_admin'
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        // Si no hay usuario autenticado, redirigir al login
        if (!auth()->check()) {
            return redirect()->route('login');
        }

        $user = auth()->user();

        // Verificar si el usuario tiene alguno de los roles requeridos
        if ($user->hasAnyRole($roles)) {
            return $next($request);
        }

        // Si no tiene permisos, abortar con 403
        abort(403, 'No tienes permisos para acceder a esta página.');
    }
}
