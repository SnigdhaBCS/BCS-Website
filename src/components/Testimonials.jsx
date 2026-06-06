import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Snigdha Kubal',
      role: 'Development',
      quote: "The custom software development was sp goood.",
      stars: 5,
      initials: 'JM',
      color: 'from-brand-secondary/20 via-brand-accent/10 to-transparent',
      borderColor: 'group-hover:border-brand-secondary/30',
      textColor: 'text-brand-secondary'
    },
    {
      id: 2,
      name: 'Altaf',
      role: 'VP of Marketing, Innovate Retail',
      quote: "Working with the BCS team was a game changer. They delivered a fast, gorgeous web application and implemented SEO funnel strategies that boosted our organic conversion rates by over 140% in under three months.",
      stars: 5,
      initials: 'SJ',
      color: 'from-brand-creative/20 via-brand-accent/10 to-transparent',
      borderColor: 'group-hover:border-brand-creative/30',
      textColor: 'text-brand-creative'
    },
    {
      id: 3,
      name: 'Karan',
      role: 'Director of Security, Apex FinTech',
      quote: "Security and scale are paramount for our financial operations. BrightCrest delivered on both fronts, hardening our cloud configurations and building out robust containerized services that run flawlessly.",
      stars: 5,
      initials: 'DV',
      color: 'from-brand-accent/20 via-brand-secondary/10 to-transparent',
      borderColor: 'group-hover:border-brand-accent/30',
      textColor: 'text-brand-accent'
    },
    {
      id: 4,
      name: 'Ranbir Kapoor',
      role: 'Founder, Aurelia E-Commerce',
      quote: "The visual design they crafted was absolutely breathtaking. We regularly receive compliments from our users on how modern, fast, and intuitive our store interface is. Highly recommended team!",
      stars: 5,
      initials: 'ER',
      color: 'from-brand-primary/20 via-brand-creative/10 to-transparent',
      borderColor: 'group-hover:border-brand-primary/30',
      textColor: 'text-brand-primary'
    },
    {
      id: 5,
      name: 'Alia Bhatt',
      role: 'Operations Lead, Vanguard Logistics',
      quote: "Their custom API integration wrappers saved us months of complex engineering. BCS bridged our legacy logistics database with our new web portals seamlessly without a single minute of downtime.",
      stars: 4,
      initials: 'JM',
      color: 'from-brand-secondary/20 via-brand-accent/10 to-transparent',
      borderColor: 'group-hover:border-brand-secondary/30',
      textColor: 'text-brand-secondary'
    },
    {
      id: 6,
      name: 'Human',
      role: 'Development',
      quote: "The custom software development was sp goood.",
      stars: 5,
      initials: 'JM',
      color: 'from-brand-secondary/20 via-brand-accent/10 to-transparent',
      borderColor: 'group-hover:border-brand-secondary/30',
      textColor: 'text-brand-secondary'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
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
    <section id="testimonials" className="relative py-20 bg-brand-bg overflow-hidden">
      {/* Background radial highlights */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-brand-creative/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-start text-left mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 mb-4">
            <span className="text-xs font-semibold tracking-wider text-brand-secondary uppercase">
              Testimonials
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
            What Clients{' '}
            <span className="bg-gradient-to-r from-brand-secondary via-brand-creative to-brand-accent bg-clip-text text-transparent">
              Say
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-lg max-w-2xl">
            Read feedback from business owners and engineering leaders who have scaled their operations with BrightCrest Solutions.
          </p>
        </motion.div>

        {/* Grid of Testimonials */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group relative flex flex-col justify-between rounded-3xl p-8 glass-panel border border-white/5 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              {/* Top Quote & Stars Row */}
              <div className="flex items-center justify-between mb-6">
                <Quote className={`w-8 h-8 opacity-20 ${item.textColor}`} />
                <div className="flex items-center gap-1">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
                  ))}
                </div>
              </div>

              {/* Quote Content */}
              <blockquote className="text-slate-300 text-sm leading-relaxed text-left mb-8 flex-grow italic">
                "{item.quote}"
              </blockquote>

              {/* User Bio */}
              <div className="flex items-center gap-4 border-t border-white/5 pt-6 text-left">
                {/* Avatar Initials Bubble */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs tracking-wider text-white bg-gradient-to-br ${item.color}`}>
                  {item.initials}
                </div>
                
                <div className="flex flex-col">
                  <cite className="not-italic font-display font-bold text-sm text-white">
                    {item.name}
                  </cite>
                  <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase mt-0.5">
                    {item.role}
                  </span>
                </div>
              </div>

              {/* Glowing Overlay border */}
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
