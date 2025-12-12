import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import WhyChoose from "@/components/why-choose"
import Testimonials from "@/components/testimonials"
import TrustedBy from "@/components/trusted-by"
import LoanSimulation from "@/components/loan-simulation"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyChoose />
      <Testimonials />
      <TrustedBy />
      <LoanSimulation />
      <Footer />
    </main>
  )
}
