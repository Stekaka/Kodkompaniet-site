'use client'

import { useState } from 'react'
import RocketCaptcha from './RocketCaptcha'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  })
  const [verified, setVerified] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    
    try {
      const formData = {
        name: form.name,
        email: form.email,
        company: form.company,
        phone: form.phone,
        message: form.message,
      }
      
      console.log('Sending form data:', formData)
      
      // Skicka formuläret via API route (fungerar på Vercel)
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      console.log('Response status:', response.status)
      const result = await response.json()
      console.log('Response result:', result)

      if (!response.ok) {
        throw new Error(result.error || 'Kunde inte skicka email')
      }

      console.log('Email sent successfully:', result)
      setStatus('sent')
      setForm({ name: '', company: '', email: '', phone: '', message: '' })
      setVerified(false)
    } catch (error: any) {
      console.error('Email error:', error)
      setStatus('error')
    }
  }

  return (
    <div className="w-full p-3">
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Kompakt header */}
        <div className="text-center mb-3">
          <p className="text-gray-400 text-xs">Fyll i formuläret nedan</p>
        </div>

        {/* Input fields - kompakt layout */}
        <div className="space-y-2.5">
          {/* Namn och Företag på samma rad */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              name="name"
              required
              placeholder="Namn *"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800/40 border border-gray-600/30 rounded-lg text-white placeholder:text-gray-400 focus:border-green-400 focus:ring-1 focus:ring-green-400/30 transition-all duration-200 outline-none text-sm"
            />
            <input
              type="text"
              name="company"
              placeholder="Företag"
              autoComplete="organization"
              value={form.company}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800/40 border border-gray-600/30 rounded-lg text-white placeholder:text-gray-400 focus:border-green-400 focus:ring-1 focus:ring-green-400/30 transition-all duration-200 outline-none text-sm"
            />
          </div>

          {/* Email och Telefon på samma rad */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="email"
              name="email"
              required
              placeholder="E-post *"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800/40 border border-gray-600/30 rounded-lg text-white placeholder:text-gray-400 focus:border-green-400 focus:ring-1 focus:ring-green-400/30 transition-all duration-200 outline-none text-sm"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Telefon"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800/40 border border-gray-600/30 rounded-lg text-white placeholder:text-gray-400 focus:border-green-400 focus:ring-1 focus:ring-green-400/30 transition-all duration-200 outline-none text-sm"
            />
          </div>

          {/* Meddelande */}
          <textarea
            name="message"
            required
            placeholder="Berätta om ditt projekt... *"
            rows={3}
            value={form.message}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-800/40 border border-gray-600/30 rounded-lg text-white placeholder:text-gray-400 focus:border-green-400 focus:ring-1 focus:ring-green-400/30 transition-all duration-200 outline-none resize-none text-sm"
          />
        </div>

        {/* Captcha */}
        <div className="pt-1">
          <RocketCaptcha onVerify={() => setVerified(true)} />
        </div>
        
        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === 'sending' || !verified}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          {status === 'sending' ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Skickar...</span>
            </div>
          ) : (
            'Skicka meddelande'
          )}
        </button>

        {/* Status Messages */}
        {status === 'sent' && (
          <div className="p-3 bg-green-900/20 border border-green-700/30 rounded-lg text-center">
            <p className="text-green-400 font-medium text-sm mb-1">🎉 Tack för ditt meddelande!</p>
            <p className="text-green-300 text-xs">Vi hör av oss inom 24 timmar</p>
          </div>
        )}
        {status === 'error' && (
          <div className="p-3 bg-red-900/20 border border-red-700/30 rounded-lg text-center">
            <p className="text-red-400 font-medium text-sm mb-1">❌ Något gick fel</p>
            <p className="text-red-300 text-xs">Försök igen eller ring oss direkt</p>
          </div>
        )}
        
        {/* Footer */}
        <div className="text-center pt-2 border-t border-gray-600/20">
          <p className="text-gray-500 text-xs">
            Genom att skicka formuläret godkänner du vår hantering av personuppgifter.
          </p>
        </div>
      </form>
    </div>
  )
}