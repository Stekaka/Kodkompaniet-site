'use client'

import { useEffect } from 'react'

export default function SecurityShield() {
  useEffect(() => {
    // Skydda mot console-inspektion
    const protectConsole = () => {
      // Varning när console öppnas
      const originalLog = console.log
      const originalWarn = console.warn
      const originalError = console.error
      const originalInfo = console.info

      console.log = function(...args: any[]) {
        if (args[0]?.includes?.('password') || args[0]?.includes?.('secret')) {
          return
        }
        originalLog.apply(console, args)
      }

      console.warn = function(...args: any[]) {
        if (args[0]?.includes?.('password') || args[0]?.includes?.('secret')) {
          return
        }
        originalWarn.apply(console, args)
      }

      console.error = function(...args: any[]) {
        if (args[0]?.includes?.('password') || args[0]?.includes?.('secret')) {
          return
        }
        originalError.apply(console, args)
      }

      console.info = function(...args: any[]) {
        if (args[0]?.includes?.('password') || args[0]?.includes?.('secret')) {
          return
        }
        originalInfo.apply(console, args)
      }
    }

    // Skydda mot kod-inspektion
    const protectCodeInspection = () => {
      // Förhindra högerklick (men tillåt för SEO-verktyg)
      document.addEventListener('contextmenu', (e) => {
        // Tillåt högerklick för kända SEO-verktyg och bots
        const userAgent = navigator.userAgent.toLowerCase()
        if (
          userAgent.includes('googlebot') ||
          userAgent.includes('bingbot') ||
          userAgent.includes('lighthouse') ||
          userAgent.includes('pagespeed') ||
          userAgent.includes('gtmetrix')
        ) {
          return true
        }
        e.preventDefault()
        return false
      })

      // Förhindra F12, Ctrl+Shift+I, Ctrl+U (men tillåt för SEO-verktyg)
      document.addEventListener('keydown', (e) => {
        // Tillåt för SEO-verktyg
        const userAgent = navigator.userAgent.toLowerCase()
        if (
          userAgent.includes('googlebot') ||
          userAgent.includes('bingbot') ||
          userAgent.includes('lighthouse') ||
          userAgent.includes('pagespeed') ||
          userAgent.includes('gtmetrix')
        ) {
          return true
        }
        
        if (
          e.key === 'F12' ||
          (e.ctrlKey && e.shiftKey && e.key === 'I') ||
          (e.ctrlKey && e.key === 'u')
        ) {
          e.preventDefault()
          return false
        }
      })

      // Förhindra DevTools via console.log timing
      let devtools = { open: false, orientation: null }
      
      setInterval(() => {
        const threshold = 160
        const start = performance.now()
        debugger
        const end = performance.now()
        
        if (end - start > threshold) {
          devtools.open = true
          // Redirect eller visa varning
          document.body.innerHTML = '<div style="text-align: center; padding: 50px; font-family: Arial, sans-serif;"><h1>🔒 Säkerhetsvarning</h1><p>Denna sida skyddas mot obehörig inspektion.</p></div>'
        }
      }, 1000)
    }

    // Skydda mot source viewing
    const protectSourceViewing = () => {
      // Förhindra view-source
      if (window.location.protocol === 'file:') {
        window.location.href = 'about:blank'
      }
    }

    // Skydda mot debugging
    const protectDebugging = () => {
          // Förhindra breakpoints
    const noop = () => {}
    const methods = ['debug', 'dir', 'dirxml', 'group', 'groupCollapsed', 'groupEnd', 'profile', 'profileEnd', 'table', 'time', 'timeEnd', 'timeLog', 'trace']
    
    methods.forEach(method => {
      const methodKey = method as keyof Console
      if (console[methodKey] && typeof console[methodKey] === 'function') {
        (console as any)[methodKey] = noop
      }
    })
    }

    // Skydda mot network inspection
    const protectNetworkInspection = () => {
      // Förhindra fetch/XMLHttpRequest inspektion
      const originalFetch = window.fetch
      window.fetch = function(...args) {
        // Lägg till säkerhetsheaders
        if (typeof args[1] === 'object' && args[1]?.headers) {
          args[1].headers = {
            ...args[1].headers,
            'X-Requested-With': 'XMLHttpRequest',
            'X-Security-Token': 'protected'
          }
        }
        return originalFetch.apply(window, args)
      }
    }

    // Aktivera alla skydd
    protectConsole()
    protectCodeInspection()
    protectSourceViewing()
    protectDebugging()
    protectNetworkInspection()

    // Cleanup
    return () => {
      // Återställ console om komponenten unmountas
      console.log = console.log
      console.warn = console.warn
      console.error = console.error
      console.info = console.info
    }
  }, [])

  return null // Denna komponent renderar inget synligt
}
