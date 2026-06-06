import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

export default function ServiceDetail({ service, onBack }) {
  if (!service) return null

  return (
    <main className="max-w-7xl mx-auto px-6 py-28 w-full flex-grow text-left">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40 }}
        transition={{ type: 'spring', stiffness: 90, damping: 15, duration: 0.8 }}
      >
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer mb-12 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </button>

        {/* Service Detailed Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
          <div className={`w-16 h-16 rounded-3xl flex items-center justify-center border shrink-0 ${service.color} ${service.bgColor} ${service.borderColor}`}>
            {service.icon}
          </div>
          <div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight mb-2">
              {service.title}
            </h1>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
              BrightCrest Solutions Core Offerings
            </span>
          </div>
        </div>

        {/* Detailed Description */}
        <p className="text-slate-300 text-lg leading-relaxed mb-12">
          {service.desc}
        </p>

        {/* Core Features & Deliverables List */}
        <div className="mb-12">
          <h3 className="font-display font-bold text-xl text-white mb-6">
            Key Technical Features & Deliverables
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-xs`}>
                  ✓
                </div>
                <span className="text-sm text-slate-300 leading-normal">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Call to Action Box */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0b132b]/40 to-transparent border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-1">
              Ready to implement {service.title}?
            </h4>
            <p className="text-slate-400 text-sm">
              Consult with our solutions architects to build a customized plan for your architecture.
            </p>
          </div>
          <a
            href="#contact"
            onClick={onBack}
            className="px-6 py-3.5 rounded-xl font-bold text-xs text-white uppercase tracking-widest bg-gradient-to-r from-brand-secondary to-brand-creative hover:brightness-110 active:scale-[0.98] transition-all shadow-lg text-center whitespace-nowrap"
          >
            Consult An Architect
          </a>
        </div>
      </motion.div>
    </main>
  )
}
