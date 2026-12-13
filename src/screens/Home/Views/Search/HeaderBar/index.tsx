import { useRef, forwardRef, useImperativeHandle } from 'react'
import { View } from 'react-native'

import SourceSelector, {
  type SourceSelectorType as _SourceSelectorType,
  type SourceSelectorProps as _SourceSelectorProps,
} from '@/components/SourceSelector'
import { Icon } from '@/components/common/Icon'
import SearchInput, { type SearchInputType, type SearchInputProps } from './SearchInput'
import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import { type Source as MusicSource } from '@/store/search/music/state'
import { type Source as SonglistSource } from '@/store/search/songlist/state'

type Sources = Readonly<Array<MusicSource | SonglistSource>>
type SourceSelectorProps = _SourceSelectorProps<Sources>
type SourceSelectorType = _SourceSelectorType<Sources>

export interface HeaderBarProps {
  onSourceChange: SourceSelectorProps['onSourceChange']
  onTipSearch: SearchInputProps['onChangeText']
  onSearch: SearchInputProps['onSubmit']
  onHideTipList: SearchInputProps['onBlur']
  onShowTipList: SearchInputProps['onTouchStart']
}

export interface HeaderBarType {
  setSourceList: SourceSelectorType['setSourceList']
  setText: SearchInputType['setText']
  blur: SearchInputType['blur']
}


export default forwardRef<HeaderBarType, HeaderBarProps>(({ onSourceChange, onTipSearch, onSearch, onHideTipList, onShowTipList }, ref) => {
  const sourceSelectorRef = useRef<SourceSelectorType>(null)
  const searchInputRef = useRef<SearchInputType>(null)
  const theme = useTheme()

  useImperativeHandle(ref, () => ({
    setSourceList(list, source) {
      sourceSelectorRef.current?.setSourceList(list, source)
    },
    setText(text) {
      searchInputRef.current?.setText(text)
    },
    blur() {
      searchInputRef.current?.blur()
    },
  }), [])

  return (
    <View style={{ ...styles.searchBar, backgroundColor: theme['c-content-background'], borderColor: theme['c-border-background'] }}>
      <View style={styles.searchIcon}>
        <Icon name="search-2" size={16} color={theme['c-primary']} />
      </View>
      <View style={styles.selector}>
        <SourceSelector ref={sourceSelectorRef} onSourceChange={onSourceChange} fontSize={13} center />
      </View>
      <View style={styles.divider} />
      <View style={styles.input}>
        <SearchInput
          ref={searchInputRef}
          style={styles.inputText}
          onChangeText={onTipSearch}
          onSubmit={onSearch}
          onBlur={onHideTipList}
          onTouchStart={onShowTipList}
        />
      </View>
    </View>
  )
})

const styles = createStyle({
  searchBar: {
    flexDirection: 'row',
    height: 40,
    marginLeft: 12,
    marginRight: 12,
    marginTop: 4,
    marginBottom: 12,
    paddingLeft: 10,
    paddingRight: 6,
    borderRadius: 20,
    borderWidth: 0.5,
    zIndex: 2,
    alignItems: 'center',
  },
  searchIcon: {
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selector: {
    minWidth: 60,
    maxWidth: 90,
  },
  divider: {
    width: 1,
    height: 16,
    marginLeft: 4,
    marginRight: 6,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  input: {
    flexGrow: 1,
    flexShrink: 1,
  },
  inputText: {
    height: 38,
    fontSize: 14,
  },
})
