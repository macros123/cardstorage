import { openDB } from 'idb'

const DB_NAME = 'discount-cards-db'
const DB_VERSION = 1
const STORE_NAME = 'cards'

async function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
          autoIncrement: true
        })
        store.createIndex('name', 'name', { unique: false })
      }
    }
  })
}

export async function getAllCards() {
  const db = await getDB()
  return db.getAll(STORE_NAME)
}

export async function getCard(id) {
  const db = await getDB()
  return db.get(STORE_NAME, id)
}

export async function addCard(card) {
  const db = await getDB()
  const id = await db.add(STORE_NAME, {
    ...card,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  })
  return id
}

export async function updateCard(id, card) {
  const db = await getDB()
  const existingCard = await db.get(STORE_NAME, id)
  if (!existingCard) {
    throw new Error('Карта не найдена')
  }
  await db.put(STORE_NAME, {
    ...existingCard,
    ...card,
    updatedAt: new Date().toISOString()
  })
}

export async function deleteCard(id) {
  const db = await getDB()
  await db.delete(STORE_NAME, id)
}
