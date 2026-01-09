import { useEffect, useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getCard, deleteCard } from '../utils/db'
import JsBarcode from 'jsbarcode'
import QRCode from 'qrcode'

export default function CardView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [card, setCard] = useState(null)
  const [loading, setLoading] = useState(true)
  const barcodeRef = useRef(null)
  const qrcodeRef = useRef(null)

  useEffect(() => {
    loadCard()
  }, [id])

  useEffect(() => {
    if (card && card.type === 'barcode' && barcodeRef.current) {
      try {
        // Очищаем предыдущий контент
        barcodeRef.current.innerHTML = ''
        JsBarcode(barcodeRef.current, card.code, {
          format: 'CODE128',
          width: 2,
          height: 100,
          displayValue: true
        })
      } catch (error) {
        console.error('Ошибка генерации штрих-кода:', error)
      }
    } else if (card && card.type === 'qrcode' && qrcodeRef.current) {
      const ctx = qrcodeRef.current.getContext('2d')
      ctx.clearRect(0, 0, qrcodeRef.current.width, qrcodeRef.current.height)
      // Адаптивный размер QR-кода для мобильных устройств
      const isMobile = window.innerWidth < 640
      const qrSize = isMobile ? 250 : 300
      QRCode.toCanvas(qrcodeRef.current, card.code, {
        width: qrSize,
        margin: 2
      }).catch(error => {
        console.error('Ошибка генерации QR-кода:', error)
      })
    }
  }, [card])

  const loadCard = async () => {
    try {
      const cardData = await getCard(parseInt(id))
      if (cardData) {
        setCard(cardData)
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

  const handleDelete = async () => {
    if (window.confirm('Вы уверены, что хотите удалить эту карту?')) {
      try {
        await deleteCard(parseInt(id))
        navigate('/cards')
      } catch (error) {
        console.error('Ошибка удаления карты:', error)
        alert('Не удалось удалить карту')
      }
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
          to="/cards"
          className="text-blue-600 hover:text-blue-700 font-medium text-sm sm:text-base"
        >
          ← Назад к списку карт
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4 sm:mb-6">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {card.name || 'Без названия'}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              {card.type === 'barcode' ? 'Штрих-код' : 'QR-код'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:space-x-2">
            <Link
              to={`/card/${id}/edit`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center text-sm sm:text-base"
            >
              Редактировать
            </Link>
            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors text-sm sm:text-base"
            >
              Удалить
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 sm:p-8 flex justify-center items-center min-h-[250px] sm:min-h-[300px] overflow-hidden">
          {card.type === 'barcode' ? (
            <svg ref={barcodeRef} className="max-w-full h-auto" />
          ) : (
            <canvas ref={qrcodeRef} className="max-w-full h-auto" />
          )}
        </div>

        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gray-50 rounded-lg">
          <p className="text-xs sm:text-sm text-gray-600 mb-1">Код карты:</p>
          <p className="text-sm sm:text-lg font-mono text-gray-900 break-all">{card.code}</p>
        </div>
      </div>
    </div>
  )
}
