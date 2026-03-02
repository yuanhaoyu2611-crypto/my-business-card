# 名片网页部署指南

## 项目简介

这是一个纯前端的名片管理网页应用，支持：
- 📇 名片上传和 OCR 自动识别
- 👥 名片好友系统
- 📤 分享名片（链接/二维码）
- 💼 职业经历管理
- 📱 微信环境适配

## 部署方式

### 方式一：Docker 部署（推荐）

#### 1. 使用 Docker Compose 一键部署

```bash
# 克隆或上传项目到服务器
# 进入项目目录
cd business-card

# 启动服务
docker-compose up -d

# 访问 http://服务器IP:8080
```

#### 2. 单独使用 Docker

```bash
# 构建镜像
docker build -t business-card .

# 运行容器
docker run -d -p 8080:80 --name business-card business-card

# 访问 http://服务器IP:8080
```

### 方式二：Nginx 部署

将项目文件上传到服务器，配置 Nginx：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/business-card;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 方式三：静态托管（最简单）

#### Vercel / Netlify / Cloudflare Pages

1. 将代码推送到 GitHub
2. 在对应平台导入项目
3. 自动部署完成

#### GitHub Pages

1. 在 GitHub 创建仓库
2. 上传代码
3. 设置 Pages 为 main 分支
4. 访问生成的链接

## HTTPS 配置（推荐）

### 使用 Caddy（自动 HTTPS）

1. 修改 `Caddyfile`，替换 `your-domain.com` 为你的域名
2. 启动 Caddy 服务：

```bash
docker-compose up -d caddy
```

### 使用 Certbot + Nginx

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 申请证书
sudo certbot --nginx -d your-domain.com
```

## 微信 JS-SDK 配置（可选）

如需使用微信分享等高级功能，需要配置 JS-SDK：

1. 登录 [微信公众平台](https://mp.weixin.qq.com/)
2. 获取 AppID 和 AppSecret
3. 在服务器添加后端接口获取签名
4. 修改 `script.js` 中的 `initWechatShare` 函数

## 数据存储说明

⚠️ **重要提示**：当前版本使用浏览器 localStorage 存储数据

- 数据保存在用户浏览器本地
- 不同浏览器/设备间数据不互通
- 清理浏览器数据会导致名片丢失

### 如需数据持久化，建议：

1. 添加后端服务（Node.js/Python/Go）
2. 使用数据库存储（MongoDB/MySQL/PostgreSQL）
3. 添加用户登录系统

## 域名配置

### 1. 购买域名（推荐）

- 阿里云、腾讯云、Namecheap 等

### 2. DNS 解析

添加 A 记录指向服务器 IP

### 3. 服务器安全组/防火墙

开放 80 和 443 端口

## 更新部署

```bash
# 拉取最新代码
git pull

# 重新构建并部署
docker-compose down
docker-compose up -d --build
```

## 故障排查

### 容器无法启动

```bash
# 查看日志
docker logs business-card-app
```

### 端口冲突

修改 `docker-compose.yml` 中的端口映射：

```yaml
ports:
  - "8888:80"  # 将 8888 替换为其他端口
```

### 访问慢

- 检查服务器带宽
- 开启 CDN（推荐 Cloudflare）
- 检查 gzip 是否启用

## 生产环境建议

1. **启用 HTTPS**：使用 Let's Encrypt 免费证书
2. **添加 CDN**：使用 Cloudflare 或腾讯云 CDN
3. **监控日志**：配置日志收集和分析
4. **定期备份**：如有后端数据库，定期备份
5. **安全加固**：配置 WAF，防止恶意攻击

## 费用估算

| 项目 | 费用 |
|------|------|
| 域名 | ~50-100元/年 |
| 服务器（1核2G） | ~300-600元/年 |
| CDN（可选） | 按流量计费 |
| HTTPS 证书 | 免费（Let's Encrypt）|

**最低成本部署**：GitHub Pages（免费）+ 自定义域名

## 联系支持

如有部署问题，请检查：
1. 服务器防火墙设置
2. 域名解析是否正确
3. Docker 是否正常运行
4. 端口是否被占用
