import { Link } from "@tanstack/react-router"

const NotFound = () => {
  return (
    <div className="flex flex-col-reverse items-center gap-6">
        <div>
            <h1 className="text-5xl text-center text-bold">Page not found in the site</h1>
        </div>
        <div>
            <Link to="/">Go Back Home</Link>
        </div>
    </div>
  )
}

export default NotFound