<div align="center">

# 🎄 头像加圣诞帽 · ChristmasHat

**免费、高清无水印、纯本地处理的在线圣诞头像制作工具**

[![Online Demo](https://img.shields.io/badge/在线体验-tools.taurusxin.com%2Fhat-c41e3a?style=flat-square&logo=vercel&logoColor=white)](https://tools.taurusxin.com/hat/)
[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f?style=flat-square)](./LICENSE.txt)

[在线使用（中文）](https://tools.taurusxin.com/hat/zh) · [Live Demo (English)](https://tools.taurusxin.com/hat/en) · [作者博客](https://www.taurusxin.com/)

</div>

---

## ✨ 简介

想在圣诞节快速给微信、QQ、抖音、小红书或 Discord 头像戴上一顶圣诞帽？

**ChristmasHat** 是一个开箱即用的在线圣诞帽制作工具：无需下载 App、无需注册登录，上传照片后挑选喜欢的圣诞帽，自由拖拽调整即可导出高清无水印头像。所有图片合成均在浏览器本地完成，不会上传你的任何照片。

## 🎁 主要功能

- **35 款高清透明圣诞帽**：覆盖经典红白毛绒帽、卡通可爱帽、针织帽等多种风格，一键切换并保留当前位置与角度。
- **多种快捷上传方式**：支持点击选择、拖拽图片入框，以及直接 `Ctrl + V` 粘贴剪贴板图片。
- **自由编辑与多人合照**：支持拖拽移动、缩放、旋转、水平翻转、一键居中，并支持「再加一顶」同时为合照中的多位好友或宠物戴帽。
- **高清无水印导出**：支持 **PNG（高清无损）** 与 **JPG（轻量兼容）** 两种格式；电脑端一键下载，手机端长按即可保存到相册。
- **纯浏览器本地处理**：图片全程保留在本地设备内存中处理，保护个人隐私。
- **全端、深色模式与多语言适配**：针对手机触屏与桌面键鼠分别优化，支持跟随系统切换浅色 / 深色主题；自动跟随浏览器语言，内置 **简体中文、繁體中文、English、日本語、한국어、Español、Français、Deutsch** 共 8 种语言。
- **实时制作计数与 `+1` 动画**：配套轻量级 Go + WebSocket 计数后台（[`api/`](./api/README.md)），每制作成功一次实时全站同步 `+1` 并持久化到磁盘。

## 🚀 快速开始

如果你想在本地运行或自行部署：

```bash
# 1. 克隆项目
git clone https://github.com/taurusxin/ChristmasHat.git
cd ChristmasHat

# 2. 安装依赖
pnpm install

# 3. 启动本地开发（默认访问 http://localhost:3000/hat/zh）
pnpm dev

# 4. 构建静态站点（输出至 out/ 目录）
pnpm build
```

## 🎨 自定义帽子素材

所有圣诞帽素材统一维护在 [`src/config/hats.ts`](./src/config/hats.ts) 的 `HAT_LIST` 数组中，直接增删或调整图片链接顺序即可完成扩充：

```ts
export const HAT_LIST: readonly string[] = [
  'https://assets.taurusxin.com/tools/hats/0.png',
  'https://assets.taurusxin.com/tools/hats/1.png',
  // 在此处继续添加你的透明背景 PNG 圣诞帽链接
]
```

## 🌍 扩展更多语言

每种语言独立存放在 [`src/locales/`](./src/locales/) 目录下（包含界面文案与对应 SEO 配置），只需新建一个语言文件并在 [`src/locales/index.ts`](./src/locales/index.ts) 中注册即可自动生成对应的静态多语言页面。

## 📦 部署说明

### 1. 部署到 Vercel（推荐）

直接导入 GitHub 仓库到 Vercel 即可，无需额外配置构建命令（默认 `pnpm build`，自动预渲染全部 8 种语言的静态页面）：

- **挂载在 `/hat` 子路径（默认）**：无需设置环境变量，访问 `/` 会自动跳转至 `/hat`，`/hat/_next/static/*` 静态样式与脚本均可正常加载。
- **部署在独立根域名（如 `https://hat.example.com/`）**：在 Vercel 项目 **Settings → Environment Variables** 中添加：
  - `NEXT_PUBLIC_BASE_PATH` = `/`（或留空）
  - `NEXT_PUBLIC_SITE_ORIGIN` = `https://hat.example.com`（可选，用于更新 canonical 与 SEO 链接）

### 2. 静态导出部署（Nginx / Apache）

如需导出纯静态 `out/` 目录自行托管，执行：

```bash
pnpm run build:static
```

将生成的 `out/` 目录部署至目标路径即可，仓库已附带服务器参考配置：

- **Nginx**：[`nginx.conf.example`](./nginx.conf.example)
- **Apache**：[`public/.htaccess`](./public/.htaccess)

## 👤 作者与反馈

- 作者：**TaurusXin**
- 博客：[https://www.taurusxin.com/](https://www.taurusxin.com/)
- 在线工具：[https://tools.taurusxin.com/hat/](https://tools.taurusxin.com/hat/)

如果这个小工具给你的圣诞节增添了一点氛围，欢迎点个 **Star ⭐** 支持一下！

## 📄 开源协议

本项目基于 [MIT License](./LICENSE.txt) 开源。
