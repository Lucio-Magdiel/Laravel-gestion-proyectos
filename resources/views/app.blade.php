<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

    @viteReactRefresh
    @vite(['resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
        @if (app()->environment('local'))
            {{-- Local-only runtime error overlay to help debug blank pages. --}}
            <script>
                (function () {
                    function showOverlay(title, message) {
                        try {
                            var css = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:999999;padding:20px;background:rgba(0,0,0,0.85);color:#fff;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial;overflow:auto;';
                            var el = document.createElement('div');
                            el.id = 'js-error-overlay';
                            el.setAttribute('style', css);
                            var html = '<h2 style="margin:0 0 8px;font-size:18px;">' + (title||'JavaScript Error') + '</h2>' +
                                '<pre style="white-space:pre-wrap;font-size:13px;line-height:1.4;">' + (message || '') + '</pre>' +
                                '<div style="margin-top:12px"><button id="close-js-error" style="background:#111;color:#fff;border:1px solid #333;padding:6px 10px;border-radius:6px;">Close</button></div>';
                            el.innerHTML = html;
                            document.body.appendChild(el);
                            document.getElementById('close-js-error').addEventListener('click', function () { el.remove(); });
                        } catch (e) {
                            console.error('Failed to render error overlay', e);
                        }
                    }

                    window.addEventListener('error', function (ev) {
                        console.error('Captured error', ev.error || ev.message, ev.error && ev.error.stack);
                        var msg = (ev.message || (ev.error && ev.error.message) || String(ev)).toString();
                        var stack = ev.error && ev.error.stack ? ('\n\n' + ev.error.stack) : '';
                        showOverlay('Uncaught Error', msg + stack);
                    });

                    window.addEventListener('unhandledrejection', function (ev) {
                        console.error('Unhandled rejection', ev.reason);
                        var msg = ev.reason && ev.reason.message ? ev.reason.message : String(ev.reason);
                        var stack = ev.reason && ev.reason.stack ? ('\n\n' + ev.reason.stack) : '';
                        showOverlay('Unhandled Promise Rejection', msg + stack);
                    });
                })();
            </script>
        @endif
    </body>
</html>
