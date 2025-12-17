import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

const steps = {
  bg: [
    {
      number: '01',
      title: 'Запишете пробен урок',
      description: 'Попълнете кратката онлайн форма с информация за детето ви. Ще се свържем с вас до 24 часа.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Потвърждаваме групата',
      description: 'Нашият екип ще определи най-подходящата група според възрастта и нивото на детето.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Започвате тренировки',
      description: 'Елате на първия безплатен пробен урок и вижте как детето ви открива магията на гимнастиката!',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ],
  en: [
    {
      number: '01',
      title: 'Book a Trial Lesson',
      description: 'Fill out the short online form with information about your child. We will contact you within 24 hours.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'We Confirm the Group',
      description: 'Our team will determine the most suitable group based on the age and level of the child.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Start Training',
      description: 'Come to the first free trial lesson and see how your child discovers the magic of gymnastics!',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ],
}

const content = {
  bg: {
    sectionTitle: 'Как да започнете',
    title: '3 лесни стъпки до първия урок',
    subtitle: 'Процесът на записване е бърз и лесен',
    cta: 'Започнете сега',
  },
  en: {
    sectionTitle: 'How to Get Started',
    title: '3 Easy Steps to Your First Lesson',
    subtitle: 'The enrollment process is quick and easy',
    cta: 'Start Now',
  },
}

export default function HowItWorksSection() {
  const { language } = useLanguage()
  const t = content[language]
  const stepsList = steps[language]

  return (
    <section className="section-padding bg-gradient-to-b from-white to-cream-100">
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

        <div className="grid lg:grid-cols-3 gap-8 mt-16">
          {stepsList.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line */}
              {index < stepsList.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-levski-200 to-transparent -translate-y-1/2 z-0" />
              )}
              
              <div className="relative bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 group">
                {/* Step Number */}
                <div className="absolute -top-6 left-8">
                  <div className="relative">
                    <span className="text-7xl font-display font-bold text-levski-100 group-hover:text-gold-100 transition-colors duration-300">
                      {step.number}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-levski-500 to-levski-600 flex items-center justify-center text-white shadow-levski group-hover:scale-110 transition-transform duration-300">
                        {step.icon}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-12">
                  <h3 className="text-xl font-display font-bold text-gray-800 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            to="/registration"
            className="btn-gold text-lg px-12 py-5"
          >
            <span className="flex items-center gap-3">
              {t.cta}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
