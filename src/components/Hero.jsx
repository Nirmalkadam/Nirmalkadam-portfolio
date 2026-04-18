import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { personal, stats } from '../data/portfolioData'

function useTypewriter(words, speed = 80, pause = 2200) {
  const [text, setText] = useState('')
  const [wIdx, setWIdx] = useState(0)
  const [cIdx, setCIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const current = words[wIdx]
    let t
    if (!deleting && cIdx < current.length) {
      t = setTimeout(() => setCIdx(c => c + 1), speed)
    } else if (!deleting && cIdx === current.length) {
      t = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && cIdx > 0) {
      t = setTimeout(() => setCIdx(c => c - 1), speed / 2)
    } else {
      setDeleting(false)
      setWIdx(w => (w + 1) % words.length)
    }
    setText(current.slice(0, cIdx))
    return () => clearTimeout(t)
  }, [cIdx, deleting, wIdx, words, speed, pause])
  return text
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Hero() {
  const role = useTypewriter(personal.roles)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="about" className="relative min-h-screen flex items-center pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Status badge */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-emerald-400 tracking-widest uppercase">Available for Opportunities</span>
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.p variants={fadeUp} className="font-mono text-sm text-cyan-400/80 tracking-[0.1em] mb-4">
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1 variants={fadeUp} className="font-display font-bold leading-[1.02] tracking-[-0.04em] mb-5">
            <span className="block text-white" style={{ fontSize: 'clamp(42px, 8vw, 80px)' }}>Nirmalkumar</span>
            <span className="block gradient-text" style={{ fontSize: 'clamp(42px, 8vw, 80px)' }}>Kadam</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div variants={fadeUp} className="flex items-center gap-2 mb-6" style={{ minHeight: 36 }}>
            <span className="font-display font-semibold text-slate-400" style={{ fontSize: 'clamp(16px, 2.5vw, 22px)' }}>
              {role}
            </span>
            <span className="w-0.5 h-6 bg-cyan-400 animate-blink rounded-sm" />
          </motion.div>

          {/* Bio */}
          <motion.p variants={fadeUp} className="text-slate-400 text-base leading-[1.8] max-w-[540px] mb-10 font-body">
            Technical Consulting Engineer at{' '}
            <span className="text-cyan-400 font-semibold">Cisco Systems</span> — bridging enterprise
            networking and software engineering. CCNA certified with 4× AWS certifications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-16">
            <motion.button
              onClick={() => scrollTo('projects')}
              className="btn-primary"
              whileHover={{ scale: 1.04, boxShadow: '0 12px 30px rgba(34,211,238,0.35)' }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work →
            </motion.button>
            <motion.button
              onClick={() => scrollTo('contact')}
              className="btn-outline"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.button>
            <motion.button
              onClick={() => {
                const a = document.createElement('a')
                a.href = '/resume/NirmalKadam_Resume.pdf'
                a.download = 'NirmalKadam_Resume.pdf'
                document.body.appendChild(a)
                a.click()
                document.body.removeChild(a)
              }}
              className="btn-outline flex items-center gap-2"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              📄 Download CV
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-6 sm:gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-slate-600 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-1.5 rounded-full bg-cyan-400/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
