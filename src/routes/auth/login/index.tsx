import { createFileRoute } from '@tanstack/react-router'
import { LoginForm } from "@/components/login-form"
import { authMiddleware } from '@/lib/middleware'

export const Route = createFileRoute('/auth/login/')({
  component: RouteComponent,
  server: {
    middleware: [authMiddleware],
  },
})

function RouteComponent() {
  return (
    <main className="flex flex-col items-center justify-center pt-20">
      <LoginForm />
    </main>
  )
}
