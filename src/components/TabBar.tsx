import { AtTabBar } from 'taro-ui'
import Taro from '@tarojs/taro'

const TAB_LIST = [
  { title: '首页', iconType: 'home', path: '/pages/index/index' },
  { title: '我的', iconType: 'user', path: '/pages/profile/index' },
]

interface TabBarProps {
  current: number
}

export default function TabBar({ current }: TabBarProps) {
  const handleClick = (index: number) => {
    if (index === current) return
    Taro.redirectTo({ url: TAB_LIST[index].path })
  }

  return (
    <AtTabBar
      fixed
      tabList={TAB_LIST}
      current={current}
      onClick={handleClick}
      color='#999'
      selectedColor='#6190e8'
      backgroundColor='#fff'
    />
  )
}
