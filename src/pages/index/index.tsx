import { useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro, { useLoad, usePullDownRefresh, useReachBottom } from '@tarojs/taro'
import { AtTabs, AtActivityIndicator, AtIcon, AtButton } from 'taro-ui'
import { fetchNewsList, CATEGORIES, type NewsItem } from '../../services/news'
import TabBar from '../../components/TabBar'
import './index.scss'

const PAGE_SIZE = 10

export default function Index() {
  const [currentTab, setCurrentTab] = useState(0)
  const [newsList, setNewsList] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const pageRef = useRef(1)
  const loadingRef = useRef(false)
  const currentTabRef = useRef(0)
  const sentinelRef = useRef<HTMLDivElement>(null)

  const loadData = useCallback(async (page: number, category: string, append = false) => {
    if (loadingRef.current) return
    loadingRef.current = true
    setLoading(true)

    try {
      const result = await fetchNewsList(page, PAGE_SIZE, category)
      setNewsList(prev => append ? [...prev, ...result.list] : result.list)
      setHasMore(result.hasMore)
      pageRef.current = page
    } catch {
      Taro.showToast({ title: '加载失败', icon: 'none' })
    } finally {
      setLoading(false)
      loadingRef.current = false
    }
  }, [])

  useLoad(() => {
    loadData(1, CATEGORIES[0])
  })

  usePullDownRefresh(async () => {
    await loadData(1, CATEGORIES[currentTabRef.current])
    Taro.stopPullDownRefresh()
    Taro.showToast({ title: '刷新成功', icon: 'success', duration: 1000 })
  })

  useReachBottom(() => {
    if (hasMore && !loadingRef.current) {
      loadData(pageRef.current + 1, CATEGORIES[currentTabRef.current], true)
    }
  })

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loadingRef.current) {
          loadData(pageRef.current + 1, CATEGORIES[currentTabRef.current], true)
        }
      },
      { rootMargin: '0px 0px 200px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadData, hasMore, newsList.length])

  const handleTabClick = (index: number) => {
    setCurrentTab(index)
    currentTabRef.current = index
    setNewsList([])
    setHasMore(true)
    loadData(1, CATEGORIES[index])
  }

  const handleLoadMore = () => {
    if (hasMore && !loadingRef.current) {
      loadData(pageRef.current + 1, CATEGORIES[currentTabRef.current], true)
    }
  }

  const goToDetail = (id: number) => {
    Taro.navigateTo({ url: `/pages/detail/index?id=${id}` })
  }

  const tabList = CATEGORIES.map(name => ({ title: name }))

  return (
    <View className='news-page'>
      <AtTabs
        current={currentTab}
        tabList={tabList}
        onClick={handleTabClick}
        scroll
        className='news-tabs'
      />

      <View className='news-list'>
        {newsList.map(item => (
          <View key={item.id} className='news-item' onClick={() => goToDetail(item.id)}>
            <View className='news-item__content'>
              <Text className='news-item__title'>{item.title}</Text>
              <Text className='news-item__summary'>{item.summary}</Text>
              <View className='news-item__meta'>
                <Text className='news-item__source'>{item.source}</Text>
                <Text className='news-item__time'>{item.publishTime}</Text>
                <View className='news-item__read'>
                  <AtIcon value='eye' size='12' color='#999' />
                  <Text>{item.readCount}</Text>
                </View>
              </View>
            </View>
            <Image className='news-item__cover' src={item.cover} mode='aspectFill' />
          </View>
        ))}

        {loading && (
          <View className='news-loading'>
            <AtActivityIndicator content='加载中...' />
          </View>
        )}

        {!loading && hasMore && newsList.length > 0 && (
          <View className='news-loadmore'>
            <AtButton size='small' onClick={handleLoadMore}>加载更多</AtButton>
            <View ref={sentinelRef} className='news-sentinel' />
          </View>
        )}

        {!loading && !hasMore && newsList.length > 0 && (
          <View className='news-nomore'>
            <Text>— 没有更多了 —</Text>
          </View>
        )}

        {!loading && newsList.length === 0 && (
          <View className='news-empty'>
            <AtIcon value='file-generic' size='48' color='#ccc' />
            <Text>暂无新闻</Text>
          </View>
        )}
      </View>

      <TabBar current={0} />
    </View>
  )
}
