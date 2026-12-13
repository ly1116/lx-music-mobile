import { memo } from 'react'
import { View } from 'react-native'

import { useI18n } from '@/lang'
import { useSettingValue } from '@/store/setting/hook'
import { useTheme } from '@/store/theme/hook'
import { createStyle, exitApp as backHome, confirmDialog } from '@/utils/tools'
import { exitApp } from '@/core/common'
import Text from '@/components/common/Text'
import Button from '../../components/Button'

/**
 * 移除侧边栏后，把「返回桌面 / 退出应用」入口迁移到设置页。
 * 显示与否沿用原有 common.showBackBtn / common.showExitBtn 设置。
 */
export default memo(() => {
  const t = useI18n()
  const theme = useTheme()
  const showBackBtn = useSettingValue('common.showBackBtn')
  const showExitBtn = useSettingValue('common.showExitBtn')

  if (!showBackBtn && !showExitBtn) return null

  const handleExit = () => {
    void confirmDialog({
      message: global.i18n.t('exit_app_tip'),
      confirmButtonText: global.i18n.t('list_remove_tip_button'),
    }).then(isExit => {
      if (!isExit) return
      exitApp('Exit Btn')
    })
  }

  return (
    <View style={styles.container}>
      <Text size={12} color={theme['c-font-label']}>{t('setting_other')}</Text>
      <View style={styles.actions}>
        { showBackBtn ? <Button onPress={backHome}>{t('back_home')}</Button> : null }
        { showExitBtn ? <Button onPress={handleExit}>{t('nav_exit')}</Button> : null }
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
