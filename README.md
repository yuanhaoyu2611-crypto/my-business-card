# 📇 在线名片管理系统

一个纯前端的名片管理网页，支持 OCR 识别、好友管理、分享等功能。

## 🌟 功能特点

- 📇 **名片上传** - 支持上传名片图片
- 🔍 **OCR 识别** - 自动识别名片上的文字信息
- 👥 **名片好友** - 添加好友，方便查看对方名片
- 📤 **分享名片** - 通过链接或二维码分享
- 💼 **职业经历** - 管理个人职业履历
- 📱 **微信适配** - 针对微信浏览器优化

## 🚀 快速部署到 GitHub Pages（推荐）

### 步骤 1：创建 GitHub 仓库

1. 登录 [GitHub](https://github.com)
2. 点击右上角 **+** → **New repository**
3. 填写仓库名称，例如 `my-business-card`
4. 选择 **Public**（公开）
5. 点击 **Create repository**

### 步骤 2：上传代码

**方式 A：通过 Git 命令上传**

```bash
# 在项目文件夹中打开终端，执行：
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/my-business-card.git
git push -u origin main
```

**方式 B：直接网页上传**

1. 进入刚创建的仓库页面
2. 点击 **uploading an existing file**
3. 选择所有项目文件（index.html, style.css, script.js 等）
4. 点击 **Commit changes**

### 步骤 3：启用 GitHub Pages

1. 在仓库页面点击 **Settings**（设置）
2. 左侧菜单点击 **Pages**
3. **Source** 选择 **Deploy from a branch**
4. **Branch** 选择 **main** / **(root)**
5. 点击 **Save**
6. 等待 1-2 分钟，页面会显示你的访问链接：
   - 格式：`https://你的用户名.github.io/my-business-card/`

### 步骤 4：访问你的名片

1. 打开上一步获得的链接
2. 在微信中分享这个链接，或生成二维码让别人扫描
3. **重要**：现在二维码扫描可以正常工作了！

## 🔄 备选方案：部署到 Vercel（推荐国内访问）

### 方式 1：通过 GitHub 导入（推荐）

1. 访问 [Vercel](https://vercel.com) 并登录（可用 GitHub 账号）
2. 点击 **Add New...** → **Project**
3. 选择你的 GitHub 仓库
4. **Framework Preset** 选择 **Other**
5. 点击 **Deploy**
6. 等待部署完成，会获得类似 `https://my-business-card.vercel.app` 的链接

### 方式 2：直接上传

1. 访问 [Vercel](https://vercel.com)
2. 点击 **Add New...** → **Project**
3. 选择 **Import Git Repository** 下方的 **Continue with Template**
4. 选择 **Static** 模板
5. 上传你的文件

## 📱 在微信中使用

### 分享给微信好友

1. 打开部署后的链接
2. 点击右上角 **...**（更多）
3. 选择 **发送给朋友** 或 **分享到朋友圈**
4. 好友点击链接即可查看你的名片

### 生成二维码

1. 点击页面上的 **分享名片** 按钮
2. 会显示二维码
3. 截图保存二维码
4. 在微信中发送二维码图片
5. 好友长按图片 → **识别图中二维码** 即可访问

## ⚠️ 重要提示

### 关于数据存储

本项目使用浏览器本地存储（localStorage）：

- ✅ 数据保存在用户浏览器中
- ✅ 无需注册登录
- ❌ 更换设备/浏览器数据会丢失
- ❌ 清理浏览器数据会丢失

**建议**：重要名片信息请截图备份或填写到通讯录中。

### 二维码扫描要求

二维码扫描**必须**部署到真实的网址才能使用：

| 方式 | 是否支持扫码 | 说明 |
|------|------------|------|
| 本地打开文件 | ❌ 不支持 | `file://` 协议无法被外部访问 |
| GitHub Pages | ✅ 支持 | 免费，推荐 |
| Vercel | ✅ 支持 | 免费，国内访问快 |
| Netlify | ✅ 支持 | 免费 |
| 自己的服务器 | ✅ 支持 | 需要域名和服务器 |

## 🛠️ 自定义配置

### 修改页面标题

编辑 `index.html` 第 7 行：
```html
<title>我的名片</title>
```

### 修改主题颜色

编辑 `style.css` 中渐变色的部分：
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### 绑定自定义域名（可选）

#### GitHub Pages 绑定域名

1. 在仓库根目录创建 `CNAME` 文件
2. 文件中写入你的域名，如 `card.example.com`
3. 在域名服务商添加 CNAME 记录指向 `你的用户名.github.io`
4. 在仓库 Settings → Pages 中配置 Custom domain

#### Vercel 绑定域名

1. 在 Vercel 项目设置中找到 **Domains**
2. 添加你的域名
3. 按提示配置 DNS

## 📝 更新项目

### 通过 Git 更新

```bash
# 修改代码后执行
git add .
git commit -m "更新说明"
git push origin main

# GitHub Pages 会自动重新部署（约 1-2 分钟）
```

### 通过网页更新

1. 进入 GitHub 仓库
2. 找到要修改的文件
3. 点击文件名右侧的 **编辑图标**（铅笔）
4. 修改后点击 **Commit changes**

## 🆘 常见问题

### Q: 二维码扫描后无法打开？
A: 必须部署到真实网址（GitHub Pages/Vercel等），本地文件无法被扫描访问。

### Q: 微信中打不开？
A: GitHub Pages 有时会被微信拦截，建议使用 Vercel 或绑定自定义域名。

### Q: 数据会丢失吗？
A: 会。数据存在浏览器中，清理缓存或换设备会丢失。建议重要信息截图保存。

### Q: 可以在手机使用吗？
A: 可以。网页已做移动端适配，在手机浏览器或微信中都能正常使用。

### Q: 如何让别人看到我的名片？
A: 1) 分享页面链接  2) 分享二维码  3) 告诉对方你的名片ID

## 📄 许可证

MIT License - 可自由使用和修改

## 🤝 技术支持

如有问题，请检查：
1. 是否正确部署到 GitHub Pages/Vercel
2. 仓库是否为 Public（公开）
3. GitHub Pages 设置是否正确
