# 优购商城后端服务

这是优购商城的后端服务，基于Node.js、Express.js和Supabase构建。

## 项目结构

```
├── backend/
│   ├── routes/          # 路由文件
│   │   ├── products.js  # 商品相关路由
│   │   ├── cart.js      # 购物车相关路由
│   │   └── user.js      # 用户认证相关路由
│   ├── .env             # 环境变量配置文件
│   ├── app.js           # 主服务器文件
│   ├── package.json     # 项目配置和依赖
│   └── README.md        # 项目说明文档
```

## 技术栈

- **Node.js** - JavaScript运行时
- **Express.js** - Web应用框架
- **Supabase** - 开源Firebase替代品，提供数据库、认证等服务
- **Nodemon** - 开发时自动重启服务器

## 安装和运行

### 1. 安装依赖

```bash
# 进入后端目录
cd d:\final_assignment_yx\backend

# 安装依赖
npm install
```

### 2. 配置环境变量

编辑`.env`文件，设置以下环境变量：

```
PORT=3001
SUPABASE_URL=你的Supabase项目URL
SUPABASE_KEY=你的SupabaseAPI密钥
NODE_ENV=development
```

### 3. 运行服务

开发模式（使用Nodemon自动重启）：

```bash
npm run dev
```

生产模式：

```bash
npm start
```

服务器将在 http://localhost:3001 运行

## API接口

### 健康检查

```
GET /api/health
```

### 商品API

```
GET    /api/products           # 获取商品列表（支持筛选和排序）
GET    /api/products/:id       # 获取单个商品详情
```

### 购物车API

```
GET    /api/cart/:userId       # 获取用户购物车
POST   /api/cart               # 添加商品到购物车
PUT    /api/cart/:itemId       # 更新购物车商品数量
DELETE /api/cart/:itemId       # 从购物车中删除商品
```

### 用户API

```
POST   /api/user/register      # 用户注册
POST   /api/user/login         # 用户登录
GET    /api/user/profile       # 获取用户信息（需要认证）
POST   /api/user/logout        # 用户登出
```

## Supabase配置

### 数据库表结构

项目需要在Supabase中创建以下表：

#### 1. products表

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  price NUMERIC NOT NULL,
  rating NUMERIC DEFAULT 0,
  reviews INTEGER DEFAULT 0,
  image TEXT,
  category TEXT,
  brand TEXT,
  promotions TEXT[],
  sales INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 2. cart_items表

```sql
CREATE TABLE cart_items (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (product_id) REFERENCES products (id)
);
```

#### 3. users表（可选，用于存储额外用户信息）

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  username TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 开发说明

1. 在开发过程中，推荐使用`npm run dev`命令，这样当你修改代码后，服务器会自动重启
2. 所有API都使用JSON格式传输数据
3. 错误处理会返回适当的HTTP状态码和错误消息

## 部署建议

1. 在生产环境中，确保设置`NODE_ENV=production`
2. 考虑使用PM2等进程管理器来管理Node.js应用
3. 确保保护好Supabase密钥，不要泄露到客户端或公共代码库中

## 注意事项

1. 本项目使用Supabase认证服务处理用户登录和注册
2. 需要正确配置Supabase项目的URL和API密钥才能正常工作
3. 在实际部署前，建议添加适当的认证中间件来保护API接口