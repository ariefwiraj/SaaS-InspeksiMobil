import { useState, useRef, useEffect } from "react"
import { X, Send, Bot, User } from "lucide-react"

export default function ChatPanel({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Halo! Saya Asisten Inspeksi AI. Ada yang bisa saya bantu terkait pemeriksaan mobil Anda?" }
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, isOpen])

  const handleSend = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = input
    setMessages(prev => [...prev, { role: "user", text: userMsg }])
    setInput("")
    setIsTyping(true)

    // Simulate rule-based AI Response
    setTimeout(() => {
      let botResponse = "Maaf, saya belum mengerti. Tanyakan seputar: mesin, cat, atau kaki-kaki."
      
      const lower = userMsg.toLowerCase()
      if (lower.includes("oli") || lower.includes("mesin")) {
        botResponse = "Untuk cek oli mesin, tarik dipstick, lap dengan tisu, celupkan lagi, dan lihat indikator batas. Jika di bawah garis min, berarti oli kurang. Warna oli hitam wajar untuk mobil bekas, tetapi jika ada serpihan logam, itu masalah."
      } else if (lower.includes("cat") || lower.includes("belang")) {
        botResponse = "Mengecek cat paling baik dilakukan di ruang terbuka saat siang hari. Perbedaan gradasi warna antar panel (seperti bumper ke fender) bisa jadi tanda mobil pernah dicat ulang akibat tabrakan."
      } else if (lower.includes("kaki") || lower.includes("suspensi")) {
        botResponse = "Tes kaki-kaki paling gampang lewat test drive. Dengarkan bunyi 'gluduk' atau 'kletek' saat melewati jalan rusak atau polisi tidur."
      }

      setMessages(prev => [...prev, { role: "ai", text: botResponse }])
      setIsTyping(false)
    }, 1200)
  }

  if (!isOpen) return null

  return (
    <div className="fixed bottom-24 right-4 md:bottom-8 md:right-28 w-[calc(100vw-2rem)] md:w-96 bg-card border shadow-2xl rounded-2xl flex flex-col z-50 overflow-hidden h-[500px] max-h-[70vh] animate-in slide-in-from-bottom-5">
      <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot className="h-6 w-6" />
          <h3 className="font-bold text-lg">Asisten AI</h3>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
              msg.role === "user" ? "bg-primary text-primary-foreground rounded-tr-sm" : "bg-muted text-foreground border rounded-tl-sm"
            }`}>
              <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-muted text-foreground border rounded-2xl rounded-tl-sm p-4 flex space-x-1.5 items-center">
              <div className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="p-3 bg-card border-t flex items-center space-x-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanya seputar cek mobil..."
          className="flex-1 h-10 px-3 rounded-full border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
        />
        <button 
          type="submit" 
          disabled={!input.trim() || isTyping}
          className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-50 hover:bg-primary/90 transition-colors"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}
