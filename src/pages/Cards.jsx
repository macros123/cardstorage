import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllCards } from '../utils/db'

export default function Cards() {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCards()
  }, [])

  const loadCards = async () => {
    try {
      const allCards = await getAllCards()
      setCards(allCards)
    } catch (error) {
      console.error('Ошибка загрузки карт:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Загрузка карт...</p>
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">У вас пока нет сохраненных карт</p>
        <Link
          to="/add-card"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Добавить первую карту
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Мои карты</h1>
        <Link
          to="/add-card"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center sm:text-left whitespace-nowrap"
        >
          + Добавить карту
        </Link>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {cards.map((card) => (
          <Link
            key={card.id}
            to={`/card/${card.id}`}
            className="bg-white rounded-lg shadow-md p-4 sm:p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              {card.name || 'Без названия'}
            </h2>
            <p className="text-gray-600 text-sm mb-4 break-words">
              {card.code ? `Код: ${card.code.substring(0, 20)}${card.code.length > 20 ? '...' : ''}` : 'Нет кода'}
            </p>
            <div className="text-sm text-gray-500">
              {card.type === 'barcode' ? 'Штрих-код' : 'QR-код'}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
