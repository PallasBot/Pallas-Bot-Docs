# 使用 SSH 连接服务器

系统装好后，通常通过 SSH 从自己的电脑远程登录 Linux 服务器。SSH 默认使用 `22` 端口，Windows 10/11 和 macOS 通常自带 `ssh` 命令。

## 密码登录

```bash
ssh 用户名@服务器IP
# 例如：ssh pallas@192.168.1.100
```

第一次连接会显示服务器指纹，确认无误后输入 `yes`。密码登录简单，但容易被扫描和暴力破解，长期使用建议改成密钥登录。

## 密钥登录（推荐）

密钥登录使用一对密钥：私钥留在本地电脑，公钥放到服务器上。登录时由私钥完成验证，不需要发送密码。

### 1. 在本地生成密钥对

在**本地电脑**执行（不是服务器）：

```bash
ssh-keygen -t ed25519 -C "pallas-bot"
```

按提示选择保存位置和口令，默认会在 `~/.ssh/` 下生成 `id_ed25519`（私钥）和 `id_ed25519.pub`（公钥）。私钥不要发给任何人。

### 2. 把公钥放到服务器

```bash
ssh-copy-id 用户名@服务器IP
```

也可以手动把 `~/.ssh/id_ed25519.pub` 的内容追加到服务器的 `~/.ssh/authorized_keys`。

### 3. 测试免密登录

```bash
ssh 用户名@服务器IP
```

如果不再询问密码，说明密钥登录配置成功。之后可以在服务器的 `/etc/ssh/sshd_config` 中关闭密码登录和 root 登录；修改前先用新开终端确认密钥能够登录。

## 常用命令

```bash
# 用指定端口连接
ssh -p 2222 用户名@服务器IP

# 复制本地文件到服务器
scp ./local-file 用户名@服务器IP:/home/pallas/

# 从服务器下载文件
scp 用户名@服务器IP:/home/pallas/log.txt ./log.txt

# 把服务器的 8088 端口映射到本地 18088（不改动公网防火墙）
ssh -N -L 127.0.0.1:18088:127.0.0.1:8088 用户名@服务器IP
```

最后一条命令在排查牛牛控制台时很有用：在本地浏览器打开 `http://127.0.0.1:18088/pallas/`，流量会通过 SSH 隧道转发到服务器，不需要把 `8088` 开放给公网。

## 写入 ~/.ssh/config

经常连接同一台服务器时，可以在本地 `~/.ssh/config` 中保存配置：

```text
Host pallas
    HostName 你的服务器IP
    User pallas
    Port 22
    IdentityFile ~/.ssh/id_ed25519
```

之后直接执行 `ssh pallas` 即可。

## 连不上时检查

1. 服务器 IP、用户名和端口是否正确。
2. 云服务商安全组和服务器防火墙是否放行 SSH 端口。
3. 服务端 `sshd` 是否运行：`sudo systemctl status sshd`。
4. 修改 `/etc/ssh/sshd_config` 后是否重启了 `sshd`，并保留旧终端以便回退。

## 下一步

继续 [用户和权限](/noobook/advance/linux/permission) 或回到 [Linux 目录](/noobook/advance/linux/install)。
