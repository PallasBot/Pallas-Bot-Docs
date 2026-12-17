# 用户和权限

Linux 是多用户系统，每个文件都有主人和访问权限。部署牛牛时，最常见的需求是：用一个普通用户运行 Bot，只在需要时用 `sudo` 获取管理员权限。

## 我是谁、在哪个组

```bash
whoami   # 当前用户名
id       # 当前用户的 uid、gid 和所属组
groups   # 当前用户所在的组
```

- `uid` 是用户编号，`root` 的 `uid` 固定为 `0`。
- `gid` 是用户组编号，每个用户至少属于一个主组。
- `sudo` 组里的用户可以在需要时临时获取管理员权限。

## root 与 sudo

`root` 是超级管理员，权限不受限制，误操作可能损坏系统。**不要直接用 root 长期运行 Bot**，建议创建普通用户：

```bash
sudo adduser pallas
sudo usermod -aG sudo pallas
su - pallas
```

需要执行管理员命令时，在命令前加 `sudo`：

```bash
sudo apt update
sudo systemctl restart pallas-bot
```

第一次使用 `sudo` 会要求输入当前用户的密码，之后短时间内不用重复输入。不要随意配置免密码 sudo。

## 文件权限 rwx

```bash
ls -l
```

输出示例：

```text
drwxr-xr-x  2 pallas pallas  4096 config
-rw-r--r--  1 pallas pallas  1234 README.md
```

- 第一位 `d` 表示目录，`-` 表示普通文件。
- 后面每三位一组：主人、所属组、其他人。
- `r` 可读、`w` 可写、`x` 可执行；`-` 表示没有该权限。

数字写法中 `r=4`、`w=2`、`x=1`：`755` 是 `rwxr-xr-x`，`644` 是 `rw-r--r--`，`600` 是 `rw-------`。

### chmod 修改权限

```bash
chmod +x script.sh       # 给所有人加执行权限
chmod 600 config/pallas.toml   # 只有主人能读写
chmod 755 script.sh      # 主人 rwx，其他用户 rx
chmod -R u+w data/       # 递归给主人加写权限
```

### chown 修改主人

```bash
sudo chown pallas config/pallas.toml
sudo chown pallas:pallas -R data/
```

## 常见问题

### Permission denied

检查当前用户对文件或目录是否有对应权限，以及父目录是否可进入。不要用 `chmod 777` 图省事；优先把文件主人改成运行 Bot 的用户，或用 `sudo` 执行确实需要管理员权限的操作。

### 改了 SSH 或 sudo 配置后进不去

修改 `/etc/ssh/sshd_config` 或 `/etc/sudoers` 前先备份，并保留当前已登录的终端。确认新连接可以登录后，再关闭旧连接。

### 明明是 root 还是报 Operation not permitted

某些容器环境或文件系统会限制 root 的部分能力，也可能与文件挂载选项、只读文件系统或 SELinux / AppArmor 有关。先检查挂载与日志，不要盲目改权限。

## 下一步

权限概念了解后，继续 [使用包管理器安装软件](/noobook/advance/linux/package)。
