import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

export default function FAQ() {
  const [expandedId, setExpandedId] = useState(null)

  const faqs = [
    {
      id: 1,
      q: 'How do you handle data privacy?',
      a: 'We employ military-grade encryption and redundancy metrics across our infrastructures, as database security is audited quarterly by external third-party security firms.'
    },
    {
      id: 2,
      q: 'What industries do you specialize in?',
      a: 'We are sector-agnostic, with extensive case work in aerospace, finance, cybersecurity, digital e-commerce, tech startups, and retail media systems.'
    },
    {
      id: 3,
      q: 'Can you integrate with legacy software?',
      a: 'Yes, our custom API wrappers allow us to build modern web adapters around legacy software frameworks, preventing disruption to your daily transaction environments.'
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 85, damping: 15, duration: 0.7 }
    }
  }

  return (
    <section id="faq" className="relative py-8 bg-brand-bg">
      <div className="max-w-full mx-full px-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-justify mb-16"
        >
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Common{' '}
            <span className="bg-gradient-to-r from-brand-secondary via-brand-creative to-brand-accent bg-clip-text text-transparent">
              Queries
            </span>
          </h2>
        </motion.div>

        {/* FAQ list */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="flex flex-col border-t border-white/10 text-left"
        >
          {faqs.map((faq) => {
            const isOpen = expandedId === faq.id
            return (
              <motion.div
                variants={itemVariants}
                key={faq.id}
                className="border-b border-white/10"
              >
                {/* Question trigger button */}
                <button
                  onClick={() => setExpandedId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="font-display font-bold text-lg sm:text-xl text-slate-200 group-hover:text-white transition-colors duration-200">
                    {faq.q}
                  </span>
                  <div className="p-1 rounded-lg bg-white/5 border border-white/5 group-hover:border-white/10 text-slate-400 group-hover:text-white transition-colors duration-200">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Answer content box */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.p
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 8, opacity: 0 }}
                        transition={{ duration: 0.3, delay: 0.05 }}
                        className="pb-6 text-slate-400 text-base leading-relaxed"
                      >
                        {faq.a}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
