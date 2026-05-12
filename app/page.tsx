import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import { Education, Contact } from '@/components/EducationContact'

function Divider() {
  return <hr style={{ border: 'none', borderTop: '1px solid rgba(0,229,255,0.1)', margin: '0 24px' }} />
}

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      {/* Grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Divider />
        <Skills />
        <Divider />
        <Experience />
        <Divider />
        <Projects />
        <Divider />
        <Education />
        <Divider />
        <Contact />

        {/* Footer */}
        <footer
          className="text-center py-5 font-mono text-[10px] tracking-widest"
          style={{
            color: 'var(--muted)',
            borderTop: '1px solid rgba(0,229,255,0.1)',
          }}
        >
          © 2026 PHAIBOON PILACHAI · BUILT WITH NEXT.JS
        </footer>
      </div>
    </main>
  )
}
