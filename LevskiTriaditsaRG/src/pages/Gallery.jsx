import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useData } from '../contexts/DataContext'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [lightboxItem, setLightboxItem] = useState(null)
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

  const categories = [
    { id: 'all', name: t('gallery.filter.all') },
    { id: 'training', name: t('gallery.filter.training') },
    { id: 'competitions', name: t('gallery.filter.competitions') },
    { id: 'events', name: t('gallery.filter.events') },
  ]

  // Map galleryImages from DataContext format
  const galleryItems = (data.galleryImages || data.gallery || []).filter(item => item.active !== false).map(item => ({
    id: item.id,
    title: getText(item.title),
    description: getText(item.description) || getText(item.category),
    category: typeof item.category === 'object' 
      ? (item.category.en?.toLowerCase().includes('training') ? 'training' 
         : item.category.en?.toLowerCase().includes('competition') ? 'competitions'
         : item.category.en?.toLowerCase().includes('event') ? 'events' : 'training')
      : item.category || 'training',
    image: item.url || item.image,
  }))

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory)

  const currentIndex = lightboxItem ? filteredItems.findIndex(item => item.id === lightboxItem.id) : -1

  const goToNext = () => {
    if (currentIndex < filteredItems.length - 1) {
      setLightboxItem(filteredItems[currentIndex + 1])
    }
  }

  const goToPrev = () => {
    if (currentIndex > 0) {
      setLightboxItem(filteredItems[currentIndex - 1])
    }
  }

  return (
    <div className="min-h-screen bg-cream-50 pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-levski-900 to-levski-800 py-16">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-levski-300 text-sm mb-4">
            <Link to="/" className="hover:text-white transition-colors">{t('navbar.home')}</Link>
            <span>/</span>
            <span className="text-white">{t('navbar.gallery')}</span>
          </div>
          <h1 className="text-white mb-4">{t('gallery.title')}</h1>
          <p className="text-xl text-levski-200 max-w-2xl">
            {t('gallery.subtitle')}
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-levski-500 text-white shadow-levski'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setLightboxItem(item)}
            >
              {/* Image */}
              <div className={`${index === 0 ? 'aspect-square' : 'aspect-square'} bg-gradient-to-br from-levski-300 to-levski-500`}>
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-16 h-16 text-levski-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                <span className="px-2 py-1 bg-gold-400 text-levski-900 text-xs font-semibold rounded w-fit mb-2">
                  {categories.find(c => c.id === item.category)?.name || item.category}
                </span>
                <h3 className="text-white font-semibold">{item.title}</h3>
                <p className="text-white/70 text-sm">{item.description}</p>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            {language === 'en' ? 'Load more photos' : 'Заредете още снимки'}
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxItem(null)}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={() => setLightboxItem(null)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Navigation */}
          {currentIndex > 0 && (
            <button
              className="absolute left-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {currentIndex < filteredItems.length - 1 && (
            <button
              className="absolute right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Image */}
          <div className="max-w-5xl max-h-[80vh] px-4" onClick={e => e.stopPropagation()}>
            <div className="aspect-video bg-gradient-to-br from-levski-400 to-levski-600 rounded-2xl flex items-center justify-center mb-4 overflow-hidden">
              {lightboxItem.image ? (
                <img 
                  src={lightboxItem.image} 
                  alt={lightboxItem.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <svg className="w-24 h-24 text-levski-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )}
            </div>
            <div className="text-center text-white">
              <h3 className="text-xl font-semibold mb-1">{lightboxItem.title}</h3>
              <p className="text-white/70">{lightboxItem.description}</p>
              <p className="text-sm text-white/50 mt-2">
                {currentIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
