import { motion, useMotionValue, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Activity, ShieldCheck, Zap } from 'lucide-react'

export default function Hero() {
  // 3D Card Hover Effect values
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-300, 300], [15, -15])
  const rotateY = useTransform(x, [-300, 300], [-15, 15])

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = event.clientX - rect.left - width / 2
    const mouseY = event.clientY - rect.top - height / 2
    x.set(mouseX)
    y.set(mouseY)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <section className="relative min-h-screen pt-32 pb-24 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Background Glowing Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-creative/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 w-[600px] h-[300px] bg-brand-accent/5 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
        
        {/* Text Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-brand-secondary text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-secondary" />
            Next-Gen Digital Solutions
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-white mb-6"
          >
            TRANSFORMING {' '}
            <span className="bg-gradient-to-r from-brand-secondary via-brand-creative to-brand-accent bg-clip-text text-transparent">
             BUSINESS
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-lg leading-relaxed max-w-xl mb-10"
          >
            At BrightCrest Solutions, we transform how businesses leverage technology,
            delivering tailored IT solutions that fuel growth.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#services"
              className="relative w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white text-center shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/40 bg-gradient-to-r from-brand-primary to-brand-creative hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Explore Solutions
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            
            <a
              href="#deployments"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-slate-300 hover:text-white text-center bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center"
            >
              Our Legacy
            </a>
          </motion.div>

        </div>

        {/* Animated Holographic Card Column */}
        <div className="lg:col-span-5 flex justify-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
            className="relative w-full max-w-[420px] aspect-[10/11] rounded-3xl p-6 glass-panel border border-white/10 shadow-2xl flex flex-col justify-between cursor-grab active:cursor-grabbing select-none group"
          >
            {/* Holographic Glowing grid and dots */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              {/* Animated color overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 via-brand-creative/5 to-brand-accent/15 opacity-40 mix-blend-overlay group-hover:opacity-60 transition-opacity duration-300" />
              
              {/* Radial gradient glow following pointer */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15),transparent_60%)] group-hover:scale-110 transition-transform duration-500" />
            </div>

            {/* Top Bar (Status Info) */}
            <div className="flex justify-between items-center z-10">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-secondary"></span>
                </span>
                <span className="font-display font-semibold text-xs tracking-wider text-slate-400 uppercase">
                  Release Status: v2.8
                </span>
              </div>
              <div className="px-2 py-0.5 rounded bg-brand-creative/20 border border-brand-creative/30">
                <span className="font-display font-bold text-[10px] text-brand-creative uppercase tracking-widest">
                  Active
                </span>
              </div>
            </div>

            {/* Center Visual Graph / Hologram SVG */}
            <div className="my-6 flex-grow flex items-center justify-center relative z-10 pointer-events-none">
              {/* Rotating circles in background */}
              <div className="absolute w-48 h-48 border border-dashed border-white/5 rounded-full animate-[spin_40s_linear_infinite]" />
              <div className="absolute w-60 h-60 border border-dashed border-brand-primary/10 rounded-full animate-[spin_60s_linear_infinite_reverse]" />

              <svg width="220" height="150" viewBox="0 0 220 150" fill="none" className="filter drop-shadow-[0_0_12px_rgba(6,182,212,0.3)] animate-float">
                {/* Grid Lines */}
                <line x1="10" y1="120" x2="210" y2="120" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <line x1="10" y1="80" x2="210" y2="80" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <line x1="10" y1="40" x2="210" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                
                {/* Smooth Glowing Path */}
                <path
                  d="M10,110 C40,110 50,30 90,30 C130,30 140,90 180,90 C190,90 200,60 210,50"
                  stroke="url(#hero-grad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="animate-[dash_4s_ease-in-out_infinite]"
                  style={{ strokeDasharray: '400', strokeDashoffset: '0' }}
                />
                
                {/* Secondary Path */}
                <path
                  d="M10,80 C40,80 60,110 90,95 C120,80 140,40 180,50 C195,54 200,90 210,95"
                  stroke="url(#hero-grad-2)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.6"
                />

                {/* Animated Data Dot */}
                <circle cx="90" cy="30" r="5" fill="#06b6d4" className="animate-pulse" />
                <circle cx="90" cy="30" r="10" stroke="#06b6d4" strokeWidth="1.5" className="animate-ping opacity-50" />
                
                <circle cx="180" cy="90" r="4" fill="#8b5cf6" />

                {/* Gradients */}
                <defs>
                  <linearGradient id="hero-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                  <linearGradient id="hero-grad-2" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Bottom Data Info ---CARD ON HERO*/}
            
            <div className="z-10 flex justify-between items-end border-t border-white/5 pt-4">
              <div>
                <p className="font-display font-medium text-[11px] text-slate-400 uppercase tracking-widest mb-0.5">
                  Uptime Guarantee
                </p>
                <h3 className="font-display font-bold text-2xl text-white tracking-tight flex items-center gap-1.5">
                  99.9% <span className="text-brand-secondary text-base">G.A.</span>
                </h3>
              </div>
              <div className="text-right">
                <p className="font-display font-medium text-[11px] text-slate-400 uppercase tracking-widest mb-0.5">
                  Global Latency
                </p>
                <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                  &lt; 14ms
                </h3>
              </div>
            </div>


            {/* Subtle glow border */}
            <div className="absolute inset-0 rounded-3xl border border-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </motion.div>
        </div>

      </div>
    </section>
  )
}
