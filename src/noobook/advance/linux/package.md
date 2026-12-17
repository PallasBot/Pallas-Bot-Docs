# 使用包管理器安装软件

Linux 上安装软件通常不需要去网站下载 `.exe`，而是用包管理器。Debian / Ubuntu 使用 `apt`，它能自动处理依赖、统一升级和卸载软件。

先确认发行版：

```bash
cat /etc/os-release
```

## apt 常用命令

| 想做什么 | 命令 |
| --- | --- |
| 更新软件包索引 | `sudo apt update` |
| 升级已安装的包 | `sudo apt upgrade` |
| 安装软件 | `sudo apt install git` |
| 删除软件（保留配置） | `sudo apt remove git` |
| 彻底删除（含配置） | `sudo apt purge git` |
| 搜索软件包 | `apt search git` |
| 查看包信息 | `apt show git` |
| 列出已安装的包 | `apt list --installed` |
| 清理缓存 | `sudo apt autoclean && sudo apt autoremove` |

`apt update` 只刷新软件源里的可用版本列表，不会安装或升级任何软件；`apt upgrade` 才会真正升级已安装的包。安装前先执行 `update`。

安装 Git 示例：

```bash
sudo apt update
sudo apt install git -y
git --version
```

## 软件装到了哪里

```bash
which git        # 查看可执行文件路径，例如 /usr/bin/git
whereis git      # 查看二进制和帮助文档位置
dpkg -L git      # 查看这个包安装了哪些文件
ls ~/.local/bin/ # 用户目录下安装的工具常见位置
```

## 换国内镜像源

默认软件源在境外时下载可能较慢。可以到 [清华 TUNA](https://mirrors.tuna.tsinghua.edu.cn/)、[阿里云镜像](https://developer.aliyun.com/mirror) 或 [中科大 USTC](https://mirrors.ustc.edu.cn/) 找到对应 Ubuntu / Debian 版本的「使用帮助」，复制当前的源配置。

1. 查看系统版本代号：`cat /etc/os-release`，看 `VERSION_CODENAME`。
2. 备份原配置：`sudo cp /etc/apt/sources.list /etc/apt/sources.list.bak`（新版 Ubuntu 可能在 `/etc/apt/sources.list.d/ubuntu.sources`）。
3. 用镜像站给出的内容替换配置，执行 `sudo apt update` 验证。

不要直接运行来历不明的「一键换源脚本」。

## 安装 Pallas-Bot 系统依赖

在 Ubuntu 24.04 LTS 或更新、Debian 12/13 上，可以一次装好常用依赖：

```bash
sudo apt update
sudo apt install -y \
  python3 python3-venv python3-pip \
  git curl \
  postgresql postgresql-contrib libpq-dev \
  build-essential
```

各项用途：

| 包 | 用途 |
| --- | --- |
| `python3` / `python3-venv` | 运行 Python 与创建虚拟环境 |
| `python3-pip` | Python 包管理 |
| `git` | 拉取仓库代码 |
| `curl` | 下载安装脚本、调试接口 |
| `postgresql` / `postgresql-contrib` | PostgreSQL 数据库 |
| `libpq-dev` | PostgreSQL 客户端开发库 |
| `build-essential` | 编译带 C 扩展的 Python 包 |

验证：

```bash
python3 --version
git --version
psql --version
gcc --version
```

### Python 版本不够新怎么办

若 `python3 --version` 低于 3.12（如 Debian 12、Ubuntu 22.04），推荐用 `uv` 安装独立 Python 3.12，不需要动系统 Python：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
source ~/.bashrc
uv python install 3.12
uv python list
```

之后的 `uv sync --python 3.12`、`uv venv --python 3.12` 都会使用这份 Python。详细用法见 [Python 环境管理](/noobook/advance/python-env)。

## 下一步

系统依赖装好后，继续 [快速开始](/guide/quickstart) 部署牛牛。
