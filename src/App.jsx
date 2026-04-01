import { useEffect } from 'react'
import Navbar      from '@/components/Navbar'
import Hero        from '@/components/Hero'
import Services    from '@/components/Services'
import WhyAgera    from '@/components/WhyAgera'
import Testimonials from '@/components/Testimonials'
import CtaSection  from '@/components/CtaSection'
import Contact     from '@/components/Contact'
import Footer      from '@/components/Footer'

export default function App() {
  useEffect(() => {
    document.body.style.backgroundColor = '#f8fafc'
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <div style={{ background: '#f8fafc' }} className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <WhyAgera />
      <Testimonials />
      <CtaSection />
      <Contact />
      <Footer />
    </div>
  )
}
