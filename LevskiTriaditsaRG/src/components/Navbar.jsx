import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const navigation = [
  { nameKey: 'navbar.home', href: '/' },
  { nameKey: 'navbar.schedule', href: '/schedule' },
  { nameKey: 'navbar.coaches', href: '/coaches' },
  { nameKey: 'navbar.pricing', href: '/pricing' },
  { nameKey: 'navbar.gallery', href: '/gallery' },
  { nameKey: 'navbar.news', href: '/news' },
  { nameKey: 'navbar.contact', href: '/contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { language, toggleLanguage, t } = useLanguage()

  // Check if we're on the homepage (where we want transparent navbar initially)
  const isHomePage = location.pathname === '/'

  // On non-home pages, always use the scrolled (solid) style
  const useScrolledStyle = isScrolled || !isHomePage

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useScrolledStyle
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-levski-500 to-levski-700 flex items-center justify-center shadow-levski group-hover:scale-105 transition-transform">
              <span className="text-white font-display font-bold text-xl">Л</span>
            </div>
            <div className="hidden sm:block">
              <span className={`font-display font-bold text-lg transition-colors ${
                useScrolledStyle ? 'text-levski-800' : 'text-white'
              }`}>
                {language === 'bg' ? 'Левски-Триадица' : 'Levski-Triaditza'}
              </span>
              <span className={`block text-xs transition-colors ${
                useScrolledStyle ? 'text-gray-500' : 'text-white/70'
              }`}>
                {language === 'bg' ? 'Художествена гимнастика' : 'Rhythmic Gymnastics'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navigation.map((item) => (
              <NavLink
                key={item.nameKey}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    useScrolledStyle
                      ? isActive
                        ? 'text-levski-600'
                        : 'text-gray-700 hover:text-levski-600'
                      : isActive
                        ? 'text-gold-400'
                        : 'text-white/90 hover:text-white'
                  }`
                }
              >
                {t(item.nameKey)}
              </NavLink>
            ))}

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                useScrolledStyle
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
              title={language === 'bg' ? 'Switch to English' : 'Превключи на български'}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span className="uppercase">{language === 'bg' ? 'EN' : 'BG'}</span>
            </button>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/registration"
              className="btn-gold text-sm px-6 py-2.5"
            >
              {t('navbar.trialLesson')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 rounded-full transition-all duration-300 ${
                  useScrolledStyle ? 'bg-gray-800' : 'bg-white'
                } ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`w-full h-0.5 rounded-full transition-all duration-300 ${
                  useScrolledStyle ? 'bg-gray-800' : 'bg-white'
                } ${isMobileMenuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`w-full h-0.5 rounded-full transition-all duration-300 ${
                  useScrolledStyle ? 'bg-gray-800' : 'bg-white'
                } ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-[500px] pb-6' : 'max-h-0'
          }`}
        >
          <div className="bg-white rounded-2xl shadow-xl p-4 mt-2 space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.nameKey}
                to={item.href}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-levski-50 text-levski-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {t(item.nameKey)}
              </NavLink>
            ))}
            
            {/* Language Toggle Mobile */}
            <button
              onClick={toggleLanguage}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              {language === 'bg' ? 'English' : 'Български'}
            </button>
            
            <div className="pt-4 px-4">
              <Link
                to="/registration"
                className="btn-gold w-full text-center block"
              >
                {t('navbar.trialLesson')}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
