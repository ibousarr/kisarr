import { Link, useNavigate } from '@tanstack/react-router'
import { authClient } from '../lib/auth-client'
import { Button } from './ui/button'

const activeProps = {
  style: {
    fontWeight: "bold",
  },
};

export default function Header() {
  const { data: session } = authClient.useSession()
  const navigate = useNavigate()

  const logout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          navigate({ to: '/auth/login' })
        },
      },
    })
  }

  return (
    <header className="flex justify-between items-center p-4">
      <h1 className="text-2xl font-bold">
        <Link to="/">My App</Link>
      </h1>

      <nav className="flex gap-4">
        {session ? (
          <Button onClick={logout}>Logout</Button>
        ) : (
          <>
            <Button asChild>
              <Link to="/auth/login"  activeProps={activeProps}>
                {({ isActive }) => <>Login {isActive && "~"}</>}
              </Link>
            </Button>
            <Button asChild>
              <Link to="/auth/register">Signup</Link>
            </Button>
          </>
        )}
      </nav>
    </header>
  )
}
