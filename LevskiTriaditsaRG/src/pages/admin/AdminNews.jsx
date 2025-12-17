import { useState } from 'react'
import { useData } from '../../contexts/DataContext'

export default function AdminNews() {
  const { data, addItem, updateItem, deleteItem } = useData()
  const [isEditing, setIsEditing] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    titleEn: '',
    excerpt: '',
    excerptEn: '',
    content: '',
    contentEn: '',
    category: 'news',
    featured: false,
    published: true,
  })

  const categories = [
    { value: 'news', label: 'Новини' },
    { value: 'events', label: 'Събития' },
    { value: 'competitions', label: 'Състезания' },
    { value: 'announcements', label: 'Съобщения' },
  ]

  const handleAdd = () => {
    setFormData({
      title: '',
      titleEn: '',
      excerpt: '',
      excerptEn: '',
      content: '',
      contentEn: '',
      category: 'news',
      featured: false,
      published: true,
      date: new Date().toISOString().split('T')[0],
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
      addItem('news', formData)
    } else {
      updateItem('news', isEditing, formData)
    }
    setIsAdding(false)
    setIsEditing(null)
  }

  const handleDelete = (id) => {
    if (window.confirm('Сигурни ли сте, че искате да изтриете тази новина?')) {
      deleteItem('news', id)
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
          <h1 className="text-2xl font-display font-bold text-gray-900">Новини</h1>
          <p className="text-gray-500 mt-1">Управлявайте новините и съобщенията на сайта</p>
        </div>
        <button onClick={handleAdd} className="btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Добави новина
        </button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || isEditing) && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-display font-bold text-lg text-gray-900 mb-4">
            {isAdding ? 'Нова новина' : 'Редактиране'}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Заглавие (BG)</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="Заглавие на новината"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Резюме (BG)</label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={2}
                  placeholder="Кратко описание"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Съдържание (BG)</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={4}
                  placeholder="Пълен текст на новината"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title (EN)</label>
                <input
                  type="text"
                  value={formData.titleEn}
                  onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  placeholder="News title in English"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt (EN)</label>
                <textarea
                  value={formData.excerptEn}
                  onChange={(e) => setFormData({ ...formData, excerptEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={2}
                  placeholder="Short description in English"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content (EN)</label>
                <textarea
                  value={formData.contentEn}
                  onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
                  rows={4}
                  placeholder="Full content in English"
                />
              </div>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Категория</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Дата</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-levski-500 focus:ring-2 focus:ring-levski-200"
              />
            </div>
            <div className="flex items-end gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="rounded text-levski-600 focus:ring-levski-500"
                />
                <span className="text-sm text-gray-700">Водеща</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="rounded text-levski-600 focus:ring-levski-500"
                />
                <span className="text-sm text-gray-700">Публикувана</span>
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

      {/* News list */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Заглавие</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Категория</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Дата</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Статус</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.news?.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {item.featured && (
                        <span className="text-gold-500">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </span>
                      )}
                      <span className="font-medium text-gray-900">{item.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                      {categories.find(c => c.value === item.category)?.label || item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(item.date).toLocaleDateString('bg-BG')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      item.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {item.published ? 'Публикувана' : 'Чернова'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="p-2 text-gray-500 hover:text-levski-600 hover:bg-levski-50 rounded-lg transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(!data.news || data.news.length === 0) && (
          <div className="text-center py-12 text-gray-500">
            Няма добавени новини
          </div>
        )}
      </div>
    </div>
  )
}

