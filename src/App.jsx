import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import FeaturedDeployments from './components/FeaturedDeployments'
import Services from './components/Services'
import FAQ from './components/FAQ'
import About from './components/About'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import ServiceDetail from './components/ServiceDetail'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home') // 'home' or 'service-details'
  const [selectedService, setSelectedService] = useState(null)

  // Intercept anchor clicks to handle navigation from service details back to home sections
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a')
      if (target) {
        const href = target.getAttribute('href')
        if (href && href.startsWith('#')) {
          const id = href.substring(1)
          
          if (currentPage !== 'home') {
            setCurrentPage('home')
            setSelectedService(null)
          }

          setTimeout(() => {
            if (id) {
              const element = document.getElementById(id)
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
              }
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }, 100)
        }
      }
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [currentPage])

  const handleSelectService = (service) => {
    setSelectedService(service)
    setCurrentPage('service-details')
    window.scrollTo(0, 0)
  }

  const handleGoBack = () => {
    setCurrentPage('home')
    setSelectedService(null)
    // Scroll back to the services section trigger
    setTimeout(() => {
      const element = document.getElementById('services')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  return (
    <div className="relative min-h-screen bg-brand-bg text-slate-100 selection:bg-brand-secondary/30 selection:text-white flex flex-col justify-between">
      {/* Background radial atmosphere */}
      <div className="fixed inset-0 -z-50 bg-[#040815]" /> 
      
      {/* Navigation Header */}
      <Header />

      {/* Main Content Areas */}
      <div className="flex-grow">
        {currentPage === 'home' ? (
          <main>
            <Hero />
            <Stats />
            <Services onSelectService={handleSelectService} />
            <FeaturedDeployments />
            <Testimonials />
            <FAQ />
            <About />
            <ContactForm />
          </main>
        ) : (
          <ServiceDetail service={selectedService} onBack={handleGoBack} />
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
