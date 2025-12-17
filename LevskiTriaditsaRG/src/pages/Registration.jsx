import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useData } from '../contexts/DataContext'
import { useLanguage } from '../contexts/LanguageContext'

export default function Registration() {
  const navigate = useNavigate()
  const { addItem } = useData()
  const { language, t } = useLanguage()

  const getText = (bg, en) => language === 'en' && en ? en : bg

  const ageGroups = [
    { value: '3-4', label: getText('3-4 години (Мини гимнастички)', '3-4 years (Mini Gymnasts)') },
    { value: '5-6', label: getText('5-6 години (Начинаещи)', '5-6 years (Beginners)') },
    { value: '7-10', label: getText('7-10 години (Напреднали начинаещи)', '7-10 years (Advanced Beginners)') },
    { value: '11+', label: getText('11+ години (Състезателни)', '11+ years (Competitive)') },
  ]

  const experienceLevels = [
    { value: 'none', label: getText('Без опит', 'No experience') },
    { value: 'beginner', label: getText('Малко опит (до 1 година)', 'Some experience (up to 1 year)') },
    { value: 'intermediate', label: getText('Среден опит (1-3 години)', 'Intermediate (1-3 years)') },
    { value: 'advanced', label: getText('Напреднал (3+ години)', 'Advanced (3+ years)') },
  ]

  const preferredDays = [
    { value: 'weekday-morning', label: getText('Делнични дни - сутрин', 'Weekdays - morning') },
    { value: 'weekday-afternoon', label: getText('Делнични дни - следобед', 'Weekdays - afternoon') },
    { value: 'saturday', label: getText('Събота', 'Saturday') },
    { value: 'flexible', label: getText('Гъвкаво', 'Flexible') },
  ]

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    childName: '',
    childAge: '',
    ageGroup: '',
    experience: '',
    preferredDays: [],
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // Clear error when field is changed
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  const handleDaysChange = (value) => {
    setFormData(prev => ({
      ...prev,
      preferredDays: prev.preferredDays.includes(value)
        ? prev.preferredDays.filter(d => d !== value)
        : [...prev.preferredDays, value]
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.parentName.trim()) newErrors.parentName = t('registration.errors.parentName')
    if (!formData.email.trim()) newErrors.email = t('registration.errors.email')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = t('registration.errors.emailInvalid')
    if (!formData.phone.trim()) newErrors.phone = t('registration.errors.phone')
    if (!formData.childName.trim()) newErrors.childName = t('registration.errors.childName')
    if (!formData.ageGroup) newErrors.ageGroup = t('registration.errors.ageGroup')
    if (!formData.consent) newErrors.consent = t('registration.errors.consent')
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Save to data context (stored in localStorage)
    const registration = {
      ...formData,
      status: 'new',
      createdAt: new Date().toISOString(),
      childLevel: experienceLevels.find(l => l.value === formData.experience)?.label || getText('Без опит', 'No experience'),
    }
    addItem('registrations', registration)
    
    setIsSubmitting(false)
    navigate('/registration/success')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-levski-900 to-levski-800 pt-24 pb-16">
      {/* Header */}
      <div className="container-custom mb-12">
        <div className="text-center">
          <span className="inline-block text-gold-400 font-medium text-sm uppercase tracking-wider mb-4">
            {getText('Регистрация', 'Registration')}
          </span>
          <h1 className="text-white mb-6">
            {t('registration.title')}
          </h1>
          <p className="text-xl text-levski-200 max-w-2xl mx-auto">
            {t('registration.subtitle')}
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Progress indicator */}
            <div className="bg-levski-50 p-6 border-b border-levski-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-levski-500 text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div className="flex-1">
                  <div className="h-2 bg-levski-200 rounded-full">
                    <div className="h-2 bg-levski-500 rounded-full w-1/3" />
                  </div>
                </div>
                <span className="text-sm text-gray-500">{t('registration.step')} 1 {t('registration.of')} 1</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              {/* Parent Information */}
              <div>
                <h3 className="text-xl font-display font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-levski-100 text-levski-600 flex items-center justify-center text-sm">👤</span>
                  {t('registration.parentInfo')}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="form-label">{t('registration.yourName')} *</label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      className={`form-input ${errors.parentName ? 'border-red-500' : ''}`}
                      placeholder={getText('Иван Иванов', 'John Doe')}
                    />
                    {errors.parentName && <p className="form-error">{errors.parentName}</p>}
                  </div>
                  
                  <div>
                    <label className="form-label">{t('registration.phone')} *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`form-input ${errors.phone ? 'border-red-500' : ''}`}
                      placeholder="+359 888 123 456"
                    />
                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="form-label">{t('registration.email')} *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-input ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="email@example.com"
                    />
                    {errors.email && <p className="form-error">{errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* Child Information */}
              <div>
                <h3 className="text-xl font-display font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-sm">👧</span>
                  {t('registration.childInfo')}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="form-label">{t('registration.childName')} *</label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      className={`form-input ${errors.childName ? 'border-red-500' : ''}`}
                      placeholder={getText('Мария', 'Maria')}
                    />
                    {errors.childName && <p className="form-error">{errors.childName}</p>}
                  </div>
                  
                  <div>
                    <label className="form-label">{t('registration.childAge')}</label>
                    <input
                      type="number"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="5"
                      min="3"
                      max="18"
                    />
                  </div>
                  
                  <div>
                    <label className="form-label">{t('registration.ageGroup')} *</label>
                    <select
                      name="ageGroup"
                      value={formData.ageGroup}
                      onChange={handleChange}
                      className={`form-input ${errors.ageGroup ? 'border-red-500' : ''}`}
                    >
                      <option value="">{t('registration.selectGroup')}</option>
                      {ageGroups.map(group => (
                        <option key={group.value} value={group.value}>
                          {group.label}
                        </option>
                      ))}
                    </select>
                    {errors.ageGroup && <p className="form-error">{errors.ageGroup}</p>}
                  </div>
                  
                  <div>
                    <label className="form-label">{t('registration.experience')}</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">{t('registration.selectLevel')}</option>
                      {experienceLevels.map(level => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div>
                <h3 className="text-xl font-display font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center text-sm">📅</span>
                  {t('registration.preferences')}
                </h3>
                
                <div className="space-y-4">
                  <label className="form-label">{t('registration.preferredDays')}</label>
                  <div className="grid grid-cols-2 gap-3">
                    {preferredDays.map(day => (
                      <button
                        key={day.value}
                        type="button"
                        onClick={() => handleDaysChange(day.value)}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          formData.preferredDays.includes(day.value)
                            ? 'border-levski-500 bg-levski-50 text-levski-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="font-medium">{day.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="form-label">{t('registration.message')}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-input min-h-[120px]"
                    placeholder={t('registration.messagePlaceholder')}
                  />
                </div>
              </div>

              {/* Consent */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <label className="flex items-start gap-4 cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-1 w-5 h-5 rounded border-gray-300 text-levski-600 focus:ring-levski-500"
                  />
                  <span className="text-gray-600 text-sm">
                    {t('registration.consent')}
                  </span>
                </label>
                {errors.consent && <p className="form-error mt-2">{errors.consent}</p>}
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold flex-1 py-5 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {t('registration.sending')}
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-3">
                      {t('registration.submit')}
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </span>
                  )}
                </button>
                <Link
                  to="/"
                  className="btn-secondary py-5"
                >
                  {t('registration.cancel')}
                </Link>
              </div>
            </form>
          </div>

          {/* Help */}
          <div className="text-center mt-8">
            <p className="text-levski-200">
              {t('registration.questions')}{' '}
              <a href="tel:+359888123456" className="text-gold-400 hover:underline">
                +359 888 123 456
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
