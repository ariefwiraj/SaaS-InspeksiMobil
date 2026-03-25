import { Outlet, Link } from "react-router-dom"
import { CarFront } from "lucide-react"

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-5xl mx-auto">
          <Link to="/" className="flex items-center space-x-2">
            <CarFront className="h-6 w-6 text-primary" />
            <span className="font-bold inline-block">InspeksiMobil.ai</span>
          </Link>
          <nav className="flex items-center space-x-4">
            <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">
              Masuk
            </Link>
            <Link
              to="/register"
              className="text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md transition-colors"
            >
              Daftar Gratis
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <footer className="py-6 border-t md:py-0">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-16 md:flex-row px-4 max-w-5xl mx-auto">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for MVP demonstration. © 2024 InspeksiMobil.ai
          </p>
        </div>
      </footer>
    </div>
  )
}
