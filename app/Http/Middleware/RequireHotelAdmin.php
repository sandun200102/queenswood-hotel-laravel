<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Symfony\Component\HttpFoundation\Response;

class RequireHotelAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        try {
            $token = Crypt::decryptString($request->bearerToken() ?? '');
        } catch (DecryptException) {
            return response()->json(['error' => 'Please sign in again.'], 401);
        }

        $prefix = 'hotel-admin:';
        $expiresAt = str_starts_with($token, $prefix) ? substr($token, strlen($prefix)) : '';
        if (!ctype_digit($expiresAt) || (int) $expiresAt <= time()) {
            return response()->json(['error' => 'Your admin session has expired.'], 401);
        }

        return $next($request);
    }
}
