import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cpu, ShieldCheck, Palette, TrendingUp, Target, Heart, Award, Users } from 'lucide-react'

export default function About() {
  const [activeTab, setActiveTab] = useState('story')

  const pillars = [
    {
      icon: Cpu,
      title: 'Technical Innovation',
      desc: 'Architecting high-performance cloud configurations, scalable Kubernetes clusters, and containerized enterprise services.',
      colorClass: 'text-brand-secondary bg-brand-secondary/10 border-brand-secondary/20',
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Security',
      desc: 'Securing mission-critical data with multi-factor authentication, end-to-end encryption, and rigorous vulnerability assessments.',
      colorClass: 'text-brand-primary bg-brand-primary/10 border-brand-primary/20',
    },
    {
      icon: Palette,
      title: 'Creative Design',
      desc: 'Crafting responsive user interfaces, premium branding identities, and engaging visual layouts tailored to your user base.',
      colorClass: 'text-brand-creative bg-brand-creative/10 border-brand-creative/20',
    },
    {
      icon: TrendingUp,
      title: 'Growth Marketing',
      desc: 'Optimizing search engine visibility, executing paid acquisition funnels, and managing highly-converting retail media strategies.',
      colorClass: 'text-brand-accent bg-brand-accent/10 border-brand-accent/20',
    },
  ]

  const values = [
    {
      icon: Target,
      title: 'Client-Centric Mission',
      desc: 'We map every line of code and creative strategy to measurable commercial growth and user engagement targets.',
    },
    {
      icon: Heart,
      title: 'Absolute Integrity',
      desc: 'Transparency in analytics, software audits, and architectural decisions guides our long-term client relations.',
    },
    {
      icon: Award,
      title: 'Commitment to Quality',
      desc: 'We follow uncompromising engineering standards, robust automated testing, and premium aesthetic values.',
    },
    {
      icon: Users,
      title: 'Empowered Collaboration',
      desc: 'Our cross-functional teams of engineers and creative strategists work in tandem to eliminate standard development silos.',
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 85, damping: 15, duration: 0.7 }
    }
  }

  return (
    <section id="about" className="relative min-h-screen flex flex-col justify-center py-17 bg-brand-bg border-t border-white/5 overflow-hidden">
      {/* Background SVG Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-brand-creative/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Navigation Tabs to toggle between Story/Pillars and Core Values */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <button
              onClick={() => setActiveTab('story')}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeTab === 'story'
                  ? 'bg-gradient-to-r from-brand-secondary to-brand-creative text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Our Story & Pillars
            </button>
            <button
              onClick={() => setActiveTab('values')}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeTab === 'values'
                  ? 'bg-gradient-to-r from-brand-creative to-brand-accent text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Core Values
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'story' ? (
            <motion.div
              key="story-tab"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              exit="hidden"
              className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
            >
              {/* Left Column: Narrative/Story */}
              <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col items-start text-left gap-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-creative/10 border border-brand-creative/20">
                  <span className="text-xs font-semibold tracking-wider text-brand-creative uppercase">
                    Our Story
                  </span>
                </div>
                
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
                  Who We{' '}
                  <span className="bg-gradient-to-r from-brand-secondary via-brand-creative to-brand-accent bg-clip-text text-transparent">
                    Are
                  </span>
                </h2>

                <p className="text-slate-300 text-base leading-relaxed mt-2">
                  BrightCrest Solutions was founded by a team of engineers and designers determined to redefine enterprise digital transformation. We believe that technology should be robust and scalable, but also beautiful and intuitive.
                </p>
                
                <p className="text-slate-400 text-sm leading-relaxed">
                  Today, we serve as dedicated technical and creative partners. By combining cutting-edge cloud system architecture, rigorous cybersecurity protocols, bespoke frontend design, and aggressive SEO growth funnels, we provide unified digital execution.
                </p>

                <a
                  href="#contact"
                  className="mt-4 px-6 py-3 rounded-xl font-bold text-xs text-white uppercase tracking-widest bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-creative hover:brightness-110 active:scale-[0.98] transition-all shadow-lg"
                >
                  Partner With Us
                </a>
              </motion.div>

              {/* Right Column: Pillars Grid */}
              <motion.div variants={containerVariants} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pillars.map((pillar, idx) => {
                  const Icon = pillar.icon
                  return (
                    <motion.div 
                      key={idx}
                      variants={itemVariants}
                      className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col items-start text-left gap-4 relative overflow-hidden group"
                    >
                      <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:bg-brand-primary/10 transition-all duration-300" />
                      
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${pillar.colorClass}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      
                      <h3 className="font-display font-bold text-base text-white">
                        {pillar.title}
                      </h3>
                      
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {pillar.desc}
                      </p>
                    </motion.div>
                  )
                })}
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="values-tab"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              exit="hidden"
              className="flex flex-col items-center gap-12"
            >
              {/* Header Info */}
              <motion.div variants={itemVariants} className="text-center max-w-2xl mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 mb-4">
                  <span className="text-xs font-semibold tracking-wider text-brand-accent uppercase">
                    Our Philosophy
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
                  Guided By Our{' '}
                  <span className="bg-gradient-to-r from-brand-accent via-brand-secondary to-brand-creative bg-clip-text text-transparent">
                    Principles
                  </span>
                </h2>
                <p className="text-slate-400 mt-4 text-base">
                  We hold ourselves to strict standards to ensure the solutions we deploy bring lasting value and unparalleled performance.
                </p>
              </motion.div>

              {/* Values Grid */}
              <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
                {values.map((val, idx) => {
                  const Icon = val.icon
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className="group relative rounded-3xl p-6 glass-panel border border-white/5 flex flex-col items-start text-left gap-4 hover:shadow-2xl transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-brand-accent/30 group-hover:bg-brand-accent/10 text-brand-accent transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-white">
                        {val.title}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {val.desc}
                      </p>

                      {/* Glowing Overlay border */}
                      <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-brand-accent/10 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none" />
                      <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-brand-accent/30 transition-all duration-300 pointer-events-none" />
                    </motion.div>
                  )
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}
