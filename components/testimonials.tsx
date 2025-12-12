export default function Testimonials() {
  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Apa Kata Teman SiFintech?</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Testimonial Card 1 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-2/5 bg-gradient-to-br from-amber-100 to-green-100 p-6 flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl">🥬🍅🥕</p>
                <p className="text-xs text-gray-600 mt-2">Toko Sayur & Buah</p>
              </div>
            </div>
            <div className="md:w-3/5 p-6 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Solusi Finansial Keluarga Kami</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Awalnya kami ragu, tapi tim SiFintech sangat membantu dan responsif. Proses persetujuan cepat dan kami
                  bisa langsung merealisasikan mimpi kami untuk mengembangkan bisnis keluarga.
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-4">Bapak Raden — Bisnis UMKM</p>
            </div>
          </div>

          {/* Testimonial Card 2 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-2/5 bg-gradient-to-br from-orange-100 to-red-100 p-6 flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl">🍚🍛🍱</p>
                <p className="text-xs text-gray-600 mt-2">Katering Rumahan</p>
              </div>
            </div>
            <div className="md:w-3/5 p-6 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Proses Pengajuannya Mudah</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Saya khawatir dengan riwayat kredit saya, tapi tim SiFintech membantu saya dengan sabar. Akhirnya
                  disetujui dan saya bisa merenovasi rumah untuk keluarga tercinta.
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-4">Bapak G. Budi — Renovasi Rumah</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
