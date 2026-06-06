import { motion } from 'framer-motion'
import { ArrowRight, Database, Target, BrainCircuit } from 'lucide-react'

export default function FeaturedDeployments() {
  const deployments = [
    {
      id: 1,
      category: 'Cloud Platform',
      icon: <Database className="w-5 h-5 text-brand-secondary" />,
      title: 'Kanban Ledger Architecture',
      color: 'from-brand-secondary/20 via-brand-primary/10 to-transparent',
      borderColor: 'group-hover:border-brand-secondary/30',
      svg: (
        <svg viewBox="0 0 400 240" fill="none" className="w-full h-full">
          <rect width="400" height="240" fill="#060b1e" />
          {/* Glowing node connections */}
          <line x1="100" y1="120" x2="200" y2="70" stroke="rgba(6,182,212,0.3)" strokeWidth="2" />
          <line x1="100" y1="120" x2="200" y2="170" stroke="rgba(6,182,212,0.3)" strokeWidth="2" />
          <line x1="200" y1="70" x2="300" y2="120" stroke="rgba(6,182,212,0.3)" strokeWidth="2" />
          <line x1="200" y1="170" x2="300" y2="120" stroke="rgba(6,182,212,0.3)" strokeWidth="2" />
          
          <circle cx="100" cy="120" r="16" fill="#0b132b" stroke="#06b6d4" strokeWidth="3" />
          <circle cx="200" cy="70" r="16" fill="#0b132b" stroke="#3b82f6" strokeWidth="3" />
          <circle cx="200" cy="170" r="16" fill="#0b132b" stroke="#8b5cf6" strokeWidth="3" />
          <circle cx="300" cy="120" r="16" fill="#0b132b" stroke="#f43f5e" strokeWidth="3" />

          {/* Internal icons details */}
          <circle cx="100" cy="120" r="6" fill="#06b6d4" />
          <circle cx="200" cy="70" r="6" fill="#3b82f6" />
          <circle cx="200" cy="170" r="6" fill="#8b5cf6" />
          <circle cx="300" cy="120" r="6" fill="#f43f5e" />

          {/* Floating particle glows */}
          <circle cx="150" cy="95" r="3" fill="#06b6d4" className="animate-ping" />
          <circle cx="250" cy="145" r="3" fill="#8b5cf6" className="animate-ping" />
        </svg>
      )
    },
    {
      id: 2,
      category: 'Creative & Marketing',
      icon: <Target className="w-5 h-5 text-brand-creative" />,
      title: 'Omnichannel Engagement Hub',
      color: 'from-brand-creative/20 via-brand-accent/10 to-transparent',
      borderColor: 'group-hover:border-brand-creative/30',
      svg: (
        <svg viewBox="0 0 400 240" fill="none" className="w-full h-full">
          <rect width="400" height="240" fill="#060b1e" />
          {/* Dynamic rings */}
          <circle cx="200" cy="120" r="80" stroke="rgba(139,92,246,0.15)" strokeWidth="1.5" />
          <circle cx="200" cy="120" r="50" stroke="rgba(244,63,94,0.15)" strokeWidth="1.5" />
          
          {/* Curved glowing connection path */}
          <path d="M 120 120 A 80 80 0 0 1 280 120" stroke="url(#card-grad-2)" strokeWidth="3" strokeLinecap="round" />
          
          <circle cx="120" cy="120" r="12" fill="#0b132b" stroke="#8b5cf6" strokeWidth="2" />
          <circle cx="280" cy="120" r="12" fill="#0b132b" stroke="#f43f5e" strokeWidth="2" />
          <circle cx="200" cy="70" r="12" fill="#0b132b" stroke="#06b6d4" strokeWidth="2" />

          <defs>
            <linearGradient id="card-grad-2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      id: 3,
      category: 'AI & Analytics',
      icon: <BrainCircuit className="w-5 h-5 text-brand-accent" />,
      title: 'Predictive Growth Engine',
      color: 'from-brand-accent/20 via-brand-secondary/10 to-transparent',
      borderColor: 'group-hover:border-brand-accent/30',
      svg: (
        <svg viewBox="0 0 400 240" fill="none" className="w-full h-full">
          <rect width="400" height="240" fill="#060b1e" />
          
          {/* Bar chart and data trends representation */}
          <rect x="80" y="140" width="28" height="60" rx="4" fill="rgba(244,63,94,0.2)" stroke="#f43f5e" strokeWidth="2" />
          <rect x="136" y="100" width="28" height="100" rx="4" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" strokeWidth="2" />
          <rect x="192" y="60" width="28" height="140" rx="4" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" strokeWidth="2" />
          <rect x="248" y="30" width="28" height="170" rx="4" fill="rgba(139,92,246,0.3)" stroke="#8b5cf6" strokeWidth="2" />
          
          {/* Trend Line overlay */}
          <path d="M 94 130 Q 150 90 206 50 T 262 20" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          
          <circle cx="262" cy="20" r="5" fill="#fff" className="animate-pulse" />
        </svg>
      )
    }
  ]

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
    hidden: { opacity: 0, y: 70, scale: 0.93 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 80, damping: 14, duration: 0.8 }
    }
  }

  return (
    <section id="deployments" className="relative py-6 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-start text-left mb-16"
        >
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
            Featured{' '}
            <span className="bg-gradient-to-r from-brand-secondary via-brand-creative to-brand-accent bg-clip-text text-transparent">
              Deployments
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-lg max-w-2xl">
            Explore case studies from projects where we blended engineering precision with creative marketing strategy.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {deployments.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group relative flex flex-col justify-between rounded-3xl p-5 glass-panel border border-white/5 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              {/* Card visual showcase */}
              <div className="rounded-2xl overflow-hidden border border-white/5 aspect-[5/3] mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/85 to-transparent z-10 pointer-events-none" />
                
                {/* SVG Graphics representation */}
                <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                  {item.svg}
                </div>

                {/* Glowing Overlay border */}
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors duration-300 z-20 pointer-events-none" />
              </div>

              {/* Card Details */}
              <div className="flex flex-col flex-grow items-start text-left z-20 px-1">
                {/* Category Badge */}
                <div className="flex items-center gap-2 mb-3">
                  {item.icon}
                  <span className="font-display font-bold text-xs tracking-wider text-slate-400 uppercase">
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-2xl text-white tracking-tight mb-6 group-hover:text-brand-secondary transition-colors duration-200">
                  {item.title}
                </h3>
              </div>

              {/* View Study Link */}
              <div className="border-t border-white/5 pt-4 px-1 flex items-center justify-between z-20">
                <a
                  href={`#case-${item.id}`}
                  className="font-display font-semibold text-xs tracking-widest uppercase text-slate-400 group-hover:text-white flex items-center gap-1.5 transition-colors duration-200"
                >
                  View Case Study
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </div>

              {/* Hidden backdrop blur glow on hover */}
              <div className={`absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b ${item.color} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none`} />
              
              {/* Subtle neon outline border */}
              <div className={`absolute inset-0 rounded-3xl border border-transparent ${item.borderColor} transition-all duration-300 pointer-events-none`} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
