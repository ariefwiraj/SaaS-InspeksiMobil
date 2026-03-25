import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { PlusCircle, ChevronRight, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"

const MAINTENANCE_TIPS = [
  {
    title: "Cek Tekanan Ban",
    desc: "Suhu pagi ini rendah, pastikan tekanan ban optimal untuk efisiensi BBM."
  },
  {
    title: "Ganti Oli Rutin",
    desc: "Pastikan filter oli dan pelumas diganti tepat waktu untuk menjaga performa mesin."
  },
  {
    title: "Periksa Air Radiator",
    desc: "Jangan sampai air radiator kering. Cek volume air coolant setidaknya seminggu sekali."
  }
]

export default function Dashboard() {
  const [user, setUser] = useState({ name: "User" })
  const [history, setHistory] = useState([])
  const [randomTip, setRandomTip] = useState(MAINTENANCE_TIPS[0])

  useEffect(() => {
    // Load mock user
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    // Load history
    const storedHistory = JSON.parse(localStorage.getItem("inspections") || "[]")
    setHistory(storedHistory)

    // Load random tip
    setRandomTip(MAINTENANCE_TIPS[Math.floor(Math.random() * MAINTENANCE_TIPS.length)])
  }, [])

  const countStatus = (status) => history.filter((i) => i.status === status).length

  return (
    <div className="space-y-8 pb-10">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          Halo, {user.name}! 👋
        </h1>
        <p className="text-muted-foreground text-sm">
          Senang melihat Anda kembali. Ayo cek kondisi kendaraan hari ini.
        </p>
      </header>

      {/* Main CTA */}
      <section>
        <div className="bg-primary hover:bg-primary/95 transition-colors rounded-2xl text-white p-6 shadow-md shadow-primary/20 flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold mb-3">Mulai Inspeksi Baru</h2>
          <p className="text-primary-foreground/90 max-w-[280px] text-sm leading-relaxed mb-6">
            Ikuti panduan step-by-step kami untuk mengecek kondisi mobil secara menyeluruh.
          </p>
          <Button asChild className="w-full bg-white text-primary hover:bg-white/90 font-bold rounded-xl h-12 shadow-sm">
            <Link to="/inspection/new">
              <PlusCircle className="mr-2 h-5 w-5" />
              Mulai Inspeksi Baru
            </Link>
          </Button>
        </div>
      </section>

      {/* Grid Stats */}
      <section className="space-y-3">
        {/* Total Box */}
        <div className="bg-muted px-4 py-5 rounded-xl flex flex-col items-center justify-center text-center">
          <span className="text-xs font-bold uppercase mb-1 text-foreground/80">total inspeksi</span>
          <span className="text-xl font-bold">{history.length}</span>
        </div>
        
        {/* 3 Columns */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-muted py-4 px-2 rounded-xl flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold mb-1 text-foreground/80">Bagus</span>
            <span className="text-xl font-bold">{countStatus("Aman")}</span>
          </div>
          <div className="bg-muted py-4 px-2 rounded-xl flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold mb-1 text-foreground/80">Perlu Perhatian</span>
            <span className="text-xl font-bold">{countStatus("Perlu Perhatian")}</span>
          </div>
          <div className="bg-muted py-4 px-2 rounded-xl flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold mb-1 text-foreground/80">Risiko tinggi</span>
            <span className="text-xl font-bold">{countStatus("Risiko Tinggi")}</span>
          </div>
        </div>
      </section>

      {/* Inspeksi Terakhir */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-bold text-foreground">Inspeksi Terakhir</h2>
          <Link to="/history" className="text-xs font-bold text-primary hover:underline">
            Lihat semua
          </Link>
        </div>

        {history.length === 0 ? (
          <div className="bg-muted/50 rounded-xl p-6 text-center">
            <p className="text-sm text-muted-foreground">Belum ada inspeksi yang dilakukan.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {history.slice(0, 2).map((item, idx) => {
              const statusColor = item.status === "Aman" ? "text-success" : item.status === "Risiko Tinggi" ? "text-destructive" : "text-warning"
              return (
                <Link key={idx} to={`/inspection/${item.id}/result`} className="block">
                  <div className="bg-muted px-4 py-3 rounded-xl flex items-center justify-between hover:bg-muted/80 transition-colors">
                    <div>
                      <h3 className="font-bold text-sm text-foreground">{item.carName || "Mobil Bekas"}</h3>
                      <p className="text-[10px] text-foreground/60 font-medium">{item.date?.split(" ")[0] || "Hari ini"}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] font-bold ${statusColor}`}>
                        {item.status || "Aman"}
                      </span>
                      <ChevronRight className="h-4 w-4 text-foreground/60" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* Tips Perawatan */}
      <section className="space-y-3 pt-4">
        <h2 className="text-lg font-bold text-foreground px-1">Tips Perawatan</h2>
        <div className="bg-orange-50 dark:bg-orange-950/30 p-5 rounded-2xl flex gap-4 items-start">
          <div className="bg-orange-200 dark:bg-orange-900/50 p-2.5 rounded-xl shrink-0 mt-0.5">
            <Lightbulb className="h-6 w-6 text-orange-700 dark:text-orange-400 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-foreground mb-1">{randomTip.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {randomTip.desc}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
