const express = require('express');
const router = express.Router();
const { supabase } = require('../app');

// 获取用户购物车
router.get('/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    
    const cartItems = supabase.mockDatabase.cartItems
      .filter(item => item.user_id === userId)
      .map(item => {
        // 关联商品信息
        const product = supabase.mockDatabase.products.find(
          p => p.id === item.product_id
        );
        return {
          ...item,
          product: product || null
        };
      });
    
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 添加商品到购物车
router.post('/', (req, res) => {
  try {
    const { userId, productId, quantity = 1 } = req.body;
    
    // 检查商品是否存在
    const productExists = supabase.mockDatabase.products.some(
      p => p.id === productId
    );
    
    if (!productExists) {
      return res.status(404).json({ error: '商品不存在' });
    }
    
    // 检查是否已在购物车
    const existingItemIndex = supabase.mockDatabase.cartItems.findIndex(
      item => item.user_id === userId && item.product_id === productId
    );
    
    if (existingItemIndex >= 0) {
      // 已存在则更新数量
      supabase.mockDatabase.cartItems[existingItemIndex].quantity += quantity;
      const updatedItem = supabase.mockDatabase.cartItems[existingItemIndex];
      res.status(201).json([updatedItem]);
    } else {
      // 不存在则添加新项
      const newItem = {
        id: Date.now(), // 使用时间戳作为临时ID
        user_id: userId,
        product_id: productId,
        quantity: quantity,
        created_at: new Date().toISOString()
      };
      supabase.mockDatabase.cartItems.push(newItem);
      res.status(201).json([newItem]);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 更新购物车商品数量
router.put('/:itemId', (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    const parsedItemId = parseInt(itemId);
    
    const itemIndex = supabase.mockDatabase.cartItems.findIndex(
      item => item.id === parsedItemId
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({ error: '购物车商品未找到' });
    }
    
    if (quantity <= 0) {
      // 如果数量为0或负数，删除该商品
      supabase.mockDatabase.cartItems.splice(itemIndex, 1);
      res.status(204).send();
    } else {
      // 更新数量
      supabase.mockDatabase.cartItems[itemIndex].quantity = quantity;
      res.json([supabase.mockDatabase.cartItems[itemIndex]]);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 从购物车中删除商品
router.delete('/:itemId', (req, res) => {
  try {
    const { itemId } = req.params;
    const parsedItemId = parseInt(itemId);
    
    const itemIndex = supabase.mockDatabase.cartItems.findIndex(
      item => item.id === parsedItemId
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({ error: '购物车商品未找到' });
    }
    
    supabase.mockDatabase.cartItems.splice(itemIndex, 1);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;