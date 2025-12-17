import { useState } from 'react'
import { useData } from '../../contexts/DataContext'

export default function AdminGroups() {
  const { data, addItem, updateItem, deleteItem } = useData()
  const [isEditing, setIsEditing] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    ageRange: '',
    ageRangeEn: '',
    description: '',
    descriptionEn: '',
    schedule: [],
    coachId: null,
    color: 'blue',
    active: true,
  })

  const colors = [
    { value: 'pink', label: 'Розово', class: 'bg-pink-100 text-pink-700' },
    { value: 'blue', label: 'Синьо', class: 'bg-blue-100 text-blue-700' },
    { value: 'purple', label: 'Лилаво', class: 'bg-purple-100 text-purple-700' },
    { value: 'green', label: 'Зелено', class: 'bg-green-100 text-green-700' },
    { value: 'gold', label: 'Златно', class: 'bg-amber-100 text-amber-700' },
  ]

  const days = ['Понеделник', 'Вторник', 'Сряда', 'Четвъртък', 'Петък', 'Събота', 'Неделя']
  const daysEn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  const handleAdd = () => {
    setFormData({
      name: '',
      nameEn: '',
      ageRange: '',
      ageRangeEn: '',
      description: '',
      descriptionEn: '',
      schedule: [],
      coachId: data.coaches?.[0]?.id || null,
      color: 'blue',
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
      addItem('groups', formData)
    } else {
      updateItem('groups', isEditing, formData)
    }
    setIsAdding(false)
    setIsEditing(null)
  }

  const handleDelete = (id) => {
    if (window.confirm('Сигурни ли сте, че искате да изтриете тази група?')) {
      deleteItem('groups', id)
    }
  }

  const handleCancel = () => {
    setIsAdding(false)
    setIsEditing(null)
  }

  const addScheduleSlot = () => {
    setFormData({
      ...formData,
      schedule: [...formData.schedule, { day: 'Понеделник', dayEn: 'Monday', time: '10:00 - 11:30' }]
    })
  }

  const updateScheduleSlot = (index, field, value) => {
    const newSchedule = [...formData.schedule]
    newSchedule[index][field] = value
    // Auto-fill English day if Bulgarian day changes
    if (field === 'day') {
      const dayIndex = days.indexOf(value)
      newSchedule[index].dayEn = daysEn[dayIndex]
    }
    setFormData({ ...formData, schedule: newSchedule })
  }

  const removeScheduleSlot = (index) => {
    setFormData({
      ...formData,
      schedule: formData.schedule.filter((_, i) => i !== index)
    })
  }

  const getCoachName = (coachId) => {
    const coach = data.coaches?.find(c => c.id === coachId)
    return coach?.name || 'Не е избран'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Групи</h1>
          <p className="text-gray-500 mt-1">Управлявайте тренировъчните групи и графика</p>
        </div>
        <button onClick={handleAdd} className="btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Добави група
        </button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || isEditing) && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-display font-bold text-lg text-gray-900 mb-4">
            {isAdding ? 'Нова група' : 'Редактиране'}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Bulgarian fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Име на групата (BG)</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="Напр. Мини гимнастички"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Възраст (BG)</label>
                <input
                  type="text"
                  value={formData.ageRange}
                  onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="Напр. 3-4 години"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Описание (BG)</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={3}
                  placeholder="Описание на групата"
                />
              </div>
            </div>

            {/* English fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Group Name (EN)</label>
                <input
                  type="text"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="E.g. Mini Gymnasts"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age Range (EN)</label>
                <input
                  type="text"
                  value={formData.ageRangeEn}
                  onChange={(e) => setFormData({ ...formData, ageRangeEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="E.g. 3-4 years"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description (EN)</label>
                <textarea
                  value={formData.descriptionEn}
                  onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={3}
                  placeholder="Group description"
                />
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">График</label>
              <button
                type="button"
                onClick={addScheduleSlot}
                className="text-sm text-levski-600 hover:text-levski-700"
              >
                + Добави час
              </button>
            </div>
            <div className="space-y-2">
              {formData.schedule.map((slot, index) => (
                <div key={index} className="flex items-center gap-3">
                  <select
                    value={slot.day}
                    onChange={(e) => updateScheduleSlot(index, 'day', e.target.value)}
                    className="px-4 py-2 rounded-xl border border-gray-200 focus:border-levski-500"
                  >
                    {days.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={slot.time}
                    onChange={(e) => updateScheduleSlot(index, 'time', e.target.value)}
                    className="px-4 py-2 rounded-xl border border-gray-200 focus:border-levski-500"
                    placeholder="10:00 - 11:30"
                  />
                  <button
                    type="button"
                    onClick={() => removeScheduleSlot(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              {formData.schedule.length === 0 && (
                <p className="text-gray-400 text-sm">Няма добавени часове</p>
              )}
            </div>
          </div>

          {/* Other options */}
          <div className="grid sm:grid-cols-3 gap-4 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Треньор</label>
              <select
                value={formData.coachId || ''}
                onChange={(e) => setFormData({ ...formData, coachId: parseInt(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500"
              >
                <option value="">Изберете треньор</option>
                {data.coaches?.map(coach => (
                  <option key={coach.id} value={coach.id}>{coach.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Цвят</label>
              <select
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500"
              >
                {colors.map(color => (
                  <option key={color.value} value={color.value}>{color.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="rounded text-levski-600 focus:ring-levski-500"
                />
                <span className="text-sm text-gray-700">Активна група</span>
              </label>
            </div>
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

      {/* Groups list */}
      <div className="grid md:grid-cols-2 gap-6">
        {data.groups?.map((group) => {
          const colorClass = colors.find(c => c.value === group.color)?.class || colors[0].class
          return (
            <div key={group.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
                      {group.ageRange}
                    </span>
                    {!group.active && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                        Неактивна
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900">{group.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{group.description}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Треньор: {getCoachName(group.coachId)}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    {group.schedule?.map((s, i) => (
                      <div key={i}>{s.day}: {s.time}</div>
                    ))}
                    {(!group.schedule || group.schedule.length === 0) && 'Няма график'}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleEdit(group)}
                  className="flex-1 btn-secondary py-2 text-sm"
                >
                  Редактирай
                </button>
                <button
                  onClick={() => handleDelete(group.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {(!data.groups || data.groups.length === 0) && (
        <div className="text-center py-12 text-gray-500 bg-white rounded-2xl">
          Няма добавени групи
        </div>
      )}
    </div>
  )
}

