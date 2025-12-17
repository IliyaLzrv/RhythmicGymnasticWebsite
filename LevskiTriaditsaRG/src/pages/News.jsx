import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useDataContext } from '../contexts/DataContext'

const categoryColors = {
  'competitions': 'bg-levski-100 text-levski-700',
  'events': 'bg-pink-100 text-pink-700',
  'announcements': 'bg-amber-100 text-amber-700',
  'news': 'bg-blue-100 text-blue-700',
}

export default function News() {
  const { language } = useLanguage()
  const { newsItems } = useDataContext()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedArticle, setExpandedArticle] = useState(null)

  const content = {
    bg: {
      home: 'Начало',
      news: 'Новини',
      title: 'Новини и съобщения',
      subtitle: 'Актуална информация за състезания, събития и важни съобщения от клуба',
      searchPlaceholder: 'Търсене в новините...',
      all: 'Всички',
      competitions: 'Състезания',
      events: 'Събития',
      announcements: 'Съобщения',
      newsCategory: 'Новини',
      important: '⭐ Важно',
      readMore: 'Прочетете повече',
      noNews: 'Няма намерени новини',
      tryAnother: 'Опитайте с друга категория или търсене',
      close: 'Затвори',
      contactUs: 'Свържете се с нас',
    },
    en: {
      home: 'Home',
      news: 'News',
      title: 'News & Announcements',
      subtitle: 'Latest information about competitions, events, and important announcements from the club',
      searchPlaceholder: 'Search news...',
      all: 'All',
      competitions: 'Competitions',
      events: 'Events',
      announcements: 'Announcements',
      newsCategory: 'News',
      important: '⭐ Important',
      readMore: 'Read more',
      noNews: 'No news found',
      tryAnother: 'Try another category or search',
      close: 'Close',
      contactUs: 'Contact Us',
    },
  }

  const t = content[language]

  const newsCategories = [
    { id: 'all', name: t.all },
    { id: 'competitions', name: t.competitions },
    { id: 'events', name: t.events },
    { id: 'announcements', name: t.announcements },
  ]

  // Get text based on language - supports both old format (titleEn) and new format (title.en)
  const getText = (item, field) => {
    const value = item[field]
    if (typeof value === 'object' && value !== null) {
      return value[language] || value.bg || ''
    }
    const langField = language === 'en' ? `${field}En` : field
    return item[langField] || item[field] || ''
  }

  const filteredNews = newsItems.filter(item => {
    if (item.published === false) return false
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const title = getText(item, 'title').toLowerCase()
    const excerpt = getText(item, 'excerpt').toLowerCase()
    const matchesSearch = title.includes(searchQuery.toLowerCase()) ||
                         excerpt.includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredPost = newsItems.find(item => item.featured && item.published !== false)

  return (
    <div className="min-h-screen bg-cream-50 pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-levski-900 to-levski-800 py-16">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-levski-300 text-sm mb-4">
            <Link to="/" className="hover:text-white transition-colors">{t.home}</Link>
            <span>/</span>
            <span className="text-white">{t.news}</span>
          </div>
          <h1 className="text-white mb-4">{t.title}</h1>
          <p className="text-xl text-levski-200 max-w-2xl">{t.subtitle}</p>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200 transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {newsCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-levski-500 text-white shadow-levski'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Featured Post */}
          {featuredPost && selectedCategory === 'all' && !searchQuery && (
            <div className="lg:col-span-2">
              <div
                className="bg-gradient-to-br from-levski-500 to-levski-700 rounded-3xl overflow-hidden cursor-pointer group"
                onClick={() => setExpandedArticle(featuredPost)}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="h-64 md:h-full bg-levski-400/30 flex items-center justify-center relative overflow-hidden">
                    {featuredPost.imageUrl ? (
                      <img 
                        src={featuredPost.imageUrl} 
                        alt={getText(featuredPost, 'title')}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img 
                        src="https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=600&auto=format&fit=crop"
                        alt={getText(featuredPost, 'title')}
                        className="w-full h-full object-cover opacity-50"
                      />
                    )}
                  </div>
                  <div className="p-8 flex flex-col justify-center text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-gold-400 text-levski-900 text-xs font-semibold rounded-full">
                        {t.important}
                      </span>
                      <span className="text-levski-200 text-sm">{featuredPost.date}</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold mb-4 group-hover:text-gold-200 transition-colors">
                      {getText(featuredPost, 'title')}
                    </h2>
                    <p className="text-levski-100 mb-6 line-clamp-3">
                      {getText(featuredPost, 'excerpt')}
                    </p>
                    <span className="inline-flex items-center gap-2 text-gold-300 font-semibold group-hover:gap-4 transition-all">
                      {t.readMore}
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* News Grid */}
          <div className={`${featuredPost && selectedCategory === 'all' && !searchQuery ? 'lg:col-span-1' : 'lg:col-span-3'}`}>
            <div className={`grid ${featuredPost && selectedCategory === 'all' && !searchQuery ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
              {filteredNews.filter(item => !item.featured || selectedCategory !== 'all' || searchQuery).map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer group"
                  onClick={() => setExpandedArticle(item)}
                >
                  <div className="h-40 bg-gradient-to-br from-levski-200 to-levski-300 flex items-center justify-center relative overflow-hidden">
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={getText(item, 'title')}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg className="w-12 h-12 text-levski-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[item.category] || categoryColors.news}`}>
                        {newsCategories.find(c => c.id === item.category)?.name || item.category}
                      </span>
                      <span className="text-sm text-gray-500">{item.date}</span>
                    </div>
                    <h3 className="font-display font-bold text-gray-800 mb-2 group-hover:text-levski-600 transition-colors">
                      {getText(item, 'title')}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {getText(item, 'excerpt')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">{t.noNews}</h3>
            <p className="text-gray-500">{t.tryAnother}</p>
          </div>
        )}
      </div>

      {/* Article Modal */}
      {expandedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setExpandedArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="h-64 bg-gradient-to-br from-levski-400 to-levski-600 relative overflow-hidden">
              {expandedArticle.imageUrl ? (
                <img 
                  src={expandedArticle.imageUrl} 
                  alt={getText(expandedArticle, 'title')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src="https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=800&auto=format&fit=crop"
                  alt={getText(expandedArticle, 'title')}
                  className="w-full h-full object-cover opacity-50"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <button
                onClick={() => setExpandedArticle(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${categoryColors[expandedArticle.category] || categoryColors.news}`}>
                  {newsCategories.find(c => c.id === expandedArticle.category)?.name || expandedArticle.category}
                </span>
                <span className="text-gray-500">{expandedArticle.date}</span>
              </div>

              <h2 className="text-3xl font-display font-bold text-gray-800 mb-6">
                {getText(expandedArticle, 'title')}
              </h2>

              <div className="prose prose-lg max-w-none text-gray-600">
                {getText(expandedArticle, 'content').split('\n\n').map((paragraph, i) => (
                  <p key={i} className="mb-4">{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
                <button
                  onClick={() => setExpandedArticle(null)}
                  className="btn-secondary"
                >
                  {t.close}
                </button>
                <Link
                  to="/contact"
                  className="btn-primary"
                  onClick={() => setExpandedArticle(null)}
                >
                  {t.contactUs}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
