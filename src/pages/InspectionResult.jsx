import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, AlertTriangle, XOctagon, ChevronLeft, Share2 } from "lucide-react"

export default function InspectionResult() {
  const { id } = useParams()
  const [data, setData] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem(`inspection_${id}`)
    if (saved) {
      setData(JSON.parse(saved))
    }
  }, [id])

  if (!data) return <div className="p-8 text-center animate-pulse">Memuat Hasil...</div>

  // Determine badge colors based on status
  let StatusIcon = CheckCircle2
  let statusColor = "text-success"
  let bgStatus = "bg-success/10"
  
  if (data.status === "Perlu Perhatian") {
    StatusIcon = AlertTriangle
    statusColor = "text-warning"
    bgStatus = "bg-warning/10"
  } else if (data.status === "Risiko Tinggi") {
    StatusIcon = XOctagon
    statusColor = "text-destructive"
    bgStatus = "bg-destructive/10"
  }

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      <div className="flex items-center space-x-2">
        <Link to="/dashboard" className="p-2 -ml-2 text-muted-foreground hover:bg-muted rounded-full">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-xl font-bold">Hasil Inspeksi</h1>
      </div>

      <Card className="border-none shadow-xl overflow-hidden relative">
        <div className={`absolute top-0 left-0 w-full h-2 ${bgStatus.replace("/10", "")}`}></div>
        <CardContent className="p-8 text-center flex flex-col items-center">
          <p className="font-semibold text-lg text-muted-foreground mb-1">{data.carName}</p>
          <p className="text-sm text-muted-foreground mb-6">{data.date}</p>
          
          <div className="relative mb-6">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-muted/30"
              />
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeDasharray="502"
                strokeDashoffset={502 - (502 * data.score) / 100}
                className={`${statusColor} transition-all duration-1000 ease-out`}
              />
            </svg>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="text-5xl font-extrabold tracking-tighter">{data.score}</span>
              <span className="text-xl font-bold text-muted-foreground">/100</span>
            </div>
          </div>

          <div className={`inline-flex items-center px-4 py-2 rounded-full ${bgStatus} ${statusColor} mb-2`}>
            <StatusIcon className="w-5 h-5 mr-2" />
            <span className="font-bold">{data.status}</span>
          </div>
          
          <p className="text-muted-foreground mt-4 max-w-sm">
            {data.status === "Aman" && "Kondisi mobil secara umum sangat baik dan layak dibeli. Pastikan dokumen kendaraan juga lengkap."}
            {data.status === "Perlu Perhatian" && "Ada beberapa temuan minor yang perlu diperbaiki. Pertimbangkan biaya perbaikan tambahan sebelum membeli."}
            {data.status === "Risiko Tinggi" && "Terdeteksi banyak masalah serius atau risiko tinggi. Sangat TIDAK disarankan untuk dibeli."}
          </p>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button asChild className="flex-1 font-bold shadow-md" size="lg">
          <Link to="/dashboard">Selesai</Link>
        </Button>
        <Button variant="outline" className="flex-1 font-bold shadow-sm" size="lg">
          <Share2 className="mr-2 h-4 w-4" />
          Bagikan
        </Button>
      </div>
    </div>
  )
}
