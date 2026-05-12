import { portfolioData } from '@/lib/data'

export default function Skills() {
  const { skills } = portfolioData

  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-14">
      {/* Section label */}
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>
          Technical Skills
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="p-4 transition-colors duration-200"
            style={{
              background: 'var(--bg3)',
              border: '1px solid var(--border)',
            }}
          >
            <div className="font-mono text-[10px] tracking-[0.15em] uppercase mb-3" style={{ color: 'var(--accent)' }}>
              {group.category}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] px-2 py-0.5"
                  style={{
                    background: 'rgba(0,229,255,0.08)',
                    color: 'var(--text)',
                    border: '1px solid rgba(0,229,255,0.12)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
