# 让牛牛在后台持续运行

直接通过 SSH 启动的程序，在终端关闭后可能会退出。长期运行牛牛可以用 `systemd` 把它注册成系统服务：开机自动启动，进程异常退出时自动拉起，并且能用 `journalctl` 查看日志。

## systemd 是什么

现代主流 Linux 发行版都由 systemd 管理系统服务：

- 开机时启动已启用的服务。
- 服务异常退出时按配置自动重启。
- 统一收集服务日志到 `journald`。
- 用 `systemctl` 统一开始、停止、重启和查看状态。

## systemctl 常用命令

以下命令默认需要 `sudo`：

| 操作 | 命令 |
| --- | --- |
| 启动服务 | `sudo systemctl start pallas-bot` |
| 停止服务 | `sudo systemctl stop pallas-bot` |
| 重启服务 | `sudo systemctl restart pallas-bot` |
| 查看状态 | `sudo systemctl status pallas-bot` |
| 开机自启 | `sudo systemctl enable pallas-bot` |
| 取消开机自启 | `sudo systemctl disable pallas-bot` |
| 查看是否自启 | `sudo systemctl is-enabled pallas-bot` |
| 列出运行中的服务 | `sudo systemctl list-units --type=service --state=running` |

修改过 `.service` 文件后，需要先重载 systemd 配置：

```bash
sudo systemctl daemon-reload
sudo systemctl restart pallas-bot
```

具体的 Pallas-Bot systemd 服务文件示例见[标准生产部署](/maintainer/deploy/deployment#使用-systemd-守护-linux)。

## 查看服务日志

```bash
# 最近 100 行
sudo journalctl -u pallas-bot -n 100 --no-pager

# 实时跟踪
sudo journalctl -u pallas-bot -f

# 只看错误级别
sudo journalctl -u pallas-bot -p err

# 查看指定时间段
sudo journalctl -u pallas-bot --since "2026-12-18 09:00"
```

牛牛自身的业务日志还会写入 `data/bot/nonebot_*.log` 等文件，详见[日志位置与导出](/maintainer/operate/logs)。

## 查看服务器资源

### CPU 与内存

```bash
htop
```

没有安装时执行 `sudo apt install htop`。也可以使用系统自带的 `top`。

### 磁盘空间

```bash
df -h        # 各分区使用情况
du -sh *     # 当前目录下各项大小
du -sh /var/log
```

### 内存

```bash
free -h
```

重点看 `available` 列，它比 `free` 更接近实际还能使用的内存。

### 找出大文件或大目录

```bash
sudo du -h --max-depth=1 / | sort -hr | head
find /var/log -type f -size +100M -exec ls -lh {} \;
```

日志占据空间时可以清理旧的 journal 或轮转日志，不要直接删除正在写入的日志文件。

## 其他常用操作

```bash
# 查看服务使用的配置文件
systemctl show pallas-bot -p FragmentPath

# 查看所有服务单元
systemctl list-unit-files --type=service
```

## 下一步

服务能稳定运行后，继续 [网络和防火墙排查](/noobook/advance/linux/network) 或看 [常用排查方法](/noobook/advance/linux/debug)。
