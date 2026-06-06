import { motion } from 'framer-motion'
import { Cloud, Megaphone, ShieldCheck, Cpu, MonitorCheck, FolderCode, Network, ArrowRight } from 'lucide-react'

export default function Services({ onSelectService }) {
  const services = [
    {
      id: 0,
      title: 'Enterprise Cloud Migration',
      icon: <Cloud className="w-6 h-6" />,
      desc: 'Seamlessly shift your database and application operations into distributed multi-cloud architectures. We architect highly scalable networks with near-zero transition latency and automated recovery procedures.',
      color: 'text-brand-secondary',
      bgColor: 'bg-brand-secondary/10',
      borderColor: 'border-brand-secondary/20',
      hoverBorderColor: 'group-hover:border-brand-secondary/40',
      hoverBgColor: 'group-hover:bg-brand-secondary/5',
      borderGlow: 'rgba(0,180,216,0.15)',
      features: [
        'Multi-cloud Strategy & Hybrid cloud configurations',
        'Database migration with near-zero application downtime',
        'Automated disaster recovery pipelines and failovers',
        'Cost optimization analysis and cloud spend monitoring'
      ]
    },
    {
      id: 1,
      title: 'Creative Digital Marketing & SEO',
      icon: <Megaphone className="w-6 h-6" />,
      desc: 'Gain digital dominance through targeted growth strategies, optimization pipelines, and creative branding assets. We align your product marketing messaging to drive consistent conversions and compound organic search metrics.',
      color: 'text-brand-creative',
      bgColor: 'bg-brand-creative/10',
      borderColor: 'border-brand-creative/20',
      hoverBorderColor: 'group-hover:border-brand-creative/40',
      hoverBgColor: 'group-hover:bg-brand-creative/5',
      borderGlow: 'rgba(126,217,87,0.15)',
      features: [
        'Search engine optimization auditing & technical SEO integration',
        'Content growth pipelines and organic search compounding',
        'Targeted social and paid acquisition campaigns',
        'Creative branding asset generation & marketing guides'
      ]
    },
    {
      id: 2,
      title: 'Cyber Security Services',
      icon: <ShieldCheck className="w-6 h-6" />,
      desc: 'Enforce perimeter-less network security configurations across enterprise directories. We implement automated threat detection, multi-factor credential validations, and robust end-to-end data encryption protocols.',
      color: 'text-brand-primary',
      bgColor: 'bg-brand-primary/10',
      borderColor: 'border-brand-primary/20',
      hoverBorderColor: 'group-hover:border-brand-primary/40',
      hoverBgColor: 'group-hover:bg-brand-primary/5',
      borderGlow: 'rgba(43,90,143,0.15)',
      features: [
        'Zero-trust network architecture implementation',
        'Automated threat hunting & real-time monitoring hubs',
        'Multi-factor credential validation and directory securing',
        'Quarterly compliance auditing and custom vulnerability tests'
      ]
    },
    {
      id: 3,
      title: 'AI & Brand Identity Systems',
      icon: <Cpu className="w-6 h-6" />,
      desc: 'Integrate artificial intelligence agents into your workflows and combine them with outstanding modern branding styles. From logo systems and visual guides to custom neural networks, we build systems that make a lasting statement.',
      color: 'text-brand-accent',
      bgColor: 'bg-brand-accent/10',
      borderColor: 'border-brand-accent/20',
      hoverBorderColor: 'group-hover:border-brand-accent/40',
      hoverBgColor: 'group-hover:bg-brand-accent/5',
      borderGlow: 'rgba(34,197,94,0.15)',
      features: [
        'Custom workflow AI agents and neural integration',
        'Aesthetic brand design guides & logo kits',
        'Natural Language Processing (NLP) integration pipelines',
        'Scalable cognitive model deployments for retail and enterprise'
      ]
    },
    {
      id: 4,
      title: 'IT Consulting & Strategy',
      icon: <MonitorCheck className="w-6 h-6" />,
      desc: 'Formulate comprehensive IT strategies to align your software architecture with commercial targets. We provide technology assessments, system integration roadmaps, and software governance guidelines to drive scale.',
      color: 'text-brand-primary',
      bgColor: 'bg-brand-primary/10',
      borderColor: 'border-brand-primary/20',
      hoverBorderColor: 'group-hover:border-brand-primary/40',
      hoverBgColor: 'group-hover:bg-brand-primary/5',
      borderGlow: 'rgba(43,90,143,0.15)',
      features: [
        'Software infrastructure assessment and planning',
        'IT governance, security compliance & standard roadmaps',
        'Vendor analysis & detailed tech stack rationalization',
        'Scalable roadmap formulations for startups and enterprise'
      ]
    },
    {
      id: 5,
      title: 'Custom Software Development',
      icon: <FolderCode className="w-6 h-6" />,
      desc: 'Engineered custom applications built from scratch with premium performance metrics. We create high-converting e-commerce web applications, robust CRM systems, and unified APIs designed for reliability.',
      color: 'text-brand-creative',
      bgColor: 'bg-brand-creative/10',
      borderColor: 'border-brand-creative/20',
      hoverBorderColor: 'group-hover:border-brand-creative/40',
      hoverBgColor: 'group-hover:bg-brand-creative/5',
      borderGlow: 'rgba(126,217,87,0.15)',
      features: [
        'Full-stack custom web & mobile application architecture',
        'Robust REST/GraphQL API development & integration wrappers',
        'Performant databases and low-latency client applications',
        'Comprehensive automated testing suite & continuous deployment'
      ]
    },
    {
      id: 6,
      title: 'Network Solutions',
      icon: <Network className="w-6 h-6" />,
      desc: 'Build secure, redundant, and high-performance communication pipelines for enterprise workloads. We implement custom software-defined networks, low-latency site-to-site bridges, and structured setups.',
      color: 'text-brand-secondary',
      bgColor: 'bg-brand-secondary/10',
      borderColor: 'border-brand-secondary/20',
      hoverBorderColor: 'group-hover:border-brand-secondary/40',
      hoverBgColor: 'group-hover:bg-brand-secondary/5',
      borderGlow: 'rgba(0,180,216,0.15)',
      features: [
        'Software-defined networking (SDN) installations',
        'Site-to-site VPN encryption & low-latency bridges',
        'Highly redundant router, switch, and load balancer setups',
        'Bandwidth distribution auditing and automated latency reduction'
      ]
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
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 14,
        duration: 0.8
      }
    }
  }

  return (
    <section id="services" className="relative py-20 bg-brand-bg border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Header Title */}
        <div className="text-justify mb-16">
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Services We{' '}
            <span className="bg-gradient-to-r from-brand-secondary via-brand-creative to-brand-accent bg-clip-text text-transparent">
              Provide
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-lg">
            We deliver engineered, data-driven solutions combined with artistic creative strategy.
          </p>
        </div>

        {/* Responsive Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="group relative flex flex-col justify-between rounded-3xl p-8 glass-panel border border-white/5 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div>
                {/* Circle Icon Container */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-6 transition-all duration-300 ${service.color} ${service.bgColor} ${service.borderColor} ${service.hoverBorderColor} ${service.hoverBgColor}`}>
                  {service.icon}
                </div>

                {/* Service Title */}
                <h3 className="font-display font-bold text-2xl text-white tracking-tight mb-4 group-hover:text-brand-secondary transition-colors duration-200 text-left">
                  {service.title}
                </h3>

                {/* Clamped Description (Strictly 2 lines of info) */}
                <p className="text-slate-400 text-sm leading-relaxed mb-8 text-left line-clamp-2 min-h-[2.5rem]">
                  {service.desc}
                </p>
              </div>

              {/* Learn More Redirection Button */}
              <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                <button
                  onClick={() => onSelectService(service)}
                  className="font-display font-semibold text-xs tracking-widest uppercase text-slate-400 group-hover:text-white flex items-center gap-1.5 transition-colors duration-200 cursor-pointer"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>

              {/* Glow effect matching theme */}
              <div 
                style={{ boxShadow: `0 4px 30px ${service.borderGlow}` }}
                className="absolute inset-0 rounded-3xl border border-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
