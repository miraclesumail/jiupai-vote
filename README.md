# render-demo-api

简单的 TypeScript + Express 演示接口，方便部署到 [Render](https://render.com)。

## 接口（全部 GET，数据写死）

| 路径 | 说明 |
|------|------|
| `/api/health` | 健康检查 |
| `/api/list` | 列表 |
| `/api/users` | 用户列表 |

部署后访问示例：

- `https://你的服务名.onrender.com/api/health`
- `https://你的服务名.onrender.com/api/list`
- `https://你的服务名.onrender.com/api/users`

## 本地运行

```bash
npm install
npm run dev
```

默认端口 `3000`（可用环境变量 `PORT` 覆盖）。

## 推 GitHub 后在 Render 上的配置建议

1. New → **Web Service** → 选这个仓库  
2. **Runtime**: Node  
3. **Build Command**: `npm install && npm run build`  
4. **Start Command**: `npm start`  
5. 免费实例即可；Render 会注入 `PORT`，本服务已读取  

首次冷启动可能稍慢（免费机休眠后唤醒）。
