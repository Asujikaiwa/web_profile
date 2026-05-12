'use client'

import { portfolioData } from '@/lib/data'

export default function Hero() {
  const { personal } = portfolioData

  return (
    <section className="max-w-4xl mx-auto px-6 py-20 md:py-28">
      {/* Tag line */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-6 h-px" style={{ background: 'var(--accent)' }} />
        <span className="font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>
          Available for opportunities
        </span>
      </div>

      {/* Name */}
      <h1
        className="text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight mb-4 text-white"
        style={{ letterSpacing: '-0.02em' }}
      >
        {personal.name.split(' ')[0]}
        <br />
        <span style={{ color: 'var(--accent)' }}>{personal.name.split(' ')[1]}</span>
      </h1>

      {/* Subtitle */}
      <p className="font-mono text-[14px] leading-relaxed mb-8 max-w-lg" style={{ color: 'var(--muted)' }}>
        {personal.title}
        <br />
        {personal.subtitle}
      </p>

      {/* CTA */}
      <div className="flex flex-wrap gap-3">
        <a
          href="#projects"
          className="px-6 py-3 font-bold text-[12px] tracking-widest uppercase text-black transition-all duration-200 hover:-translate-y-0.5"
          style={{ background: 'var(--accent)' }}
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 font-bold text-[12px] tracking-widest uppercase transition-all duration-200"
          style={{
            color: 'var(--accent)',
            border: '1px solid var(--border)',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.borderColor = 'var(--accent)'
            el.style.background = 'rgba(0,229,255,0.05)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.borderColor = 'var(--border)'
            el.style.background = 'transparent'
          }}
        >
          Get in Touch
        </a>
      </div>
    </section>
  )
}
