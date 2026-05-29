const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// 中间件配置
app.use(cors()); // 允许跨域请求（小程序调试必须）
app.use(bodyParser.json());

// 用数组模拟数据库（简单存订单）
let orders = [];

// 1. 订单提交接口
app.post('/api/submitOrder', (req, res) => {
  try {
    // 从小程序接收订单数据
    const { orderList, totalPrice } = req.body;

    // 生成订单号（简单用时间戳）
    const orderId = Date.now().toString();
    const newOrder = {
      orderId,
      orderList,
      totalPrice,
      createTime: new Date().toLocaleString()
    };

    // 保存订单
    orders.push(newOrder);
    console.log('订单已保存:', newOrder);

    // 返回成功响应给小程序
    res.json({
      code: 200,
      msg: '订单提交成功',
      data: { orderId }
    });
  } catch (err) {
    res.status(500).json({
      code: 500,
      msg: '服务器错误，请稍后重试'
    });
  }
});

// 2. 获取所有订单接口（调试用）
app.get('/api/getAllOrders', (req, res) => {
  res.json({
    code: 200,
    data: orders
  });
});

// 启动服务
app.listen(PORT, () => {
  console.log(`服务器已启动，地址：http://localhost:${PORT}`);
});