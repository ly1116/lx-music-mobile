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
 * QQ 音乐风格底部标签栏。
 * 保留原有 nav id，只替换视觉与交互入口。
 */
const BottomNav = memo(() => {
  const activeId = useNavActiveId()
  const theme = useTheme()
  const t = useI18n()

  return (
    <View style={{
      ...styles.container,
      borderTopColor: theme['c-border-background'],
      backgroundColor: theme['c-content-background'],
    }}>
      {NAV_MENUS.map(menu => {
        const active = activeId == menu.id
        const color = active ? theme['c-primary-font'] : theme['c-font-label']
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
  )
})

const styles = createStyle({
  container: {
    flexGrow: 0,
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderTopWidth: 0.4,
    paddingTop: 3,
    paddingBottom: 3,
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconWrap: {
    minWidth: 44,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
})

export default BottomNav
