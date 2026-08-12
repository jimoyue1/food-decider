# 纠结食堂 · 部署指南

## 方式一：Vercel 一键部署（推荐）

### 步骤 1：推送到 GitHub

```bash
cd food-decider
git init
git add .
git commit -m "🎉 纠结食堂 v1.0 - 食物决策器"

# 在 GitHub 创建新仓库：https://github.com/new
# 仓库名建议：food-decider

git remote add origin https://github.com/你的用户名/food-decider.git
git branch -M main
git push -u origin main
```

### 步骤 2：导入到 Vercel

1. 打开 [vercel.com](https://vercel.com)，用 GitHub 账号登录
2. 点击 **"New Project"**
3. 选择刚才推送的 `food-decider` 仓库
4. Vercel 会自动识别 Vite 项目，无需修改任何配置
5. 点击 **"Deploy"**

### 步骤 3：访问

部署成功后，Vercel 会给你一个域名（如 `food-decider.vercel.app`）。
任何人用手机或电脑打开这个网址即可使用纠结食堂！

---

## 方式二：自建服务器部署

```bash
# 1. 构建
npm run build

# 2. 将 dist/ 目录内容上传到服务器（Nginx/Apache）
# Nginx 配置示例（SPA 支持）：

# server {
#   listen 80;
#   server_name your-domain.com;
#   root /var/www/food-decider;
#   index index.html;
#
#   location / {
#     try_files $uri $uri/ /index.html;
#   }
# }
```

---

## 下载 APK

部署后，用户访问 `/download` 页面即可看到下载引导。Android 用户点击按钮可直接下载 APK。

### 上传真正的 APK

生成的 APK 文件放在 `public/app-release.apk`，然后重新部署：

```bash
# 生成 APK 后
npm run build
git add public/app-release.apk
git commit -m "📱 更新 APK"
git push
```

Vercel 会自动重新部署。

---

## 快捷命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地开发（支持局域网访问） |
| `npm run build` | 生产构建 |
| `npm run preview` | 预览生产构建 |
| `npm run build:android` | 构建前端 + 同步到 Capacitor |
