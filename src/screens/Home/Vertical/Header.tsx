import { View } from 'react-native'

import { useStatusbarHeight } from '@/store/common/hook'
import StatusBar from '@/components/common/StatusBar'
import { createStyle } from '@/utils/tools'

/**
 * 竖屏状态栏占位。
 * 原蓝色胶囊顶栏（品牌 / 页面标题 / 搜索入口）已移除：
 * - 歌曲 / 歌单切换下移到搜索页搜索框上方；
 * - 搜索入口即搜索页的搜索框；
 * - 各页面自带 HeaderBar，不再需要全局标题。
 * 这里只保留状态栏，避免内容顶到状态栏下方。
 */
const Header = () => {
  const statusBarHeight = useStatusbarHeight()

  return (
    <>
      <StatusBar />
      <View style={{ ...styles.placeholder, height: statusBarHeight }} />
    </>
  )
}

const styles = createStyle({
  placeholder: {
    flexGrow: 0,
    flexShrink: 0,
  },
})

export default Header
