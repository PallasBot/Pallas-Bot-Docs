# 在 Windows 上部署牛牛

Windows 可以直接跑 Pallas-Bot，适合先在本机试用；如果准备长期 24 小时运行，Linux 服务器通常更省心。

Windows 上常见的问题：

- **中文编码**：部分终端默认使用 GBK，遇到 emoji 或特殊字符可能乱码。可以在终端执行 `chcp 65001`，或在系统设置中启用 UTF-8。
- **路径分隔符**：Windows 用反斜杠 `\`，在配置文件和 Python 字符串里注意转义，或者改用正斜杠 `/`。
- **防火墙**：本机访问不到控制台时，先检查 Windows 防火墙是否拦截了对应端口。
- **开机自启**：Windows 没有 systemd，长期运行可以用任务计划程序、NSSM 或 WinSW。
- **C++ 编译工具**：只有安装某些没有预编译包的 Python 依赖时才需要 Microsoft C++ Build Tools。

## 需要准备

| 组件 | 用途 |
| --- | --- |
| Python 3.12+ | 运行 Bot |
| PostgreSQL | 保存配置、聊天记录和学到的语料 |
| Git | 拉取源码或参与开发；使用 Docker 时可不装 |
| uv | 管理 Python 与项目依赖 |

推荐使用 Windows Terminal 和 PowerShell。按下面的顺序继续：

1. [安装 Python 3.12+](/noobook/advance/windows/python)
2. [安装 PostgreSQL](/noobook/advance/windows/postgresql)
3. 安装依赖时遇到 `Microsoft Visual C++ 14.0 or greater is required`，再看 [C++ 编译环境](/noobook/advance/windows/buildtools)

之后回到 [快速开始](/guide/quickstart) 部署牛牛。
