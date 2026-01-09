export default function Home() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center py-6 sm:py-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
          Дисконтные карты - все в одном месте
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 px-2">
          Удобное приложение для хранения и управления вашими дисконтными картами
        </p>
      </div>
      
      {/* Описание приложения - офлайн хранение */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 lg:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
          О приложении
        </h2>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
          <p className="text-sm sm:text-base text-gray-800 font-medium mb-2">
            🔒 Ваши данные хранятся локально на вашем устройстве
          </p>
          <p className="text-sm sm:text-base text-gray-700">
            Все ваши дисконтные карты сохраняются прямо на вашем устройстве с помощью технологии IndexedDB. 
            Это означает, что ваши данные <strong>никогда не передаются на серверы</strong> и остаются полностью приватными. 
            Приложение работает <strong>полностью офлайн</strong> - вам не нужен интернет для доступа к вашим картам.
          </p>
        </div>
        <p className="text-sm sm:text-base text-gray-700">
          Больше не нужно носить с собой множество пластиковых карт. Все ваши дисконтные карты 
          теперь хранятся в одном удобном приложении, доступном в любое время и в любом месте, даже без подключения к интернету.
        </p>
      </div>

      {/* Инструкция по установке */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 lg:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
          Как установить приложение
        </h2>
        <p className="text-sm sm:text-base text-gray-700 mb-4">
          Установите приложение на главный экран вашего устройства для быстрого доступа:
        </p>
        
        <div className="space-y-4">
          <div className="border-l-4 border-green-500 bg-green-50 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📱 На iPhone/iPad (Safari)</h3>
            <ol className="list-decimal list-inside text-sm sm:text-base text-gray-700 space-y-2 ml-2">
              <li>Откройте приложение в браузере Safari</li>
              <li>Нажмите кнопку "Поделиться" (квадрат со стрелкой вверх) внизу экрана</li>
              <li>Прокрутите меню вниз и выберите "На экран «Домой»"</li>
              <li>Нажмите "Добавить" в правом верхнем углу</li>
            </ol>
          </div>

          <div className="border-l-4 border-blue-500 bg-blue-50 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">🤖 На Android (Chrome)</h3>
            <ol className="list-decimal list-inside text-sm sm:text-base text-gray-700 space-y-2 ml-2">
              <li>Откройте приложение в браузере Chrome</li>
              <li>Нажмите на меню (три точки) в правом верхнем углу</li>
              <li>Выберите "Установить приложение" или "Добавить на главный экран"</li>
              <li>Подтвердите установку, нажав "Установить"</li>
            </ol>
          </div>

          <div className="border-l-4 border-purple-500 bg-purple-50 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">💻 На компьютере (Chrome/Edge)</h3>
            <ol className="list-decimal list-inside text-sm sm:text-base text-gray-700 space-y-2 ml-2">
              <li>Откройте приложение в браузере Chrome или Edge</li>
              <li>Найдите иконку установки в адресной строке (справа)</li>
              <li>Нажмите на иконку и выберите "Установить"</li>
              <li>Приложение откроется в отдельном окне</li>
            </ol>
          </div>
        </div>
      </div>

      {/* SEO информация */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 lg:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
          Зачем это приложение?
        </h2>
        <p className="text-sm sm:text-base text-gray-700 mb-4">
          Это прогрессивное веб-приложение (PWA) создано для удобного хранения и управления всеми вашими дисконтными картами. 
          Больше не нужно носить с собой множество пластиковых карт или искать нужную карту в кошельке.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 mt-4 sm:mt-6">
          Основные возможности:
        </h3>
        <ul className="list-disc list-inside text-sm sm:text-base text-gray-700 space-y-2">
          <li>Хранение всех ваших дисконтных карт в одном месте</li>
          <li>Быстрый доступ к штрих-кодам и QR-кодам</li>
          <li>Работает полностью офлайн - все данные хранятся на вашем устройстве</li>
          <li>Удобное редактирование информации о картах</li>
          <li>Безопасное хранение - ваши данные остаются приватными и не передаются на серверы</li>
          <li>Поддержка как штрих-кодов, так и QR-кодов</li>
          <li>Адаптивный дизайн для всех устройств</li>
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
