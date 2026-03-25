import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { CheckCircle2, AlertTriangle, XOctagon, Camera, Settings, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function History() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("inspections") || "[]")
    setHistory(list)
  }, [])

  const getStatusInfo = (status) => {
    switch (status) {
      case "Aman": return { color: "text-emerald-700 dark:text-emerald-400" }
      case "Risiko Tinggi": return { color: "text-red-700 dark:text-red-400" }
      default: return { color: "text-amber-700 dark:text-amber-400" }
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold tracking-tight mb-1 text-slate-900 dark:text-slate-100">Riwayat Inspeksi</h1>
        <p className="text-muted-foreground text-sm">Catatan pengecekan mobil Anda sebelumnya.</p>
      </header>

      {history.length === 0 ? (
        <div className="bg-muted/30 border border-dashed rounded-2xl p-12 text-center text-muted-foreground flex flex-col items-center">
          <div className="bg-muted p-4 rounded-full mb-3">
            <FileText className="h-8 w-8 opacity-40" />
          </div>
          <p className="text-sm font-medium text-foreground">Kosong</p>
          <p className="text-xs mt-1">Belum ada riwayat inspeksi.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {history.map((item) => {
            const { color } = getStatusInfo(item.status)
            return (
              <div key={item.id} className="block">
                {/* Image Placeholder Frame */}
                <div className="relative w-full h-48 sm:h-56 bg-[#e2dcdd] dark:bg-slate-800 rounded-2xl overflow-hidden mb-4">
                  
                  {item.carImage ? (
                    <img src={item.carImage} alt="Car" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-500 font-bold tracking-widest text-sm uppercase">
                      Gambar Mobil
                    </div>
                  )}

                  {/* Top Right Status Badge inside image frame */}
                  <div className="absolute top-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm shadow-sm rounded-full px-3 py-1.5 flex items-center space-x-1.5">
                    <div className={`w-2 h-2 rounded-full ${color.replace('text-', 'bg-')}`}></div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-slate-800 dark:text-slate-200">
                      {item.status || "Aman"}
                    </span>
                  </div>
                </div>

                {/* Info Text Row */}
                <div className="px-1 flex justify-between items-start mb-4 border-b border-border/40 pb-4">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{item.carName || "Toyota Avanza 2021"}</h3>
                    <p className="text-xs text-muted-foreground font-medium mt-1">
                      {item.date || "24 Jan 2026"} • {item.time || "14:20 WIB"}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline justify-end gap-1">
                      <span className={`text-3xl font-extrabold tracking-tighter ${color.split(" ")[0]} leading-none`}>
                        {item.score || "85"}
                      </span>
                      <span className="text-xs font-bold text-muted-foreground">/100</span>
                    </div>
                    <p className="text-[8px] uppercase tracking-wider font-bold text-muted-foreground mt-1">Health Score</p>
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="px-1 flex items-center justify-between">
                  <div className="flex space-x-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4" strokeWidth={3} />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Settings className="w-4 h-4" strokeWidth={2.5} />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                      <Camera className="w-4 h-4" strokeWidth={2.5} />
                    </div>
                  </div>
                  <Button asChild className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold rounded-lg border-none shadow-none text-xs px-4 h-9">
                    <Link to={`/inspection/${item.id}/result`}>
                      Detail Laporan
                    </Link>
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
