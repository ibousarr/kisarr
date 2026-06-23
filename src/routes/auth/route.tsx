import { Link, Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <main className="flex min-h-screen items-center p-24 gap-6">

            <div className="max-w-md mx-auto flex-1 border-l border-dashed">
                <Outlet />
            </div>
        </main>
    )
}
