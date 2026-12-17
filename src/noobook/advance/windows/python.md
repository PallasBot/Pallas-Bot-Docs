# 安装 Python 3.12+（Windows）

Pallas-Bot 需要 Python 3.12 或更高版本，建议安装 64 位的 Python 3.12。

## 下载与安装

1. 打开 [Python Windows 下载页](https://www.python.org/downloads/windows/)，选择当前的 **Windows installer (64-bit)**。
2. 运行安装包，第一页勾选 **Add python.exe to PATH**，然后选择 **Install Now**。
3. 如果已有旧版本，可以选择 **Customize installation**，保留 pip 和 launcher，并把安装路径设为较短的目录，例如 `C:\Python312`。

不建议使用 Microsoft Store 里的 Python：它运行在沙箱中，安装 C 扩展和查找依赖时容易遇到权限或路径问题。如果之前装过 Store 版，先从「应用和功能」卸载。

## 验证安装

打开 PowerShell 或 CMD：

```powershell
python --version
pip --version
where python
```

正常情况下 `python --version` 显示 3.12 或更高；`where python` 输出当前使用的 Python 路径。若提示找不到命令，重新打开终端；仍然不行就重新运行安装包并勾选 **Add python.exe to PATH**，或手动把 Python 安装目录加入 PATH。

## 创建虚拟环境

建议让每个项目使用独立的 Python 环境。使用 `uv` 最简单，Pallas-Bot 的命令也都通过 `uv run` 执行：

```powershell
# 安装 uv
irm https://astral.sh/uv/install.ps1 | iex

# 进入项目目录后，安装依赖并运行
uv sync
uv run pallas
```

也可以使用 Python 自带的 `venv`：

```powershell
cd D:\pallas-bot
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

CMD 中激活命令为 `.\.venv\Scripts\activate.bat`。看到命令提示符前出现 `(.venv)` 即表示激活成功。

更详细的环境与镜像源说明见 [Python 环境管理](/noobook/advance/python-env)。

## 常见问题

- **`python` 不是内部或外部命令**：PATH 没配置好，重新安装并勾选 Add to PATH，或重开终端。
- **系统里有多个 Python**：`where python` 会列出所有路径，排在前面的优先。调整「系统属性 → 环境变量」里的 Path 顺序后重开终端。
- **安装依赖时要求 C++ 编译器**：参考 [C++ 编译环境](/noobook/advance/windows/buildtools)。
- **中文或 emoji 乱码**：在终端执行 `chcp 65001`，或启用系统的「使用 Unicode UTF-8 提供全球语言支持」。

下一步：[安装 PostgreSQL](/noobook/advance/windows/postgresql)。
