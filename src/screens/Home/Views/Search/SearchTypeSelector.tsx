import { useEffect, useMemo, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import { type SearchType } from '@/store/search/state'
import { useI18n } from '@/lang'
import Text from '@/components/common/Text'
import { getSearchSetting } from '@/utils/data'

const SEARCH_TYPE_LIST = [
  'music',
  'songlist',
] as const

/**
 * 搜索类型切换：胶囊分段控件。
 * onPrimary 用于主色胶囊顶栏内（选中段白底、主色字）。
 */
export default ({ variant = 'default' }: { variant?: 'default' | 'onPrimary' }) => {
  const t = useI18n()
  const theme = useTheme()
  const [type, setType] = useState<SearchType>('music')

  useEffect(() => {
    void getSearchSetting().then(info => {
      setType(info.type)
    })
  }, [])

  const list = useMemo(() => {
    return SEARCH_TYPE_LIST.map(type => ({ label: t(`search_type_${type}`), id: type }))
  }, [t])

  const handleTypeChange = (type: SearchType) => {
    setType(type)
    global.app_event.searchTypeChanged(type)
  }

  const onPrimary = variant == 'onPrimary'

  return (
    <View style={{
      ...styles.segment,
      backgroundColor: onPrimary ? 'rgba(255,255,255,0.16)' : theme['c-primary-alpha-700'],
    }}>
      {list.map(item => {
        const active = type == item.id
        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.7}
            style={styles.segmentItem}
            onPress={() => { handleTypeChange(item.id) }}
          >
            <View style={{
              ...styles.segmentPill,
              backgroundColor: active
                ? (onPrimary ? '#fff' : theme['c-primary'])
                : 'transparent',
            }}>
              <Text
                size={13}
                color={active
                  ? (onPrimary ? theme['c-primary'] : '#fff')
                  : (onPrimary ? 'rgba(255,255,255,0.85)' : theme['c-font'])}
                style={styles.segmentText}
              >{item.label}</Text>
            </View>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = createStyle({
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    padding: 2,
  },
  segmentItem: {
    borderRadius: 13,
    overflow: 'hidden',
  },
  segmentPill: {
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 4,
    paddingBottom: 4,
    borderRadius: 13,
    minWidth: 46,
    alignItems: 'center',
  },
  segmentText: {
    fontWeight: '500',
    textAlign: 'center',
  },
})
