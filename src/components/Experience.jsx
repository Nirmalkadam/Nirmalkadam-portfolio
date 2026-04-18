import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { experience } from '../data/portfolioData'

const CompanyLogo = ({ company, color }) => {
  const logoMap = {
    'Cisco Systems': {
      src: '/logos/cisco.png',
      bg: 'rgba(0,0,0,0.65)',
      border: 'rgba(0,188,235,0.35)',
      width: 110, height: 46, padding: '6px 12px',
    },
    'Aadi Technology': {
      src: '/logos/aadi.webp',
      bg: 'rgba(255,255,255,0.04)',
      border: 'rgba(74,222,128,0.28)',
      width: 90, height: 46, padding: '5px 8px',
    },
    'AB Software Solution': {
      src: '/logos/ab-software.jpg',
      bg: 'rgba(255,255,255,0.04)',
      border: 'rgba(167,139,250,0.28)',
      width: 90, height: 46, padding: '5px 8px',
    },
  }
  const cfg = logoMap[company]
  if (!cfg) return null
  return (
    <div style={{
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      borderRadius: 12, padding: cfg.padding,
      width: cfg.width, height: cfg.height,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', flexShrink: 0,
    }}>
      <img
        src={cfg.src} alt={company}
        style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        onError={e => {
          e.target.style.display = 'none'
          e.target.parentNode.innerHTML = `<span style="font-family:'Syne',sans-serif;font-weight:800;font-size:13px;color:${color}">${company.slice(0,2).toUpperCase()}</span>`
        }}
      />
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-24 px-6">
      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="section-label">03 / Career</p>
          <h2 className="section-heading">Work Experience</h2>
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute left-[22px] top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, #22d3ee, #a78bfa, transparent)' }}
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
          />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="relative pl-14"
              >
                <motion.div
                  className="absolute left-[14px] top-5 w-[17px] h-[17px] rounded-full border-2 border-dark-900"
                  style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}80` }}
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
                />

                <motion.div
                  className="glass rounded-2xl p-6 border border-white/[0.06]"
                  whileHover={{ borderColor: `${exp.color}30`, boxShadow: `0 8px 32px ${exp.color}10` }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
                    <div className="flex items-center gap-4">
                      <CompanyLogo company={exp.company} color={exp.color} />
                      <div>
                        <h3 className="font-display text-lg font-bold text-white leading-snug">{exp.role}</h3>
                        <p className="font-semibold text-sm mt-0.5" style={{ color: exp.color }}>{exp.company}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono text-xs text-slate-500">{exp.period}</p>
                      <div className="flex items-center justify-end gap-2 mt-1.5">
                        <span className="text-xs text-slate-600">{exp.location}</span>
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-medium"
                          style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}25` }}
                        >
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                        <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full" style={{ background: exp.color }} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
