'use client'

import { useEffect } from 'react'

export default function SEOOptimizedSecurity() {
  useEffect(() => {
    // Kontrollera om det är en SEO-bot eller verktyg
    const isSEOBot = () => {
      const userAgent = navigator.userAgent.toLowerCase()
      return (
        userAgent.includes('googlebot') ||
        userAgent.includes('bingbot') ||
        userAgent.includes('slurp') ||
        userAgent.includes('duckduckbot') ||
        userAgent.includes('baiduspider') ||
        userAgent.includes('yandexbot') ||
        userAgent.includes('lighthouse') ||
        userAgent.includes('pagespeed') ||
        userAgent.includes('gtmetrix') ||
        userAgent.includes('semrushbot') ||
        userAgent.includes('ahrefsbot') ||
        userAgent.includes('mj12bot')
      )
    }

    // Kontrollera om det är utvecklingsläge
    const isDevelopment = process.env.NODE_ENV === 'development'

    // Implementera säkerhet endast för vanliga användare
    if (!isSEOBot() && !isDevelopment) {
      // Mjuk säkerhet som inte påverkar SEO
      const softSecurity = () => {
        // Varna användare istället för att blockera helt
        const warnUser = () => {
          console.warn('🔒 Denna sida är skyddad. Använd officiella kanaler för kontakt.')
        }

        // Lägg till subtila skydd
        let devToolsWarning = false
        
        // Förenklad kontroll utan debugger (förhindrar problem)
        const checkDevTools = () => {
          // Enkel kontroll utan debugger för att undvika problem
          const widthThreshold = window.outerWidth - window.innerWidth > 160
          const heightThreshold = window.outerHeight - window.innerHeight > 160
          
          if ((widthThreshold || heightThreshold) && !devToolsWarning) {
            devToolsWarning = true
            warnUser()
          }
        }

        // Kör kontroll med intervall (mindre ofta)
        const interval = setInterval(checkDevTools, 5000)

        // Cleanup
        return () => {
          clearInterval(interval)
        }
      }

      // Starta mjuk säkerhet
      const cleanup = softSecurity()

      // Cleanup vid unmount
      return cleanup
    }

    // För SEO-bots och utveckling: ingen säkerhet alls
    return () => {}
  }, [])

  return null
}
