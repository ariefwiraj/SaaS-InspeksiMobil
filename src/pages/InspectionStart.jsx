import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Calendar, Gauge, Image as ImageIcon } from "lucide-react"

export default function InspectionStart() {
  const navigate = useNavigate()
  const [carName, setCarName] = useState("")
  const [year, setYear] = useState("")
  const [mileage, setMileage] = useState("")
  const [imagePreview, setImagePreview] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleStart = (e) => {
    e.preventDefault()
    
    const id = Date.now().toString()
    const inspectionData = {
      id,
      carName,
      year,
      mileage,
      carImage: imagePreview,
      date: new Date().toLocaleDateString("id-ID", {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      time: new Date().toLocaleTimeString("id-ID", {
        hour: '2-digit',
        minute: '2-digit'
      }) + " WIB",
      answers: {},
      status: "Draft",
    }
    
    // Save locally
    localStorage.setItem(`inspection_${id}`, JSON.stringify(inspectionData))
    navigate(`/inspection/${id}/step/1`)
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 h-full pt-12 animate-in fade-in duration-500">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary border-x-0 border-b-0 sm:border-x sm:border-b rounded-t-none sm:rounded-t-xl">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
            <Car className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">Mulai Inspeksi Baru</CardTitle>
          <CardDescription className="text-base text-muted-foreground">
            Masukkan informasi mobil yang akan dicek.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleStart} className="space-y-5">
            
            {/* Image Upload Area */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-primary" /> Foto Mobil (Opsional)
              </label>
              <div 
                className="border-2 border-dashed rounded-xl h-32 flex flex-col items-center justify-center bg-muted/30 relative overflow-hidden group cursor-pointer"
                onClick={() => document.getElementById('carImage').click()}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <ImageIcon className="h-8 w-8 text-muted-foreground mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs text-muted-foreground font-medium">Klik untuk upload foto</span>
                  </>
                )}
                <input
                  id="carImage"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Car className="h-4 w-4 text-primary" /> Merek & Model
              </label>
              <input
                required
                className="flex h-12 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                placeholder="Contoh: Toyota Avanza 2021"
                value={carName}
                onChange={(e) => setCarName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" /> Tahun
                </label>
                <input
                  required
                  type="number"
                  min="1990"
                  max={new Date().getFullYear()}
                  className="flex h-12 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  placeholder="2021"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-primary" /> Kilometer
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  className="flex h-12 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  placeholder="50000"
                  value={mileage}
                  onChange={(e) => setMileage(e.target.value)}
                />
              </div>
            </div>

            <Button type="submit" size="xl" className="w-full font-bold text-lg mt-6 shadow-md rounded-xl">
              Mulai Checklist Sekarang
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
