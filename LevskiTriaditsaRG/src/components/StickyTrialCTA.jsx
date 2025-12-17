import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

export default function StickyTrialCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const location = useLocation()
  const { language } = useLanguage()

  const getText = (bg, en) => language === 'en' && en ? en : bg

  // Don't show on registration page
  const isRegistrationPage = location.pathname.includes('/registration')

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 500px
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (isRegistrationPage) return null

  return (
    <>
      {/* Mobile Sticky Bottom Bar */}
      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 transform transition-transform duration-500 ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl p-4">
          <Link
            to="/registration"
            className="btn-gold w-full text-center block py-4 text-lg"
          >
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {getText('Запишете се за пробен урок', 'Book a Trial Lesson')}
            </span>
          </Link>
        </div>
      </div>

      {/* Desktop Floating Button */}
      <div
        className={`hidden lg:block fixed bottom-8 right-8 z-40 transform transition-all duration-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <Link
          to="/registration"
          className="group flex items-center gap-3 bg-gradient-to-r from-gold-400 to-gold-500 text-levski-900 font-bold px-6 py-4 rounded-full shadow-gold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
        >
          <span className="w-10 h-10 rounded-full bg-levski-900/10 flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </span>
          <span>{getText('Пробен урок', 'Trial Lesson')}</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </>
  )
}
