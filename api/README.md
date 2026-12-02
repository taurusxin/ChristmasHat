# ChristmasHat Counter API (Go)

轻量级 Go 实时制作计数服务，提供 HTTP + WebSocket 实时广播与原子 JSON 持久化，接口统一以 `/api/v1/hat/` 开头。

## 接口说明

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/v1/hat/count` | 获取当前累计制作次数与在线人数 |
| `POST` | `/api/v1/hat/increment` | 计数 +1，实时广播至所有 WebSocket 客户端（单 IP 限流 30 次/分钟） |
| `GET` | `/api/v1/hat/ws` | WebSocket 长连接，推送 `init` / `increment` / `online` 事件 |
| `GET` | `/api/v1/hat/health` | 健康检查 |

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `PORT` | `8080` | 服务监听端口 |
| `DATA_FILE` | `./data/counter.json` | 持久化 JSON 文件路径（原子落盘） |
| `INITIAL_COUNT` | `0` | 首次启动（数据文件不存在时）的初始计数值 |
| `ALLOWED_ORIGINS` | `*` | 允许的 CORS / WebSocket 来源（逗号分隔） |
| `TRUST_PROXY` | `true` | 是否信任反代头 `X-Forwarded-For` / `X-Real-IP` |

## 本地运行与构建

```bash
cd api
go run .

# 编译 Linux 静态二进制（无 CGO 依赖）
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -ldflags="-s -w" -o hat-counter .
```

## Docker 部署

```bash
cd api
docker build -t christmas-hat-api .
docker run -d --name christmas-hat-api -p 8080:8080 -v $(pwd)/data:/app/data christmas-hat-api
```
