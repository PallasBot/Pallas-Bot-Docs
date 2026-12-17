# Git 基本使用

Git 是一个版本管理工具，可以记录代码的每次改动，也方便多人协作。Pallas-Bot 的源码用 Git 管理，下载源码、更新版本或提交插件都可以用到它。Git 是本地工具，GitHub / Gitee 等网站用来远程保存和协作代码，两者不是一回事。

## 安装

- **Linux**：`sudo apt install git`
- **Windows / macOS**：从 [git-scm.com](https://git-scm.com/downloads) 下载安装包

验证：

```bash
git --version
```

首次使用先配置用户名和邮箱：

```bash
git config --global user.name "你的名字"
git config --global user.email "you@example.com"
```

## 获取仓库并查看状态

```bash
git clone https://github.com/PallasBot/Pallas-Bot.git
cd Pallas-Bot
git status
```

`git status` 会显示当前分支、修改过的文件和未跟踪的文件。更新已 clone 的仓库：

```bash
git pull --ff-only
```

如果提示存在本地改动，先查看 `git status`，备份或提交自己的改动后再拉取，不要直接用强制覆盖。

## 三个区域与基本流程

Git 里有三个核心区域：

- **工作区**：你正在编辑的文件。
- **暂存区**：准备提交的改动。
- **本地仓库**：已经提交的历史记录。

提交改动的基本命令：

```bash
git status
git diff                 # 查看还没暂存的改动
git add 文件名
git commit -m "说明改了什么"
```

一次只提交相关改动。不要提交密钥、`config/pallas.toml`、`data/`、`.env` 和虚拟环境目录等本地文件。

## 远程仓库与分支

```bash
git push                 # 推送当前分支到远程
git pull --ff-only       # 拉取远程更新（要求快进）
git branch               # 查看本地分支
git switch -c feature/xxx  # 新建并切换分支
git switch main          # 切换分支
git log --oneline -5     # 查看最近提交
```

在 GitHub 上修改项目时，通常先在单独分支开发，再提交 Pull Request（PR）等待审核，由维护者合并。

## .gitignore

`.gitignore` 列出不应该提交到 Git 的文件和目录。常见内容包括：

```text
.venv/
__pycache__/
.env
data/
config/pallas.toml
```

创建或修改 `.gitignore` 后，已经被 Git 跟踪的文件不会自动忽略，需要用 `git rm --cached 文件名` 取消跟踪。

## 撤销与恢复

```bash
git diff 文件名              # 查看工作区改动
git restore 文件名           # 丢弃工作区改动（谨慎）
git restore --staged 文件名  # 从暂存区撤回，保留工作区改动
git log --oneline -10        # 找到要回退的提交
git show 提交号              # 查看某次提交内容
```

`git reset --hard`、`git checkout -- 文件` 等命令会丢弃修改，执行前先确认改动是否已经备份或提交。

## 冲突处理

多人修改同一行时，合并或拉取可能产生冲突。冲突文件里会出现以 `<<<<<<<`、`=======`、`>>>>>>>` 分隔的两段内容，分别表示当前分支和要合并进来的改动。

打开文件手动保留正确内容，删除冲突标记，然后执行 `git add 文件名`，再 `git commit` 完成合并。不确定时先保存一份副本，或向维护者确认。

下一步：回到 [快速开始](/guide/quickstart) 或 [准备完成](/noobook/welldone)。
