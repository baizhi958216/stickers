# Sticker

一个基于 Nuxt 4 的本地表情包浏览与下载工具。

- 自动扫描指定目录下的表情包文件夹
- 首页展示表情包封面与图片数量
- 详情页支持单张下载
- 支持整套 ZIP 下载（优先使用同名预打包 ZIP，其次动态打包）

## 环境要求

- Node.js 20.x
- Linux/macOS 下建议安装 `zip` 命令（用于动态打包下载）

## 目录约定

程序通过 `EMOJI_ROOT` 指定表情包根目录。根目录结构示例：

```text
emojis/
  猫猫/
    1.png
    2.webp
  狗狗/
    a.jpg
  猫猫.zip
```

说明：

- 每个子文件夹视为一个表情包
- 仅识别图片扩展名：`.png` `.jpg` `.jpeg` `.gif` `.webp` `.avif`
- 如果存在同名 ZIP（例如 `猫猫.zip`），整包下载时会直接返回该文件
- 如果不存在同名 ZIP，会尝试使用系统 `zip` 命令临时打包

## 配置

在项目根目录创建或修改 `.env`：

```bash
EMOJI_ROOT=/absolute/path/to/emojis
```

如果未设置 `EMOJI_ROOT`，默认使用项目上级目录（不建议在生产中依赖默认值）。

## 安装依赖

```bash
npm install
```

## 本地开发

```bash
npm run dev
```

默认访问地址：`http://localhost:3000`

## 构建与预览

```bash
npm run build
npm run preview
```

## API 概览

- `GET /api/packs`：返回表情包列表
- `GET /api/packs/:name`：返回某个表情包内图片列表
- `GET /api/packs/asset?pack=...&file=...`：读取图片内容（用于预览）
- `GET /api/packs/download-file?pack=...&file=...`：下载单张图片
- `GET /api/packs/download-pack?pack=...`：下载整包 ZIP

## 常见问题

### 1. 整包下载报错 `Unable to create zip archive`

原因：系统没有安装 `zip`，且目标表情包没有预先提供同名 ZIP 文件。

处理方式（任选其一）：

- 安装系统 `zip` 命令
- 在 `EMOJI_ROOT` 下手动放置同名 ZIP（如 `猫猫.zip`）

### 2. 首页没有显示任何表情包

请检查：

- `EMOJI_ROOT` 路径是否正确
- 目录下是否有子文件夹
- 子文件夹中是否包含受支持的图片格式
