import { motion } from 'framer-motion'
import { personal } from '../data/portfolioData'

const socials = [
  { label: 'LinkedIn', icon: '💼', href: personal.linkedin },
  { label: 'GitHub', icon: '🐙', href: personal.github },
  { label: 'Email', icon: '✉️', href: `mailto:${personal.email}` },
]

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative z-10 border-t border-white/[0.06] py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold font-display"
              style={{ background: 'linear-gradient(135deg,#22d3ee,#818cf8)', color: '#020817' }}
            >
              NK
            </div>
            <div>
              <p className="font-display font-bold text-white text-sm">Nirmalkumar Kadam</p>
              <p className="text-xs text-slate-600">Network & Software Engineer</p>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-4">
            {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors font-body"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-xl glass border border-white/[0.06] flex items-center justify-center text-base hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-700">
          <span>© {new Date().getFullYear()} Nirmalkumar Arvind Kadam. All rights reserved.</span>
          <span className="font-mono">Built with React + Vite + Tailwind + Framer Motion</span>
        </div>
      </div>
    </footer>
  )
}
