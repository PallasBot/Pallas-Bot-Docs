# C++ 编译环境（Windows）

安装 Python 依赖时如果看到下面的错误，说明某个包没有可用的预编译 wheel，需要在本机编译：

```text
error: Microsoft Visual C++ 14.0 or greater is required.
Get it with "Microsoft C++ Build Tools":
https://visualstudio.microsoft.com/visual-cpp-build-tools/
```

多数情况下，使用 `uv sync` 会优先下载预编译包，不需要安装编译工具。只有确实遇到上述错误时再处理。

## 安装 Visual Studio Build Tools

1. 打开 [Visual Studio Build Tools 下载页](https://visualstudio.microsoft.com/visual-cpp-build-tools/)，下载 **Build Tools for Visual Studio**。
2. 运行安装器，勾选 **使用 C++ 的桌面开发**。
3. 在右侧安装详细信息中确认包含：
   - MSVC v143 - VS 2022 C++ x64/x86 生成工具
   - Windows 10/11 SDK
4. 点击安装并等待完成，安装完成后重启终端。

## 验证与重新安装依赖

打开「Developer PowerShell for VS 2022」或普通终端执行：

```powershell
where cl
```

能输出 `cl.exe` 路径即安装成功。回到 Pallas-Bot 目录重新同步依赖：

```powershell
uv sync
```

如果之前用 pip 安装了失败的包：

```powershell
uv pip install <出错的包名>
```

## 其他方案

- 升级到较新的 Python 和包版本，通常能直接拿到预编译 wheel，避免本地编译。
- 如果只是临时使用，可以在 WSL 中运行 Pallas-Bot，Linux 环境通常更容易安装依赖。
- 不建议从非官方站点下载来路不明的预编译 wheel。

## 常见问题

- **安装后仍提示找不到编译器**：关闭并重新打开终端，确保使用的是 Developer PowerShell；检查 Build Tools 是否确实安装了 C++ 工作负载。
- **安装占用空间较大**：Build Tools 需要几个 GB 磁盘空间，确认空间充足后再安装。
- **没有 C++ 报错但同步失败**：先看完整报错信息，可能是 Python 版本、网络或虚拟环境问题，与编译工具无关。

下一步：回到 [快速开始](/guide/quickstart) 启动牛牛。
