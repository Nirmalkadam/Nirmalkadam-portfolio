import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { personal } from '../data/portfolioData'

const contactLinks = [
  { icon: '✉️', label: 'Email', value: personal.email, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}` },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/nirmalkadam', href: personal.linkedin },
  { icon: '🐙', label: 'GitHub', value: 'github.com/Nirmalkadam', href: personal.github },
  { icon: '📍', label: 'Location', value: personal.location, href: null },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent' | 'error'

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate sending (replace with actual API call)
    await new Promise(r => setTimeout(r, 1200))
    // Open Gmail compose with pre-filled subject and message
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}&su=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.open(gmailUrl, '_blank')
    setStatus('sent')
    setTimeout(() => { setStatus(null); setForm({ name: '', email: '', subject: '', message: '' }) }, 3000)
  }

  return (
    <section id="contact" className="py-24 px-6" style={{ background: 'rgba(13,27,46,0.3)' }}>
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="section-label justify-center flex">06 / Contact</p>
          <h2 className="section-heading mb-3">Let's Connect</h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Open to Cloud/AWS, Network Engineering, and Software Engineering roles in Bengaluru. Let's talk!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display font-bold text-xl text-white mb-6">Get In Touch</h3>
            <div className="space-y-4">
              {contactLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-4 p-4 glass rounded-xl border border-white/[0.06] hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-200 group"
                    >
                      <span className="text-xl">{link.icon}</span>
                      <div>
                        <p className="text-xs text-slate-600 mb-0.5">{link.label}</p>
                        <p className="text-sm text-slate-300 group-hover:text-cyan-400 transition-colors">{link.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/[0.06]">
                      <span className="text-xl">{link.icon}</span>
                      <div>
                        <p className="text-xs text-slate-600 mb-0.5">{link.label}</p>
                        <p className="text-sm text-slate-300">{link.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-2xl p-6 border border-white/[0.06]"
          >
            <h3 className="font-display font-bold text-lg text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {['name', 'email'].map((field) => (
                  <div key={field}>
                    <label className="block text-xs text-slate-500 mb-1.5 font-mono uppercase tracking-wider">
                      {field}
                    </label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      required
                      placeholder={field === 'name' ? 'Your name' : 'your@email.com'}
                      className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 font-body"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(34,211,238,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1.5 font-mono uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 font-body"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={e => (e.target.style.borderColor = 'rgba(34,211,238,0.4)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1.5 font-mono uppercase tracking-wider">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Tell me about the opportunity..."
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 resize-none font-body"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={e => (e.target.style.borderColor = 'rgba(34,211,238,0.4)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              </div>
              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="w-full py-3 rounded-xl font-semibold text-sm font-body relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg,#22d3ee,#818cf8)', color: '#020817' }}
                whileHover={!status ? { scale: 1.02, boxShadow: '0 8px 25px rgba(34,211,238,0.35)' } : {}}
                whileTap={!status ? { scale: 0.98 } : {}}
              >
                <AnimatePresence mode="wait">
                  {status === 'sending' && (
                    <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-dark-900/40 border-t-dark-900 rounded-full animate-spin" /> Sending...
                    </motion.span>
                  )}
                  {status === 'sent' && (
                    <motion.span key="sent" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                      ✅ Message Sent!
                    </motion.span>
                  )}
                  {!status && (
                    <motion.span key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      Send Message →
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
