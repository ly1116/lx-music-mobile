import { memo } from 'react'
import { View } from 'react-native'

import { useI18n } from '@/lang'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import { setNavActiveId } from '@/core/common'
import Text from '@/components/common/Text'
import Button from '../../components/Button'

/**
 * 方案 C 底部导航移除了排行榜文字项，这里补一个入口，保证功能不丢。
 */
export default memo(() => {
  const t = useI18n()
  const theme = useTheme()

  return (
    <View style={styles.container}>
      <Text size={12} color={theme['c-font-label']}>{t('nav_top')}</Text>
      <View style={styles.actions}>
        <Button onPress={() => { setNavActiveId('nav_top') }}>{t('nav_top')}</Button>
      </View>
    </View>
  )
})

const styles = createStyle({
  container: {
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 15,
    paddingRight: 15,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
})
