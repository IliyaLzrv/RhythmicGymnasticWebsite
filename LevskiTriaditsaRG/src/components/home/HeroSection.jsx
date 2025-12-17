import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

export default function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-pattern">
        {/* Decorative Elements */}
        <div className="absolute inset-0 decorative-dots opacity-30" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-gold-400/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-levski-400/20 rounded-full blur-3xl animate-pulse-slow animation-delay-200" />
        
        {/* Geometric Shapes */}
        <svg className="absolute top-1/4 right-1/4 w-32 h-32 text-white/5 animate-float" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-1/3 left-1/4 w-24 h-24 text-gold-400/10 animate-float animation-delay-300" viewBox="0 0 100 100">
          <polygon points="50,10 90,90 10,90" fill="currentColor" />
        </svg>
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
              <span className="text-white/90 text-sm font-medium">{t('hero.enrollmentOpen')}</span>
            </div>
            
            <h1 className="text-white mb-6 animate-slide-up">
              <span className="block text-gold-400 text-lg md:text-xl font-medium mb-2">
                {t('hero.rhythmicGymnasticsClub')}
              </span>
              <span className="block">{t('hero.clubName')}</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-slide-up animation-delay-100">
              {t('hero.descriptionStart')}{' '}
              <span className="text-gold-400 font-semibold">{t('hero.age')}</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up animation-delay-200">
              <Link
                to="/registration"
                className="btn-gold text-lg px-10 py-5"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {t('hero.bookTrialLesson')}
                </span>
              </Link>
              <Link
                to="/schedule"
                className="btn-secondary bg-white/10 border-white/30 text-white hover:bg-white/20 px-8 py-5"
              >
                {t('hero.viewSchedule')}
              </Link>
            </div>
            
            {/* Trust Badges */}
            <div className="mt-12 grid grid-cols-3 gap-6 animate-slide-up animation-delay-300">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-gold-400">{t('hero.yearsExperienceValue')}</div>
                <div className="text-white/60 text-sm">{t('hero.yearsExperienceLabel')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-gold-400">{t('hero.gymnastsValue')}</div>
                <div className="text-white/60 text-sm">{t('hero.gymnastsLabel')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-gold-400">{t('hero.medalsValue')}</div>
                <div className="text-white/60 text-sm">{t('hero.medalsLabel')}</div>
              </div>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="hidden lg:block relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* Hero Image */}
              <img 
                src="http://levski-triaditza.com/images/slider/DSC09093.jpg" 
                alt={t('hero.gymnastImagePlaceholder')}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-levski-900/50 to-transparent" />
            </div>
            
            {/* Floating Achievement Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{t('hero.europeanChampionship')}</div>
                  <div className="text-sm text-gray-500">{t('hero.fifthPlaceEnsemble')}</div>
                </div>
              </div>
            </div>
            
            {/* Floating Stats Badge */}
            <div className="absolute -top-4 -right-4 bg-levski-600 text-white rounded-2xl shadow-xl p-4 animate-float animation-delay-200">
              <div className="text-center">
                <div className="text-2xl font-bold">{t('hero.christmasEventDate')}</div>
                <div className="text-xs text-levski-200">{t('hero.christmasEventTitle')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
