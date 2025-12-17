import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useDataContext } from '../contexts/DataContext'

// Fallback coach images (rhythmic gymnastics related)
const fallbackImages = [
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=400&auto=format&fit=crop',
]

export default function Coaches() {
  const { language } = useLanguage()
  const { coaches } = useDataContext()
  const [filter, setFilter] = useState('all')
  const [selectedCoach, setSelectedCoach] = useState(null)

  const content = {
    bg: {
      home: 'Начало',
      coaches: 'Треньори',
      title: 'Нашият екип',
      subtitle: 'Опитни професионалисти, посветени на развитието и успеха на вашето дете',
      all: 'Всички',
      coachType: 'Треньори',
      choreographers: 'Хореографи',
      assistants: 'Асистенти',
      specialties: 'Специалности',
      achievements: 'Постижения',
      signUpWith: 'Запишете се при',
      close: 'Затвори',
      yearsExp: 'години опит',
      roles: {
        coach: 'Треньор',
        choreographer: 'Хореограф',
        assistant: 'Асистент',
      },
    },
    en: {
      home: 'Home',
      coaches: 'Coaches',
      title: 'Our Team',
      subtitle: 'Experienced professionals dedicated to your child\'s development and success',
      all: 'All',
      coachType: 'Coaches',
      choreographers: 'Choreographers',
      assistants: 'Assistants',
      specialties: 'Specialties',
      achievements: 'Achievements',
      signUpWith: 'Sign up with',
      close: 'Close',
      yearsExp: 'years experience',
      roles: {
        coach: 'Coach',
        choreographer: 'Choreographer',
        assistant: 'Assistant',
      },
    },
  }

  const t = content[language]

  const filterOptions = [
    { value: 'all', label: t.all },
    { value: 'coach', label: t.coachType },
    { value: 'choreographer', label: t.choreographers },
    { value: 'assistant', label: t.assistants },
  ]

  const activeCoaches = coaches.filter(c => c.active !== false)
  
  const filteredCoaches = filter === 'all' 
    ? activeCoaches 
    : activeCoaches.filter(c => c.type === filter)

  return (
    <div className="min-h-screen bg-cream-50 pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-levski-900 to-levski-800 py-16">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-levski-300 text-sm mb-4">
            <Link to="/" className="hover:text-white transition-colors">{t.home}</Link>
            <span>/</span>
            <span className="text-white">{t.coaches}</span>
          </div>
          <h1 className="text-white mb-4">{t.title}</h1>
          <p className="text-xl text-levski-200 max-w-2xl">{t.subtitle}</p>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                filter === option.value
                  ? 'bg-levski-500 text-white shadow-levski'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Coaches Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCoaches.map((coach, index) => (
            <div
              key={coach.id}
              className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedCoach(coach)}
            >
              {/* Image */}
              <div className="relative h-64 bg-gradient-to-br from-levski-100 to-levski-200 overflow-hidden">
                <img 
                  src={coach.imageUrl || fallbackImages[index % fallbackImages.length]} 
                  alt={coach.name}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${!coach.imageUrl ? 'opacity-60' : ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {/* Role Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    coach.type === 'coach' ? 'bg-levski-500 text-white' :
                    coach.type === 'choreographer' ? 'bg-pink-500 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {t.roles[coach.type] || coach.type}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-display font-bold text-gray-800 mb-1">
                  {coach.name}
                </h3>
                <p className="text-sm text-levski-600 font-medium mb-3">
                  {coach.experience} {t.yearsExp}
                </p>
                <div className="flex flex-wrap gap-1">
                  {coach.specialties.slice(0, 2).map((specialty) => (
                    <span
                      key={specialty}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                  {coach.specialties.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{coach.specialties.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCoaches.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            {language === 'bg' ? 'Няма треньори в тази категория' : 'No coaches in this category'}
          </div>
        )}
      </div>

      {/* Coach Modal */}
      {selectedCoach && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedCoach(null)}>
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="relative h-64 bg-gradient-to-br from-levski-400 to-levski-600 overflow-hidden">
              <button
                onClick={() => setSelectedCoach(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                aria-label={t.close}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              {selectedCoach.imageUrl ? (
                <img 
                  src={selectedCoach.imageUrl} 
                  alt={selectedCoach.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-16 h-16 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-display font-bold text-gray-800">
                    {selectedCoach.name}
                  </h2>
                  <p className="text-levski-600 font-medium">{t.roles[selectedCoach.type] || selectedCoach.type}</p>
                </div>
                <span className="px-4 py-2 bg-levski-50 text-levski-600 font-semibold rounded-full">
                  {selectedCoach.experience} {t.yearsExp}
                </span>
              </div>

              <p className="text-gray-600 mb-6">{selectedCoach.bio}</p>

              <div className="space-y-6">
                {selectedCoach.specialties?.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">{t.specialties}</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCoach.specialties.map((specialty) => (
                        <span key={specialty} className="px-3 py-1 bg-levski-100 text-levski-700 rounded-full">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedCoach.achievements?.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">{t.achievements}</h4>
                    <ul className="space-y-2">
                      {selectedCoach.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600">
                          <svg className="w-5 h-5 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <Link
                  to="/registration"
                  className="btn-primary w-full text-center"
                  onClick={() => setSelectedCoach(null)}
                >
                  {t.signUpWith} {selectedCoach.name.split(' ')[0]}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
