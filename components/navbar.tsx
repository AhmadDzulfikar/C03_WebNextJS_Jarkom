"use client"

import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
    <header className="w-full bg-white sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          Si<span className="text-gray-900">Fintech</span>
        </div>

        {/* Menu Items */}
        <nav className="hidden lg:flex items-center gap-8">
          <a href="#" className="text-gray-700 text-sm font-light hover:text-gray-900 transition">
            Kredit Pelunas Utang
          </a>
          <a href="#" className="text-gray-700 text-sm font-light hover:text-gray-900 transition">
            Hitung Estimasi
          </a>
          <a href="#" className="text-gray-700 text-sm font-light hover:text-gray-900 transition">
            Jadi Mitra
          </a>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-3 ml-auto lg:ml-0">
          <Button
            variant="outline"
            className="hidden sm:inline-flex text-blue-600 border-blue-600 hover:bg-blue-50 bg-transparent"
          >
            Login
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Ajukan Sekarang</Button>
        </div>
      </div>
    </header>
  )
}
