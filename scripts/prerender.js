import { readFileSync, writeFileSync, unlinkSync } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'
import { dirname, join } from 'path'
import { build } from 'esbuild'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const rootDir = join(__dirname, '..')
const distDir = join(rootDir, 'dist')
const indexPath = join(distDir, 'index.html')
const tempServerFile = join(rootDir, 'dist/server-entry.mjs')

async function prerender() {
  try {
    console.log('Starting pre-rendering...')

    // Собираем server-entry с помощью esbuild
    await build({
      entryPoints: [join(rootDir, 'src/server-entry.jsx')],
      bundle: true,
      format: 'esm',
      platform: 'node',
      jsx: 'automatic',
      outfile: tempServerFile,
      external: ['react', 'react-dom/server'],
    })

    // Импортируем скомпилированный модуль
    const serverEntryUrl = pathToFileURL(tempServerFile).href
    const { renderHome } = await import(serverEntryUrl)
    
    // Рендерим главную страницу
    const html = renderHome()
    
    // Читаем index.html из dist
    let indexHtml = readFileSync(indexPath, 'utf-8')
    
    // Заменяем пустой root на отрендеренный HTML (гибкая замена для разных форматов)
    indexHtml = indexHtml.replace(
      /<div id="root"><\/div>/,
      `<div id="root">${html}</div>`
    )
    
    // Сохраняем обратно
    writeFileSync(indexPath, indexHtml, 'utf-8')
    
    // Удаляем временный файл
    try {
      unlinkSync(tempServerFile)
    } catch (e) {
      // Игнорируем ошибки удаления
    }
    
    console.log('Pre-rendering completed successfully!')
  } catch (error) {
    console.error('Pre-rendering failed:', error)
    process.exit(1)
  }
}

prerender()
