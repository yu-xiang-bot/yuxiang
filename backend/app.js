const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// 加载环境变量
dotenv.config();

// 创建Express应用
const app = express();

// 中间件
// 启用CORS，配置适合生产环境
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' ? 
    [process.env.VERCEL_URL, 'https://final-assignment-yx.vercel.app'] : 
    '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 模拟内存数据库
const mockDatabase = {
  products: [
    { id: 1, title: '无线蓝牙耳机', price: 299, rating: 4.8, reviews: 2356, image: 'https://picsum.photos/id/1/300/300' },
    { id: 2, title: '智能手表', price: 899, rating: 4.5, reviews: 1289, image: 'https://picsum.photos/id/2/300/300' },
    { id: 3, title: '便携式充电宝', price: 199, rating: 4.2, reviews: 3452, image: 'https://picsum.photos/id/3/300/300' },
    { id: 4, title: '智能音箱', price: 399, rating: 4.7, reviews: 1876, image: 'https://picsum.photos/id/4/300/300' },
    { id: 5, title: '机械键盘', price: 499, rating: 4.6, reviews: 2154, image: 'https://picsum.photos/id/5/300/300' },
    { id: 6, title: '游戏鼠标', price: 249, rating: 4.4, reviews: 1567, image: 'https://picsum.photos/id/6/300/300' },
    { id: 7, title: '笔记本电脑支架', price: 129, rating: 4.3, reviews: 987, image: 'https://picsum.photos/id/7/300/300' },
    { id: 8, title: '智能台灯', price: 159, rating: 4.1, reviews: 876, image: 'https://picsum.photos/id/8/300/300' }
  ],
  cartItems: [],
  users: []
};

// 导出模拟数据库，供其他文件使用
const supabase = {
  mockDatabase
};

// 先导出，再导入路由，避免循环依赖
module.exports = { app, supabase };

// 导入路由
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const userRoutes = require('./routes/user');

// 使用路由，添加/api前缀以匹配Vercel配置
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/user', userRoutes);

// 测试接口
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// 启动服务器
const PORT = process.env.PORT || 3001;
function startServer() {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// 只有当直接运行此文件时才启动服务器
if (require.main === module) {
  startServer();
}

// 导出启动服务器的函数
module.exports.startServer = startServer;