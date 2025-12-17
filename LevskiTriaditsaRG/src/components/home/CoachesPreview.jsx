import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { useDataContext } from '../../contexts/DataContext'

const content = {
  bg: {
    sectionTitle: 'Нашият екип',
    title: 'Срещнете нашите треньори',
    subtitle: 'Опитни професионалисти, посветени на развитието на вашето дете',
    viewAll: 'Запознайте се с целия екип',
  },
  en: {
    sectionTitle: 'Our Team',
    title: 'Meet Our Coaches',
    subtitle: 'Experienced professionals dedicated to your child\'s development',
    viewAll: 'Meet the Whole Team',
  },
}

export default function CoachesPreview() {
  const { language } = useLanguage()
  const { coaches } = useDataContext()
  const t = content[language]

  // Get first 2 coaches for preview
  const featuredCoaches = coaches.slice(0, 2)

  return (
    <section className="section-padding bg-gradient-to-b from-cream-100 to-white">
      <div className="container-custom">
        <div className="section-title">
          <span className="inline-block text-levski-600 font-medium text-sm uppercase tracking-wider mb-4">
            {t.sectionTitle}
          </span>
          <h2>{t.title}</h2>
          <p>
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
          {featuredCoaches.map((coach) => (
            <div
              key={coach.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-64 bg-gradient-to-br from-levski-100 to-levski-200 overflow-hidden">
                {coach.imageUrl ? (
                  <img 
                    src={coach.imageUrl} 
                    alt={coach.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-levski-300/50 flex items-center justify-center">
                      <svg className="w-16 h-16 text-levski-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                )}
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-levski-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium text-sm">
                    {coach.experience} {language === 'bg' ? 'години опит' : 'years experience'}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-display font-bold text-gray-800">
                      {coach.name}
                    </h3>
                    <p className="text-levski-600 font-medium">
                      {language === 'bg' ? 
                        (coach.type === 'coach' ? 'Старши треньор' : coach.type === 'choreographer' ? 'Хореограф' : 'Асистент') :
                        (coach.type === 'coach' ? 'Senior Coach' : coach.type === 'choreographer' ? 'Choreographer' : 'Assistant')
                      }
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                </div>

                <p className="text-gray-500 text-sm mb-4">
                  {coach.achievements[0]}
                </p>

                <div className="flex flex-wrap gap-2">
                  {coach.specialties.slice(0, 2).map((specialty) => (
                    <span
                      key={specialty}
                      className="px-3 py-1 bg-levski-50 text-levski-600 text-sm rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/coaches"
            className="inline-flex items-center gap-2 text-levski-600 font-semibold hover:text-levski-700 transition-colors"
          >
            {t.viewAll}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
