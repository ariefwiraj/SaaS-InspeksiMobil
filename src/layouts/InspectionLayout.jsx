import { Outlet, useNavigate } from "react-router-dom"
import { ChevronLeft, MessageCircle } from "lucide-react"
import { useState } from "react"
import ChatPanel from "../components/ChatPanel"

export default function InspectionLayout() {
  const navigate = useNavigate()
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b">
        <div className="flex items-center h-14 px-4 max-w-2xl mx-auto w-full">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="mx-auto font-semibold text-lg pr-8">
            {/* Title injected by specific step */}
            Inspeksi Mobil
          </div>
        </div>
        {/* Global Progress Bar (mock for layout) */}
        <div className="w-full bg-muted h-1.5">
          <div className="bg-primary h-1.5 w-1/3 transition-all duration-300"></div>
        </div>
      </header>

      <main className="flex-1 flex flex-col relative w-full max-w-2xl mx-auto p-4 pb-24">
        <Outlet />
      </main>

      {/* Chat FAB during inspection - critical feature */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-4 md:right-auto md:ml-[600px] w-12 h-12 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50"
      >
        <MessageCircle className="h-5 w-5" />
      </button>

      <ChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  )
}
