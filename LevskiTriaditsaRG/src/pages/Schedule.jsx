import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useData } from '../contexts/DataContext'

const colorStyles = {
  pink: { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-600', badge: 'bg-pink-100' },
  blue: { bg: 'bg-levski-50', border: 'border-levski-200', text: 'text-levski-600', badge: 'bg-levski-100' },
  green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', badge: 'bg-green-100' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600', badge: 'bg-purple-100' },
  gold: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-600', badge: 'bg-amber-100' },
}

export default function Schedule() {
  const [selectedGroup, setSelectedGroup] = useState(null)
  const { language, t } = useLanguage()
  const { data } = useData()

  // Helper to get text from bilingual object or return the value directly
  const getText = (value) => {
    if (!value) return ''
    if (typeof value === 'object' && (value.bg || value.en)) {
      return language === 'en' && value.en ? value.en : value.bg
    }
    return value
  }

  const groups = (data.groups || []).filter(g => g.active !== false).map(group => ({
    ...group,
    name: getText(group.name),
    ageRange: getText(group.ageRange),
    description: getText(group.description),
    forWho: getText(group.forWho),
    schedule: (group.schedule || []).map(s => ({
      ...s,
      day: getText(s.day),
    })),
  }))

  const announcements = [
    {
      type: 'event',
      title: language === 'en' ? '🎄 Christmas Celebration' : '🎄 Коледно тържество',
      date: '19.12.2025',
      description: language === 'en' 
        ? 'Open training sessions for parents of all groups' 
        : 'Открити тренировки за родители на всички групи',
    },
    {
      type: 'holiday',
      title: language === 'en' ? '🎅 Christmas Holiday' : '🎅 Коледна ваканция',
      date: '23.12 - 02.01',
      description: language === 'en' 
        ? 'No training during the holidays' 
        : 'Без тренировки по време на празниците',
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
            <span className="text-white">{t('navbar.schedule')}</span>
          </div>
          <h1 className="text-white mb-4">{t('schedule.title')}</h1>
          <p className="text-xl text-levski-200 max-w-2xl">
            {t('schedule.subtitle')}
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {groups.map((group) => (
              <div
                key={group.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-card transition-all duration-300 ${
                  selectedGroup === group.id ? 'ring-2 ring-levski-500' : ''
                }`}
              >
                <div
                  className={`p-6 ${colorStyles[group.color]?.bg || colorStyles.blue.bg} border-b ${colorStyles[group.color]?.border || colorStyles.blue.border} cursor-pointer`}
                  onClick={() => setSelectedGroup(selectedGroup === group.id ? null : group.id)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-display font-bold text-gray-800">
                          {group.name}
                        </h3>
                        <span className={`px-3 py-1 ${colorStyles[group.color]?.badge || colorStyles.blue.badge} ${colorStyles[group.color]?.text || colorStyles.blue.text} text-sm font-semibold rounded-full`}>
                          {group.ageRange}
                        </span>
                      </div>
                      <p className="text-gray-600">{group.description}</p>
                    </div>
                    <svg
                      className={`w-6 h-6 text-gray-400 transition-transform ${
                        selectedGroup === group.id ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${
                  selectedGroup === group.id ? 'max-h-[600px]' : 'max-h-0'
                }`}>
                  <div className="p-6 space-y-6">
                    {/* Who is this for */}
                    {group.forWho && (
                      <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                          <span>👥</span> {language === 'en' ? 'Who is this group for?' : 'За кого е тази група?'}
                        </h4>
                        <p className="text-gray-600">{group.forWho}</p>
                      </div>
                    )}

                    {/* Schedule Table */}
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span>📅</span> {t('schedule.weeklySchedule')}
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-3 px-4 font-semibold text-gray-600">{language === 'en' ? 'Day' : 'Ден'}</th>
                              <th className="text-left py-3 px-4 font-semibold text-gray-600">{language === 'en' ? 'Time' : 'Час'}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {group.schedule.map((slot, i) => (
                              <tr key={i} className="border-b border-gray-100 last:border-0">
                                <td className="py-3 px-4 font-medium text-gray-800">{slot.day}</td>
                                <td className="py-3 px-4 text-gray-600">{slot.time}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Coach */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-levski-100 flex items-center justify-center">
                          <svg className="w-6 h-6 text-levski-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">{language === 'en' ? 'Coach' : 'Треньор'}</div>
                          <div className="font-semibold text-gray-800">
                            {data.coaches?.find(c => c.id === group.coachId)?.name || (language === 'en' ? 'Not assigned' : 'Не е определен')}
                          </div>
                        </div>
                      </div>
                      <Link
                        to="/registration"
                        className="btn-primary"
                      >
                        {language === 'en' ? 'Sign Up' : 'Запишете се'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* CTA Card */}
            <div className="bg-gradient-to-br from-levski-500 to-levski-700 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-display font-bold mb-4">
                {language === 'en' ? "Not sure which group?" : 'Не сте сигурни коя група?'}
              </h3>
              <p className="text-levski-100 mb-6">
                {language === 'en' 
                  ? 'Sign up for a free trial lesson and our coaches will determine the most suitable group.'
                  : 'Запишете се за безплатен пробен урок и нашите треньори ще определят най-подходящата група.'}
              </p>
              <Link
                to="/registration"
                className="btn-gold w-full text-center block"
              >
                {t('navbar.trialLesson')}
              </Link>
            </div>

            {/* Announcements */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h3 className="text-lg font-display font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>📢</span> {t('schedule.updates')}
              </h3>
              <div className="space-y-4">
                {announcements.map((announcement, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-xl ${
                      announcement.type === 'event' ? 'bg-gold-50 border border-gold-200' : 'bg-blue-50 border border-blue-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-800">{announcement.title}</h4>
                      <span className="text-sm text-gray-500">{announcement.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{announcement.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h3 className="text-lg font-display font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>📍</span> {t('schedule.location')}
              </h3>
              <div className="aspect-video bg-gray-100 rounded-xl mb-4 flex items-center justify-center">
                <span className="text-gray-400">{language === 'en' ? 'Map' : 'Карта'}</span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-levski-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <span className="text-gray-600">
                    {getText(data.settings?.address)}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-levski-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-600">
                    {getText(data.settings?.workingHours)}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-levski-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-600">
                    {language === 'en' ? 'Parking: Free spots nearby' : 'Паркинг: Има безплатни места наблизо'}<br/>
                    {language === 'en' ? 'Transport: Metro + buses' : 'Транспорт: Метро + автобуси'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
