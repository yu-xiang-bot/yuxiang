const express = require('express');
const { supabase } = require('../app');

const router = express.Router();

// 用户注册
router.post('/register', (req, res) => {
  try {
    const { email, password, username } = req.body;
    
    // 检查用户是否已存在
    const existingUser = supabase.mockDatabase.users.find(
      user => user.email === email
    );
    
    if (existingUser) {
      return res.status(400).json({ error: '用户已存在' });
    }
    
    // 创建用户
    const newUser = {
      id: Date.now(), // 使用时间戳作为临时ID
      email: email,
      password: password, // 实际项目中应加密存储
      username: username,
      created_at: new Date().toISOString()
    };
    
    supabase.mockDatabase.users.push(newUser);
    res.status(201).json([newUser]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 用户登录
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = supabase.mockDatabase.users.find(
      user => user.email === email && user.password === password
    );
    
    if (!user) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取用户信息
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userId = parseInt(id);
    
    const user = supabase.mockDatabase.users.find(
      user => user.id === userId
    );
    
    if (!user) {
      return res.status(404).json({ error: '用户未找到' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 用户登出
router.post('/logout', (req, res) => {
  // 实际项目中应清除token等认证信息
  res.json({ message: '登出成功' });
});

module.exports = router;