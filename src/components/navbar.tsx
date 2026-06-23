import { BellIcon } from "lucide-react"


const navigation = [
    { name: 'Dashboard', href: '/dashboard', current: false },
    { name: 'Tache', href: '/todos', current: true },
    { name: 'Projects', href: '#', current: false },
    { name: 'Profile', href: '#', current: false },
]

function classNames(...classes: Array<string>) {
    return classes.filter(Boolean).join(' ')
}

const Navbar = () => {
    return (
        <div className="flex items-center">
            {/* Mobile menu button*/}

            <div className="hidden sm:ml-6 sm:block">
                <div className="flex space-x-4">
                    {navigation.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}

                            aria-current={item.current ? 'page' : undefined}
                            className={classNames(
                                item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                                'rounded-md px-3 py-2 text-sm font-medium',
                            )}
                        >
                            {item.name}
                        </a>
                    ))}
                </div>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                <button
                    type="button"
                    className="relative rounded-full p-1 text-gray-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
                >
                    <span className="absolute -inset-1.5" />
                    <span className="sr-only">View notifications</span>
                    <BellIcon aria-hidden="true" className="size-6" />
                </button>

                {/* Profile dropdown */}

            </div>
        </div>

    )
}

export default Navbar