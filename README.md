# 优购商城项目

这是一个基于Vue 3和Node.js的电商网站项目，支持在Vercel上自动部署。

## 项目结构

```
final_assignment_yx/
├── backend/          # 后端服务（Node.js + Express）
│   ├── routes/       # API路由定义
│   └── app.js        # 后端入口文件
├── start/            # 前端应用（Vue 3 + Vite）
│   ├── src/          # 前端源代码
│   └── package.json  # 前端依赖配置
├── vercel.json       # Vercel部署配置
└── README.md         # 项目说明文档
```

## 技术栈

### 前端
- Vue 3 + Composition API
- Vite 构建工具
- 响应式设计

### 后端
- Node.js + Express
- 内存模拟数据库（支持商品、购物车、用户管理）
- RESTful API设计

## 功能特性

### 前端功能
- 商品列表展示
- 价格筛选和多种排序方式
- 添加购物车功能
- 收藏商品功能
- 响应式UI设计，适配不同设备

### 后端功能
- 商品管理API（支持筛选和排序）
- 购物车管理API
- 用户管理API（注册、登录）
- 内存模拟数据库

## Vercel部署指南

### 前提条件
- 拥有Vercel账户
- 项目已上传至GitHub/GitLab/Bitbucket

### 部署步骤

1. **访问Vercel官网**：[https://vercel.com](https://vercel.com)

2. **导入项目**：
   - 点击"New Project"
   - 选择你的Git仓库
   - 点击"Import"

3. **配置项目**：
   - 项目名称：final-assignment-yx
   - 框架预设：无需选择，Vercel会自动识别
   - 根目录：保持默认（/）
   - 环境变量：保持默认即可，如需自定义可在此设置

4. **部署**：
   - 点击"Deploy"
   - Vercel将自动执行构建和部署过程
   - 部署完成后，Vercel将提供访问URL

### 自动部署说明

Vercel会根据项目中的`vercel.json`配置文件自动处理构建和路由：

- **后端服务**：使用`@vercel/node`构建器，部署Express应用
- **前端应用**：使用`@vercel/static-build`构建器，构建Vue应用
- **路由配置**：
  - `/api/*` 路径指向后端服务
  - 其他路径指向前端静态文件

## 本地开发

### 前端开发

```bash
cd start
npm install
npm run dev
```

前端服务将在 http://localhost:3000 运行

### 后端开发

```bash
cd backend
npm install
npm run dev
```

后端服务将在 http://localhost:3001 运行

## API文档

### 商品相关API
- `GET /api/products` - 获取商品列表（支持价格筛选和排序）
- `GET /api/products/:id` - 获取单个商品详情

### 购物车相关API
- `GET /api/cart/:userId` - 获取用户购物车
- `POST /api/cart` - 添加商品到购物车

### 用户相关API
- `POST /api/user/register` - 用户注册
- `POST /api/user/login` - 用户登录

## 注意事项

1. 本项目使用内存模拟数据库，数据将在服务重启后重置
2. 实际生产环境建议使用持久化数据库
3. 用户密码目前为明文存储，生产环境应使用加密存储
4. CORS配置已针对生产环境优化