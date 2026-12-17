# 网络和防火墙

牛牛跑起来后，从浏览器或协议端连不上控制台 / Bot，通常要检查网络链路。先通过[部署前需要知道的概念](/noobook/noob/u2know#ip-和域名)了解 IP 和端口，再按下面的顺序排查。

## 连不上时的三层检查

```text
你的电脑
  → 云服务商安全组
  → 服务器内防火墙（ufw / firewalld）
  → 应用监听地址（0.0.0.0 还是 127.0.0.1？）
  → 服务端口（Pallas-Bot 默认 8088）
```

三层都要放行才能从外部访问。排查顺序建议从外往里：先看云安全组，再看本机防火墙，最后看服务监听地址。

::: warning 不要直接向公网开放控制台
Pallas-Bot 控制台和 OneBot 反向 WebSocket 默认共用 `8088` 端口。远程管理优先使用 VPN 或 SSH 隧道；确需公网入口时，使用 HTTPS、鉴权和来源限制，并分别保护控制台和协议端入口。详见[安全访问与登录](/guide/quickstart#安全访问与登录)。
:::

## 测试服务是否在本机可访问

在服务器上执行：

```bash
curl http://127.0.0.1:8088/pallas/api/health
```

- 返回 JSON：服务正在监听并响应。
- `Connection refused`：服务没启动，或端口不对，先看 [systemd 状态](/noobook/advance/linux/systemd)。

测外网连通性：

```bash
curl -I https://www.baidu.com
```

`curl` 默认把响应输出到屏幕；`wget` 默认保存成文件：

```bash
wget https://example.com/file.zip
wget -c https://example.com/big-file.zip   # 断点续传
```

## ping 与 TCP 端口

```bash
ping -c 4 8.8.8.8
```

`ping` 使用 ICMP，很多服务器会禁用 ICMP，因此 ping 不通不代表服务不可用。测试具体端口更可靠：

```bash
curl http://目标IP:8088/pallas/
```

## 查看服务器监听了哪些端口

```bash
sudo ss -tlnp
# 或老系统
sudo netstat -tlnp
```

输出中的 `LISTEN ... 127.0.0.1:8088` 表示只监听本机；`0.0.0.0:8088` 表示监听所有网卡。只想本机访问时，把配置里的 `host` 设为 `127.0.0.1`；需要局域网或容器访问时再改为 `0.0.0.0`。

## 防火墙

### 云服务商安全组

在云控制台的安全组入站规则中按需放行端口。不要为了省事放行全部端口；SSH 端口也建议限制来源 IP。

### Ubuntu ufw

```bash
sudo ufw status
sudo ufw allow OpenSSH
sudo ufw enable
```

需要局域网访问时可按来源网段放行 `8088`；不要把 `8088` 直接对 `0.0.0.0/0` 开放。启用防火墙前先确认 SSH 规则已放行，避免断开连接。

### firewalld（CentOS / RHEL 等）

```bash
sudo firewall-cmd --state
sudo firewall-cmd --add-service=ssh --permanent
sudo firewall-cmd --reload
```

## DNS 检查

```bash
cat /etc/resolv.conf
getent hosts pallasbot.github.io
```

临时切换 DNS 时修改 `/etc/resolv.conf` 只用于测试，长期配置请按系统使用 `systemd-resolved` 或网络管理工具。

## 下一步

如果还是找不到原因，按[出问题了先看这几处](/noobook/advance/linux/debug)排查。
