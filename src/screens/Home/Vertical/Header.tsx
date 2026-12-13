import { View, TouchableOpacity } from 'react-native'
import { useTheme } from '@/store/theme/hook'
import { useNavActiveId, useStatusbarHeight } from '@/store/common/hook'
import { useI18n } from '@/lang'
import { createStyle } from '@/utils/tools'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import StatusBar from '@/components/common/StatusBar'
import { scaleSizeH } from '@/utils/pixelRatio'
import { HEADER_HEIGHT } from '@/config/constant'
import { type InitState as CommonState } from '@/store/common/state'
import SearchTypeSelector from '@/screens/Home/Views/Search/SearchTypeSelector'
import { setNavActiveId } from '@/core/common'

const headerComponents: Partial<Record<CommonState['navActiveId'], React.ReactNode>> = {
  nav_search: <SearchTypeSelector variant="onPrimary" />,
}

const HeaderContent = () => {
  const theme = useTheme()
  const id = useNavActiveId()
  const t = useI18n()
  const statusBarHeight = useStatusbarHeight()

  const openMenu = () => {
    global.app_event.changeMenuVisible(true)
  }

  return (
    <View style={{
      ...styles.outer,
      height: scaleSizeH(HEADER_HEIGHT + 10) + statusBarHeight,
      paddingTop: statusBarHeight,
    }}>
      <View style={{ ...styles.container, backgroundColor: theme['c-primary'] }}>
        <TouchableOpacity style={styles.logoBtn} activeOpacity={0.7} onPress={openMenu}>
          <Icon name="logo" size={17} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.brand} activeOpacity={0.7} onPress={openMenu}>
          <Text size={16} color="#fff" style={styles.brandName}>LX Music</Text>
          <Text size={10} color="rgba(255,255,255,0.78)" numberOfLines={1}>{t(id)}</Text>
        </TouchableOpacity>
        <View style={styles.center}>{headerComponents[id] ?? null}</View>
        <TouchableOpacity
          style={styles.iconBtn}
          activeOpacity={0.7}
          onPress={() => { setNavActiveId('nav_search') }}
        >
          <Icon name="search-2" size={17} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} onPress={openMenu}>
          <Icon name="menu" size={17} color="#fff" />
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
    paddingBottom: 10,
  },
  container: {
    flexGrow: 1,
    flexShrink: 1,
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingLeft: 8,
    paddingRight: 6,
  },
  logoBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    paddingLeft: 8,
    paddingRight: 8,
    justifyContent: 'center',
  },
  brandName: {
    fontWeight: '600',
  },
  center: {
    flexGrow: 1,
    flexShrink: 1,
    height: '100%',
    justifyContent: 'center',
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
})

export default Header
