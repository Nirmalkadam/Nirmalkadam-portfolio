import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

const MESSAGES = [
  { text: "Hi! I'm Nirmal's bot 🤖", trigger: 'idle' },
  { text: "Welcome! Check out my projects 👇", trigger: 'idle' },
  { text: "CCNA + 4× AWS certified! ☁️", trigger: 'idle' },
  { text: "Click to say hello! 👋", trigger: 'hover' },
  { text: "Let's connect on LinkedIn!", trigger: 'click' },
  { text: "Currently at Cisco Systems 🏢", trigger: 'idle' },
]

function BotSVG({ mood, isWaving, isJumping }) {
  return (
    <svg viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="faceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0d1b2e" />
          <stop offset="100%" stopColor="#0a1525" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Shadow */}
      <ellipse cx="40" cy="88" rx="18" ry="3" fill="rgba(0,0,0,0.3)" />

      {/* Body */}
      <rect x="18" y="42" width="44" height="34" rx="10" fill="url(#bodyGrad)" />

      {/* Body panel */}
      <rect x="24" y="50" width="32" height="18" rx="5" fill="rgba(0,0,0,0.25)" />

      {/* Panel lights */}
      <circle cx="30" cy="57" r="2.5" fill={mood === 'happy' ? '#4ade80' : mood === 'excited' ? '#fbbf24' : '#22d3ee'} filter="url(#glow)" />
      <circle cx="38" cy="57" r="2" fill="#818cf8" opacity="0.8" />
      <circle cx="45" cy="57" r="1.5" fill="#f472b6" opacity="0.7" />
      {/* Mini bar */}
      <rect x="28" y="62" width="24" height="2" rx="1" fill="rgba(255,255,255,0.1)" />
      <motion.rect
        x="28" y="62"
        width="16" height="2" rx="1"
        fill="url(#bodyGrad)"
        animate={{ width: [10, 20, 14, 22, 16] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Left arm */}
      <motion.g
        animate={isWaving
          ? { rotate: [-10, -40, -10, -40, -10], originX: '62px', originY: '52px' }
          : { rotate: 0 }
        }
        transition={{ duration: 0.4, repeat: isWaving ? 4 : 0 }}
        style={{ transformOrigin: '62px 52px' }}
      >
        <rect x="62" y="48" width="10" height="22" rx="5" fill="url(#bodyGrad)" />
        {/* Hand */}
        <circle cx="67" cy="72" r="4" fill="#22d3ee" />
      </motion.g>

      {/* Right arm */}
      <rect x="8" y="48" width="10" height="22" rx="5" fill="url(#bodyGrad)" />
      <circle cx="13" cy="72" r="4" fill="#818cf8" />

      {/* Legs */}
      <motion.rect
        x="24" y="74" width="12" height="14" rx="5"
        fill="url(#bodyGrad)"
        animate={isJumping ? { y: [-2, 2, -2] } : { y: 0 }}
        transition={{ duration: 0.4, repeat: isJumping ? 3 : 0 }}
      />
      <motion.rect
        x="44" y="74" width="12" height="14" rx="5"
        fill="url(#bodyGrad)"
        animate={isJumping ? { y: [2, -2, 2] } : { y: 0 }}
        transition={{ duration: 0.4, repeat: isJumping ? 3 : 0 }}
      />

      {/* Head */}
      <rect x="16" y="8" width="48" height="38" rx="12" fill="url(#bodyGrad)" />

      {/* Face screen */}
      <rect x="20" y="13" width="40" height="28" rx="8" fill="url(#faceGrad)" />

      {/* Eyes */}
      <motion.g
        animate={mood === 'happy'
          ? { scaleY: [1, 0.3, 1] }
          : mood === 'excited'
          ? { scaleY: [1, 1.2, 1] }
          : { scaleY: 1 }
        }
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '40px 27px' }}
      >
        <circle cx="30" cy="25" r="5" fill="#22d3ee" opacity="0.9" filter="url(#glow)" />
        <circle cx="50" cy="25" r="5" fill="#22d3ee" opacity="0.9" filter="url(#glow)" />
        {/* Pupils */}
        <circle cx="31" cy="24" r="2" fill="white" />
        <circle cx="51" cy="24" r="2" fill="white" />
        <circle cx="31.5" cy="23.5" r="1" fill="#0d1b2e" />
        <circle cx="51.5" cy="23.5" r="1" fill="#0d1b2e" />
      </motion.g>

      {/* Mouth */}
      {mood === 'happy' || mood === 'excited' ? (
        <path d="M 30 33 Q 40 40 50 33" stroke="#22d3ee" strokeWidth="2" fill="none" strokeLinecap="round" filter="url(#glow)" />
      ) : (
        <rect x="31" y="34" width="18" height="2" rx="1" fill="#22d3ee" opacity="0.6" />
      )}

      {/* Antenna */}
      <line x1="40" y1="8" x2="40" y2="2" stroke="url(#bodyGrad)" strokeWidth="2" />
      <motion.circle
        cx="40" cy="1" r="3"
        fill="#22d3ee"
        filter="url(#glow)"
        animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Ears */}
      <rect x="10" y="16" width="6" height="12" rx="3" fill="url(#bodyGrad)" />
      <rect x="64" y="16" width="6" height="12" rx="3" fill="url(#bodyGrad)" />
    </svg>
  )
}

export default function Mascot() {
  const [mood, setMood] = useState('neutral')
  const [isWaving, setIsWaving] = useState(false)
  const [isJumping, setIsJumping] = useState(false)
  const [bubble, setBubble] = useState(null)
  const [visible, setVisible] = useState(true)
  const [minimized, setMinimized] = useState(false)
  const bubbleTimer = useRef(null)
  const msgIndex = useRef(0)

  // Idle message cycle
  useEffect(() => {
    const interval = setInterval(() => {
      if (!minimized) {
        const idleMsgs = MESSAGES.filter(m => m.trigger === 'idle')
        const msg = idleMsgs[msgIndex.current % idleMsgs.length]
        msgIndex.current++
        showBubble(msg.text)
        setMood('happy')
        setIsWaving(true)
        setTimeout(() => { setIsWaving(false); setMood('neutral') }, 2000)
      }
    }, 6000)
    return () => clearInterval(interval)
  }, [minimized])

  const showBubble = (text) => {
    clearTimeout(bubbleTimer.current)
    setBubble(text)
    bubbleTimer.current = setTimeout(() => setBubble(null), 3200)
  }

  const handleClick = () => {
    setMood('excited')
    setIsJumping(true)
    showBubble(MESSAGES.find(m => m.trigger === 'click').text)
    setTimeout(() => { setIsJumping(false); setMood('neutral') }, 1500)
  }

  const handleHover = () => {
    if (!bubble) {
      showBubble(MESSAGES.find(m => m.trigger === 'hover').text)
      setMood('happy')
    }
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 select-none hidden md:flex">
      {/* Speech bubble */}
      <AnimatePresence>
        {bubble && !minimized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            className="max-w-[180px] px-3 py-2 rounded-2xl rounded-br-sm text-xs text-white font-body leading-snug"
            style={{
              background: 'rgba(13,27,46,0.95)',
              border: '1px solid rgba(34,211,238,0.25)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 20px rgba(34,211,238,0.15)',
            }}
          >
            {bubble}
            {/* Tail */}
            <div
              className="absolute -bottom-2 right-4 w-0 h-0"
              style={{
                borderLeft: '6px solid transparent',
                borderRight: '6px solid transparent',
                borderTop: '8px solid rgba(34,211,238,0.25)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot container */}
      <div className="flex items-end gap-1.5">
        {/* Controls */}
        {!minimized && (
          <div className="flex flex-col gap-1 mb-2">
            <motion.button
              onClick={() => setMinimized(true)}
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              whileHover={{ scale: 1.1 }}
              title="Minimize"
            >
              —
            </motion.button>
            <motion.button
              onClick={() => setVisible(false)}
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-slate-500"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              whileHover={{ scale: 1.1 }}
              title="Hide"
            >
              ✕
            </motion.button>
          </div>
        )}

        {/* The bot */}
        <motion.div
          className="relative cursor-pointer"
          style={{ width: minimized ? 48 : 72, height: minimized ? 48 : 86 }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          onClick={minimized ? () => setMinimized(false) : handleClick}
          onHoverStart={handleHover}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          {minimized ? (
            <motion.div
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              style={{
                background: 'linear-gradient(135deg,#22d3ee,#818cf8)',
                boxShadow: '0 4px 20px rgba(34,211,238,0.4)',
              }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🤖
            </motion.div>
          ) : (
            <BotSVG mood={mood} isWaving={isWaving} isJumping={isJumping} />
          )}
        </motion.div>
      </div>
    </div>
  )
}
