# 品牌官网｜求职展示证据

## 1. 项目定位

泽怀影像品牌官网是摄影工作室对外展示与转化触点，用于承载品牌表达、真实作品、套餐说明、服务流程、FAQ 与预约咨询。

该项目在求职体系中定位为"支撑模块"，用于补充证明：

- 0 到 1 产品上线；
- 信息架构；
- 品牌表达；
- 响应式交互设计；
- SEO；
- 转化路径；
- 工程部署。

不作为 AI / Agent 产品经理一页简历核心项目。

## 2. 用户问题

潜在客户在咨询摄影服务前，通常需要快速确认：

1. 作品是否符合审美；
2. 套餐与价格是否透明；
3. 拍摄流程是否可靠；
4. 工作室是否值得信任；
5. 如何快速预约和咨询。

## 3. 信息架构

建议截图：首页完整信息架构图或页面导航。

- Hero：品牌主张 + 预约 / 作品 CTA
- 品牌理念：价值差异化
- 作品风格：真实客片与风格选择
- 套餐服务：价格与交付内容
- 服务流程：咨询至售后
- 门店 / 团队 / 活动：信任信息
- FAQ：降低咨询成本
- 联系预约：表单与社交触点

## 4. 本轮优化

### 优化前

- 深色背景和同构卡片重复，视觉节奏单一；
- 首屏品牌表达居中且缺少服务证据；
- 作品区与价格区权重不足；
- 套餐 CTA 无实际跳转；
- 预约区信息密度高；
- 存在占位路由、虚假电话和统计脚本占位。

### 优化后

- 建立深色作品区 + 米白内容区的明暗节奏；
- 首屏突出主张、差异化与双 CTA；
- 作品第一、套餐第二，符合客户决策顺序；
- 推荐套餐和预约路径清晰；
- 预约区加入信任说明；
- 清理无效路由与 SEO 占位；
- 增加键盘焦点和减少动效支持。

## 5. 产品与工程证据

- Repository: Catcherog/zehuai-image
- Branch: portfolio/brand-website-ui-v2
- Baseline SHA: 7c5e7d3e81346798cd6f5f1719cf90f30d077040
- Result SHA: 47d8df35a055e45ad2cc3091d101442ad9a85e31
- Preview URL: https://github.com/Catcherog/zehuai-image/pull/new/portfolio/brand-website-ui-v2 (待 Vercel 自动部署生成 Preview URL)
- Production URL: https://zehuai-image.vercel.app/
- Build: PASS（vite build，2352 modules，4.70s）
- Type Check: PASS（tsc -b --noEmit）
- Lint: PASS（eslint .）

### 工程门禁结果

| 命令 | 退出码 | 备注 |
|------|--------|------|
| npm install | 0 | 268 包安装成功，同时修复了基线 lock file 与 package.json 不同步问题（缺 @cloudbase/types@2.20.3 等传递依赖），package-lock.json 已同步更新并纳入提交 |
| npm run check | 0 | tsc -b --noEmit 通过 |
| npm run lint | 0 | eslint . 通过，无报错 |
| npm run build | 0 | vite build 通过，产物 dist/ 已生成 |

构建产物：

- dist/index.html 28.19 kB（gzip 7.35 kB）
- dist/assets/index-*.css 40.95 kB（gzip 7.54 kB）
- dist/assets/index-*.js 1,156.56 kB（gzip 301.13 kB）

已知非阻断警告：单 chunk > 500 kB，可通过动态 import / manualChunks 优化，不影响功能与门禁通过。

## 6. 变更文件清单

本轮共覆盖 11 个文件（详见 PATCH_MANIFEST.md）：

| 路径 | 改造内容 |
|------|----------|
| index.html | 清理虚假电话与未配置百度统计占位脚本，完善 SEO |
| README.md | 替换 Vite 默认模板为品牌官网说明 |
| src/App.tsx | 删除 /other 占位路由 |
| src/index.css | 更新视觉基础、焦点、动效降级与通用组件样式 |
| src/pages/Home.tsx | 调整内容顺序为"品牌理念 → 真实作品 → 套餐服务" |
| src/components/Navbar.tsx | 增加预约 CTA，优化移动菜单与可访问性 |
| src/components/HeroSection.tsx | 重构首屏为非对称编辑型版式 |
| src/components/BrandStory.tsx | 双栏品牌理念与价值卡 |
| src/components/StyleShowcase.tsx | 主作品卡 + 次级作品卡的非等权网格 |
| src/components/PricingSection.tsx | 优化套餐层级，修复原"立即预约"按钮无跳转 |
| src/components/ContactSection.tsx | 双栏预约与紧凑社交矩阵 |

额外工程修复：

- package-lock.json：基线 lock file 与 package.json 不同步，已通过 npm install 同步并纳入提交（仅 lock file，不改 package.json 业务依赖）

## 7. 建议截图

1. 01-hero-desktop.png — 桌面端 Hero 非对称编辑式版式
2. 02-hero-mobile-menu.png — 移动端 Hero + 菜单打开态
3. 03-style-showcase.png — 作品风格主卡 + 次级卡布局
4. 04-pricing-recommended.png — 套餐服务推荐态突出
5. 05-contact-booking.png — 联系预约双栏布局与提交成功态

## 8. 面试表达

> 我将一个信息密度较高的摄影工作室单页官网，重构为以作品浏览和预约转化为主线的品牌触点。改造中没有扩大业务范围，而是调整信息优先级、视觉节奏、移动端交互和 SEO 真实性，并保持原有表单与后端合同不变。

## 9. 简历使用边界

一页简历不单列。可在官网"支撑模块"中使用以下一句：

> 从 0 到 1 完成摄影品牌官网的信息架构、响应式交互、SEO 与预约转化链路，并部署至 Vercel。