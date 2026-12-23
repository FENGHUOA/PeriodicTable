# 元素周期表网站部署指南（bushu.md）

本文档详细说明「高中化学元素周期表网站」的构建与各类部署方式，包括本地运行、自有服务器（Nginx / Node 静态服务）部署，以及 GitHub Pages 部署。

---

## 一、项目技术概况

| 项目 | 说明 |
| --- | --- |
| 框架 | React 18 + TypeScript |
| 构建工具 | Webpack 5 + Babel |
| 样式 | Tailwind CSS 3 + 原生 CSS 变量 |
| 路由 | react-router-dom v6，**HashRouter（hash 模式）** |
| 产物 | 纯静态文件（`dist/index.html` + `dist/bundle.js`），无后端依赖 |

**关键结论：本项目是纯静态站点，且使用 hash 路由（`/#/element/1` 形式），因此可以部署到任何静态文件服务器，无需服务端路由回退配置，GitHub Pages 也能直接刷新详情页而不出现 404。**

---

## 二、环境要求与本地构建

### 2.1 环境要求

- Node.js ≥ 16（推荐 18 LTS 或 20 LTS）
- npm ≥ 8（或兼容的包管理器）

### 2.2 安装依赖

```bash
npm install
```

### 2.3 本地开发

```bash
npm run dev
```

启动 webpack-dev-server 后即可在浏览器访问开发地址，支持热更新。

### 2.4 生产构建

```bash
npm run build
```

构建完成后，产物输出到 `dist/` 目录：

```
dist/
├── index.html    # 入口页面
└── bundle.js     # 打包后的全部 JS（含 React、数据、样式注入）
```

> 注意：`index.html` 中通过 CDN 引用了 FontAwesome 图标样式，部署环境需要能访问公网 CDN（cdnjs.cloudflare.com）。若部署在内网离线环境，需将 FontAwesome 下载到本地并改为本地引用。

### 2.5 构建产物本地验证

部署前建议先本地验证产物：

```bash
npx serve dist
# 或
npx http-server dist -p 8080
```

打开对应地址，确认首页周期表、搜索筛选、详情页（如 `/#/element/26`）均正常。

---

## 三、自有服务器部署

### 3.1 方式 A：Nginx 部署（推荐）

#### 步骤 1：上传产物

在本地执行 `npm run build` 后，将 `dist/` 目录上传到服务器，例如：

```bash
scp -r dist/* user@your-server:/var/www/periodic-table/
```

#### 步骤 2：Nginx 配置

新建 `/etc/nginx/conf.d/periodic-table.conf`：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/periodic-table;
    index index.html;

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|svg|woff2?)$ {
        expires 7d;
        add_header Cache-Control "public";
    }

    # hash 路由无需 history 回退，但保留兜底更稳妥
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 开启 gzip 压缩，bundle.js 体积较大，强烈建议开启
    gzip on;
    gzip_types text/html application/javascript text/css;
    gzip_min_length 1024;
}
```

#### 步骤 3：检查并重载

```bash
sudo nginx -t
sudo systemctl reload nginx
```

#### 步骤 4（可选）：配置 HTTPS

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### 3.2 方式 B：Node 静态服务部署

适合没有 Nginx 的轻量场景。在服务器上：

```bash
# 上传 dist 目录后
npm install -g serve
serve -s dist -l 3000
```

生产环境建议用进程守护工具保持常驻：

```bash
npm install -g pm2
pm2 start "serve -s dist -l 3000" --name periodic-table
pm2 save
pm2 startup   # 配置开机自启
```

### 3.3 方式 C：Docker 部署

在项目根目录创建 `Dockerfile`：

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

构建并运行：

```bash
docker build -t periodic-table .
docker run -d -p 8080:80 --name periodic-table periodic-table
```

访问 `http://服务器IP:8080` 即可。

### 3.4 子路径部署说明

若站点部署在子路径下（如 `https://example.com/chem/`），由于本项目使用 hash 路由且 HtmlWebpackPlugin 默认以相对方式注入脚本，通常可直接工作。若发现 `bundle.js` 加载 404，可在 `webpack.config.js` 的 `output` 中显式指定：

```js
output: {
  path: path.resolve(__dirname, 'dist'),
  filename: 'bundle.js',
  publicPath: './'
}
```

修改后重新执行 `npm run build`。

---

## 四、GitHub Pages 部署

本项目使用 **HashRouter**，页面地址形如 `https://用户名.github.io/仓库名/#/element/26`，刷新和直接访问详情页都不会 404，**无需任何 SPA 回退 hack（如 404.html 重定向）**，非常适合 GitHub Pages。

### 4.1 方式 A：gh-pages 分支手动部署（最简单）

#### 步骤 1：安装 gh-pages 工具

```bash
npm install --save-dev gh-pages
```

#### 步骤 2：在 package.json 中添加部署脚本

```json
{
  "scripts": {
    "dev": "webpack serve",
    "build": "webpack --mode production",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

#### 步骤 3：确认相对路径

GitHub Pages 项目站点位于 `https://用户名.github.io/仓库名/` 子路径下，建议在 `webpack.config.js` 的 `output` 中设置 `publicPath: './'`（见 3.4 节），确保 `bundle.js` 以相对路径加载。

#### 步骤 4：执行部署

```bash
npm run deploy
```

该命令会自动构建并把 `dist/` 内容推送到仓库的 `gh-pages` 分支。

#### 步骤 5：开启 Pages

进入 GitHub 仓库 → **Settings → Pages**：

- Source 选择 **Deploy from a branch**
- Branch 选择 **gh-pages**，目录选 **/ (root)**
- 保存后等待 1-2 分钟，页面顶部会显示访问地址

### 4.2 方式 B：GitHub Actions 自动部署（推荐，推送即发布）

在仓库中创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

然后在仓库 **Settings → Pages → Source** 中选择 **GitHub Actions**。此后每次推送到 `main` 分支都会自动构建并发布。

### 4.3 GitHub Pages 注意事项

1. **hash 路由天然兼容**：所有路由都在 `#` 之后，服务器永远只请求 `index.html`，不存在刷新 404 问题。
2. **相对路径**：项目站点务必确认 `publicPath: './'`，否则脚本会去根域名加载导致白屏。
3. **CDN 依赖**：FontAwesome 走公网 CDN，GitHub Pages 环境可正常访问，无需处理。
4. **自定义域名**：如需绑定自己的域名，在 Settings → Pages → Custom domain 填写，并在 DNS 服务商处添加 CNAME 记录指向 `用户名.github.io`。
5. **首次发布延迟**：Pages 首次启用后可能需要几分钟生效，之后每次更新约 1 分钟内生效。

---

## 五、其他静态托管平台（可选）

由于产物是纯静态文件，也可一键部署到以下平台，均选择「构建命令 `npm run build`、输出目录 `dist`」即可：

| 平台 | 特点 |
| --- | --- |
| Vercel | 导入 GitHub 仓库自动构建，免费额度充足 |
| Netlify | 拖拽 `dist` 目录即可上线，或绑定仓库自动部署 |
| Cloudflare Pages | 全球 CDN 加速，国内访问速度相对较好 |

---

## 六、常见问题排查

| 现象 | 原因 | 解决 |
| --- | --- | --- |
| 页面白屏，控制台报 bundle.js 404 | 子路径部署时脚本按绝对路径加载 | `output.publicPath` 设为 `'./'` 后重新构建 |
| 图标全部不显示 | 部署环境无法访问 cdnjs CDN | 下载 FontAwesome 到本地并改为本地引用 |
| 详情页刷新 404 | 一般不会发生（hash 路由）；若发生说明被改成了 BrowserRouter | 保持 HashRouter，或为服务器配置 history 回退 |
| 页面下滑露出白色背景 | 宿主/浏览器默认浅色背景 | 项目已在 `src/styles/index.css` 强制深色背景，勿删除相关规则 |
| 构建报内存不足 | 数据文件较多 | `NODE_OPTIONS=--max-old-space-size=4096 npm run build` |

---

## 七、部署检查清单

- [ ] `npm run build` 构建成功，`dist/` 内有 `index.html` 和 `bundle.js`
- [ ] 本地 `npx serve dist` 验证首页与详情页正常
- [ ] 子路径部署已确认 `publicPath: './'`
- [ ] 服务器已开启 gzip（bundle.js 包含 118 个元素完整数据，体积较大）
- [ ] 直接访问 `/#/element/26`（铁）等详情页 URL 验证路由正常
- [ ] 移动端窄屏下周期表自动切换为卡片列表，显示正常