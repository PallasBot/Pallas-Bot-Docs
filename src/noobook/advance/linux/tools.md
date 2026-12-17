# 常用 Linux 工具速查

这一页整理日常查看文件、查日志、编辑配置和后台运行的常用命令，需要时回来翻即可。基础命令见 [Shell 与常用命令](/noobook/noob/u2know#shell-与常用命令)。

## 查看文件

| 命令 | 用途 | 典型场景 |
| --- | --- | --- |
| `cat 文件` | 一次输出全部内容 | 较短的配置文件 |
| `less 文件` | 分页查看、可上下翻和搜索 | 长日志、长配置 |
| `head -n 20 文件` | 查看前 20 行 | 确认文件头 |
| `tail -n 50 文件` | 查看最后 50 行 | 查看最新日志 |
| `tail -f 文件` | 实时跟踪新增内容 | 边运行边看日志 |
| `wc -l 文件` | 统计行数 | 日志有多少行 |

`less` 常用按键：

```text
/keyword   向下搜索
?keyword   向上搜索
n / N      下一个 / 上一个匹配
g / G      跳到开头 / 结尾
q          退出
```

实时看日志：

```bash
tail -f /path/to/bot.log
tail -f log/*.log   # 同时跟踪多个文件，Ctrl+C 退出
```

## grep 搜索文本

```bash
grep "error" bot.log
grep -i "error" bot.log          # 忽略大小写
grep -v "error" bot.log          # 不包含 error 的行
grep -n "error" bot.log          # 显示行号
grep -rn "PLUGIN" config/        # 递归搜索目录
grep -c "error" bot.log          # 统计匹配行数
```

## find 查找文件

```bash
find /opt -name "pallas.example.toml"
find . -name "*.log"
find . -type f -size +100M
find /etc -name "*.conf" -mtime -7
```

`find` 配合 `-delete` 或 `xargs rm` 会直接删除文件，执行前先用 `-print` 确认匹配结果。

## 管道和重定向

管道 `|` 把前一个命令的输出交给下一个命令：

```bash
ps aux | grep pallas
ls -lh | sort -k5 -hr | head
cat bot.log | wc -l
grep -n "error" bot.log | less
grep -A 5 -B 5 "error" bot.log
```

重定向：

```bash
cmd > file.log      # 覆盖写入
cmd >> file.log     # 追加写入
cmd > run.log 2>&1  # 同时保存标准输出和错误输出
```

覆盖 `>` 会清空原文件，操作配置文件前确认目标路径。

## 编辑文件：nano 与 vim

`nano` 更容易入门：

```bash
nano config/pallas.toml
```

按 `Ctrl+O` 保存，`Ctrl+X` 退出。

`vim` 的常用最小操作：

```text
i        进入编辑模式
Esc      回到普通模式
:w       保存
:q       退出
:wq      保存并退出
:q!      不保存强制退出
```

遇到不知道如何退出的 `vim`，先按 `Esc`，输入 `:q!` 回车即可。

## screen 和 tmux

SSH 连接断开后，普通终端里的临时进程可能退出。临时调试可以用 `screen` 或 `tmux` 保持运行；长期运行仍推荐用 [systemd](/noobook/advance/linux/systemd)。

### screen

```bash
sudo apt install screen
screen -S pallas-debug       # 新建会话
# 按 Ctrl+A 再按 D 挂起
screen -ls                   # 查看会话
screen -r pallas-debug       # 重新连接
```

### tmux

```bash
sudo apt install tmux
tmux new -s pallas-debug
# 按 Ctrl+B 再按 D 挂起
tmux ls
tmux attach -t pallas-debug
```

## 其他常用命令

```bash
pwd              # 当前目录
cd /path         # 切换目录
cp 源 目标       # 复制
mv 源 目标       # 移动或重命名
rm 文件          # 删除，慎用 -r 和 -f
```

设置命令别名：

```bash
alias ll='ls -lh'
# 想永久生效，把 alias 写进 ~/.bashrc
```

## 下一步

到这里 Linux 常用工具就差不多了，可以回到 [Linux 目录](/noobook/advance/linux/install) 或直接看 [快速开始](/guide/quickstart)。
