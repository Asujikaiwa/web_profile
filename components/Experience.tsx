import { portfolioData } from '@/lib/data'

export default function Experience() {
  const { experience } = portfolioData

  return (
    <section id="experience" className="max-w-4xl mx-auto px-6 py-14">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--accent)' }}>
          Experience
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
      </div>

      <div className="flex flex-col gap-4">
        {experience.map((job, i) => (
          <div
            key={i}
            className="p-5 transition-all duration-200 hover:bg-[rgba(0,229,255,0.03)]"
            style={{
              background: 'var(--bg3)',
              border: '1px solid var(--border)',
              borderLeft: '2px solid var(--accent)',
            }}
          >
            <div className="flex flex-wrap justify-between items-start gap-3 mb-2">
              <div>
                <h3 className="text-[15px] font-bold text-white">{job.title}</h3>
                <p className="font-mono text-[12px] mt-0.5" style={{ color: 'var(--accent)' }}>
                  {job.company}
                </p>
              </div>
              <div className="text-right font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
                {job.date}
                <br />
                {job.location}
              </div>
            </div>

            <ul className="mt-3 pl-4 flex flex-col gap-1.5 list-disc list-outside">
              {job.bullets.map((bullet, j) => (
                <li key={j} className="font-mono text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
