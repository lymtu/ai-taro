import { useState } from 'react'
import { View, Text } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { AtAvatar, AtCard, AtList, AtListItem, AtIcon, AtModal } from 'taro-ui'
import { getReadHistory, getReadCount, getCategoryStats, clearReadHistory, type ReadRecord } from '../../services/history'
import TabBar from '../../components/TabBar'
import './index.scss'

export default function Profile() {
  const [readCount, setReadCount] = useState(0)
  const [categoryStats, setCategoryStats] = useState<Record<string, number>>({})
  const [history, setHistory] = useState<ReadRecord[]>([])
  const [showClearModal, setShowClearModal] = useState(false)

  useDidShow(() => {
    setReadCount(getReadCount())
    setCategoryStats(getCategoryStats())
    setHistory(getReadHistory())
  })

  const handleClear = () => {
    setShowClearModal(true)
  }

  const confirmClear = () => {
    clearReadHistory()
    setReadCount(0)
    setCategoryStats({})
    setHistory([])
    setShowClearModal(false)
    Taro.showToast({ title: '已清除', icon: 'success' })
  }

  const goToDetail = (id: number) => {
    Taro.navigateTo({ url: `/pages/detail/index?id=${id}` })
  }

  const statEntries = Object.entries(categoryStats)
  const todayCount = history.filter(r => {
    const today = new Date().toLocaleDateString('zh-CN')
    return r.readAt.startsWith(today)
  }).length

  return (
    <View className='profile-page'>
      <View className='profile-header'>
        <AtAvatar circle size='large' text='用户' className='profile-avatar' />
        <View className='profile-info'>
          <Text className='profile-name'>新闻读者</Text>
          <Text className='profile-desc'>每天阅读，开阔视野</Text>
        </View>
      </View>

      <View className='stats-grid'>
        <View className='stats-item'>
          <Text className='stats-num'>{readCount}</Text>
          <Text className='stats-label'>已读新闻</Text>
        </View>
        <View className='stats-item'>
          <Text className='stats-num'>{todayCount}</Text>
          <Text className='stats-label'>今日阅读</Text>
        </View>
        <View className='stats-item'>
          <Text className='stats-num'>{statEntries.length}</Text>
          <Text className='stats-label'>涉及分类</Text>
        </View>
      </View>

      {statEntries.length > 0 && (
        <AtCard title='分类统计'>
          <View className='category-stats'>
            {statEntries.map(([cat, count]) => (
              <View key={cat} className='category-bar'>
                <Text className='category-bar__label'>{cat}</Text>
                <View className='category-bar__track'>
                  <View
                    className='category-bar__fill'
                    style={{ width: `${Math.min((count / readCount) * 100, 100)}%` }}
                  />
                </View>
                <Text className='category-bar__count'>{count}篇</Text>
              </View>
            ))}
          </View>
        </AtCard>
      )}

      <View className='history-section'>
        <View className='section-title'>
          <Text>阅读历史</Text>
          {history.length > 0 && (
            <Text className='clear-btn' onClick={handleClear}>清除记录</Text>
          )}
        </View>

        {history.length > 0 ? (
          <AtList>
            {history.slice(0, 20).map(record => (
              <AtListItem
                key={record.id}
                title={record.title}
                note={`${record.category} · ${record.readAt}`}
                arrow='right'
                onClick={() => goToDetail(record.id)}
              />
            ))}
          </AtList>
        ) : (
          <View className='history-empty'>
            <AtIcon value='file-generic' size='40' color='#ddd' />
            <Text>暂无阅读记录</Text>
          </View>
        )}
      </View>

      <AtModal
        isOpened={showClearModal}
        title='确认清除'
        content='确定要清除所有阅读记录吗？此操作不可恢复。'
        cancelText='取消'
        confirmText='确定'
        onCancel={() => setShowClearModal(false)}
        onConfirm={confirmClear}
        onClose={() => setShowClearModal(false)}
      />

      <TabBar current={1} />
    </View>
  )
}
