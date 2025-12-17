import { useState } from 'react'
import { useData } from '../../contexts/DataContext'

export default function AdminRegistrations() {
  const { data, updateItem, deleteItem } = useData()
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedRegistration, setSelectedRegistration] = useState(null)

  const statuses = [
    { value: 'all', label: 'Всички' },
    { value: 'new', label: 'Нови' },
    { value: 'contacted', label: 'Свързани' },
    { value: 'scheduled', label: 'Насрочени' },
    { value: 'completed', label: 'Завършени' },
    { value: 'cancelled', label: 'Отказани' },
  ]

  const statusColors = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-yellow-100 text-yellow-700',
    scheduled: 'bg-purple-100 text-purple-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-gray-100 text-gray-600',
  }

  const filteredRegistrations = selectedStatus === 'all'
    ? data.registrations
    : data.registrations?.filter(r => r.status === selectedStatus)

  const updateStatus = (id, status) => {
    updateItem('registrations', id, { status })
  }

  const handleDelete = (id) => {
    if (window.confirm('Сигурни ли сте, че искате да изтриете тази заявка?')) {
      deleteItem('registrations', id)
      setSelectedRegistration(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Заявки за пробен урок</h1>
        <p className="text-gray-500 mt-1">Управлявайте заявките за записване</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {statuses.slice(1).map((status) => {
          const count = data.registrations?.filter(r => r.status === status.value).length || 0
          return (
            <button
              key={status.value}
              onClick={() => setSelectedStatus(status.value)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedStatus === status.value
                  ? 'bg-levski-600 text-white'
                  : 'bg-white hover:bg-gray-50'
              }`}
            >
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-sm opacity-75">{status.label}</p>
            </button>
          )
        })}
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {statuses.map((status) => (
          <button
            key={status.value}
            onClick={() => setSelectedStatus(status.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedStatus === status.value
                ? 'bg-levski-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {status.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Registrations list */}
        <div className="lg:col-span-2 space-y-4">
          {filteredRegistrations?.length > 0 ? (
            filteredRegistrations.map((reg) => (
              <div
                key={reg.id}
                onClick={() => setSelectedRegistration(reg)}
                className={`bg-white rounded-xl p-4 cursor-pointer transition-all ${
                  selectedRegistration?.id === reg.id
                    ? 'ring-2 ring-levski-500'
                    : 'hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">{reg.parentName}</h3>
                    <p className="text-sm text-gray-500">
                      {reg.childName}, {reg.childAge} години • {reg.childLevel}
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[reg.status] || statusColors.new}`}>
                    {statuses.find(s => s.value === reg.status)?.label || 'Нова'}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {reg.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {reg.phone}
                  </span>
                </div>
                {reg.createdAt && (
                  <p className="text-xs text-gray-400 mt-2">
                    Получена: {new Date(reg.createdAt).toLocaleString('bg-BG')}
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500 bg-white rounded-2xl">
              Няма заявки в тази категория
            </div>
          )}
        </div>

        {/* Selected registration details */}
        <div className="lg:col-span-1">
          {selectedRegistration ? (
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-gray-900">Детайли</h3>
                <button
                  onClick={() => setSelectedRegistration(null)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Родител</p>
                  <p className="font-medium text-gray-900">{selectedRegistration.parentName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Имейл</p>
                  <a href={`mailto:${selectedRegistration.email}`} className="text-levski-600 hover:underline">
                    {selectedRegistration.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Телефон</p>
                  <a href={`tel:${selectedRegistration.phone}`} className="text-levski-600 hover:underline">
                    {selectedRegistration.phone}
                  </a>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Дете</p>
                  <p className="font-medium text-gray-900">{selectedRegistration.childName}</p>
                  <p className="text-sm text-gray-500">
                    {selectedRegistration.childAge} години • {selectedRegistration.childLevel}
                  </p>
                </div>
                {selectedRegistration.preferredDays && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Предпочитани дни</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedRegistration.preferredDays.map(day => (
                        <span key={day} className="px-2 py-1 bg-gray-100 rounded text-sm">
                          {day}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {selectedRegistration.notes && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Бележки</p>
                    <p className="text-sm text-gray-600">{selectedRegistration.notes}</p>
                  </div>
                )}

                {/* Status update */}
                <div className="pt-4 border-t">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Промени статус</p>
                  <div className="grid grid-cols-2 gap-2">
                    {statuses.slice(1).map((status) => (
                      <button
                        key={status.value}
                        onClick={() => updateStatus(selectedRegistration.id, status.value)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedRegistration.status === status.value
                            ? statusColors[status.value]
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {status.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t flex gap-2">
                  <a
                    href={`mailto:${selectedRegistration.email}`}
                    className="flex-1 btn-primary text-center text-sm py-2"
                  >
                    Изпрати имейл
                  </a>
                  <button
                    onClick={() => handleDelete(selectedRegistration.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 shadow-sm text-center text-gray-500">
              <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p>Изберете заявка за преглед</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

