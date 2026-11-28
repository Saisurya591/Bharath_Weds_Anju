import { useEffect, useRef } from 'react'
import WelcomeSection from './WelcomeSection'
import FamilySection from './FamilySection'
import MuhurthamSection from './MuhurthamSection'
import PreWeddingSection from './PreWeddingSection'
import VenueSection from './VenueSection'
import NearbyPlaces from './NearbyPlaces'
import Footer from './Footer'
import InvitationParticles from './InvitationParticles'
import CornerDecorations from './CornerDecorations'
import '../styles/invitation.css'

export default function InvitationPage() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const sections = container.querySelectorAll('.section, .footer')

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      sections.forEach((s) => s.classList.add('visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    sections.forEach((s) => observer.observe(s))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="invitation-page" ref={containerRef}>
      <InvitationParticles />
      <CornerDecorations />
      <WelcomeSection />
      <FamilySection />
      <MuhurthamSection />
      <PreWeddingSection />
      <VenueSection />
      <NearbyPlaces />
      <Footer />
    </div>
  )
}
