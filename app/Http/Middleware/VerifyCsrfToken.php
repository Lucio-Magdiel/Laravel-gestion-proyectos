<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;

class VerifyCsrfToken extends Middleware
{
    /**
     * Indicates whether CSRF protection should be disabled for the application.
     *
     * @var array
     */
    protected $except = [
        // Add URIs that should be excluded from CSRF here
    ];
}
