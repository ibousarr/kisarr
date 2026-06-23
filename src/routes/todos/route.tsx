import { Outlet, createFileRoute } from '@tanstack/react-router'
import Navbar from '@/components/navbar'

export const Route = createFileRoute('/todos')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div className='max-w-6xl mx-auto'>
            <Navbar />
            <Outlet />
        </div>
    )
}
