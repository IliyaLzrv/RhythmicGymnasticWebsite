import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

export default function Pricing() {
  const { language, t } = useLanguage()

  const getText = (bg, en) => language === 'en' && en ? en : bg

  const pricingTiers = [
    {
      id: 'beginner',
      name: getText('Начинаещи', 'Beginners'),
      description: getText('За деца, които правят първи стъпки в гимнастиката', 'For children taking their first steps in gymnastics'),
      price: '120',
      period: getText('месец', 'month'),
      features: getText(
        ['2-3 тренировки седмично', '1-1.5 часа на тренировка', 'Основи на гимнастиката', 'Развитие на координация', 'Работа с базови уреди', 'Участие в открити уроци'],
        ['2-3 training sessions per week', '1-1.5 hours per session', 'Gymnastics basics', 'Coordination development', 'Work with basic apparatus', 'Participation in open lessons']
      ),
      recommended: false,
      color: 'blue',
      ages: getText('3-8 години', '3-8 years'),
    },
    {
      id: 'competitive',
      name: getText('Състезателни', 'Competitive'),
      description: getText('За сериозно настроени гимнастички с амбиции', 'For serious gymnasts with ambitions'),
      price: '180',
      period: getText('месец', 'month'),
      features: getText(
        ['4-5 тренировки седмично', '2-2.5 часа на тренировка', 'Интензивна техническа подготовка', 'Работа с всички уреди', 'Участие в местни състезания', 'Индивидуален подход', 'Хореография'],
        ['4-5 training sessions per week', '2-2.5 hours per session', 'Intensive technical training', 'Work with all apparatus', 'Participation in local competitions', 'Individual approach', 'Choreography']
      ),
      recommended: true,
      color: 'gold',
      ages: getText('9-14 години', '9-14 years'),
    },
    {
      id: 'elite',
      name: getText('Елит', 'Elite'),
      description: getText('За топ състезателки с национални амбиции', 'For top competitors with national ambitions'),
      price: '250',
      period: getText('месец', 'month'),
      features: getText(
        ['5-6 тренировки седмично', '3+ часа на тренировка', 'Елитна подготовка', 'Държавни и международни състезания', 'Персонализирана програма', 'Индивидуална хореография', 'Психологическа подготовка', 'Балетни занятия'],
        ['5-6 training sessions per week', '3+ hours per session', 'Elite preparation', 'National and international competitions', 'Personalized program', 'Individual choreography', 'Psychological preparation', 'Ballet classes']
      ),
      recommended: false,
      color: 'purple',
      ages: getText('12+ години', '12+ years'),
    },
  ]

  const additionalInfo = [
    {
      title: getText('Пробен урок', 'Trial Lesson'),
      content: getText('Първият пробен урок е напълно безплатен. Елате и опитайте!', 'The first trial lesson is completely free. Come and try!'),
      icon: '🎁',
    },
    {
      title: getText('Екипировка', 'Equipment'),
      content: getText('Гимнастически бански, чорапи, ластик за коса. Уредите се предоставят от клуба.', 'Gymnastics leotard, socks, hair tie. Apparatus is provided by the club.'),
      icon: '👗',
    },
    {
      title: getText('Отстъпки', 'Discounts'),
      content: getText('10% отстъпка за второ дете от едно семейство. Годишен план: 2 месеца безплатно.', '10% discount for second child from same family. Annual plan: 2 months free.'),
      icon: '💰',
    },
    {
      title: getText('Плащане', 'Payment'),
      content: getText('Месечна такса, платима до 5-то число. Банков превод или в брой.', 'Monthly fee, payable by the 5th. Bank transfer or cash.'),
      icon: '💳',
    },
  ]

  return (
    <div className="min-h-screen bg-cream-50 pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-levski-900 to-levski-800 py-16">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-levski-300 text-sm mb-4">
            <Link to="/" className="hover:text-white transition-colors">{t('navbar.home')}</Link>
            <span>/</span>
            <span className="text-white">{t('navbar.pricing')}</span>
          </div>
          <h1 className="text-white mb-4">{t('pricing.title')}</h1>
          <p className="text-xl text-levski-200 max-w-2xl">
            {t('pricing.subtitle')}
          </p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative bg-white rounded-3xl overflow-hidden shadow-card transition-all duration-300 hover:shadow-card-hover ${
                tier.recommended ? 'ring-2 ring-gold-400 scale-105 lg:scale-110' : ''
              }`}
            >
              {tier.recommended && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gold-400 to-gold-500 text-levski-900 text-center py-2 font-semibold text-sm">
                  ⭐ {getText('Най-популярен', 'Most Popular')}
                </div>
              )}

              <div className={`p-8 ${tier.recommended ? 'pt-14' : ''}`}>
                <div className="mb-6">
                  <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-4 ${
                    tier.color === 'blue' ? 'bg-levski-100 text-levski-700' :
                    tier.color === 'gold' ? 'bg-gold-100 text-gold-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {tier.ages}
                  </span>
                  <h3 className="text-2xl font-display font-bold text-gray-800 mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-gray-600">{tier.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-display font-bold text-gray-800">
                      {tier.price}
                    </span>
                    <span className="text-xl text-gray-500">{getText('лв', 'BGN')}</span>
                    <span className="text-gray-400">/ {tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className={`w-5 h-5 mt-0.5 ${
                        tier.color === 'blue' ? 'text-levski-500' :
                        tier.color === 'gold' ? 'text-gold-500' :
                        'text-purple-500'
                      }`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/registration"
                  className={`w-full text-center block py-4 rounded-full font-semibold transition-all ${
                    tier.recommended
                      ? 'btn-gold'
                      : 'btn-secondary'
                  }`}
                >
                  {t('pricing.signUp')}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Trial Lesson CTA */}
        <div className="mt-16 bg-gradient-to-r from-levski-500 to-levski-700 rounded-3xl p-8 md:p-12 text-center text-white max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-4">
            {getText('Не сте сигурни кое ниво е подходящо?', 'Not sure which level is right?')}
          </h2>
          <p className="text-levski-100 text-lg mb-8 max-w-2xl mx-auto">
            {getText(
              'Запишете се за безплатен пробен урок. Нашите треньори ще оценят нивото на детето и ще препоръчат най-подходящата група.',
              'Sign up for a free trial lesson. Our coaches will assess your child\'s level and recommend the most suitable group.'
            )}
          </p>
          <Link to="/registration" className="btn-gold text-lg">
            {getText('Безплатен пробен урок →', 'Free Trial Lesson →')}
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-16">
          <h2 className="text-2xl font-display font-bold text-center text-gray-800 mb-12">
            {getText('Допълнителна информация', 'Additional Information')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalInfo.map((info, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-4xl mb-4">{info.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{info.title}</h3>
                <p className="text-gray-600 text-sm">{info.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Refund Policy */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t('pricing.refundPolicy')}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {getText(
              'При отказ от тренировки преди 15-то число на месеца, може да бъде възстановена пропорционална част от таксата. След 15-то число таксата за текущия месец не подлежи на възстановяване. При продължително отсъствие по здравословни причини (с медицинска бележка), таксата може да бъде замразена за следващ месец. За повече информация се свържете с администрацията.',
              'If you cancel before the 15th of the month, a proportional refund may be issued. After the 15th, the current month\'s fee is non-refundable. For extended absences due to health reasons (with medical note), the fee can be frozen for the next month. For more information, contact the administration.'
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
