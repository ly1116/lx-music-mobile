import { View, TouchableOpacity } from 'react-native'
import { useTheme } from '@/store/theme/hook'
import { useStatusbarHeight, useNavActiveId } from '@/store/common/hook'
import { useI18n } from '@/lang'
import { createStyle } from '@/utils/tools'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import StatusBar from '@/components/common/StatusBar'
import { scaleSizeH } from '@/utils/pixelRatio'
import { HEADER_HEIGHT } from '@/config/constant'
import SearchTypeSelector from '@/screens/Home/Views/Search/SearchTypeSelector'
import { setNavActiveId } from '@/core/common'

/**
 * 胶囊式顶栏：左侧品牌、中间页面标题 / 搜索分段切换、右侧搜索入口。
 * 侧边栏已移除，因此不再有菜单按钮。
 */
const headerComponents: Record<string, React.ReactNode> = {
  nav_search: <SearchTypeSelector variant="onPrimary" />,
}

const HeaderContent = () => {
  const theme = useTheme()
  const id = useNavActiveId()
  const t = useI18n()
  const statusBarHeight = useStatusbarHeight()
  const center = headerComponents[id]

  return (
    <View style={{
      ...styles.outer,
      height: scaleSizeH(HEADER_HEIGHT + 10) + statusBarHeight,
      paddingTop: statusBarHeight,
    }}>
      <View style={{ ...styles.container, backgroundColor: theme['c-primary'] }}>
        <View style={styles.brand}>
          <View style={styles.logoWrap}>
            <Icon name="logo" size={15} color="#fff" />
          </View>
          <Text size={15} color="#fff" style={styles.brandName}>LX Music</Text>
        </View>

        <View style={styles.center}>
          {center ?? <Text size={15} color="#fff" style={styles.pageTitle}>{t(id)}</Text>}
        </View>

        <TouchableOpacity
          style={styles.iconBtn}
          activeOpacity={0.6}
          onPress={() => { setNavActiveId('nav_search') }}
        >
          <Icon name="search-2" size={17} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const Header = () => {
  return (
    <>
      <StatusBar />
      <HeaderContent />
    </>
  )
}

const styles = createStyle({
  outer: {
    flexGrow: 0,
    flexShrink: 0,
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 8,
  },
  container: {
    flexGrow: 1,
    flexShrink: 1,
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingLeft: 10,
    paddingRight: 8,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  logoWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  center: {
    flexGrow: 1,
    flexShrink: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 6,
    paddingRight: 6,
  },
  pageTitle: {
    fontWeight: '500',
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
})

export default Header
