'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumbs() {
  const pathname = usePathname()
  
  // Skapa breadcrumbs baserat på hash-fragment
  const getBreadcrumbs = () => {
    const breadcrumbs = [
      { name: 'Start', href: '/', current: pathname === '/' }
    ]
    
    // Lägg till sektioner baserat på hash
    if (pathname.includes('#process')) {
      breadcrumbs.push({ name: 'Process', href: '#process', current: true })
    } else if (pathname.includes('#pricing')) {
      breadcrumbs.push({ name: 'Priser', href: '#pricing', current: true })
    } else if (pathname.includes('#portfolio')) {
      breadcrumbs.push({ name: 'Portfolio', href: '#portfolio', current: true })
    } else if (pathname.includes('#contact')) {
      breadcrumbs.push({ name: 'Kontakt', href: '#contact', current: true })
    }
    
    return breadcrumbs
  }
  
  const breadcrumbs = getBreadcrumbs()
  
  return (
    <nav className="flex items-center space-x-1 text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
      {breadcrumbs.map((breadcrumb, index) => (
        <div key={breadcrumb.name} className="flex items-center">
          {index > 0 && <ChevronRight className="w-4 h-4 mx-1" />}
          {breadcrumb.current ? (
            <span className="text-green-600 font-medium">{breadcrumb.name}</span>
          ) : (
            <Link
              href={breadcrumb.href}
              className="hover:text-green-600 transition-colors flex items-center gap-1"
            >
              {breadcrumb.href === '/' ? <Home className="w-4 h-4" /> : null}
              {breadcrumb.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
