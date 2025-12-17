import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

const programs = {
  bg: [
    {
      name: 'Мини гимнастички',
      age: '3-4 години',
      description: 'Първи стъпки в гимнастиката. Чрез игри и забавление децата развиват координация, гъвкавост и музикалност.',
      features: ['Игрови подход', 'Основи на движението', 'Социализация'],
      color: 'pink',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop',
    },
    {
      name: 'Начинаещи',
      age: '5-7 години',
      description: 'Запознаване с основните елементи на гимнастиката и първи стъпки с уреди - въже, обръч, топка.',
      features: ['Техника на тяло', 'Работа с уреди', 'Хореография'],
      color: 'blue',
      popular: true,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop',
    },
    {
      name: 'Напреднали',
      age: '8+ години',
      description: 'Усъвършенстване на техниката и подготовка за състезания. Работа с всички уреди на високо ниво.',
      features: ['Състезателна подготовка', 'Индивидуални упражнения', 'Ансамбъл'],
      color: 'gold',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=400&auto=format&fit=crop',
    },
  ],
  en: [
    {
      name: 'Mini Gymnasts',
      age: '3-4 years',
      description: 'First steps in gymnastics. Through games and fun, children develop coordination, flexibility, and musicality.',
      features: ['Playful approach', 'Movement basics', 'Socialization'],
      color: 'pink',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop',
    },
    {
      name: 'Beginners',
      age: '5-7 years',
      description: 'Introduction to basic gymnastics elements and first steps with apparatus - rope, hoop, ball.',
      features: ['Body technique', 'Apparatus work', 'Choreography'],
      color: 'blue',
      popular: true,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop',
    },
    {
      name: 'Advanced',
      age: '8+ years',
      description: 'Perfecting technique and competition preparation. High-level work with all apparatus.',
      features: ['Competition prep', 'Individual routines', 'Ensemble'],
      color: 'gold',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=400&auto=format&fit=crop',
    },
  ],
}

const colorStyles = {
  pink: 'from-pink-500 to-rose-600',
  blue: 'from-levski-500 to-levski-700',
  gold: 'from-gold-500 to-amber-600',
}

const bgStyles = {
  pink: 'bg-pink-100 text-pink-700',
  blue: 'bg-levski-100 text-levski-700',
  gold: 'bg-gold-100 text-gold-700',
}

export default function ProgramsSection() {
  const { language } = useLanguage()
  
  const content = {
    bg: {
      subtitle: 'Нашите програми',
      title: 'Групи по възраст и ниво',
      description: 'От първи стъпки до олимпийски мечти — имаме подходяща програма за всяко дете',
      signUp: 'Запишете се',
      popular: 'Най-популярна',
      fullSchedule: 'Вижте пълния график на тренировки',
    },
    en: {
      subtitle: 'Our Programs',
      title: 'Groups by Age & Level',
      description: 'From first steps to Olympic dreams — we have the right program for every child',
      signUp: 'Sign Up',
      popular: 'Most Popular',
      fullSchedule: 'View full training schedule',
    },
  }

  const t = content[language]
  const programList = programs[language]

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-levski-600 font-medium text-sm uppercase tracking-wider">
            {t.subtitle}
          </span>
          <h2 className="mt-3">{t.title}</h2>
          <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
            {t.description}
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {programList.map((program, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden ${
                program.popular ? 'ring-2 ring-levski-500 ring-offset-4' : ''
              }`}
            >
              {program.popular && (
                <div className="absolute top-4 right-4 z-10 bg-levski-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {t.popular}
                </div>
              )}
              
              {/* Image */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <img 
                  src={program.image}
                  alt={program.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${colorStyles[program.color]} opacity-30`} />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 font-semibold px-4 py-2 rounded-full text-sm">
                    {program.age}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-gray-800 mb-3">
                  {program.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {program.description}
                </p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {program.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className={`text-xs font-medium px-3 py-1 rounded-full ${bgStyles[program.color]}`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                <Link
                  to="/registration"
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-white bg-gradient-to-r ${colorStyles[program.color]} hover:shadow-lg transition-all`}
                >
                  {t.signUp}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/schedule"
            className="inline-flex items-center gap-2 text-levski-600 hover:text-levski-700 font-medium transition-colors"
          >
            {t.fullSchedule}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
