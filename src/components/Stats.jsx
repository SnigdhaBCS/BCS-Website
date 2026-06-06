import { motion } from 'framer-motion'

export default function Stats() {
  const stats = [
    { value: '15+', label: 'Years Of Experience', gradient: 'from-brand-secondary to-brand-primary' },
    { value: '100+', label: 'Client Projects', gradient: 'from-brand-primary to-brand-creative' },
    { value: '98%', label: 'client Satisfaction', gradient: 'from-brand-creative to-brand-accent' },
    { value: '24/7', label: 'Dedicated Support', gradient: 'from-brand-accent to-brand-secondary' }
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
    <section className="relative py-8 bg-brand-bg border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Animated Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/0 hover:border-white/5 transition-all duration-300 group"
            >
              <h2 className={`font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300`}>
                {stat.value}
              </h2>
              <p className="mt-3 font-display text-xs sm:text-sm font-semibold tracking-widest text-slate-400 uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic Partner Marquee / Brand labels */}
        <div className="mt-24 text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-display text-[15px] sm:text-xs font-bold tracking-widest text-slate-500 uppercase mb-8"
          >
            Empowering the World's Best
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex overflow-x-hidden group"
          >
            {/* Overlay gradients for fade-off side-scroll */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />
            
            <div className="animate-[marquee_25s_linear_infinite] flex whitespace-nowrap gap-16 text-slate-600 font-display font-extrabold text-xl sm:text-2xl uppercase tracking-[0.25em]">
              <span>Company Name 1</span>
              <span>Company Name 2</span>
              <span>Company Name 3</span>
              <span>Company Name 4</span>
              <span>Company Name 5</span>
              <span>Company Name 6</span>
              <span>Company Name 7</span>
              <span>Company Name 8</span>
              <span>Company Name 9</span>
              <span>Company Name 10</span>
            </div>
          </motion.div>
        </div>

      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
