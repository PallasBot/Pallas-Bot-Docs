# 出问题了先看这几处

牛牛服务异常时，按四步排查：先看服务状态，再看日志，然后看资源，最后核对配置和端口。

## 四步排查

```bash
# 1. 服务是否在运行
sudo systemctl status pallas-bot

# 2. 查看最近日志
sudo journalctl -u pallas-bot -n 100 --no-pager

# 3. 检查资源
htop
df -h
free -h

# 4. 检查配置文件与端口
cat /opt/Pallas-Bot/config/pallas.toml
sudo ss -tlnp | grep 8088
```

`pallas-bot`、路径和端口换成你的实际配置即可。跑完仍无头绪，再看 [网络和防火墙](/noobook/advance/linux/network)。

## 按症状定位

| 症状 | 先看什么 | 命令 |
| --- | --- | --- |
| 服务起不来 | `status` 输出的失败原因 | `systemctl status pallas-bot` |
| 启动后立刻退出 | 最后几十行错误日志 | `journalctl -u pallas-bot -n 50` |
| 连不上控制台 | 安全组、防火墙、监听地址 | 看[网络和防火墙](/noobook/advance/linux/network) |
| 内存或 CPU 持续很高 | 哪个进程在占用资源 | `htop` |
| 磁盘快满 | 哪个目录占空间 | `df -h`、`du -sh` |
| 端口被占用 | 占用端口的进程 PID | `sudo ss -tlnp \| grep 8088` |
| SSH 连不上 | 修改 sshd 配置后的重启或网络 | 云控制台 VNC 登录检查 |

## 端口被占用

```bash
sudo ss -tlnp | grep 8088
ps -fp PID
```

确认占用端口的进程后，再决定停止进程还是给牛牛换端口。不要直接对未知 PID 执行 `kill -9`。

## 磁盘告警

```bash
df -h
sudo du -h --max-depth=1 /var/log | sort -hr | head
```

优先清理可轮转的日志或旧备份，并检查服务日志是否异常刷屏。不要删除正在写入的数据库文件或日志。

## 牛牛常见问题

### 群里没有回复

1. 控制台首页或「实例与连接」里协议端账号是否在线。
2. 协议端反向 WebSocket 是否连到当前 Bot 监听地址与端口。
3. Bot 日志是否收到群消息事件。
4. 对应插件是否已安装并启用，是否在帮助中被关闭。

### 控制台空白或 502

- 后端 Bot 和 `pb_webui` 是否正常启动。
- 请求的路径是否是 `/pallas/`。
- `data/pb_webui/public-react/` 静态资源是否完整。
- 反向代理是否正确转发到 Bot 端口，并保留 WebSocket 升级头。

### 日志刷屏或磁盘增长

```bash
sudo du -sh /var/log/journal
sudo journalctl --disk-usage
```

可以限制 journal 大小：编辑 `/etc/systemd/journald.conf`，设置 `SystemMaxUse=500M` 后重启 `systemd-journald`。业务日志的轮转见[日志位置与导出](/maintainer/operate/logs)。

## 求助前准备

先删去密钥、令牌、完整配置、真实 IP、QQ 号和群消息，再提供：

```text
Pallas-Bot 版本：
部署方式（Docker / Release / 源码）：
故障时间和时区：
做了什么，预期和实际结果：
脱敏日志示例：[时间] PostgreSQL 连接失败，目标=[已隐藏]
```

## 不要这样做

- 没确认配置和日志就重装系统或删除 `data/`。
- 把密钥、完整配置或真实聊天记录直接发到群里。
- 同时修改多个配置项，导致无法判断是哪一步引起的问题。

## 下一步

系统排查思路基本掌握后，可以看[常用小工具速查](/noobook/advance/linux/tools)。
