export default function TrustedBy() {
  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Statistics Card */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-12 text-center">
            <p className="text-sm text-gray-600 font-medium mb-4">Jumlah Pendaftar</p>
            <p className="text-5xl lg:text-6xl font-bold text-blue-600 mb-2">50,000+</p>
            <div className="h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent my-6"></div>
            <p className="text-sm text-gray-600 font-medium mb-4">Jumlah pinjaman yang pernah diajukan</p>
            <p className="text-5xl lg:text-6xl font-bold text-blue-600">1T+</p>
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Telah Dipercaya Oleh Puluhan Ribu Orang di Indonesia
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              SiFintech telah membantu ribuan keluarga Indonesia mewujudkan impian mereka melalui solusi pembiayaan yang
              terpercaya dan transparan. Dengan teknologi terdepan dan layanan pelanggan yang responsif, kami
              berkomitmen untuk memberikan pengalaman terbaik dalam setiap transaksi Anda.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Gunakan properti Anda sebagai jaminan dan dapatkan akses ke dana besar dengan bunga kompetitif dan tenor
              yang fleksibel sesuai kebutuhan Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
