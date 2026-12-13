import { memo } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { NAV_MENUS } from '@/config/constant'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import { useI18n } from '@/lang'
import { setNavActiveId } from '@/core/common'
import { useNavActiveId } from '@/store/common/hook'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'

/**
 * 主流胶囊式底部导航。
 * 整体是一张悬浮的圆角胶囊大卡片，四周留白；
 * 每个项图标在上、文字在下，选中项图标带浅蓝椭圆胶囊底。
 * 保留原有 nav id，只替换视觉与交互入口。
 */
const BottomNav = memo(() => {
  const activeId = useNavActiveId()
  const theme = useTheme()
  const t = useI18n()

  return (
    <View style={styles.wrap}>
      <View style={{
        ...styles.container,
        backgroundColor: theme['c-content-background'],
        borderColor: theme['c-border-background'],
      }}>
        {NAV_MENUS.map(menu => {
          const active = activeId == menu.id
          const color = active ? theme['c-primary'] : theme['c-font-label']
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
                <Icon name={menu.icon} size={19} color={color} />
              </View>
              <Text size={10} color={color} style={styles.label}>{t(menu.id)}</Text>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
})

const styles = createStyle({
  wrap: {
    flexGrow: 0,
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingBottom: 8,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 58,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 0.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconWrap: {
    minWidth: 46,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
})

export default BottomNav
