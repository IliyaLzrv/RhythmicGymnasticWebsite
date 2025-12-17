import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useData } from '../contexts/DataContext'

export default function Contact() {
  const { language, t } = useLanguage()
  const { data } = useData()
  const settings = data.settings || {}

  // Helper to get text from bilingual object or return the value directly
  const getText = (value) => {
    if (!value) return ''
    if (typeof value === 'object' && (value.bg || value.en)) {
      return language === 'en' && value.en ? value.en : value.bg
    }
    return value
  }

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: t('contact.address'),
      content: getText(settings.address),
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: t('contact.email'),
      content: settings.email || 'info@levski-triaditza.com',
      link: `mailto:${settings.email || 'info@levski-triaditza.com'}`,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: t('contact.phone'),
      content: settings.phone || '+359 888 123 456',
      link: `tel:${(settings.phone || '+359 888 123 456').replace(/\s/g, '')}`,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: t('contact.hours'),
      content: getText(settings.workingHours),
    },
  ]

  const socialLinks = [
    {
      name: 'Facebook',
      href: settings.socialLinks?.facebook,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: settings.socialLinks?.instagram,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: settings.socialLinks?.youtube,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
    },
  ].filter(s => s.href)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('Contact form submitted:', formData)
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const subjectOptions = [
    { value: '', label: language === 'en' ? 'Select a subject' : 'Изберете тема' },
    { value: 'trial', label: language === 'en' ? 'Trial Lesson' : 'Пробен урок' },
    { value: 'pricing', label: language === 'en' ? 'Pricing' : 'Цени и такси' },
    { value: 'schedule', label: language === 'en' ? 'Training Schedule' : 'График на тренировки' },
    { value: 'competition', label: language === 'en' ? 'Competitions' : 'Състезания' },
    { value: 'other', label: language === 'en' ? 'Other' : 'Друго' },
  ]

  return (
    <div className="min-h-screen bg-cream-50 pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-levski-900 to-levski-800 py-16">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-levski-300 text-sm mb-4">
            <Link to="/" className="hover:text-white transition-colors">{t('navbar.home')}</Link>
            <span>/</span>
            <span className="text-white">{t('navbar.contact')}</span>
          </div>
          <h1 className="text-white mb-4">{t('contact.title')}</h1>
          <p className="text-xl text-levski-200 max-w-2xl">
            {t('contact.subtitle')}
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-display font-bold text-gray-800 mb-8">
              {t('contact.info')}
            </h2>

            <div className="space-y-6 mb-12">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-levski-100 flex items-center justify-center text-levski-600">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-levski-600 hover:text-levski-700 transition-colors"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-gray-600">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-4">{language === 'en' ? 'Follow Us' : 'Последвайте ни'}</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-levski-500 hover:text-white transition-all"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Map */}
            <div className="mt-12">
              <h3 className="font-semibold text-gray-800 mb-4">{language === 'en' ? 'Location' : 'Местоположение'}</h3>
              <div className="aspect-video bg-gray-200 rounded-2xl overflow-hidden relative">
                {/* Placeholder for map */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-levski-100 to-levski-200">
                  <div className="text-center">
                    <svg className="w-16 h-16 text-levski-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-levski-600 font-medium">{getText(settings.address)}</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-levski-500 hover:text-levski-600 mt-2"
                    >
                      {language === 'en' ? 'Open in Google Maps' : 'Отвори в Google Maps'}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-3xl shadow-card p-8">
              <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">
                {t('contact.sendMessage')}
              </h2>
              <p className="text-gray-600 mb-8">
                {language === 'en' 
                  ? 'Fill out the form and we will contact you as soon as possible.'
                  : 'Попълнете формата и ще се свържем с вас възможно най-скоро.'}
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {language === 'en' ? 'Message Sent!' : 'Съобщението е изпратено!'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {language === 'en' ? 'Thank you! We will contact you soon.' : 'Благодарим ви! Ще се свържем с вас скоро.'}
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({ name: '', email: '', subject: '', message: '' })
                    }}
                    className="text-levski-600 hover:text-levski-700 font-medium"
                  >
                    {language === 'en' ? 'Send another message' : 'Изпратете ново съобщение'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="form-label">{t('contact.yourName')}</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder={language === 'en' ? 'John Doe' : 'Иван Иванов'}
                      />
                    </div>
                    <div>
                      <label className="form-label">{t('contact.email')}</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">{t('contact.subject')}</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="form-input"
                    >
                      {subjectOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">{t('contact.message')}</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="form-input min-h-[150px]"
                      placeholder={language === 'en' ? 'Your message...' : 'Вашето съобщение...'}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full py-4 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-3">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        {language === 'en' ? 'Sending...' : 'Изпращане...'}
                      </span>
                    ) : (
                      t('contact.send')
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Quick Registration CTA */}
            <div className="mt-8 bg-gradient-to-r from-gold-400 to-gold-500 rounded-2xl p-6 text-center">
              <h3 className="font-display font-bold text-levski-900 text-xl mb-2">
                {language === 'en' ? 'Want to enroll a child?' : 'Искате да запишете дете?'}
              </h3>
              <p className="text-levski-800 mb-4">
                {language === 'en' ? 'Use our trial lesson registration form' : 'Използвайте нашата форма за регистрация за пробен урок'}
              </p>
              <Link
                to="/registration"
                className="inline-flex items-center gap-2 bg-levski-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-levski-800 transition-colors"
              >
                {t('navbar.trialLesson')}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
