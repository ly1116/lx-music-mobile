import Header from './Header'
import Main from './Main'

/**
 * 竖屏首页内容区。
 * 已移除抽屉侧边栏，改用底部标签栏导航（见 BottomNav）。
 * 原抽屉中的「返回桌面 / 退出应用」入口已迁移到设置页 Other 分区。
 */
const Content = () => {
  return (
    <>
      <Header />
      <Main />
    </>
  )
}

export default Content
