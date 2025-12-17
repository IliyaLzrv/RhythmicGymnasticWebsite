import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

const todaysSessions = [
  { time: '09:00 - 10:30', group: { bg: 'Мини гимнастички (3-4г)', en: 'Mini Gymnasts (3-4y)' }, coach: 'Валентина Ганева' },
  { time: '11:00 - 12:30', group: { bg: 'Начинаещи (5-6г)', en: 'Beginners (5-6y)' }, coach: 'Мария Кънчева' },
  { time: '15:00 - 17:00', group: { bg: 'ДМВ до 11г', en: 'JDC under 11y' }, coach: 'Мариана Пищалова' },
  { time: '17:00 - 19:30', group: { bg: 'ДМВ', en: 'JDC' }, coach: 'Боряна Калейн' },
  { time: '17:30 - 20:00', group: { bg: 'ДСВ', en: 'SDC' }, coach: 'Белла Каратанчева' },
]

const weekDays = {
  bg: ['Пон', 'Вто', 'Сря', 'Чет', 'Пет', 'Съб'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
}

const content = {
  bg: {
    sectionTitle: 'График на тренировки',
    title: 'Днешни занятия',
    subtitle: 'Тренировки се провеждат всеки делничен ден и събота. Графикът може да се промени по време на състезателния сезон.',
    viewSchedule: 'Вижте пълния график',
    today: 'Днес',
    notice: '🎄 Коледно тържество - 19.12.2025',
    noticeDesc: 'Открити тренировки за родители',
  },
  en: {
    sectionTitle: 'Training Schedule',
    title: "Today's Sessions",
    subtitle: 'Training takes place every weekday and Saturday. The schedule may change during competition season.',
    viewSchedule: 'View Full Schedule',
    today: 'Today',
    notice: '🎄 Christmas Celebration - 19.12.2025',
    noticeDesc: 'Open training for parents',
  },
}

export default function SchedulePreview() {
  const { language } = useLanguage()
  const t = content[language]
  const days = weekDays[language]
  
  const today = new Date().getDay()
  const currentDayIndex = today === 0 ? 5 : today - 1 // Adjust for week (Mon=0)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Info */}
          <div>
            <span className="inline-block text-levski-600 font-medium text-sm uppercase tracking-wider mb-4">
              {t.sectionTitle}
            </span>
            <h2 className="text-levski-800 mb-6">
              {t.title}
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {t.subtitle}
            </p>

            {/* Week Days */}
            <div className="flex gap-2 mb-8">
              {days.map((day, index) => (
                <div
                  key={day}
                  className={`flex-1 py-3 text-center rounded-xl font-medium transition-all ${
                    index === currentDayIndex
                      ? 'bg-gradient-to-br from-levski-500 to-levski-600 text-white shadow-levski'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            <Link
              to="/schedule"
              className="btn-primary"
            >
              <span className="flex items-center gap-2">
                {t.viewSchedule}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Right Side - Today's Schedule */}
          <div className="bg-gradient-to-br from-cream-50 to-cream-100 rounded-3xl p-6 lg:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-display font-bold text-gray-800">
                {t.today}
              </h3>
              <span className="text-sm text-gray-500">
                {new Date().toLocaleDateString(language === 'bg' ? 'bg-BG' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
              </span>
            </div>

            <div className="space-y-4">
              {todaysSessions.map((session, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
                >
                  <div className="w-20 text-center">
                    <div className="text-sm font-bold text-levski-600">
                      {session.time.split(' - ')[0]}
                    </div>
                    <div className="text-xs text-gray-400">
                      {session.time.split(' - ')[1]}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">
                      {session.group[language]}
                    </div>
                    <div className="text-sm text-gray-500">
                      {session.coach}
                    </div>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                </div>
              ))}
            </div>

            {/* Holiday Notice */}
            <div className="mt-6 p-4 bg-gold-100 rounded-xl border border-gold-200">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <div className="font-semibold text-gold-800 text-sm">
                    {t.notice}
                  </div>
                  <div className="text-xs text-gold-700 mt-1">
                    {t.noticeDesc}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
