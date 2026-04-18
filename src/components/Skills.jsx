import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { networkSkills, softwareSkills, networkTags, softwareTags } from '../data/portfolioData'

const CIRCUMFERENCE = 2 * Math.PI * 36

function CircleSkill({ name, level, icon, color, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const offset = CIRCUMFERENCE - (level / 100) * CIRCUMFERENCE

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center gap-3 group"
    >
      <div className="relative w-[88px] h-[88px]">
        {/* Glow ring */}
        <div
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ boxShadow: `0 0 20px ${color}40` }}
        />
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
          <motion.circle
            cx="50" cy="50" r="36" fill="none"
            stroke={color} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            animate={inView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.4, delay: delay + 0.2, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-base leading-none mb-0.5">{icon}</span>
          <span className="font-mono text-xs font-bold text-white">{level}%</span>
        </div>
      </div>
      <p className="text-xs text-center text-slate-400 font-medium leading-tight max-w-[80px]">{name}</p>
    </motion.div>
  )
}

export default function Skills() {
  const [tab, setTab] = useState('network')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const skills = tab === 'network' ? networkSkills : softwareSkills
  const tags = tab === 'network' ? networkTags : softwareTags
  const accentColor = tab === 'network' ? '#22d3ee' : '#a78bfa'

  return (
    <section id="skills" className="py-24 px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">02 / Expertise</p>
          <h2 className="section-heading mb-4">Technical Skills</h2>
          <p className="text-slate-500 text-sm mb-10 max-w-md">
            Dual-track expertise spanning enterprise networking and modern software engineering.
          </p>

          {/* Tab switcher */}
          <div className="flex gap-3 mb-12 flex-wrap">
            {[
              { id: 'network', label: '🌐 Network Engineering' },
              { id: 'software', label: '⚡ Software Engineering' },
            ].map(({ id, label }) => (
              <motion.button
                key={id}
                onClick={() => setTab(id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold font-body border transition-all duration-200 ${
                  tab === id
                    ? 'text-white border-transparent'
                    : 'text-slate-500 border-white/10 hover:text-white hover:border-white/20 bg-transparent'
                }`}
                style={tab === id ? { background: 'linear-gradient(135deg,#22d3ee22,#a78bfa22)', borderColor: tab === id ? (id === 'network' ? '#22d3ee44' : '#a78bfa44') : '' } : {}}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Skill grid */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-6 mb-12"
        >
          {skills.map((skill, i) => (
            <CircleSkill
              key={skill.name}
              name={skill.name}
              level={skill.level}
              icon={skill.icon}
              color={accentColor}
              delay={i * 0.07}
            />
          ))}
        </motion.div>

        {/* Tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-xs font-mono text-slate-600 uppercase tracking-widest mb-4">Tools & Technologies</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.03 }}
                className={tab === 'network' ? 'tag' : 'tag tag-purple'}
                whileHover={{ scale: 1.05 }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
