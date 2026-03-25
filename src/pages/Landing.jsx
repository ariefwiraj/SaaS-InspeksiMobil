import { Link } from "react-router-dom"
import { ShieldCheck, MessageCircleHeart, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Landing() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-primary/10 to-transparent">
        <h1 className="max-w-3xl text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Inspeksi Mobil Bekas Semakin <span className="text-primary">Mudah & Aman</span>
        </h1>
        <p className="max-w-[600px] text-lg text-muted-foreground mb-8">
          Panduan langkah demi langkah yang terstruktur dilengkapi asisten AI. Cek kondisi mobil mandiri dengan percaya diri.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="xl">
            <Link to="/register">Mulai Inspeksi Gratis</Link>
          </Button>
          <Button asChild variant="outline" size="xl">
            <Link to="/login">Sudah Punya Akun</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 px-4 md:px-8 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Kenapa Memilih Kami?</h2>
          <p className="text-muted-foreground">Tiga alasan utama yang membuat inspeksi lebih baik.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-none shadow-md">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Panduan Terstruktur</h3>
              <p className="text-muted-foreground">Pertanyaan inspeksi yang sangat jelas, satu langkah per layar. Mudah meski Anda awam.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
                <MessageCircleHeart className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Asisten Chatbot AI</h3>
              <p className="text-muted-foreground">Tanya seputar komponen mobil, istilah bengkel, atau dapatkan tips langsung melalui chat.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-full bg-warning/10 flex items-center justify-center mb-4">
                <ShieldCheck className="h-8 w-8 text-warning" />
              </div>
              <h3 className="font-semibold text-xl mb-2">100% Gratis</h3>
              <p className="text-muted-foreground">Gunakan semua fitur dasar tanpa biaya tersembunyi. Sangat cocok untuk pengguna mandiri.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 px-4 text-center bg-primary text-primary-foreground">
        <h2 className="text-3xl font-bold mb-6">Siap Mengecek Mobil Anda?</h2>
        <Button asChild size="lg" variant="secondary" className="font-bold">
          <Link to="/register">Daftar Sekarang</Link>
        </Button>
      </section>
    </div>
  )
}
