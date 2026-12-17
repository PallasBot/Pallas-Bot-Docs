# 安装 Linux 系统

这一页以物理机安装为主线：下载镜像、写入 U 盘、从 U 盘启动、走完安装向导。云服务器和虚拟机已经由平台完成前面的步骤，直接从安装向导看起即可。

## 装系统流程

```text
1. 准备：下载 ISO、写入 U 盘          （云服务器 / 虚拟机跳过）
2. 引导：改 BIOS、从 U 盘启动         （云服务器跳过）
3. 安装向导：分区、用户、基础配置      （三种方式都要）
4. 装完第一件事：更新、建用户、配 SSH  （三种方式都要）
```

## 一、准备安装盘（云服务器 / 虚拟机跳过）

1. 从 [Ubuntu 官网](https://ubuntu.com/download/server) 下载 Ubuntu Server LTS ISO，或从 [Debian 官网](https://www.debian.org/distrib/) 下载 Debian stable netinst ISO。
2. 用写盘工具把 ISO 写入 U 盘：
   - Windows：[Rufus](https://rufus.ie/) 或 [balenaEtcher](https://etcher.balena.io/)
   - macOS / Linux：[balenaEtcher](https://etcher.balena.io/)，或使用 `dd` 命令

> 注意选择 **Server / 无图形界面** 版本，不要下载 Desktop 版本。

## 二、从 U 盘启动（云服务器跳过）

1. 插入 U 盘，开机时按主板对应的按键进入 BIOS / 启动菜单（常见是 F2、F10、F12 或 Del）。
2. 把 U 盘移到启动顺序最前面，保存并退出。
3. 进入安装程序后选择语言和键盘布局。

虚拟机用户只需要在虚拟机设置里挂载 ISO，不需要写 U 盘。

## 三、安装向导

按提示完成用户名、密码、磁盘分区等设置：

- 磁盘如果没有旧数据，选择使用整块磁盘并自动分区即可。
- 可以勾选安装 OpenSSH Server，装完后方便远程连接。
- 记住设置的普通用户名和密码。

安装完成后重启并拔出 U 盘。

## 四、装完系统后的第一件事

### 1. 登录并更新系统

```bash
sudo apt update && sudo apt upgrade -y
```

首次更新可能要几分钟，取决于网速。

### 2. 创建运行牛牛的普通用户

不要直接长期用 root 跑 Bot。新建一个普通用户并加入 `sudo` 组：

```bash
sudo adduser pallas
sudo usermod -aG sudo pallas
su - pallas
whoami   # 应输出 pallas
```

### 3. 配置 SSH 密钥（强烈建议）

用密钥登录比密码安全，也不用每次输密码。步骤见 [使用 SSH 连接服务器](/noobook/advance/linux/ssh#密钥登录-推荐)。

### 4. 云服务器：禁用 root 密码登录

配好密钥并确认能登录后，编辑 `/etc/ssh/sshd_config.d/` 下的配置或 `/etc/ssh/sshd_config`：

```text
PermitRootLogin no
PasswordAuthentication no
```

保存后重启 SSH 服务：

```bash
sudo systemctl restart sshd
```

修改前请确保密钥登录已经可用，并保留当前终端，避免把自己锁在服务器外面。

### 5. 设置时区和主机名

```bash
sudo timedatectl set-timezone Asia/Shanghai
date

sudo hostnamectl set-hostname pallas-bot-server
```

### 6. 查看本机地址（物理机 / 虚拟机）

```bash
ip addr   # 查看 inet 后面的内网 IP
```

物理机优先插网线；需要从外网访问时，要额外做端口映射或内网穿透，新手建议先用云服务器。

## 下一步

系统准备好后，继续 [使用包管理器安装依赖](/noobook/advance/linux/package)。
