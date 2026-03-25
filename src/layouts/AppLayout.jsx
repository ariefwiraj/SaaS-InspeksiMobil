import { Outlet, NavLink } from "react-router-dom"
import { Home, PlusCircle, History, User, MessageCircle } from "lucide-react"
import { useState } from "react"
import ChatPanel from "../components/ChatPanel"

export default function AppLayout() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  const navItems = [
    { to: "/dashboard", icon: Home, label: "Home" },
    { to: "/inspection/new", icon: PlusCircle, label: "Inspeksi" },
    { to: "/history", icon: History, label: "Riwayat" },
  ]

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0 md:pl-64 flex flex-col">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r bg-card fixed inset-y-0 left-0 z-50">
        <div className="p-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
            AutoInspeks
          </h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-primary-foreground font-medium shadow-md shadow-primary/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t">
          <button className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-muted transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                U
              </div>
              <span className="text-sm font-medium">User Profile</span>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
        <Outlet />
      </main>

      {/* Floating Chat Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-20 md:bottom-8 right-4 md:right-8 w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      <ChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Mobile Bottom Tab Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-card border-t border-border/50 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-50 px-6 pb-safe pt-2">
        <div className="flex justify-between items-center h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              <item.icon className="h-6 w-6" strokeWidth={2.5} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          ))}
          <button className="flex flex-col items-center justify-center w-full h-full space-y-1 text-muted-foreground">
            <User className="h-6 w-6" strokeWidth={2.5} />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
