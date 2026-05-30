# 部署与对外分享

推荐用 Vercel 发布 Demo，速度最快；如果希望全部放在 GitHub，也可以用 GitHub Pages。

## 方式一：Vercel

1. 在 GitHub 新建仓库，例如 `shuguang-assistant-demo`。
2. 将当前项目推送到该仓库。
3. 打开 [Vercel](https://vercel.com/)，选择 `Add New Project`。
4. 导入 GitHub 仓库。
5. 保持默认配置：
   - Framework Preset：Vite
   - Build Command：`npm run build`
   - Output Directory：`dist`
6. 点击 Deploy。

发布后填写：

```text
Demo 链接：https://你的-vercel-项目.vercel.app
GitHub：https://github.com/你的用户名/shuguang-assistant-demo
```

## 方式二：GitHub Pages

项目已内置 GitHub Pages workflow：`.github/workflows/deploy.yml`。

1. 在 GitHub 新建仓库，例如 `shuguang-assistant-demo`。
2. 在本地项目目录执行：

```bash
git init
git add .
git commit -m "Initial shuguang assistant demo"
git branch -M main
git remote add origin https://github.com/你的用户名/shuguang-assistant-demo.git
git push -u origin main
```

3. 进入 GitHub 仓库：
   - Settings
   - Pages
   - Source 选择 `GitHub Actions`
4. 等待 Actions 跑完。

发布后链接通常是：

```text
Demo 链接：https://你的用户名.github.io/shuguang-assistant-demo/
GitHub：https://github.com/你的用户名/shuguang-assistant-demo
```

## 本地验证

```bash
npm install
npm run build
npm run preview
```
