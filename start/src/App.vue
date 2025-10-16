<template>
  <div>
    <!-- 导航栏 -->
    <header class="navbar">
      <div class="container">
        <div class="navbar-content">
          <!-- 左侧Logo -->
          <div class="navbar-brand">
            <h1><a href="#">优购</a></h1>
          </div>
          
          <!-- 中间导航链接 -->
          <nav class="navbar-nav">
            <ul>
              <li><a href="#" class="active">首页</a></li>
              <li><a href="#">商品分类</a></li>
              <li><a href="#">特惠活动</a></li>
              <li><a href="#">新品上市</a></li>
              <li><a href="#">品牌专区</a></li>
            </ul>
          </nav>
          
          <!-- 右侧搜索、购物车和用户 -->
          <div class="navbar-actions">
            <div class="search-box">
              <input type="text" placeholder="搜索商品...">
              <button class="search-btn">
                <i class="fas fa-search"></i>
              </button>
            </div>
            
            <div class="cart-icon">
              <a href="#">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count">{{ cartCount }}</span>
              </a>
            </div>
            
            <div class="user-actions">
              <button class="btn-login">登录</button>
              <button class="btn-register">注册</button>
            </div>
          </div>
        </div>
      </div>
    </header>
    
    <!-- 主内容区域 -->
    <main class="main-content">
      <div class="container">
        <div class="content-wrapper">
          <!-- 左侧筛选器 -->
          <aside class="sidebar">
            <div class="filter-group">
              <h3>商品分类</h3>
              <ul class="category-list">
                <li><a href="#">手机数码</a></li>
                <li><a href="#">电脑办公</a></li>
                <li><a href="#">家用电器</a></li>
                <li><a href="#">家居家装</a></li>
                <li><a href="#">服饰鞋包</a></li>
                <li><a href="#">美妆个护</a></li>
                <li><a href="#">母婴用品</a></li>
                <li><a href="#">食品生鲜</a></li>
              </ul>
            </div>
            
            <div class="filter-group">
              <h3>价格区间</h3>
              <div class="price-filter">
                <input type="range" min="0" max="10000" value="10000" class="price-range" v-model="maxPrice" @change="handlePriceChange">
                <div class="price-values">
                  <span>¥0</span>
                  <span>-</span>
                  <span>¥{{ maxPrice }}</span>
                </div>
              </div>
            </div>
            
            <div class="filter-group">
              <h3>品牌</h3>
              <div class="brand-checkboxes">
                <label><input type="checkbox" value="apple"> 苹果</label>
                <label><input type="checkbox" value="huawei"> 华为</label>
                <label><input type="checkbox" value="xiaomi"> 小米</label>
                <label><input type="checkbox" value="oppo"> OPPO</label>
                <label><input type="checkbox" value="vivo"> vivo</label>
                <label><input type="checkbox" value="samsung"> 三星</label>
              </div>
            </div>
            
            <div class="filter-group">
              <h3>优惠活动</h3>
              <div class="promotion-checkboxes">
                <label><input type="checkbox" value="discount"> 打折商品</label>
                <label><input type="checkbox" value="free-shipping"> 免运费</label>
                <label><input type="checkbox" value="new"> 新品</label>
                <label><input type="checkbox" value="flash-sale"> 限时抢购</label>
              </div>
            </div>
          </aside>
          
          <!-- 右侧商品列表 -->
          <section class="product-section">
            <div class="section-header">
              <h2>热门商品</h2>
              <div class="sort-options">
                <select v-model="sortOption" @change="handleSortChange">
                  <option value="default">默认排序</option>
                  <option value="price-low">价格从低到高</option>
                  <option value="price-high">价格从高到低</option>
                  <option value="sales">销量优先</option>
                  <option value="newest">最新上架</option>
                </select>
              </div>
            </div>
            
            <!-- 错误信息显示 -->
            <div v-if="error" class="error-message">
              {{ error }}
            </div>
            
            <!-- 加载状态 -->
            <div v-else-if="loading" class="loading-spinner">
              <div class="spinner"></div>
              <p>加载商品中...</p>
            </div>
            
            <!-- 商品列表 -->
            <div v-else class="product-grid">
              <!-- 商品卡片 -->
              <div v-for="product in products" :key="product.id" class="product-card" :style="{ boxShadow: product.isAdded ? '0 0 15px rgba(106, 17, 203, 0.5)' : '0 5px 15px rgba(0, 0, 0, 0.05)' }">
                <div class="product-image">
                  <img :src="product.image" :alt="product.title">
                </div>
                <div class="product-info">
                  <h3 class="product-title">{{ product.title }}</h3>
                  <div class="product-price">{{ product.price }}</div>
                  <div class="product-rating">
                    <i v-for="i in 5" :key="i" class="fas" :class="{ 'fa-star': i <= product.rating, 'fa-star-half-alt': i - 0.5 === product.rating, 'fa-star-o': i > product.rating }"></i>
                    <span>({{ product.reviews }})</span>
                  </div>
                  <div class="product-actions">
                    <button class="add-to-cart" @click="addToCart(product)">加入购物车</button>
                    <button class="wishlist" @click="toggleWishlist(product)" :style="{ color: product.isWishlisted ? '#ff6b6b' : '#666', borderColor: product.isWishlisted ? '#ff6b6b' : '#ddd' }">
                      <i class="far" :class="product.isWishlisted ? 'fa-heart' : 'fa-heart'"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
    
    <!-- 页脚 -->
    <footer>
      <div class="container">
        <div class="footer-content">
          <div class="footer-column">
            <h3>关于我们</h3>
            <ul>
              <li><a href="#">公司简介</a></li>
              <li><a href="#">招贤纳士</a></li>
              <li><a href="#">新闻中心</a></li>
              <li><a href="#">联系我们</a></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>客户服务</h3>
            <ul>
              <li><a href="#">帮助中心</a></li>
              <li><a href="#">售后政策</a></li>
              <li><a href="#">投诉建议</a></li>
              <li><a href="#">购物指南</a></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>商务合作</h3>
            <ul>
              <li><a href="#">商家入驻</a></li>
              <li><a href="#">广告投放</a></li>
              <li><a href="#">渠道合作</a></li>
              <li><a href="#">企业采购</a></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>关注我们</h3>
            <p>订阅我们的新闻，获取最新商品和促销信息</p>
            <div class="social-icons">
              <a href="#"><i class="fab fa-weixin"></i></a>
              <a href="#"><i class="fab fa-weibo"></i></a>
              <a href="#"><i class="fab fa-qq"></i></a>
              <a href="#"><i class="fab fa-github"></i></a>
            </div>
          </div>
        </div>
        
        <div class="copyright">
          <p>© 2023 优购商城 版权所有 | 隐私政策 | 服务条款</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// 购物车数量
const cartCount = ref(3);

// 最大价格
const maxPrice = ref(10000);

// 排序选项
const sortOption = ref('default');

// 商品数据
const products = ref([]);

// 加载状态
const loading = ref(false);

// 错误信息
const error = ref('');

// 从后端获取商品数据
async function fetchProducts() {
  loading.value = true;
  error.value = '';
  
  try {
    // 构建查询参数
    const params = new URLSearchParams();
    params.append('price', maxPrice.value.toString());
    params.append('sort', sortOption.value);
    
    // 调用后端API，使用相对路径以便在Vercel环境中正常工作
    const response = await fetch(`/api/products?${params}`);
    
    if (!response.ok) {
      throw new Error('网络响应错误');
    }
    
    const data = await response.json();
    
    // 如果后端没有返回数据，使用模拟数据
    if (data && data.length > 0) {
      // 将后端数据转换为前端需要的格式
      products.value = data.map(product => ({
        ...product,
        price: `¥${product.price}`,
        isWishlisted: false,
        isAdded: false
      }));
    } else {
      // 使用模拟数据作为备份
      products.value = getMockProducts();
    }
  } catch (err) {
    console.error('获取商品失败:', err);
    error.value = '获取商品失败，请稍后再试';
    // 使用模拟数据作为备份
    products.value = getMockProducts();
  } finally {
    loading.value = false;
  }
}

// 模拟商品数据
function getMockProducts() {
  return [
    {
      id: 1,
      title: '全新旗舰智能手机 8GB+256GB',
      price: '¥3999',
      rating: 4.5,
      reviews: 128,
      image: 'https://picsum.photos/seed/phone/250/200',
      isWishlisted: false,
      isAdded: false
    },
    {
      id: 2,
      title: '真无线蓝牙耳机 主动降噪',
      price: '¥799',
      rating: 4,
      reviews: 96,
      image: 'https://picsum.photos/seed/earphones/250/200',
      isWishlisted: false,
      isAdded: false
    },
    {
      id: 3,
      title: '智能运动手表 心率监测',
      price: '¥1299',
      rating: 5,
      reviews: 204,
      image: 'https://picsum.photos/seed/watch/250/200',
      isWishlisted: false,
      isAdded: false
    },
    {
      id: 4,
      title: '新一代游戏主机 1TB存储',
      price: '¥2899',
      rating: 4.5,
      reviews: 187,
      image: 'https://picsum.photos/seed/console/250/200',
      isWishlisted: false,
      isAdded: false
    },
    {
      id: 5,
      title: '轻薄笔记本电脑 15.6英寸',
      price: '¥5499',
      rating: 4,
      reviews: 76,
      image: 'https://picsum.photos/seed/laptop/250/200',
      isWishlisted: false,
      isAdded: false
    },
    {
      id: 6,
      title: '数码单反相机 4K视频拍摄',
      price: '¥7299',
      rating: 5,
      reviews: 142,
      image: 'https://picsum.photos/seed/camera/250/200',
      isWishlisted: false,
      isAdded: false
    }
  ];
}

// 添加到购物车
async function addToCart(product) {
  try {
    // 模拟用户ID，实际应该从登录状态获取
    const userId = 'current-user-id';
    
    // 调用后端API添加到购物车，使用相对路径以便在Vercel环境中正常工作
    const response = await fetch('/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userId,
        productId: product.id,
        quantity: 1
      })
    });
    
    if (response.ok) {
      // 如果API调用成功
      cartCount.value++;
      product.isAdded = true;
      
      // 1秒后恢复正常样式
      setTimeout(() => {
        product.isAdded = false;
      }, 1000);
    } else {
      // 如果API调用失败，仍然更新UI状态
      console.warn('添加到购物车API调用失败，使用本地状态更新');
      cartCount.value++;
      product.isAdded = true;
      
      // 1秒后恢复正常样式
      setTimeout(() => {
        product.isAdded = false;
      }, 1000);
    }
  } catch (err) {
    console.error('添加到购物车失败:', err);
    // 即使API调用失败，也更新UI状态
    cartCount.value++;
    product.isAdded = true;
    
    // 1秒后恢复正常样式
    setTimeout(() => {
      product.isAdded = false;
    }, 1000);
  }
}

// 当排序选项改变时，重新获取商品
function handleSortChange() {
  fetchProducts();
}

// 当价格范围改变时，重新获取商品
function handlePriceChange() {
  fetchProducts();
}

// 组件挂载时获取商品数据
onMounted(() => {
  fetchProducts();
});



// 切换收藏状态
function toggleWishlist(product) {
  product.isWishlisted = !product.isWishlisted;
}
</script>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  background-color: #f5f5f5;
  color: #333;
  line-height: 1.6;
}

.container {
  width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 导航栏样式 */
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 15px 0;
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-brand h1 a {
  color: white;
  text-decoration: none;
  font-size: 28px;
  font-weight: 700;
}

.navbar-nav ul {
  display: flex;
  list-style: none;
}

.navbar-nav ul li {
  margin: 0 15px;
}

.navbar-nav ul li a {
  color: white;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.navbar-nav ul li a:hover,
.navbar-nav ul li a.active {
  color: #ffd700;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-box input {
  padding: 8px 15px;
  border: none;
  border-radius: 25px 0 0 25px;
  outline: none;
  width: 200px;
  font-size: 14px;
}

.search-btn {
  background: white;
  border: none;
  border-radius: 0 25px 25px 0;
  padding: 8px 12px;
  cursor: pointer;
  color: #667eea;
}

.cart-icon {
  position: relative;
}

.cart-icon a {
  color: white;
  text-decoration: none;
  font-size: 20px;
}

.cart-count {
  position: absolute;
  top: -10px;
  right: -10px;
  background: #ff6b6b;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 50%;
  min-width: 20px;
  text-align: center;
}

.user-actions button {
  margin-left: 10px;
  padding: 8px 15px;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-login {
  background: transparent;
  color: white;
  border: 1px solid white;
}

.btn-login:hover {
  background: white;
  color: #667eea;
}

.btn-register {
  background: white;
  color: #667eea;
  border: 1px solid white;
}

.btn-register:hover {
  background: transparent;
  color: white;
}

/* 主内容区域样式 */
.main-content {
  padding: 30px 0;
}

.content-wrapper {
  display: flex;
  gap: 30px;
}

/* 加载状态样式 */
.loading-spinner {
  text-align: center;
  padding: 50px 0;
}

.spinner {
  width: 40px;
  height: 40px;
  margin: 0 auto 20px;
  border: 4px solid rgba(102, 126, 234, 0.1);
  border-radius: 50%;
  border-top-color: #667eea;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 错误信息样式 */
.error-message {
  background: #ffebee;
  color: #c62828;
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 20px;
  text-align: center;
}

/* 侧边栏样式 */
.sidebar {
  width: 250px;
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.filter-group {
  margin-bottom: 25px;
}

.filter-group h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 10px;
}

.category-list {
  list-style: none;
}

.category-list li {
  margin-bottom: 10px;
}

.category-list li a {
  color: #666;
  text-decoration: none;
  transition: all 0.3s ease;
  display: block;
  padding: 5px 0;
}

.category-list li a:hover {
  color: #667eea;
  padding-left: 5px;
}

.price-filter {
  padding: 10px 0;
}

.price-range {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #ddd;
  outline: none;
  -webkit-appearance: none;
}

.price-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #667eea;
  cursor: pointer;
}

.price-range::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #667eea;
  cursor: pointer;
  border: none;
}

.price-values {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 14px;
  color: #666;
}

.brand-checkboxes,
.promotion-checkboxes {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.brand-checkboxes label,
.promotion-checkboxes label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}

.brand-checkboxes input[type="checkbox"],
.promotion-checkboxes input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

/* 商品区域样式 */
.product-section {
  flex: 1;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.section-header h2 {
  font-size: 24px;
  color: #333;
}

.sort-options select {
  padding: 8px 15px;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: white;
  outline: none;
  cursor: pointer;
  font-size: 14px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.product-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.product-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-info {
  padding: 15px;
}

.product-title {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
  line-height: 1.4;
  height: 45px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.product-price {
  font-size: 20px;
  font-weight: 600;
  color: #ff6b6b;
  margin-bottom: 10px;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 3px;
  margin-bottom: 15px;
  font-size: 14px;
  color: #666;
}

.product-rating i {
  color: #ffd700;
}

.product-actions {
  display: flex;
  gap: 10px;
}

.add-to-cart {
  flex: 1;
  padding: 10px 15px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.add-to-cart:hover {
  background: #5a67d8;
  transform: translateY(-2px);
}

.wishlist {
  width: 40px;
  height: 40px;
  border: 1px solid #ddd;
  background: white;
  color: #666;
  border-radius: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.wishlist:hover {
  transform: translateY(-2px);
}

/* 页脚样式 */
footer {
  background: #333;
  color: white;
  padding: 40px 0;
  margin-top: 50px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  margin-bottom: 30px;
}

.footer-column h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: white;
  position: relative;
  padding-bottom: 10px;
}

.footer-column h3::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 50px;
  height: 2px;
  background: #667eea;
}

.footer-column ul {
  list-style: none;
}

.footer-column ul li {
  margin-bottom: 10px;
}

.footer-column ul li a {
  color: #ccc;
  text-decoration: none;
  transition: all 0.3s ease;
  display: block;
}

.footer-column ul li a:hover {
  color: white;
  padding-left: 5px;
}

.footer-column p {
  color: #ccc;
  margin-bottom: 15px;
  line-height: 1.6;
}

.social-icons {
  display: flex;
  gap: 15px;
}

.social-icons a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid #555;
  border-radius: 50%;
  color: #ccc;
  transition: all 0.3s ease;
}

.social-icons a:hover {
  background: #667eea;
  border-color: #667eea;
  color: white;
  transform: translateY(-3px);
}

.copyright {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #555;
  color: #ccc;
  font-size: 14px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .container {
    width: 100%;
  }
  
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}

@media (max-width: 992px) {
  .navbar-content {
    flex-direction: column;
    gap: 20px;
  }
  
  .navbar-nav ul {
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .navbar-nav ul li {
    margin: 0 10px;
  }
  
  .content-wrapper {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
  }
  
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .search-box input {
    width: 150px;
  }
  
  .user-actions button {
    padding: 6px 12px;
    font-size: 12px;
  }
  
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  
  .footer-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .navbar-brand h1 a {
    font-size: 24px;
  }
  
  .search-box input {
    width: 120px;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .product-grid {
    grid-template-columns: 1fr;
  }
}
</style>