import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { projects } from '../data/portfolioData'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const CardWrapper = project.link ? motion.a : motion.div
  const wrapperProps = project.link
    ? { href: project.link, target: '_blank', rel: 'noreferrer' }
    : {}

  return (
    <CardWrapper
      ref={ref}
      {...wrapperProps}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative group glass rounded-2xl p-6 border border-white/[0.06] flex flex-col ${
        project.featured ? 'md:col-span-2' : ''
      } ${project.link ? 'cursor-pointer' : ''}`}
      whileHover={{ y: -6, borderColor: `${project.color}30` }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${project.color}08, transparent 60%)` }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <motion.span
          className="text-3xl select-none"
          whileHover={{ scale: 1.2, rotate: [-5, 5, 0] }}
          transition={{ duration: 0.3 }}
        >
          {project.icon}
        </motion.span>
        <div className="flex items-center gap-2">
          {project.featured && (
            <span
              className="px-2.5 py-1 rounded-full text-xs font-semibold font-body"
              style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}
            >
              ⭐ Featured
            </span>
          )}
          {project.link && (
            <span
              className="px-2 py-1 rounded-full text-xs font-medium"
              style={{ background: `${project.color}15`, color: project.color }}
            >
              ↗ Live
            </span>
          )}
          <span className="font-mono text-xs text-slate-600">{project.period}</span>
        </div>
      </div>

      {/* Content */}
      <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-white transition-colors">
        {project.title}
      </h3>
      <p className="text-sm font-semibold mb-3" style={{ color: project.color }}>
        {project.subtitle}
      </p>
      <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-lg text-xs font-medium font-body"
            style={{ background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}20` }}
          >
            {t}
          </span>
        ))}
      </div>
    </CardWrapper>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 px-6" style={{ background: 'rgba(13,27,46,0.3)' }}>
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="section-label">04 / Portfolio</p>
          <h2 className="section-heading mb-3">Featured Projects</h2>
          <p className="text-slate-500 text-sm max-w-md">
            A selection of projects spanning AI automation, enterprise networking, and full-stack development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj, i) => (
            <ProjectCard key={proj.title} project={proj} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
