'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Phone, MapPin } from 'lucide-react'
import ContactForm from './ContactForm'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [mounted, setMounted] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY
      setScrollPosition(scrollY)
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
    } else {
      // Restore scroll position
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      window.scrollTo(0, scrollPosition)
    }
    return () => {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
    }
  }, [isOpen, scrollPosition])

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!mounted) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
            onClick={onClose}
          />
          
          {/* Modal Container */}
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Content */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-2xl border border-gray-600/30 overflow-hidden"
              >
                {/* Header */}
                <div className="relative p-4 border-b border-gray-600/20 bg-gradient-to-r from-gray-900/50 to-gray-800/50">
                  <button
                    onClick={onClose}
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-gray-800/60 hover:bg-gray-700/60 transition-colors border border-gray-600/30"
                    aria-label="Stäng"
                  >
                    <X className="w-4 h-4 text-gray-400 hover:text-white transition-colors" />
                  </button>
                  
                  <div className="text-center pr-10">
                    <div className="inline-flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                        <Mail className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <h2 className="text-lg font-semibold text-white mb-1">
                      Boka gratis rådgivning
                    </h2>
                    <p className="text-gray-400 text-sm">
                      Låt oss diskutera ditt projekt över en kopp kaffe ☕
                    </p>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Contact Info */}
                  <div className="hidden lg:block p-4 bg-gradient-to-br from-green-900/10 to-transparent border-r border-gray-600/20">
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-base font-semibold text-white mb-2">
                          Låt oss snacka webbutveckling!
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          Vi älskar att prata om design, teknik och digital strategi. 
                          Oavsett om du har en klar vision eller bara en känsla av vad du vill ha, 
                          så hjälper vi dig att förverkliga det.
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <a 
                          href="tel:+46709607208"
                          className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-800/30 border border-gray-700/40 hover:bg-gray-800/50 hover:border-green-500/50 transition-all cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Phone className="w-4 h-4 text-green-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">070-9 60 72 08</p>
                            <p className="text-gray-500 text-xs">Ring oss direkt</p>
                          </div>
                        </a>
                        
                        <a 
                          href="mailto:hej@kodco.se"
                          className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-800/30 border border-gray-700/40 hover:bg-gray-800/50 hover:border-green-500/50 transition-all cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Mail className="w-4 h-4 text-green-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">hej@kodco.se</p>
                            <p className="text-gray-500 text-xs">Skicka ett mejl</p>
                          </div>
                        </a>
                        
                        <div className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-800/30 border border-gray-700/40">
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                            <MapPin className="w-4 h-4 text-green-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">Göteborg, Sverige</p>
                            <p className="text-gray-500 text-xs">Vi träffas gärna på plats</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-600/20">
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-green-900/15 border border-green-700/20">
                          <span className="text-green-400 text-sm">⏱️</span>
                          <p className="text-green-300 text-xs">
                            Vi svarar inom 1 arbetsdag och bjuder alltid på kaffet när du besöker oss! ☕
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Contact Form */}
                  <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/20">
                    <ContactForm />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
