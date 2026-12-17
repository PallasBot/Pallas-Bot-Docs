# Python 环境管理

Pallas-Bot 要求 Python 3.12+，并且推荐使用 `uv` 管理 Python 版本、虚拟环境和依赖。这一页介绍虚拟环境、pip 和 uv 的基本用法。

## 为什么需要虚拟环境

不同项目可能需要同一个包的不同版本。如果全部装在系统 Python 里，很容易互相覆盖依赖。虚拟环境会为项目创建独立的 `.venv/` 目录，项目里的 Python 和依赖互不影响。

## 使用 venv 和 pip

Python 自带 `venv`。进入项目目录后：

```bash
# Linux / macOS
python3 -m venv .venv
source .venv/bin/activate
python --version
pip list
deactivate
```

```powershell
# Windows PowerShell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python --version
pip list
deactivate
```

CMD 中激活命令为 `.\.venv\Scripts\activate.bat`。

激活后，命令行前面会出现 `(.venv)`，此时 `python`、`pip` 都指向虚拟环境里的版本。`.venv/` 不要提交到 Git。

### pip 常用命令

```bash
pip install requests
pip install -r requirements.txt
pip list
pip uninstall requests
```

下载慢时可以临时使用国内镜像：

```bash
pip install -i https://pypi.tuna.tsinghua.edu.cn/simple requests
```

或者配置默认源：

```bash
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
```

## 使用 uv（推荐）

`uv` 同时管理 Python 版本、虚拟环境和依赖，速度比 pip 快，也是 Pallas-Bot 文档中的默认命令。

### 安装 uv

```bash
# Linux / macOS
curl -LsSf https://astral.sh/uv/install.sh | sh
```

```powershell
# Windows PowerShell
irm https://astral.sh/uv/install.ps1 | iex
```

重新打开终端后验证：

```bash
uv --version
```

### 常用命令

在 Pallas-Bot 仓库根目录：

```bash
# 按 pyproject.toml / uv.lock 安装项目依赖并创建 .venv
uv sync

# 运行项目命令
uv run pallas

# 在虚拟环境中运行任意命令
uv run python --version

# 安装指定版本的 Python
uv python install 3.12
```

其他常用子命令：

```bash
uv add requests          # 添加依赖并更新 pyproject.toml / uv.lock
uv remove requests       # 移除依赖
uv tree                  # 查看依赖树
```

通过 `uv run ...` 执行命令时会自动使用项目虚拟环境，不需要手动 activate。

### 使用国内镜像

单次命令指定索引：

```bash
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv sync
```

需要长期使用时，可以把 `UV_DEFAULT_INDEX` 写入 shell 环境变量或系统环境变量。镜像站地址和可用性以镜像站说明为准。

## 常见问题

- **`python` 版本低于 3.12**：用 `uv python install 3.12`，或在系统上安装新版本 Python。
- **`uv: command not found`**：重新打开终端，或把 uv 的安装目录加入 PATH。
- **PowerShell 无法运行 Activate.ps1**：按提示执行 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`。
- **安装包时报 C++ 编译错误**：看 [Windows C++ 编译环境](/noobook/advance/windows/buildtools)。

下一步：了解 [Git 基本使用](/noobook/advance/git)，或直接看 [快速开始](/guide/quickstart)。
