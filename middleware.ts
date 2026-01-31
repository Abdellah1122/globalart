import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Only protect /admin routes
    if (request.nextUrl.pathname.startsWith('/admin')) {
        const token = request.cookies.get('admin_token');

        // If no token exists, redirect to login (which is part of admin page logic in our case)
        // However, since we want a single page for Login/Dashboard, we might handle this inside the page
        // BUT, usually it's cleaner to have /admin/login separate or handle it in component.
        // For this simple app, let's allow access to /admin always, but let the Page component decide what to show?
        // OR: redirect unauthenticated users to /admin/login?

        // Plan says: "Create app/admin/page.tsx (Login + Dashboard)".
        // So if it's a single page, the middleware shouldn't block /admin.
        // IT SHOULD block API routes though? Or maybe we don't need middleware for the page if the page handles it.

        // Let's protect /admin/dashboard if we had one.
        // But since the requirement is "one admin page", likely we will just conditionally render.
        // Let's SKIP middleware blocking for the page itself, but maybe redirect if logged in?

        // Actually, let's stick to the plan: "Create app/admin/page.tsx (Login + Dashboard)".
        // So the page itself will check the cookie.

        // However, we should probably protect the API routes that modify data!
        // /app/api/oeuvres (POST/PUT/DELETE)
    }

    // Protect API routes for modifications
    if (request.nextUrl.pathname.startsWith('/api/oeuvres') && request.method !== 'GET') {
        const token = request.cookies.get('admin_token');
        if (!token) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/api/oeuvres'],
};
