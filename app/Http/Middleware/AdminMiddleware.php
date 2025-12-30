<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle($request, $next)
    {
        /**
         *  Authentication Check: Ensure the user is logged in.
         *  Role Verification: Check if the user's 'role' attribute is set to 'admin'.
         */
        if (auth()->check() && auth()->user()->role === 'admin') {
            // Authorization successful; proceed to the next request handler
            return $next($request);
        }

        /**
         *  Security Breach Prevention: 
         * If the user is not an admin, we throw a 403 Forbidden error.
         * This prevents unauthorized access to sensitive store data.
         */
        abort(403, 'Unauthorized access. Admins only.'); // redirect 
    }
}
