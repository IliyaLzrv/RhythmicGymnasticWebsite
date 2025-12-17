import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { useDataContext } from '../../contexts/DataContext'

const content = {
  bg: {
    sectionTitle: 'Последни новини',
    title: 'Актуално от клуба',
    subtitle: 'Следете новините за състезания, събития и важни съобщения',
    featured: '⭐ Важно',
    readMore: 'Прочетете повече',
    viewAll: 'Вижте всички новини →',
    categories: {
      events: 'Събития',
      competitions: 'Състезания',
      announcements: 'Обяви',
    },
  },
  en: {
    sectionTitle: 'Latest News',
    title: 'Club Updates',
    subtitle: 'Follow the news about competitions, events and important announcements',
    featured: '⭐ Featured',
    readMore: 'Read More',
    viewAll: 'View All News →',
    categories: {
      events: 'Events',
      competitions: 'Competitions',
      announcements: 'Announcements',
    },
  },
}

const categoryColors = {
  'events': 'bg-pink-100 text-pink-700',
  'competitions': 'bg-levski-100 text-levski-700',
  'announcements': 'bg-green-100 text-green-700',
}

export default function NewsPreview() {
  const { language } = useLanguage()
  const { newsItems } = useDataContext()
  const t = content[language]

  // Get first 3 news items
  const latestNews = newsItems.slice(0, 3)
  const featuredPost = latestNews.find(n => n.featured) || latestNews[0]
  const otherPosts = latestNews.filter(n => n.id !== featuredPost?.id)

  return (
    <section className="section-padding bg-white">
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

        <div className="grid lg:grid-cols-3 gap-8 mt-12">
          {/* Featured Post */}
          {featuredPost && (
            <div className="lg:col-span-2">
              <Link
                to="/news"
                className="group block bg-gradient-to-br from-levski-50 to-cream-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Image */}
                  <div className="relative h-64 md:h-full bg-gradient-to-br from-levski-400 to-levski-600">
                    {featuredPost.imageUrl ? (
                      <img 
                        src={featuredPost.imageUrl}
                        alt={featuredPost.title[language]}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-20 h-20 text-levski-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gold-400 text-levski-900 text-sm font-semibold rounded-full">
                        {t.featured}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[featuredPost.category]}`}>
                        {t.categories[featuredPost.category]}
                      </span>
                      <span className="text-sm text-gray-500">{featuredPost.date}</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-gray-800 mb-4 group-hover:text-levski-600 transition-colors">
                      {featuredPost.title[language]}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {featuredPost.excerpt[language]}
                    </p>
                    <span className="inline-flex items-center gap-2 text-levski-600 font-semibold group-hover:gap-4 transition-all">
                      {t.readMore}
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Other Posts */}
          <div className="space-y-6">
            {otherPosts.map((post) => (
              <Link
                key={post.id}
                to="/news"
                className="group block bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[post.category]}`}>
                    {t.categories[post.category]}
                  </span>
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                <h3 className="font-display font-bold text-gray-800 mb-2 group-hover:text-levski-600 transition-colors">
                  {post.title[language]}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {post.excerpt[language]}
                </p>
              </Link>
            ))}

            <Link
              to="/news"
              className="block text-center py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 hover:border-levski-300 hover:text-levski-600 transition-all"
            >
              {t.viewAll}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
