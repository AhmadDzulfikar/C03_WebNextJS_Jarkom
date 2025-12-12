export default function LoanSimulation() {
  const tableRows = [
    { label: "Nilai pinjaman yang disetujui", value: "Rp200.000.000" },
    { label: "Tenor pinjaman", value: "36 bulan" },
    { label: "Bunga", value: "flat 12% per tahun" },
    { label: "Biaya provisi (0,5%)", value: "Rp1.000.000" },
    { label: "Biaya admin (2,5%)", value: "Rp5.000.000" },
    { label: "Biaya cek sertifikat", value: "Rp600.000" },
    { label: "Estimasi SKMHT (Surat Kuasa Membebankan Hak Tanggungan)", value: "Rp250.000" },
    { label: "Estimasi APHT (Akta Pemberian Hak Tanggungan)", value: "Rp1.600.000" },
    { label: "Estimasi asuransi kebakaran", value: "Rp590.000" },
    { label: "Estimasi asuransi jiwa", value: "Rp1.500.000" },
  ]

  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Contoh Simulasi Pinjaman SiFintech</h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            Cek contoh simulasi ini untuk mendapatkan gambaran yang lebih mudah dalam mengetahui estimasi biaya yang
            dikeluarkan di awal.
          </p>
        </div>

        {/* Table */}
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <tbody>
              {tableRows.map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-6 py-4 text-sm text-gray-700 font-medium">{row.label}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900 text-right">{row.value}</td>
                </tr>
              ))}
              <tr className="bg-blue-50 border-t-2 border-gray-200">
                <td className="px-6 py-4 text-sm font-bold text-gray-900">Total biaya di awal</td>
                <td className="px-6 py-4 text-sm font-bold text-blue-600 text-right">Rp10.540.000</td>
              </tr>
              <tr className="bg-blue-50">
                <td className="px-6 py-4 text-sm font-bold text-gray-900">Angsuran per bulan</td>
                <td className="px-6 py-4 text-sm font-bold text-blue-600 text-right">Rp7.500.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}