import Taro from '@tarojs/taro'

const STORAGE_KEY = 'news_read_history'

export interface ReadRecord {
  id: number
  title: string
  category: string
  readAt: string
}

export function getReadHistory(): ReadRecord[] {
  try {
    const data = Taro.getStorageSync(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function addReadRecord(item: { id: number; title: string; category: string }) {
  const history = getReadHistory()
  const exists = history.some(r => r.id === item.id)
  if (exists) return

  const record: ReadRecord = {
    ...item,
    readAt: new Date().toLocaleString('zh-CN'),
  }
  history.unshift(record)
  Taro.setStorageSync(STORAGE_KEY, JSON.stringify(history))
}

export function getReadCount(): number {
  return getReadHistory().length
}

export function getCategoryStats(): Record<string, number> {
  const history = getReadHistory()
  const stats: Record<string, number> = {}
  history.forEach(r => {
    stats[r.category] = (stats[r.category] || 0) + 1
  })
  return stats
}

export function clearReadHistory() {
  Taro.removeStorageSync(STORAGE_KEY)
}
