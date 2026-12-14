# TokenGlass

Windows 上的 Codex 本地用量监视器。查看最近一分钟用了多少 Token、哪些任务用量最高，以及各项目和模型的历史用量。

**[下载 Windows x64 版](https://github.com/Tarppbp/TokenGlass/releases/latest/download/TokenGlass.exe)** · [版本说明与 SHA-256](https://github.com/Tarppbp/TokenGlass/releases/latest)

只读取本机记录，无需 API Key。监测本身不消耗 Token。

![浅色实时监测，显示每秒新增量、近十秒均速和任务排名](docs/live-silver.png)

| 深色实时监测 | 用量概览 |
| --- | --- |
| [![深色曲线和任务列表](docs/live-graphite.png)](docs/live-graphite.png) | [![历史趋势、周额度快照、项目排名和模型分布](docs/overview-silver.png)](docs/overview-silver.png) |

### 置顶小窗

点击右上角的小窗按钮进入置顶模式，点击小窗中的展开按钮返回。下图为实时页的小窗。

![实时监测置顶小窗](docs/mini-silver.png)

以上截图均使用模拟数据。

## 快速开始

1. 在有 Codex 会话记录的 Windows 电脑上下载并运行 `TokenGlass.exe`。升级时先退出旧版，再替换程序文件。
2. 首次启动会建立本地索引。进入「实时」，选择 60 秒、5 分钟或 15 分钟，点击表头排序，点击任务查看模型明细。
3. 「概览」「项目」「模型」共用同一个时间范围。直接选择今天、24 小时或 7 天，点击「更多」可选近 12 小时、近 30 天、累计，或按日、周、月、季度查询。
4. 在「历史」搜索日期，点击某天查看当日概览。窄窗口会将全部范围收进一个按钮，点击当前时段即可切换。

[查看时间选择菜单截图](docs/time-ranges.png)

已在 Windows 11 x64 测试，需要 Microsoft Edge WebView2 Runtime。当前程序未做数字签名，可在版本说明中核对文件校验值。

## 如何读懂实时曲线

Codex 会分批写入日志。曲线按秒统计写入量，包含输入与输出。**近 10 秒平均**是这段时间内新增的 Token 总数除以 10，不能用来衡量模型的纯输出速度。

| 时间窗口 | 每秒一个数据点 | 平滑模式的加权范围 |
| --- | ---: | ---: |
| 60 秒 | 60 点 | 最近 5 秒 |
| 5 分钟 | 300 点 | 最近 9 秒 |
| 15 分钟 | 900 点 | 最近 15 秒 |

平滑曲线的峰值可能延后。点击「平滑」切换到原始曲线，或悬停查看该秒原值。总量与排名始终按原始记录计算。「最近一条」显示最近一次写入，即使它已超出当前窗口。

| 窗口状态 | 日志检查间隔 |
| --- | --- |
| 前台主窗口、可见的置顶小窗 | 约 1 秒 |
| 普通后台 | 约 5 秒 |
| 最小化到任务栏 | 约 15 秒 |

恢复前台时会补读新增记录。日历统计采用日本时间（UTC+9），每周从周一开始，季度从 1、4、7、10 月开始。

## 操作与设置

左下角的「设置」可选择浅色、深色或跟随系统，指定启动页面，调整曲线平滑与动态效果。

**快捷键默认关闭**，从旧版升级时也默认关闭。打开左下角「设置」，勾选「启用快捷键」即可查看并使用以下按键。选择会保存在本机，重启后仍然生效。关闭时仍可使用 Tab、Esc 和常规文本编辑键。

<details>
<summary>查看快捷键</summary>

| 快捷键 | 操作 |
| --- | --- |
| Ctrl + 1 至 5 | 依次打开概览、实时、项目、模型、历史 |
| Ctrl + B | 展开或收起侧栏，窄窗口自动收起 |
| Ctrl + F | 搜索项目、模型或日期 |
| Ctrl + M | 切换置顶小窗 |
| Ctrl + R | 立即刷新 |
| Ctrl + , | 打开设置 |
| ← / → | 图表获得焦点后逐点查看数值 |

</details>

## 数据与隐私

应用不调用模型 API，不上传会话。默认读取用户目录下的 `.codex`，也可设置 `CODEX_HOME`。数据源包括 `sessions`、`archived_sessions` 下的 JSONL 和 Zstandard 压缩日志，以及 `state_*.sqlite` 中的会话元数据。索引与偏好保存在 `%LOCALAPPDATA%\TokenGlass`。分享界面截图前请检查项目名、标题与路径。

累计值受本机保留记录限制。已删除、未同步或缺少计数的记录无法计入。项目按主会话归集，包含子代理及自动审查。输入包含缓存输入，输出包含推理部分。周额度显示日志中的最新快照，切换历史日期不会回溯额度。Token 总数与账户额度百分比没有固定换算关系。

## 从源码运行与打包

在 Windows 上准备 Python 3.12，在仓库根目录运行 PowerShell 命令。

```powershell
python -m venv build\venv
.\build\venv\Scripts\python.exe -m pip install -r requirements.txt
.\build\venv\Scripts\python.exe app.py
```

关闭正在运行的程序后，执行 `.\build.ps1` 即可在根目录生成单文件 TokenGlass.exe。构建过程需要下载安装依赖。
