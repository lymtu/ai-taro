# 新闻资讯阅读器

基于 **Taro 4 + React + TypeScript + Taro UI** 构建的多端新闻资讯阅读应用，由 AI 辅助生成。

## 功能特性

- **新闻列表**：分类标签栏（推荐/科技/财经/体育/娱乐/健康/教育/军事），支持横向滚动切换
- **分页加载**：滚动触底自动加载更多，配合 IntersectionObserver 实现可靠触发
- **下拉刷新**：页面下拉刷新获取最新数据
- **新闻详情**：点击新闻卡片跳转详情页，展示完整文章内容、封面图、来源等信息
- **页面跳转传参**：通过 `Taro.navigateTo` 传递新闻 ID，详情页解析参数加载数据
- **返回导航**：详情页顶部自定义导航栏，支持返回操作
- **底部 TabBar**：使用 Taro UI 的 `AtTabBar` 组件，首页与个人页切换
- **阅读记录统计**：基于本地存储记录阅读历史，个人页展示已读新闻数、今日阅读数、分类统计图表
- **分享功能**：详情页支持小程序分享

## 技术栈

| 技术 | 版本 |
|------|------|
| Taro | 4.1.11 |
| React | 18.x |
| TypeScript | 5.x |
| Taro UI | 3.3.0 |
| Sass | 1.x |
| Vite | 4.x |

## 项目结构

```
src/
├── app.ts                  # 应用入口
├── app.config.ts           # 全局路由配置
├── app.scss                # 全局样式（引入 Taro UI 样式）
├── components/
│   └── TabBar.tsx          # 自定义底部导航栏组件
├── services/
│   ├── news.ts             # 新闻数据服务（模拟 API + 分页）
│   └── history.ts          # 阅读记录服务（本地存储）
└── pages/
    ├── index/              # 新闻列表页
    ├── detail/             # 新闻详情页
    └── profile/            # 个人中心页
```

## 开发运行

```bash
# 安装依赖
pnpm install

# H5 开发模式
pnpm dev:h5

# 微信小程序开发模式
pnpm dev:weapp

# H5 生产构建
pnpm build:h5
```

## 说明

当前使用模拟数据，新闻数据定义在 `src/services/news.ts` 中。如需对接真实 API，只需修改 `fetchNewsList` 和 `fetchNewsDetail` 两个函数即可，页面代码无需变动。
