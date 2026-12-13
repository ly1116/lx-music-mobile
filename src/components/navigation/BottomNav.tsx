import { memo } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { NAV_MENUS } from '@/config/constant'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import { useI18n } from '@/lang'
import { setNavActiveId } from '@/core/common'
import { togglePlay } from '@/core/player/player'
import { useNavActiveId } from '@/store/common/hook'
import { useIsPlay } from '@/store/player/hook'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'

/**
 * 毛玻璃质感的悬浮胶囊底部导航（方案 C）。
 * - 整体是一张四周留白的圆角胶囊卡片，半透明主题底色 + 细描边 + 主色光晕模拟毛玻璃
 * - 四个文字项（首页 / 歌单 / 我的 / 设置），图标在上、文字在下
 * - 选中态仅图标带浅蓝椭圆胶囊底，文字用主色
 * - 中间是凸起播放键，点击切换播放/暂停
 * - nav_top（排行榜）位置改为播放键，入口迁移到设置页
 */

// 底部导航的显示覆盖：首页用 home 图标，「我的」与「设置」图标互换
type LabelKey = Parameters<ReturnType<typeof useI18n>>[0]

const DISPLAY_OVERRIDE: Record<string, { icon: string, label: LabelKey }> = {
  nav_search: { icon: 'home', label: 'nav_home' },
  nav_love: { icon: 'setting', label: 'nav_love' },
  nav_setting: { icon: 'love', label: 'nav_setting' },
}
const BottomNav = memo(() => {
  const activeId = useNavActiveId()
  const isPlay = useIsPlay()
  const theme = useTheme()
  const t = useI18n()

  return (
    <View style={styles.wrap}>
      <View style={styles.container}>
        <View style={{
          ...styles.glass,
          backgroundColor: theme['c-content-background'],
          borderColor: theme['c-border-background'],
        }}>
          <View style={{ ...styles.glow, backgroundColor: theme['c-primary-alpha-700'] }} />
          <View style={{ ...styles.glow2, backgroundColor: theme['c-primary-alpha-900'] }} />
        </View>
        <View style={styles.row}>
          {NAV_MENUS.map(menu => {
            if (menu.id == 'nav_top') return <View key={menu.id} style={styles.playSlot} />
            const active = activeId == menu.id
            const color = active ? theme['c-primary'] : theme['c-font-label']
            const display = DISPLAY_OVERRIDE[menu.id]
            const icon = display?.icon ?? menu.icon
            const label = display?.label ?? menu.id
            return (
              <TouchableOpacity
                key={menu.id}
                activeOpacity={0.7}
                style={styles.item}
                onPress={() => { setNavActiveId(menu.id) }}
              >
                <View style={{
                  ...styles.iconWrap,
                  backgroundColor: active ? theme['c-primary-alpha-900'] : 'transparent',
                }}>
                  <Icon name={icon} size={19} color={color} />
                </View>
                <Text size={10} color={color} style={styles.label}>{t(label)}</Text>
              </TouchableOpacity>
            )
          })}
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          style={{
            ...styles.playBtn,
            backgroundColor: theme['c-primary'],
            borderColor: theme['c-content-background'],
          }}
          onPress={togglePlay}
        >
          <Icon name={isPlay ? 'pause' : 'play'} size={22} color={theme['c-button-font']} />
        </TouchableOpacity>
      </View>
    </View>
  )
})

const styles = createStyle({
  wrap: {
    flexGrow: 0,
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingTop: 20,
    paddingBottom: 8,
  },
  container: {
    height: 58,
    borderRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 10,
  },
  glass: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 22,
    borderWidth: 0.5,
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    left: -20,
    bottom: -60,
    opacity: 0.18,
  },
  glow2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    right: -10,
    bottom: -55,
    opacity: 0.22,
  },
  row: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  playSlot: {
    width: 56,
  },
  iconWrap: {
    minWidth: 40,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
  playBtn: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    left: '50%',
    top: -20,
    marginLeft: -26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
  },
})

export default BottomNav
