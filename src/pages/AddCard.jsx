import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addCard } from '../utils/db'

export default function AddCard() {
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [type, setType] = useState('barcode')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!code.trim()) {
      alert('Пожалуйста, введите код карты')
      return
    }

    setLoading(true)
    try {
      const cardId = await addCard({
        code: code.trim(),
        name: name.trim() || 'Без названия',
        type: type
      })
      navigate('/cards')
    } catch (error) {
      console.error('Ошибка добавления карты:', error)
      alert('Не удалось добавить карту')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Добавить карту</h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Название карты (необязательно)
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            placeholder="Например: Карта лояльности магазина"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Тип кода
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
          >
            <option value="barcode">Штрих-код</option>
            <option value="qrcode">QR-код</option>
          </select>
        </div>

        <div className="mb-6">
          <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
            Код карты *
          </label>
          <input
            type="text"
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            placeholder="Введите код карты"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white px-4 sm:px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
          >
            {loading ? 'Добавление...' : 'Добавить'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/cards')}
            className="px-4 sm:px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors text-base"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  )
}
