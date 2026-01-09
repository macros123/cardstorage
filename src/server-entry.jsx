import { renderToString } from 'react-dom/server'
import React from 'react'
import Home from './pages/Home'
import Layout from './components/Layout'

// Создаем статическую версию Layout для серверного рендеринга
// без использования react-router hooks
function StaticLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center">
              <a
                href="/"
                className="inline-flex items-center px-2 sm:px-4 py-2"
                aria-label="Главная страница"
              >
                <img 
                  src="/pwa-512x512.png" 
                  alt="Дисконтные карты" 
                  className="w-8 h-8 sm:w-10 sm:h-10"
                />
                <span className="ml-2 sm:ml-3 text-base sm:text-lg font-semibold text-gray-900 hidden sm:inline">
                  Дисконтные карты
                </span>
              </a>
            </div>
            <div className="flex space-x-1 sm:space-x-4">
              <a
                href="/cards"
                className="inline-flex items-center px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                <span>Мои карты</span>
              </a>
              <a
                href="/add-card"
                className="inline-flex items-center px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                <span>+ Добавить карту</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-8">
        {children}
      </main>
    </div>
  )
}

export function renderHome() {
  return renderToString(
    <StaticLayout>
      <Home />
    </StaticLayout>
  )
}
