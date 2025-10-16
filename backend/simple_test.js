const axios = require('axios');

// 简单测试API并输出详细错误
async function testApi() {
  try {
    console.log('测试健康检查接口...');
    const healthResponse = await axios.get('http://localhost:3001/api/health');
    console.log('健康检查成功:', healthResponse.data);
    
    console.log('\n测试商品列表接口...');
    const productsResponse = await axios.get('http://localhost:3001/api/products');
    console.log('商品列表获取成功:', productsResponse.data);
  } catch (error) {
    console.error('\n错误信息:');
    console.error('状态码:', error.response?.status);
    console.error('错误数据:', error.response?.data);
    console.error('错误堆栈:', error.stack);
  }
}

testApi();