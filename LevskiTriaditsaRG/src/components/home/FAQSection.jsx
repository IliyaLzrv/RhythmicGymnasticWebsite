import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

const faqs = {
  bg: [
    {
      question: 'От каква възраст може да започне детето ми?',
      answer: 'Приемаме деца от 3 години. Започваме с игрови упражнения, които развиват координация и гъвкавост, преди да преминем към техническа подготовка.',
    },
    {
      question: 'Какво е необходимо за първия урок?',
      answer: 'За пробния урок е достатъчен удобен спортен екип и чорапи. При редовни тренировки ще е необходим гимнастически екип, който можете да закупите от клуба.',
    },
    {
      question: 'Колко пъти седмично са тренировките?',
      answer: 'За начинаещи тренировките са 2-3 пъти седмично по 1-1.5 часа. Състезателните групи тренират 5-6 пъти седмично.',
    },
    {
      question: 'Има ли пробен урок?',
      answer: 'Да! Първият пробен урок е безплатен. Така детето може да опита и да разбере дали му харесва, преди да се запишете.',
    },
    {
      question: 'Какви са условията в залата?',
      answer: 'Разполагаме с модерна зала, пълно оборудване за художествена гимнастика. След скорошен голям ремонт условията са значително подобрени.',
    },
  ],
  en: [
    {
      question: 'What age can my child start?',
      answer: 'We accept children from 3 years old. We start with playful exercises that develop coordination and flexibility before moving on to technical preparation.',
    },
    {
      question: 'What is needed for the first lesson?',
      answer: 'For the trial lesson, a comfortable sports outfit and socks are sufficient. For regular training, a gymnastics outfit will be needed, which you can purchase from the club.',
    },
    {
      question: 'How many times a week are the training sessions?',
      answer: 'For beginners, training is 2-3 times a week for 1-1.5 hours. Competition groups train 5-6 times a week.',
    },
    {
      question: 'Is there a trial lesson?',
      answer: 'Yes! The first trial lesson is free. This way the child can try and see if they like it before you sign up.',
    },
    {
      question: 'What are the conditions in the hall?',
      answer: 'We have a modern hall with full equipment for rhythmic gymnastics. After a recent major renovation, the conditions have been significantly improved.',
    },
  ],
}

const content = {
  bg: {
    sectionTitle: 'Често задавани въпроси',
    title: 'Имате въпроси?',
    subtitle: 'Събрахме най-честите въпроси от родители. Ако не намирате отговор, не се колебайте да се свържете с нас.',
    bookTrial: 'Запишете пробен урок',
    contactUs: 'Свържете се с нас',
  },
  en: {
    sectionTitle: 'Frequently Asked Questions',
    title: 'Have Questions?',
    subtitle: 'We have collected the most common questions from parents. If you do not find an answer, do not hesitate to contact us.',
    bookTrial: 'Book a Trial Lesson',
    contactUs: 'Contact Us',
  },
}

export default function FAQSection() {
  const { language } = useLanguage()
  const t = content[language]
  const faqList = faqs[language]
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-padding bg-gradient-to-b from-cream-100 to-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side */}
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

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/registration" className="btn-primary">
                {t.bookTrial}
              </Link>
              <Link to="/contact" className="btn-secondary">
                {t.contactUs}
              </Link>
            </div>
          </div>

          {/* Right Side - FAQ Accordion */}
          <div className="space-y-4">
            {faqList.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-800 pr-4">
                    {faq.question}
                  </span>
                  <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === index ? 'bg-levski-500 text-white rotate-180' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48' : 'max-h-0'
                }`}>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
