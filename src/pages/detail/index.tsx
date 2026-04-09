import { useState } from 'react'
import { View, Text, Image, RichText } from '@tarojs/components'
import Taro, { useLoad, useShareAppMessage } from '@tarojs/taro'
import { AtIcon, AtTag, AtActivityIndicator, AtFab } from 'taro-ui'
import { fetchNewsDetail, type NewsItem } from '../../services/news'
import { addReadRecord } from '../../services/history'
import './index.scss'

export default function Detail() {
  const [news, setNews] = useState<NewsItem | null>(null)
  const [loading, setLoading] = useState(true)

  useLoad((options) => {
    const id = Number(options?.id)
    if (!id) {
      Taro.showToast({ title: '参数错误', icon: 'none' })
      return
    }
    loadDetail(id)
  })

  useShareAppMessage(() => ({
    title: news?.title || '新闻资讯',
    path: `/pages/detail/index?id=${news?.id}`,
  }))

  const loadDetail = async (id: number) => {
    setLoading(true)
    try {
      const data = await fetchNewsDetail(id)
      if (data) {
        setNews(data)
        Taro.setNavigationBarTitle({ title: data.category })
        addReadRecord({ id: data.id, title: data.title, category: data.category })
      } else {
        Taro.showToast({ title: '新闻不存在', icon: 'none' })
      }
    } catch {
      Taro.showToast({ title: '加载失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    Taro.navigateBack({ delta: 1 })
  }

  const handleShare = () => {
    Taro.showToast({ title: '已复制链接', icon: 'success', duration: 1500 })
  }

  if (loading) {
    return (
      <View className='detail-loading'>
        <AtActivityIndicator size={48} content='加载中...' />
      </View>
    )
  }

  if (!news) {
    return (
      <View className='detail-empty'>
        <AtIcon value='file-generic' size='64' color='#ccc' />
        <Text>新闻内容不存在</Text>
      </View>
    )
  }

  return (
    <View className='detail-page'>
      <View className='detail-navbar'>
        <View className='detail-navbar__back' onClick={handleBack}>
          <AtIcon value='chevron-left' size='24' color='#fff' />
          <Text className='detail-navbar__text'>返回</Text>
        </View>
        <Text className='detail-navbar__title'>{news.category}</Text>
        <View className='detail-navbar__placeholder' />
      </View>

      <View className='detail-header'>
        <Text className='detail-title'>{news.title}</Text>
        <View className='detail-info'>
          <AtTag size='small' type='primary' circle active>{news.category}</AtTag>
          <Text className='detail-source'>{news.source}</Text>
          <Text className='detail-author'>{news.author}</Text>
          <Text className='detail-time'>{news.publishTime}</Text>
        </View>
      </View>

      <Image className='detail-cover' src={news.cover} mode='widthFix' />

      <View className='detail-stats'>
        <View className='detail-stats__item'>
          <AtIcon value='eye' size='14' color='#999' />
          <Text>{news.readCount} 阅读</Text>
        </View>
      </View>

      <View className='detail-content'>
        <RichText nodes={news.content} />
      </View>

      <View className='detail-fab'>
        <AtFab onClick={handleShare}>
          <Text className='at-fab__icon at-icon at-icon-share' />
        </AtFab>
      </View>
    </View>
  )
}
