# 泽怀影像品牌官网

面向杭州写真客户的品牌展示与预约官网，用于承载作品展示、套餐说明、服务流程、FAQ 与在线咨询转化。

## 项目定位

该项目是“泽怀影像 AI 全栈数字化摄影工作室”中的品牌触点模块，重点证明：

- 从 0 到 1 的产品上线能力
- 品牌信息架构与内容表达
- 响应式 Web 体验设计
- SEO 与结构化数据
- 在线预约和咨询转化路径
- Vercel 静态部署与持续迭代

它作为求职官网中的支撑项目展示，不占用 AI / Agent 产品经理一页简历的核心项目位。

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- CloudBase JavaScript SDK
- Vercel

## 本地运行

```bash
npm ci
npm run dev
```

## 质量检查

```bash
npm run check
npm run lint
npm run build
```

## 部署

生产环境由 Vercel 托管。合并到生产分支前，应完成移动端、桌面端、预约表单和主要锚点导航的回归检查。

## 主要页面结构

1. 品牌首屏与预约入口
2. 品牌理念
3. 真实作品与风格
4. 套餐服务
5. 服务流程
6. 门店与团队信息
7. 活动与 FAQ
8. 在线预约与社交触点
