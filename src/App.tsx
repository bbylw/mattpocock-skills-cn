import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { Philosophy } from "./components/Philosophy"
import { Install } from "./components/Install"
import { PainPoints } from "./components/PainPoints"
import { Skills } from "./components/Skills"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        跳到主要内容
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Philosophy />
        <Install />
        <PainPoints />
        <Skills />
      </main>
      <Footer />
    </div>
  )
}
