import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getCard, updateCard } from '../utils/db'

export default function CardEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [card, setCard] = useState(null)
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [type, setType] = useState('barcode')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadCard()
  }, [id])

  const loadCard = async () => {
    try {
      const cardData = await getCard(parseInt(id))
      if (cardData) {
        setCard(cardData)
        setName(cardData.name || '')
        setCode(cardData.code || '')
        setType(cardData.type || 'barcode')
      } else {
        navigate('/cards')
      }
    } catch (error) {
      console.error('Ошибка загрузки карты:', error)
      navigate('/cards')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!code.trim()) {
      alert('Пожалуйста, введите код карты')
      return
    }

    setSaving(true)
    try {
      await updateCard(parseInt(id), {
        name: name.trim() || 'Без названия',
        code: code.trim(),
        type: type
      })
      navigate(`/card/${id}`)
    } catch (error) {
      console.error('Ошибка обновления карты:', error)
      alert('Не удалось обновить карту')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Загрузка карты...</p>
      </div>
    )
  }

  if (!card) {
    return null
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4 sm:mb-6">
        <Link
          to={`/card/${id}`}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm sm:text-base"
        >
          ← Назад к карте
        </Link>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Редактировать карту</h1>
      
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
            disabled={saving}
            className="flex-1 bg-blue-600 text-white px-4 sm:px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
          >
            {saving ? 'Сохранение...' : 'Сохранить'}
          </button>
          <button
            type="button"
            onClick={() => navigate(`/card/${id}`)}
            className="px-4 sm:px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors text-base"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  )
}
