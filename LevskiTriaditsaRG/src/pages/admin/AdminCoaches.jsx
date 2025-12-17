import { useState, useRef } from 'react'
import { useData } from '../../contexts/DataContext'

export default function AdminCoaches() {
  const { data, addItem, updateItem, deleteItem } = useData()
  const [isEditing, setIsEditing] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const fileInputRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    role: '',
    roleEn: '',
    specialties: [],
    specialtiesEn: [],
    experience: '',
    experienceEn: '',
    bio: '',
    bioEn: '',
    achievements: [],
    achievementsEn: [],
    image: null,
    active: true,
  })

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAdd = () => {
    setFormData({
      name: '',
      nameEn: '',
      role: '',
      roleEn: '',
      specialties: [],
      specialtiesEn: [],
      experience: '',
      experienceEn: '',
      bio: '',
      bioEn: '',
      achievements: [],
      achievementsEn: [],
      image: null,
      active: true,
    })
    setIsAdding(true)
    setIsEditing(null)
  }

  const handleEdit = (item) => {
    setFormData(item)
    setIsEditing(item.id)
    setIsAdding(false)
  }

  const handleSave = () => {
    if (isAdding) {
      addItem('coaches', formData)
    } else {
      updateItem('coaches', isEditing, formData)
    }
    setIsAdding(false)
    setIsEditing(null)
  }

  const handleDelete = (id) => {
    if (window.confirm('Сигурни ли сте, че искате да изтриете този треньор?')) {
      deleteItem('coaches', id)
    }
  }

  const handleCancel = () => {
    setIsAdding(false)
    setIsEditing(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Треньори</h1>
          <p className="text-gray-500 mt-1">Управлявайте профилите на треньорите</p>
        </div>
        <button onClick={handleAdd} className="btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Добави треньор
        </button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || isEditing) && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-display font-bold text-lg text-gray-900 mb-4">
            {isAdding ? 'Нов треньор' : 'Редактиране'}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Image upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Снимка</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-levski-400 transition-colors flex items-center justify-center overflow-hidden"
              >
                {formData.image ? (
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4">
                    <svg className="w-12 h-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <p className="text-gray-400 text-sm mt-2">Качете снимка</p>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Bulgarian fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Име (BG)</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="Име на треньора"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Роля (BG)</label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="Напр. Главен треньор"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Опит (BG)</label>
                <input
                  type="text"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="Напр. 15+ години"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Биография (BG)</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={3}
                  placeholder="Кратка биография"
                />
              </div>
            </div>

            {/* English fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name (EN)</label>
                <input
                  type="text"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="Coach name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role (EN)</label>
                <input
                  type="text"
                  value={formData.roleEn}
                  onChange={(e) => setFormData({ ...formData, roleEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="E.g. Head Coach"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (EN)</label>
                <input
                  type="text"
                  value={formData.experienceEn}
                  onChange={(e) => setFormData({ ...formData, experienceEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="E.g. 15+ years"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio (EN)</label>
                <textarea
                  value={formData.bioEn}
                  onChange={(e) => setFormData({ ...formData, bioEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={3}
                  placeholder="Short biography"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="rounded text-levski-600 focus:ring-levski-500"
              />
              <span className="text-sm text-gray-700">Активен</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <button onClick={handleCancel} className="btn-secondary">
              Отказ
            </button>
            <button onClick={handleSave} className="btn-primary">
              Запази
            </button>
          </div>
        </div>
      )}

      {/* Coaches grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.coaches?.map((coach) => (
          <div key={coach.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
            <div className="aspect-[4/3] bg-gradient-to-br from-levski-100 to-levski-200 relative">
              {coach.image ? (
                <img src={coach.image} alt={coach.name} className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <svg className="w-20 h-20 text-levski-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              )}
              {!coach.active && (
                <div className="absolute top-2 right-2 px-2 py-1 bg-gray-800/80 text-white text-xs rounded-full">
                  Неактивен
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-display font-bold text-lg text-gray-900">{coach.name}</h3>
              <p className="text-levski-600 text-sm">{coach.role}</p>
              <p className="text-gray-500 text-sm mt-1">{coach.experience}</p>
              <p className="text-gray-600 text-sm mt-2 line-clamp-2">{coach.bio}</p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleEdit(coach)}
                  className="flex-1 btn-secondary py-2 text-sm"
                >
                  Редактирай
                </button>
                <button
                  onClick={() => handleDelete(coach.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(!data.coaches || data.coaches.length === 0) && (
        <div className="text-center py-12 text-gray-500 bg-white rounded-2xl">
          Няма добавени треньори
        </div>
      )}
    </div>
  )
}

