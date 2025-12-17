import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

export default function RegistrationSuccess() {
  const { language, t } = useLanguage()

  const getText = (bg, en) => language === 'en' && en ? en : bg

  const nextSteps = [
    {
      icon: '📞',
      title: getText('Очаквайте обаждане', 'Expect a call'),
      description: getText(
        'Ще се свържем с вас до 24 часа, за да потвърдим групата и датата на пробния урок.',
        'We will contact you within 24 hours to confirm the group and date of the trial lesson.'
      ),
    },
    {
      icon: '👕',
      title: getText('Подгответе екип', 'Prepare outfit'),
      description: getText(
        'Удобен спортен екип и чорапи са достатъчни за първия урок.',
        'Comfortable sportswear and socks are enough for the first lesson.'
      ),
    },
    {
      icon: '📍',
      title: getText('Елате в залата', 'Come to the hall'),
      description: getText(
        'Дойдете 10 минути по-рано, за да се запознаете с треньора.',
        'Arrive 10 minutes early to meet the coach.'
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-levski-900 to-levski-800 pt-32 pb-16">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8 animate-fade-in">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-white mb-6 animate-slide-up">
            {t('registrationSuccess.title')}
          </h1>
          <p className="text-xl text-levski-200 mb-12 animate-slide-up animation-delay-100">
            {t('registrationSuccess.subtitle')} {t('registrationSuccess.description')}
          </p>

          {/* Next Steps */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-12 animate-slide-up animation-delay-200">
            <h2 className="text-xl font-display font-bold text-white mb-8">
              {t('registrationSuccess.whatNext')}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {nextSteps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-levski-200 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Confirmation Email Notice */}
          <div className="bg-gold-500/20 border border-gold-400/30 rounded-2xl p-6 mb-12 animate-slide-up animation-delay-300">
            <div className="flex items-center justify-center gap-3 text-gold-300">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">
                {getText('Изпратихме потвърждение на вашия имейл', 'We sent a confirmation to your email')}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animation-delay-400">
            <Link to="/" className="btn-gold">
              {t('registrationSuccess.backToHome')}
            </Link>
            <Link to="/schedule" className="btn-secondary bg-white/10 border-white/30 text-white hover:bg-white/20">
              {getText('Вижте графика', 'View Schedule')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
