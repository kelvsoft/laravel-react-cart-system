<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        // Generate an inspiring quote for the UI (a nice touch for the dashboard)
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        return [
            ...parent::share($request),
            //  Global App Configuration
            'name' => config('app.name'),
            //  UI Content: Randomly selected quote for the dashboard header
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            //  Authentication State: Shared globally so the frontend knows who is logged in
            'auth' => [
                'user' => $request->user(),
            ],
            /**
             *  UI Persistence: 
             * Remembers if the sidebar was open or closed using cookies,
             * preventing the UI from "jumping" when the user navigates pages.
             */
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',

            /**
             * Flash Notifications:
             * These capture session messages (like "Order placed successfully")
             * and pass them to React to trigger success/error alerts.
             */
            'flash' => [
                'success' => fn() => $request->session()->get('success'),
                'error' => fn() => $request->session()->get('error'),
            ],
        ];
    }
}
