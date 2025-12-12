import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function Hero() {
  const benefits = [
    "Dapatkan Penawaran Awal dalam 1 Menit",
    "Limit besar mulai Rp100 juta",
    "Bunga flat 12% per tahun",
    "Tenor fleksibel 12–60 bulan",
    "Pendampingan hingga selesai",
  ]

  return (
    <section className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Capai Beragam Kebutuhan dengan Pinjaman Berjaminan Rumah
            </h1>

            {/* Benefits List */}
            <div className="space-y-3 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm lg:text-base">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white text-base px-8 py-6">Ajukan Sekarang</Button>
            </div>

            {/* Security Badge */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <p className="text-xs lg:text-sm text-gray-700">
                <span className="font-semibold text-blue-600">Aman & Terpercaya</span> — Terdaftar di OJK dan memiliki
                sertifikasi ISO 27001 untuk keamanan data.
              </p>
            </div>

            {/* Partner Logos */}
            {/* <div className="flex flex-wrap items-center gap-4">
              <p className="text-xs text-gray-500 w-full">Dipercaya oleh:</p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-gray-100 px-4 py-2 rounded text-xs text-gray-600 font-medium">OJK</div>
                <div className="bg-gray-100 px-4 py-2 rounded text-xs text-gray-600 font-medium">BI</div>
                <div className="bg-gray-100 px-4 py-2 rounded text-xs text-gray-600 font-medium">ISO 27001</div>
              </div>
            </div> */}
          </div>

          {/* Right Column - Illustration */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full h-96">
              {/* Background pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl opacity-50"></div>

              {/* Phone mockup with app UI */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-48 h-80 bg-white rounded-3xl shadow-2xl border-8 border-gray-900 overflow-hidden z-10">
                <div className="w-full h-full bg-gradient-to-b from-blue-600 to-blue-400 p-4 flex flex-col justify-between">
                  <div>
                    <p className="text-white text-xs font-semibold">Rp200.000.000</p>
                    <p className="text-white text-xs opacity-80">Limit Kredit</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-xs">
                    <p className="font-semibold text-gray-900">Rp7.500.000/bulan</p>
                    <p className="text-gray-600">Estimasi Angsuran</p>
                  </div>
                </div>
              </div>

              {/* Floating info card 1 */}
              <div className="absolute right-0 top-1/4 bg-white rounded-xl shadow-lg p-4 w-40 z-20">
                <p className="text-xs text-gray-600">Limit Tersedia</p>
                <p className="text-xl font-bold text-blue-600 mt-1">Rp200jt</p>
              </div>

              {/* Floating info card 2 */}
              <div className="absolute right-12 bottom-1/4 bg-white rounded-xl shadow-lg p-4 w-40 z-20">
                <p className="text-xs text-gray-600">Pencairan Dana</p>
                <p className="text-xl font-bold text-green-600 mt-1">Instant</p>
              </div>

              {/* House image background */}
              <div className="absolute right-12 bottom-0 w-32 h-32 bg-gradient-to-t from-blue-200 via-amber-50 to-transparent rounded-t-lg border-l-8 border-r-8 border-blue-400"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
