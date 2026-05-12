'use client'

import { portfolioData } from '@/lib/data'

export default function Projects() {
  const { projects } = portfolioData

  return (
    <section id="projects" className="max-w-4xl mx-auto px-6 py-14">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>
          Projects
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((project, i) => (
          <div
            key={i}
            className="p-5 relative overflow-hidden transition-all duration-200 group"
            style={{
              background: 'var(--bg3)',
              border: '1px solid var(--border)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = 'rgba(0,229,255,0.3)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = 'var(--border)'
            }}
          >
            {/* Top gradient bar on hover */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-purple, #7c3aed))' }}
            />

            <h3 className="text-[15px] font-bold text-white mb-1">{project.name}</h3>
            <p className="font-mono text-[10px] tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
              {project.subtitle}
            </p>
            <p className="font-mono text-[11px] leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] px-2 py-0.5"
                  style={{
                    background: 'rgba(124,58,237,0.15)',
                    color: '#a78bfa',
                    border: '1px solid rgba(124,58,237,0.2)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
