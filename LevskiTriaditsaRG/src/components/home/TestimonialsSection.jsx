import { useLanguage } from '../../contexts/LanguageContext'

const testimonials = {
  bg: [
    {
      id: 1,
      content: 'Дъщеря ми тренира тук вече 3 години. Виждаме как расте не само като гимнастичка, но и като личност. Треньорите са изключително професионални и внимателни.',
      author: 'Мария Петрова',
      role: 'Майка на Виктория, 9г',
      rating: 5,
    },
    {
      id: 2,
      content: 'Най-добрият клуб по художествена гимнастика в София! Организацията е перфектна, децата са щастливи. Препоръчвам на всички родители.',
      author: 'Елена Димитрова',
      role: 'Майка на Никол, 7г',
      rating: 5,
    },
    {
      id: 3,
      content: 'Синът ми не искаше да спортува, но след като започна тук, не пропуска нито една тренировка. Благодарим на екипа за търпението!',
      author: 'Георги Иванов',
      role: 'Баща на Калоян, 5г',
      rating: 5,
    },
    {
      id: 4,
      content: 'Страхотна атмосфера и отлични условия. Децата тренират с удоволствие и постигат чудесни резултати на състезанията.',
      author: 'Анна Стоянова',
      role: 'Майка на Дария, 11г',
      rating: 5,
    },
  ],
  en: [
    {
      id: 1,
      content: 'My daughter has been training here for 3 years. We see her grow not only as a gymnast but also as a person. The coaches are extremely professional and attentive.',
      author: 'Maria Petrova',
      role: 'Mother of Victoria, 9y',
      rating: 5,
    },
    {
      id: 2,
      content: 'The best rhythmic gymnastics club in Sofia! The organization is perfect, the children are happy. I recommend it to all parents.',
      author: 'Elena Dimitrova',
      role: 'Mother of Nikol, 7y',
      rating: 5,
    },
    {
      id: 3,
      content: "My son didn't want to do sports, but after starting here, he doesn't miss a single training session. Thank you to the team for their patience!",
      author: 'Georgi Ivanov',
      role: 'Father of Kaloyan, 5y',
      rating: 5,
    },
    {
      id: 4,
      content: 'Great atmosphere and excellent conditions. The children train with pleasure and achieve wonderful results at competitions.',
      author: 'Anna Stoyanova',
      role: 'Mother of Daria, 11y',
      rating: 5,
    },
  ],
}

const content = {
  bg: {
    sectionTitle: 'Отзиви',
    title: 'Какво казват родителите',
    subtitle: 'Мнението на нашите семейства е най-важното за нас',
  },
  en: {
    sectionTitle: 'Testimonials',
    title: 'What Parents Say',
    subtitle: 'The opinion of our families is most important to us',
  },
}

export default function TestimonialsSection() {
  const { language } = useLanguage()
  const t = content[language]
  const testimonialList = testimonials[language]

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

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {testimonialList.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-levski-100">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-levski-400 to-levski-600 flex items-center justify-center text-white font-bold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
