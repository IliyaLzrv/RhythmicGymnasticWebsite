import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { useDataContext } from '../../contexts/DataContext'

const content = {
  bg: {
    sectionTitle: 'Галерия',
    title: 'Моменти от живота на клуба',
    subtitle: 'Тренировки, състезания, приятелства и победи',
    viewAll: 'Вижте цялата галерия',
  },
  en: {
    sectionTitle: 'Gallery',
    title: 'Moments from Club Life',
    subtitle: 'Training, competitions, friendships and victories',
    viewAll: 'View Full Gallery',
  },
}

export default function GalleryPreview() {
  const { language } = useLanguage()
  const { galleryImages } = useDataContext()
  const t = content[language]

  // Get first 6 images for preview
  const previewImages = galleryImages.slice(0, 6)

  return (
    <section className="section-padding bg-levski-900 text-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-levski-700 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="section-title">
          <span className="inline-block text-gold-400 font-medium text-sm uppercase tracking-wider mb-4">
            {t.sectionTitle}
          </span>
          <h2 className="text-white">{t.title}</h2>
          <p className="text-levski-200">
            {t.subtitle}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
          {previewImages.map((image, index) => (
            <div
              key={image.id}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                index === 0 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' : 'aspect-square'
              }`}
            >
              {/* Image or Placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-levski-600 to-levski-800">
                {image.url ? (
                  <img 
                    src={image.url} 
                    alt={image.title[language]}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-12 h-12 text-levski-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-levski-900 via-levski-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-end p-4">
                <span className="px-3 py-1 bg-gold-500 text-levski-900 text-sm font-semibold rounded-full mb-2">
                  {image.category[language]}
                </span>
                <span className="text-white/80 text-sm text-center">
                  {image.title[language]}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/gallery"
            className="btn-gold"
          >
            <span className="flex items-center gap-2">
              {t.viewAll}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
