const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// 存储GPS数据
let gpsData = [];

// 接收GPS数据的API
app.post('/api/gps', (req, res) => {
  const data = req.body;
  console.log('收到GPS数据:', data);
  
  gpsData.push({
    ...data,
    receivedAt: new Date().toISOString()
  });
  
  // 只保留最近100条数据
  if (gpsData.length > 100) {
    gpsData = gpsData.slice(-100);
  }
  
  res.json({ success: true });
});

// 查看GPS数据的网页
app.get('/', (req, res) => {
  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>GPS数据监控</title>
      <meta charset="utf-8">
      <meta http-equiv="refresh" content="5">
      <style>
        body { font-family: Arial; padding: 20px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .online { color: green; }
        .offline { color: red; }
      </style>
    </head>
    <body>
      <h1>GPS数据监控</h1>
      <p>设备状态: <span class="online">在线</span></p>
      <p>数据更新时间: ${new Date().toLocaleString()}</p>
      <table>
        <tr>
          <th>时间</th>
          <th>设备ID</th>
          <th>GPS原始数据</th>
          <th>状态</th>
        </tr>
  `;
  
  // 显示最近10条数据
  const recentData = gpsData.slice(-10).reverse();
  recentData.forEach(item => {
    html += `
      <tr>
        <td>${item.receivedAt}</td>
        <td>${item.device_id}</td>
        <td>${item.gps_raw}</td>
        <td>${item.status}</td>
      </tr>
    `;
  });
  
  html += `
      </table>
    </body>
    </html>
  `;
  
  res.send(html);
});

app.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
});