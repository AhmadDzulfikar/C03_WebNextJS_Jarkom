import { Clock, Users, Lock } from "lucide-react"

export default function WhyChoose() {
  const features = [
    {
      icon: Clock,
      title: "Proses Pengajuan Pinjaman Cepat, Tanpa Ribet",
      description:
        "Aplikasi online tanpa antri, proses cepat hanya dalam hitungan menit. Sistem otomatis kami memastikan pengajuan Anda ditangani dengan efisien.",
    },
    {
      icon: Users,
      title: "Pelayanan Profesional, Pendampingan Hingga Selesai",
      description:
        "Tim ahli kami siap membantu Anda dari awal hingga akhir. Dapatkan konsultasi gratis dan bimbingan penuh dalam setiap langkah perjalanan kredit Anda.",
    },
    {
      icon: Lock,
      title: "Jaminan Keamanan yang Menyeluruh",
      description:
        "Data Anda dilindungi dengan enkripsi tingkat bank. Terdaftar di OJK dan memiliki standar keamanan internasional ISO 27001.",
    },
  ]

  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Kenapa Harus SiFintech?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="flex flex-col">
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
