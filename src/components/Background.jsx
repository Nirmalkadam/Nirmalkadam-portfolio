import { motion } from 'framer-motion'

const orbs = [
  { x: '-10%', y: '10%', size: 600, color: 'rgba(34,211,238,0.06)', duration: 20 },
  { x: '60%', y: '20%', size: 500, color: 'rgba(129,140,248,0.07)', duration: 25 },
  { x: '30%', y: '60%', size: 400, color: 'rgba(192,132,252,0.05)', duration: 18 },
  { x: '80%', y: '70%', size: 350, color: 'rgba(34,211,238,0.04)', duration: 22 },
]

export default function Background() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(34,211,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Gradient orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 15, 0],
            scale: [1, 1.05, 0.97, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      {/* Vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, #020817 90%)' }} />
    </div>
  )
}
