import { useState } from 'react'
import { Mail, Check, MapPin, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim() && email.trim()) {
      setSubmitting(true)
      setTimeout(() => {
        setSubmitting(false)
        setSubmitted(true)
        setName('')
        setEmail('')
        setMessage('')
        setTimeout(() => setSubmitted(false), 5000)
      }, 1200)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 80, damping: 14, duration: 0.8 }
    }
  }

  return (
    <section id="contact" className="relative py-24 bg-brand-bg overflow-hidden border-t border-white/5">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-creative/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          
          {/* Left Column: Info & Details */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col items-start text-left gap-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20">
              <span className="text-xs font-semibold tracking-wider text-brand-secondary uppercase">
                Connect With Us
              </span>
            </div>
            
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
              Let's Build Something{' '}
              <span className="bg-gradient-to-r from-brand-secondary via-brand-creative to-brand-accent bg-clip-text text-transparent">
                Great Together
              </span>
            </h2>
            
            <p className="text-slate-400 text-base leading-relaxed">
              Have a project in mind, need technical assistance, or want to discuss enterprise cloud infrastructure? Drop us a line and our expert engineers will respond shortly.
            </p>

            {/* Quick Benefits list */}
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-secondary/15 flex items-center justify-center border border-brand-secondary/30">
                  <Check className="w-3 h-3 text-brand-secondary" />
                </div>
                <span className="text-sm font-medium text-slate-300">Direct consultation with lead solutions architects</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-secondary/15 flex items-center justify-center border border-brand-secondary/30">
                  <Check className="w-3 h-3 text-brand-secondary" />
                </div>
                <span className="text-sm font-medium text-slate-300">Complimentary cloud cost & architecture analysis</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-secondary/15 flex items-center justify-center border border-brand-secondary/30">
                  <Check className="w-3 h-3 text-brand-secondary" />
                </div>
                <span className="text-sm font-medium text-slate-300">Response within 24 business hours guaranteed</span>
              </div>
            </div>

            {/* Contact details */}
            <div className="flex flex-col sm:flex-row gap-6 mt-4 w-full border-t border-white/5 pt-8">
              <div className="flex items-center gap-3.5 group">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:border-brand-primary/40 group-hover:bg-brand-primary/5">
                  <Mail className="w-4 h-4 text-slate-400 group-hover:text-brand-primary transition-colors" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Email Us</span>
                  <a href="mailto:email@brightcrestsolutions.com" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
                    email@brightcrestsolutions.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 group">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:border-brand-secondary/40 group-hover:bg-brand-secondary/5">
                  <MapPin className="w-4 h-4 text-slate-400 group-hover:text-brand-secondary transition-colors" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Our Location</span>
                  <span className="text-sm font-semibold text-slate-300">
                    Mumbai, Maharashtra
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form Card */}
          <motion.div variants={itemVariants} className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-white/15">
              {/* Internal card background atmosphere */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="font-display font-bold text-2xl text-white mb-2 text-left">
                Send a Message
              </h3>
              <p className="text-slate-400 text-sm mb-8 text-left leading-relaxed">
                Provide your details below to submit a secure request directly to our queue.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="form-name" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-brand-primary focus:outline-none text-white text-sm transition-colors duration-200"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="form-email" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-brand-primary focus:outline-none text-white text-sm transition-colors duration-200"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="form-message" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Message / Inquiry Details
                  </label>
                  <textarea
                    id="form-message"
                    placeholder="Describe your project, ideas, or questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-brand-primary focus:outline-none text-white text-sm transition-colors duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-xs text-white uppercase tracking-widest bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-creative hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shadow-lg mt-3"
                  disabled={submitting}
                >
                  {submitted ? (
                    <>
                      Message Sent <Check className="w-4 h-4 text-emerald-400" />
                    </>
                  ) : submitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Inquiry <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
