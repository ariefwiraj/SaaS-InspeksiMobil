import { Outlet, Link } from "react-router-dom"
import { CarFront } from "lucide-react"

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 px-4">
      <div className="absolute top-8 left-8">
        <Link to="/" className="flex items-center space-x-2">
          <CarFront className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">InspeksiMobil.ai</span>
        </Link>
      </div>
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  )
}
