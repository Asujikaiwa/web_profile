'use client'

import { portfolioData } from '@/lib/data'

export function Education() {
  const { education } = portfolioData
  const main = education[0]

  return (
    <section id="education" className="max-w-4xl mx-auto px-6 py-14">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>
          Education
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
      </div>

      <div
        className="p-5"
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--border)',
          borderLeft: '2px solid #7c3aed',
        }}
      >
        <div className="flex flex-wrap justify-between items-start gap-3">
          <div>
            <h3 className="text-[15px] font-bold text-white">{main.degree}</h3>
            <p className="font-mono text-[12px] mt-1" style={{ color: '#a78bfa' }}>
              {main.school}
            </p>
            <p className="font-mono text-[11px] mt-1" style={{ color: 'var(--muted)' }}>
              {main.major}
            </p>
            <div
              className="inline-block mt-3 font-mono text-[10px] px-3 py-1"
              style={{
                border: '1px solid var(--green)',
                color: 'var(--green)',
              }}
            >
              GPA {main.gpa}
            </div>
          </div>
          <div className="text-right font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
            {main.year}
            <br />
            Expected {main.expected}
          </div>
        </div>

        {main.courses.length > 0 && (
          <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
            <p className="font-mono text-[10px] tracking-widest uppercase mb-2" style={{ color: 'var(--muted)' }}>
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {main.courses.map((c) => (
                <span
                  key={c}
                  className="font-mono text-[11px] px-2 py-0.5"
                  style={{
                    background: 'rgba(0,229,255,0.06)',
                    color: 'var(--text)',
                    border: '1px solid rgba(0,229,255,0.1)',
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export function Contact() {
  const { personal } = portfolioData

  const contactItems = [
    { icon: '✉', label: personal.email, href: `mailto:${personal.email}` },
    { icon: '☏', label: personal.phone, href: `tel:${personal.phone.replace(/-/g, '')}` },
    { icon: '⊙', label: personal.location, href: null },
    { icon: '⌥', label: personal.github, href: `https://${personal.github}` },
  ]

  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-14">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>
          Contact
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
      </div>

      <div className="p-6 flex flex-col gap-4" style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full status-dot" style={{ background: 'var(--green)' }} />
          <span className="font-mono text-[12px]" style={{ color: 'var(--text)' }}>
            {personal.status}
          </span>
        </div>

        {contactItems.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div
              className="w-8 h-8 flex items-center justify-center text-[14px] flex-shrink-0"
              style={{
                border: '1px solid var(--border)',
                color: 'var(--accent)',
              }}
            >
              {item.icon}
            </div>
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="font-mono text-[12px] transition-colors duration-200 hover:underline"
                style={{ color: 'var(--muted)' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--accent)')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--muted)')}
              >
                {item.label}
              </a>
            ) : (
              <span className="font-mono text-[12px]" style={{ color: 'var(--muted)' }}>
                {item.label}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
