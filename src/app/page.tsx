'use client'

import { useEffect, Suspense, lazy, useState } from 'react'
import { usePathname } from 'next/navigation'
import SpacePortalSectionHero from '@/components/SpacePortalSectionHero'
import HamburgerMenu from '@/components/HamburgerMenu'
import LoadingSpinner from '@/components/LoadingSpinner'
import ContactModal from '@/components/ContactModal'
import ContactFooter from '@/components/ContactFooter'
import ErrorBoundary from '@/components/ErrorBoundary'

// Lazy load non-critical components med error handling
const PricingSection = lazy(() => import('@/components/PricingSection').catch(() => ({ default: () => <div className="p-8 text-center text-gray-400">Laddar priser...</div> })))
const ProcessSection = lazy(() => import('@/components/ProcessSection').catch(() => ({ default: () => <div className="p-8 text-center text-gray-400">Laddar process...</div> })))
const ContactSection = lazy(() => import('@/components/ContactSection').catch(() => ({ default: () => <div className="p-8 text-center text-gray-400">Laddar kontakt...</div> })))
const PortfolioSection = lazy(() => import('@/components/PortfolioSection').catch(() => ({ default: () => <div className="p-8 text-center text-gray-400">Laddar portfolio...</div> })))

export default function Home() {
  const pathname = usePathname()
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <ErrorBoundary>
      <div className="relative">
        <HamburgerMenu />
        <div className="relative z-10">
          <SpacePortalSectionHero onOpenContact={() => setIsContactModalOpen(true)} />
          <Suspense fallback={<LoadingSpinner />}>
            <ProcessSection />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <PricingSection onOpenContact={() => setIsContactModalOpen(true)} />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <ContactSection onOpenContact={() => setIsContactModalOpen(true)} />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <PortfolioSection />
          </Suspense>
          
          {/* Contact Footer */}
          <ContactFooter onOpenContact={() => setIsContactModalOpen(true)} />
        </div>
        
        {/* Contact Modal */}
        <ContactModal 
          isOpen={isContactModalOpen} 
          onClose={() => setIsContactModalOpen(false)} 
        />
      </div>
    </ErrorBoundary>
  )
}