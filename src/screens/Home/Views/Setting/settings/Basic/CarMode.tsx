import { memo, useMemo } from 'react'

import { StyleSheet, View } from 'react-native'

import SubTitle from '../../components/SubTitle'
import CheckBox from '@/components/common/CheckBox'
import { useSettingValue } from '@/store/setting/hook'
import { useI18n } from '@/lang'
import { updateSetting } from '@/core/common'

type CarMode = LX.AppSetting['common.carMode']

const setCarMode = (mode: CarMode) => {
  updateSetting({ 'common.carMode': mode })
}

const useActive = (mode: CarMode) => {
  const carMode = useSettingValue('common.carMode')
  return useMemo(() => carMode == mode, [carMode, mode])
}

const Item = ({ id, name }: {
  id: CarMode
  name: string
}) => {
  const isActive = useActive(id)
  return <CheckBox marginBottom={3} check={isActive} label={name} onChange={() => { setCarMode(id) }} need />
}

export default memo(() => {
  const t = useI18n()
  const list = useMemo(() => [
    { id: 'auto' as CarMode, name: t('setting_basic_car_mode_auto') },
    { id: 'on' as CarMode, name: t('setting_basic_car_mode_on') },
    { id: 'off' as CarMode, name: t('setting_basic_car_mode_off') },
  ], [t])

  return (
    <SubTitle title={t('setting_basic_car_mode')}>
      <View style={styles.list}>
        {list.map(item => <Item key={item.id} id={item.id} name={item.name} />)}
      </View>
    </SubTitle>
  )
})

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
})
