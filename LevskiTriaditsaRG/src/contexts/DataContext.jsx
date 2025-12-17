import { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

// Initial data based on the actual Levski-Triaditza website
const initialData = {
  coaches: [
    {
      id: 1,
      name: 'Валентина Ганева-Щерева',
      type: 'coach',
      specialties: ['Мини гимнастички', 'Начинаещи', 'Методика'],
      experience: 25,
      achievements: ['Заслужил треньор на България', 'Подготвила над 50 национални състезателки'],
      bio: 'Основател и главен треньор на клуба с над 25 години опит в художествената гимнастика.',
      imageUrl: 'http://levski-triaditza.com/images/coaches/coach1.jpg',
      active: true,
    },
    {
      id: 2,
      name: 'Боряна Калейн',
      type: 'coach',
      specialties: ['ДМВ', 'Състезателни', 'Елит'],
      experience: 15,
      achievements: ['Световна шампионка', 'Олимпийски медалист', 'Европейска шампионка'],
      bio: 'Една от най-успешните български гимнастички, световна и европейска шампионка, олимпийски медалист.',
      imageUrl: 'http://levski-triaditza.com/images/coaches/coach2.jpg',
      active: true,
    },
    {
      id: 3,
      name: 'Мариана Пищалова',
      type: 'coach',
      specialties: ['ДМВ до 11г', 'Подготовка'],
      experience: 15,
      achievements: ['Бивша национална състезателка', 'Педагогическо образование'],
      bio: 'Експерт в работата с млади таланти, подготвя гимнастички за състезателно ниво.',
      imageUrl: null,
      active: true,
    },
    {
      id: 4,
      name: 'Мария Кънчева',
      type: 'coach',
      specialties: ['Начинаещи', '5-6 години'],
      experience: 12,
      achievements: ['Педагогическо образование', 'Специализация в детска психология'],
      bio: 'Специализира в работата с най-малките гимнастички.',
      imageUrl: null,
      active: true,
    },
    {
      id: 5,
      name: 'Белла Каратанчева',
      type: 'coach',
      specialties: ['ДСВ', 'Елит'],
      experience: 18,
      achievements: ['Бивша национална състезателка', 'Международен съдийски лиценз'],
      bio: 'Подготвя състезателките за най-високото ниво, международен съдия.',
      imageUrl: null,
      active: true,
    },
  ],
  newsItems: [
    {
      id: 1,
      title: { bg: 'Коледно тържество 2025', en: 'Christmas Celebration 2025' },
      excerpt: { 
        bg: 'На 19.12.2025г. в залата на клуба родителите ще можете да наблюдавате открити тренировки.', 
        en: 'On December 19, 2025, parents will be able to observe open training sessions in the club hall.' 
      },
      content: { 
        bg: 'На 19.12.2025г. в залата на клуба родителите ще можете да наблюдавате открити тренировки на начинаещи 3-4 годишни, 5-6 годишни, гимнастика за всички 7-12 годишни, напреднала група.\n\nЗаповядайте да видите напредъка на вашите деца!', 
        en: 'On December 19, 2025, parents will be able to observe open training sessions for beginners aged 3-4, 5-6, gymnastics for all 7-12 year olds, and the advanced group.\n\nCome and see the progress of your children!' 
      },
      date: '28.11.2025',
      category: 'events',
      featured: true,
      imageUrl: 'http://levski-triaditza.com/images/slider/DSC09113.jpg',
      published: true,
    },
    {
      id: 2,
      title: { bg: 'Държавно клубно първенство', en: 'National Club Championship' },
      excerpt: { 
        bg: 'На 8.11. 12те най-добри клуба в страната се състезаваха за титлата Клубен шампион на България.', 
        en: 'On November 8, the 12 best clubs in the country competed for the title of Club Champion of Bulgaria.' 
      },
      content: { 
        bg: 'На 8.11. 12те най-добри клуба в страната се състезаваха за титлата Клубен шампион на България. Състезанието е зрелищно, различно, с преки двубои, тактика и малко късмет.\n\nНашият клуб се представи отлично!', 
        en: 'On November 8, the 12 best clubs in the country competed for the title of Club Champion of Bulgaria. The competition is spectacular, different, with direct duels, tactics and a bit of luck.\n\nOur club performed excellently!' 
      },
      date: '09.11.2025',
      category: 'competitions',
      featured: false,
      imageUrl: 'http://levski-triaditza.com/images/slider/DSC09093.jpg',
      published: true,
    },
    {
      id: 3,
      title: { bg: 'Европейско първенство в Талин', en: 'European Championship in Tallinn' },
      excerpt: { 
        bg: 'На 04-08.06. в Талин, Естония се проведе континентално първенство.', 
        en: 'On June 4-8, the continental championship was held in Tallinn, Estonia.' 
      },
      content: { 
        bg: 'На 04-08.06. в Талин, Естония се проведе континентално първенство, където състезателките на клуба бяха част от представителния отбор на България. Ансамбъл девойки се класира на пето място.\n\nПоздравления за отличното представяне!', 
        en: 'On June 4-8, the continental championship was held in Tallinn, Estonia, where the club athletes were part of the Bulgarian national team. The junior ensemble finished fifth.\n\nCongratulations on the excellent performance!' 
      },
      date: '08.06.2025',
      category: 'competitions',
      featured: false,
      imageUrl: 'http://levski-triaditza.com/images/slider/DSC09119.jpg',
      published: true,
    },
  ],
  galleryImages: [
    { 
      id: 1, 
      category: { bg: 'Състезания', en: 'Competitions' }, 
      title: { bg: 'Европейско първенство 2024', en: 'European Championship 2024' }, 
      url: 'http://levski-triaditza.com/images/slider/DSC09093.jpg' 
    },
    { 
      id: 2, 
      category: { bg: 'Тренировки', en: 'Training' }, 
      title: { bg: 'Тренировка с обръч', en: 'Hoop Training' }, 
      url: 'http://levski-triaditza.com/images/slider/DSC09097.jpg' 
    },
    { 
      id: 3, 
      category: { bg: 'Състезания', en: 'Competitions' }, 
      title: { bg: 'Отбор ДМВ 2024', en: 'JDC Team 2024' }, 
      url: 'http://levski-triaditza.com/images/slider/DSC09108.jpg' 
    },
    { 
      id: 4, 
      category: { bg: 'Състезания', en: 'Competitions' }, 
      title: { bg: 'Държавно първенство', en: 'National Championship' }, 
      url: 'http://levski-triaditza.com/images/slider/DSC09113.jpg' 
    },
    { 
      id: 5, 
      category: { bg: 'Тренировки', en: 'Training' }, 
      title: { bg: 'Работа с лента', en: 'Ribbon Work' }, 
      url: 'http://levski-triaditza.com/images/slider/DSC09119.jpg' 
    },
    { 
      id: 6, 
      category: { bg: 'Събития', en: 'Events' }, 
      title: { bg: 'Коледно тържество', en: 'Christmas Celebration' }, 
      url: 'http://levski-triaditza.com/images/slider/DSC09093.jpg' 
    },
  ],
  groups: [
    {
      id: 'mini-3-4',
      name: { bg: 'Мини гимнастички', en: 'Mini Gymnasts' },
      ageRange: { bg: '3-4 години', en: '3-4 years' },
      description: { bg: 'Първи стъпки в гимнастиката чрез игри и забавление', en: 'First steps in gymnastics through games and fun' },
      schedule: [
        { day: { bg: 'Понеделник', en: 'Monday' }, time: '09:00 - 10:30' },
        { day: { bg: 'Сряда', en: 'Wednesday' }, time: '09:00 - 10:30' },
        { day: { bg: 'Петък', en: 'Friday' }, time: '09:00 - 10:30' },
      ],
      coachId: 1,
      color: 'pink',
      active: true,
    },
    {
      id: 'beginners-5-6',
      name: { bg: 'Начинаещи', en: 'Beginners' },
      ageRange: { bg: '5-6 години', en: '5-6 years' },
      description: { bg: 'Основи на техниката и работа с уреди', en: 'Basics of technique and work with apparatus' },
      schedule: [
        { day: { bg: 'Понеделник', en: 'Monday' }, time: '11:00 - 12:30' },
        { day: { bg: 'Вторник', en: 'Tuesday' }, time: '11:00 - 12:30' },
        { day: { bg: 'Четвъртък', en: 'Thursday' }, time: '11:00 - 12:30' },
        { day: { bg: 'Събота', en: 'Saturday' }, time: '10:00 - 12:00' },
      ],
      coachId: 4,
      color: 'blue',
      active: true,
    },
  ],
  settings: {
    clubName: { bg: 'КХГ Левски-Триадица', en: 'RGC Levski-Triaditza' },
    email: 'info@levski-triaditza.com',
    phone: '+359 888 123 456',
    address: { bg: 'София, България, зала „Левски-Триадица"', en: 'Sofia, Bulgaria, Levski-Triaditza Hall' },
    workingHours: { bg: 'Пон-Пет: 09:00-20:00, Съб: 09:00-14:00', en: 'Mon-Fri: 09:00-20:00, Sat: 09:00-14:00' },
    socialLinks: {
      facebook: 'https://facebook.com/levskitriaditza',
      instagram: 'https://instagram.com/levskitriaditza',
      youtube: 'https://youtube.com/@levskitriaditza',
    },
  },
  registrations: [],
}

export function DataProvider({ children }) {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('siteData')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Merge with initial data to ensure all fields exist
        return { ...initialData, ...parsed }
      } catch {
        return initialData
      }
    }
    return initialData
  })

  useEffect(() => {
    localStorage.setItem('siteData', JSON.stringify(data))
  }, [data])

  const updateData = (key, newData) => {
    setData(prev => ({
      ...prev,
      [key]: newData,
    }))
  }

  const addItem = (key, item) => {
    setData(prev => ({
      ...prev,
      [key]: [...prev[key], { ...item, id: Date.now() }],
    }))
  }

  const updateItem = (key, id, updates) => {
    setData(prev => ({
      ...prev,
      [key]: prev[key].map(item => 
        item.id === id ? { ...item, ...updates } : item
      ),
    }))
  }

  const deleteItem = (key, id) => {
    setData(prev => ({
      ...prev,
      [key]: prev[key].filter(item => item.id !== id),
    }))
  }

  const addRegistration = (registration) => {
    setData(prev => ({
      ...prev,
      registrations: [...prev.registrations, { ...registration, id: Date.now(), createdAt: new Date().toISOString() }],
    }))
  }

  const resetData = () => {
    setData(initialData)
    localStorage.setItem('siteData', JSON.stringify(initialData))
  }

  return (
    <DataContext.Provider value={{ 
      // Expose data directly for easy access
      coaches: data.coaches,
      newsItems: data.newsItems,
      galleryImages: data.galleryImages,
      groups: data.groups,
      settings: data.settings,
      registrations: data.registrations,
      // Also expose raw data and mutation functions
      data, 
      updateData, 
      addItem, 
      updateItem, 
      deleteItem,
      addRegistration,
      resetData 
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useDataContext() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useDataContext must be used within a DataProvider')
  }
  return context
}

// Alias for backward compatibility
export const useData = useDataContext
