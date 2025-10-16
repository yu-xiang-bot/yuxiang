const axios = require('axios');

// API 基础URL
const API_BASE_URL = 'http://localhost:3001/api';

// 测试健康检查接口
async function testHealthCheck() {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`);
    console.log('\n✅ 健康检查成功:', response.data);
    return true;
  } catch (error) {
    console.error('\n❌ 健康检查失败:', error.message);
    return false;
  }
}

// 测试商品列表接口
async function testProductsList() {
  try {
    const response = await axios.get(`${API_BASE_URL}/products`);
    console.log('\n✅ 商品列表获取成功: 共获取到', response.data.length, '个商品');
    console.log('   商品示例:', response.data.slice(0, 2));
    return true;
  } catch (error) {
    console.error('\n❌ 商品列表接口调用失败:', error.message);
    console.log('ℹ️ 提示: 检查模拟数据库配置是否正确');
    return false;
  }
}

// 测试添加商品到购物车
async function testAddToCart() {
  try {
    // 假设我们有一个商品ID为1的商品
    const response = await axios.post(`${API_BASE_URL}/cart`, {
      productId: 1,
      quantity: 1,
      userId: 'test_user'
    });
    console.log('\n✅ 添加商品到购物车成功:', response.data);
    return true;
  } catch (error) {
    console.error('\n❌ 添加商品到购物车失败:', error.message);
    return false;
  }
}

// 测试获取购物车
async function testGetCart() {
  try {
    const response = await axios.get(`${API_BASE_URL}/cart/test_user`);
    console.log('\n✅ 获取购物车成功: 共', response.data.length, '个商品');
    return true;
  } catch (error) {
    console.error('\n❌ 获取购物车失败:', error.message);
    return false;
  }
}

// 主测试函数
async function runTests() {
  console.log('开始测试后端API...');
  
  // 先测试健康检查
  const isHealthy = await testHealthCheck();
  
  if (!isHealthy) {
    console.log('\n❌ 后端服务未启动或无法访问，请确保服务已运行。');
    return;
  }
  
  console.log('\n开始测试其他API...');
  
  // 测试商品列表
  const productsSuccess = await testProductsList();
  
  // 如果商品列表测试成功，继续测试购物车功能
  if (productsSuccess) {
    await testAddToCart();
    await testGetCart();
  }
  
  console.log('\n测试完成!');
  console.log('\n使用说明:');
  console.log('1. 首先确保后端服务已启动: npm run dev');
  console.log('2. 此版本使用内存模拟数据库，无需配置Supabase');
  console.log('3. 运行此脚本进行简单测试: node test_api.js');
}

// 运行测试
runTests().catch(error => {
  console.error('测试过程中发生错误:', error);
});

// 导出测试函数，以便在其他地方使用
module.exports = {
  testHealthCheck,
  testProductsList,
  testAddToCart,
  testGetCart
};