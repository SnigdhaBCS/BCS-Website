import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Globe, Send, Check, Server, Cloud, Megaphone, ShieldCheck, Cpu, MonitorCheck, FolderCode, Network, Users, Rocket, MessageSquare, HelpCircle } from 'lucide-react'
import Logow from '../assets/logow.png'

// Brand icons defined inline since Lucide-react v1.x does not package brand icons.
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.95 1.96C5.12 19.5 12 19.5 12 19.5s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
)

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setTimeout(() => {
        setSubscribed(false)
        setEmail('')
      }, 4000)
    }
  }

  const services = [
    { name: 'Enterprise Cloud Migration', href: '#services', icon: Cloud },
    { name: 'Creative Digital Marketing & SEO', href: '#services', icon: Megaphone },
    { name: 'Cyber Security Services', href: '#services', icon: ShieldCheck },
    { name: 'AI & Brand Identity Systems', href: '#services', icon: Cpu },
    { name: 'IT Consulting & Strategy', href: '#services', icon: MonitorCheck },
    { name: 'Custom Software Development', href: '#services', icon: FolderCode },
    { name: 'Network Solutions', href: '#services', icon: Network }
  ]

  const quickLinks = [
    { name: 'About Us', href: '#about', icon: Users },
    { name: 'Featured Deployments', href: '#deployments', icon: Rocket },
    { name: 'Client Testimonials', href: '#testimonials', icon: MessageSquare },
    { name: 'Frequently Asked Questions', href: '#faq', icon: HelpCircle },
    { name: 'Get In Touch', href: '#contact', icon: Mail }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  }

  return (
    <footer className="relative pt-24 pb-12 bg-[#02050f] border-t border-white/5 overflow-hidden">
      {/* Background Decorative Grids & Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      {/* Floating Animated Ambient Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Blob 1: Tech Cyan */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[20%] w-[350px] h-[350px] bg-brand-secondary/10 rounded-full blur-[100px]"
        />
        {/* Blob 2: Creative Purple */}
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 50, -30, 0],
            scale: [1, 0.85, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-[5%] right-[10%] w-[400px] h-[400px] bg-brand-creative/8 rounded-full blur-[110px]"
        />
        {/* Blob 3: Primary Blue */}
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 40, -20, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-[-10%] left-[10%] w-[300px] h-[300px] bg-brand-primary/8 rounded-full blur-[90px]"
        />
      </div>

      {/* Top Animated Border Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-secondary/40 to-transparent animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Footer Top Newsletter and Brand Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5 items-center">
          <div className="lg:col-span-5 text-left">
            <h3 className="font-display font-bold text-2xl text-white mb-3">
              Stay ahead in the digital era
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Subscribe to our monthly newsletter for architectural insights, security standards, and tech growth strategies.
            </p>
          </div>
          <div className="lg:col-span-7">
            <form onSubmit={handleSubscribe} className="relative flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <input
                  type="email"
                  placeholder="Enter your professional email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-5 py-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-brand-secondary focus:outline-none text-white text-sm transition-all duration-300 shadow-inner"
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
              <button
                type="submit"
                disabled={subscribed}
                className={`px-7 py-4 rounded-xl font-display font-semibold text-xs uppercase tracking-widest text-white shadow-lg cursor-pointer transition-all duration-300 whitespace-nowrap ${
                  subscribed 
                    ? 'bg-emerald-500 border border-emerald-400/30' 
                    : 'bg-gradient-to-r from-brand-secondary to-brand-creative hover:brightness-110 active:scale-[0.98]'
                }`}
              >
                {subscribed ? (
                  <span className="flex items-center gap-2">
                    Subscribed <Check className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Subscribe <Send className="w-3.5 h-3.5" />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-16 text-left"
        >
          {/* Brand & Identity Column */}
          <motion.div variants={itemVariants} className="lg:col-span-3 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2.5 group">
              <img src={Logow} alt="BrightCrest Solutions Logo" className="h-10 w-auto max-w-[180px] object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
            </a>
            <p className="text-slate-400 text-sm leading-relaxed">
              Powering the next generation of scalable enterprise cloud architectures, premium brand identities, and high-performance digital solutions.
            </p>
            <div className="flex gap-3">
              {[
                { icon: TwitterIcon, url: 'https://twitter.com' },
                { icon: LinkedinIcon, url: 'https://linkedin.com' },
                { icon: GithubIcon, url: 'https://github.com' },
                { icon: FacebookIcon, url: 'https://facebook.com' },
                { icon: InstagramIcon, url: 'https://instagram.com' },
                { icon: YoutubeIcon, url: 'https://youtube.com' },
                // { icon: Globe, url: '#' }
              ].map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-secondary/30 hover:bg-brand-secondary/5 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Services Links Column */}
          <motion.div variants={itemVariants} className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="font-display font-bold text-xs tracking-widest text-slate-500 uppercase">
              Our Services
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-400">
              {services.map((item, index) => {
                const Icon = item.icon
                return (
                  <li key={index}>
                    <a 
                      href={item.href} 
                      className="group flex items-center gap-3.5 hover:text-white transition-all duration-200"
                    >
                      <div className="w-7 h-7 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center shrink-0 group-hover:border-brand-secondary/40 group-hover:bg-brand-secondary/5 transition-all duration-300">
                        <Icon className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-secondary transition-colors" />
                      </div>
                      {item.name}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          {/* Quick Links Column */}
          <motion.div variants={itemVariants} className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="font-display font-bold text-xs tracking-widest text-slate-500 uppercase">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-400">
              {quickLinks.map((item, index) => {
                const Icon = item.icon
                return (
                  <li key={index}>
                    <a 
                      href={item.href} 
                      className="group flex items-center gap-3.5 hover:text-white transition-all duration-200"
                    >
                      <div className="w-7 h-7 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center shrink-0 group-hover:border-brand-creative/40 group-hover:bg-brand-creative/5 transition-all duration-300">
                        <Icon className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-creative transition-colors" />
                      </div>
                      {item.name}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          {/* Contact & Status Hub */}
          <motion.div variants={itemVariants} className="lg:col-span-3 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-bold text-xs tracking-widest text-slate-500 uppercase">
                Corporate Hub
              </h4>
              
              {/* Location Card */}
              <div className="flex gap-3.5 items-start">
                <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-brand-secondary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Office</span>
                  <span className="text-sm font-medium text-slate-300">
                    801, Ganesh Tower,Thane West, Maharashtra
                  </span>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex gap-3.5 items-start">
                <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-brand-creative" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email</span>
                  <a href="mailto:email@brightcrestsolutions.com" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                    email@brightcrestsolutions.com
                  </a>
                </div>
              </div>
            </div>

            {/* Live Infrastructure System Status */}
            {/* <div className="mt-2 p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3.5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-12 h-12 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
              <div className="relative flex items-center justify-center shrink-0">
                <Server className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Cloud Network Status</span>
                <span className="text-xs font-semibold text-emerald-400">All Systems Operational</span>
              </div>
            </div> */}
          </motion.div>
        </motion.div>

        {/* Footer Bottom Meta Section */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} BRIGHTCREST SOLUTIONS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-xs text-slate-500">
            <a href="#" className="hover:text-white transition-colors relative group">
              Privacy Policy
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-secondary transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#" className="hover:text-white transition-colors relative group">
              Terms of Service
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-secondary transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
