# 安装 PostgreSQL（Windows）

Pallas-Bot 默认使用 PostgreSQL 保存配置、消息和学到的语料。这一页介绍用官方 EDB 安装器在 Windows 上安装 PostgreSQL。

## 下载

打开 [PostgreSQL Windows 下载页](https://www.postgresql.org/download/windows/)，点击 **Download the installer**，选择 PostgreSQL 16 或 17 的 Windows x86-64 版本。EDB 安装器会同时安装 pgAdmin 4 和命令行工具。

## 安装步骤

运行下载的安装包，按向导操作：

1. **Installation Directory**：保持默认即可，例如 `C:\Program Files\PostgreSQL\16`。
2. **Select Components**：保留 PostgreSQL Server、pgAdmin 4、Stack Builder 和 Command Line Tools。
3. **Data Directory**：保持默认，例如 `C:\Program Files\PostgreSQL\16\data`。以后备份数据会用到这个目录。
4. **Password**：为数据库超级用户 `postgres` 设置密码并记住。写 `pallas.toml` 时要用这个密码。
5. **Port**：默认 `5432`，没有被占用就不要改。
6. **Locale**：推荐选择 `C`，避免 GBK / UTF-8 编码问题；不确定时选默认也可以。
7. 完成安装后，Stack Builder 可以跳过。

## 验证安装

在「服务」（`services.msc`）中应能看到 `postgresql-x64-16` 正在运行。

用命令行连接：

```powershell
& "C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -h 127.0.0.1
```

输入安装时设置的密码，看到 `postgres=#` 说明连接成功。执行 `\l` 可以查看数据库列表，`\q` 退出。

为避免每次输入完整路径，可以把 `C:\Program Files\PostgreSQL\16\bin` 加入 PATH，之后直接运行 `psql`。

## 创建 Bot 专用数据库

### 使用 pgAdmin 4

打开 pgAdmin 4，连接本地 PostgreSQL，在 Databases 上右键选择 **Create → Database**，数据库名填写 `PallasBot`，所有者保留 `postgres` 或使用专用账号，保存。

### 使用 psql

```sql
CREATE DATABASE "PallasBot";
```

## 写入 pallas.toml

数据库连接信息对应配置如下：

```toml
[bootstrap]
db_backend = "postgresql"

[bootstrap.postgres]
host = "127.0.0.1"
port = 5432
user = "postgres"
password = "你设置的密码"
db = "PallasBot"
```

配置完成并启动 Bot 后，若日志持续出现数据库连接错误，先核对密码、端口和数据库名是否一致。

## 常见问题

- **忘记 postgres 密码**：需要修改 `pg_hba.conf` 临时改为 `trust`，重置密码后再改回去并重启服务；操作前先备份配置。
- **psql 不是内部或外部命令**：使用完整路径，或把 `bin` 目录加入 PATH。
- **5432 端口被占用**：查看是否有其他 PostgreSQL 实例，或在安装时选择其他端口并同步修改 `pallas.toml`。
- **psql 中文显示乱码**：先确认数据库编码为 UTF-8，可在 psql 中执行 `SHOW server_encoding;` 检查。

下一步：[在 Windows 上部署牛牛](/noobook/advance/windows/)。
