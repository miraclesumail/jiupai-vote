<!--
 * @Author: leibin 857247710@qq.com
 * @Date: 2026-12-06 18:14:26
 * @LastEditors: leibin 857247710@qq.com
 * @LastEditTime: 2026-12-06 19:52:42
 * @FilePath: /jiupai-vote/README.md
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->

# jiupai-vote

TypeScript + Express 演示接口，部署到 [Render](https://render.com)，学生数据来自 MongoDB Atlas。

## 投票相关接口

`options` / `users` 使用 MongoDB 已有数据（不再写入 mock）。启动时只确保 `vote` 索引。

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/options` | 读 Mongo `options` |
| GET | `/api/users` | 读 Mongo `users`（不含密码） |
| POST | `/api/login` | body: `{ name, password }`；`passwordAny` 用户密码任意非空 |
| POST | `/api/vote` | body: `{ name, password, option }`；一人一票不可改 |
| GET | `/api/vote/results` | 各选项票数 + 明细 |
| GET | `/api/vote/me?name=` | 查某人是否已投 |
| GET | `/api/health` | 健康检查 |
| GET | `/api/students` | 读 Mongo `students` |

## 本地运行

```bash
cp .env.example .env   # 填入 Atlas 用户名密码
npm install
npm run dev
```

环境变量：

- `PORT`：端口，默认 `3000`
- `MONGODB_URI`：Atlas 连接串
- `MONGODB_DB`：库名，默认 `test`

`.env` 已在 `.gitignore`，不要提交密码。

## Render 配置

1. New → **Web Service** → 选本仓库  
2. **Build Command**: `npm install && npm run build`  
3. **Start Command**: `npm start`  
4. Environment 里加：
   - `MONGODB_URI` = `mongodb+srv://用户名:密码@cluster0.wk4hwgk.mongodb.net/?appName=Cluster0`
   - `MONGODB_DB` = `test`  
5. Atlas Network Access 需放行 `0.0.0.0/0`（Render 出口 IP 不固定）

首次冷启动可能稍慢（免费机休眠后唤醒）。