import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" className="py-24 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="section-label">05 / Credentials</p>
          <h2 className="section-heading mb-3">Certifications</h2>
          <p className="text-slate-500 text-sm">Industry-recognized certifications in networking and cloud.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl p-5 border border-white/[0.06] group"
              whileHover={{ y: -4, borderColor: `${cert.color}30`, boxShadow: `0 12px 30px ${cert.color}12` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}25` }}
                >
                  {cert.icon}
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-semibold"
                  style={{ background: `${cert.color}15`, color: cert.color }}
                >
                  {cert.badge}
                </span>
              </div>
              <h3 className="font-display font-bold text-sm text-white leading-snug mb-1">{cert.name}</h3>
              <p className="text-xs text-slate-500">{cert.issuer}</p>
              <p className="text-xs mt-1" style={{ color: `${cert.color}90` }}>{cert.valid}</p>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass rounded-2xl p-6 border border-white/[0.06] flex items-center gap-5 flex-wrap"
          whileHover={{ borderColor: 'rgba(167,139,250,0.25)' }}
        >
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
            style={{ background: 'rgba(167,139,250,0.12)', border: '1px solid rgba(167,139,250,0.2)' }}
          >
            🎓
          </div>
          <div className="flex-1">
            <p className="font-mono text-xs text-slate-600 uppercase tracking-widest mb-1">Education</p>
            <h3 className="font-display font-bold text-white text-base">B.Tech in Computer Science & Engineering</h3>
            <p className="text-sm text-purple-400 mt-0.5">Dr. Babasaheb Ambedkar Technological University, Lonere</p>
          </div>
          <span className="font-mono text-xs text-slate-600">Graduated Aug 2024</span>
        </motion.div>
      </div>
    </section>
  )
}
