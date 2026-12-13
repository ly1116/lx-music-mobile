import { useWindowSize } from '@/utils/hooks'
import { useSettingValue } from '@/store/setting/hook'
import { isHorizontalMode } from '../tools'


export default () => {
  const windowSize = useWindowSize()
  const carMode = useSettingValue('common.carMode')

  if (carMode == 'on') return true
  if (carMode == 'off') return false

  return isHorizontalMode(windowSize.width, windowSize.height)
}
