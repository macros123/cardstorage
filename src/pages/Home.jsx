export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center py-6 sm:py-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
          Дисконтные карты - все в одном месте
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 px-2">
          Удобное приложение для хранения и управления вашими дисконтными картами
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 lg:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
          Зачем это приложение?
        </h2>
        <p className="text-sm sm:text-base text-gray-700 mb-4">
          Больше не нужно носить с собой множество пластиковых карт. Все ваши дисконтные карты 
          теперь хранятся в одном удобном приложении, доступном в любое время и в любом месте.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 mt-4 sm:mt-6">
          Основные возможности:
        </h3>
        <ul className="list-disc list-inside text-sm sm:text-base text-gray-700 space-y-2">
          <li>Хранение всех ваших дисконтных карт в одном месте</li>
          <li>Быстрый доступ к штрих-кодам и QR-кодам</li>
          <li>Работает офлайн - все данные хранятся на вашем устройстве</li>
          <li>Удобное редактирование информации о картах</li>
          <li>Безопасное хранение - ваши данные остаются приватными</li>
        </ul>
        <div className="mt-6 sm:mt-8">
          <a
            href="/cards"
            className="inline-block bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            Начать использовать
          </a>
        </div>
      </div>
    </div>
  )
}
