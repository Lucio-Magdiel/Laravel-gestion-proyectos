<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Stateful Domains
    |--------------------------------------------------------------------------
    |
    | Requests from these domains / hosts will receive stateful API auth
    | cookies. Typically this will include your local dev and production
    | domains (e.g. localhost, 127.0.0.1, myapp.test).
    |
    */
    'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', '127.0.0.1,localhost')),

    'guard' => ['web'],

    'expiration' => null,

    'middleware' => [
        'verify_csrf_token' => App\Http\Middleware\VerifyCsrfToken::class,
        'encrypt_cookies' => App\Http\Middleware\EncryptCookies::class,
    ],
];
