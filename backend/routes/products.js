const express = require('express');
const router = express.Router();
const { supabase } = require('../app');

// 获取商品列表
router.get('/', (req, res) => {
  try {
    // 从查询参数中获取筛选条件
    const { price, sort } = req.query;
    
    // 使用模拟数据库
    let products = [...supabase.mockDatabase.products];
    
    // 按价格筛选
    if (price) {
      const maxPrice = parseFloat(price);
      products = products.filter(product => product.price <= maxPrice);
    }
    
    // 排序
    if (sort) {
      switch (sort) {
        case 'price-low':
          products.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          products.sort((a, b) => b.price - a.price);
          break;
        case 'sales':
          // 模拟销量排序，使用reviews字段代替
          products.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
          break;
        case 'newest':
          // 模拟最新上架，按ID倒序
          products.sort((a, b) => b.id - a.id);
          break;
        default:
          // 默认排序
          break;
      }
    }
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取单个商品详情
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const productId = parseInt(id);
    
    const product = supabase.mockDatabase.products.find(p => p.id === productId);
    
    if (!product) {
      return res.status(404).json({ error: '商品未找到' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;