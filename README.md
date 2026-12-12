# TokenGlass

Windows 上的 Codex 本地用量看板。支持按项目和模型查看 Token 消耗、趋势及周额度快照。中文界面，提供浅色、深色和置顶迷你模式。

**[下载 Windows x64 版](https://github.com/Tarppbp/TokenGlass/releases/latest/download/TokenGlass.exe)** · [版本说明与校验值](https://github.com/Tarppbp/TokenGlass/releases/latest)

![TokenGlass 用量概览，使用模拟数据](docs/overview.png)

图中项目、用量、模型分布和额度均为模拟数据。

## 快速使用

在有 Codex 本地会话记录的 Windows 电脑上运行 TokenGlass.exe。已在 Windows 11 x64 测试，需要 Microsoft Edge WebView2 Runtime。首次启动会建立本机索引，日志较多时请稍候。

- **时间范围**　今天、最近 12 小时、24 小时、7 天、30 天，或累计全部本地记录。
- **按日期**　选择日、周、月或季度。按周查询时选择该周任意一天。日期按日本时间 UTC+9 划分，周一为每周第一天，季度从 1、4、7、10 月开始。
- **查看详情**　点击项目或模型查看明细，点击总数复制数值。Ctrl + M 切换迷你窗口，Ctrl + R 刷新。

## 数据与隐私

监测本身不消耗 Token。应用约每 3 秒检查一次本机日志，不调用模型 API，无需 API Key，不上传会话。默认读取用户目录下的 `.codex`，也可设置 `CODEX_HOME`。数据源包括 `sessions`、`archived_sessions` 下的 JSONL 和 Zstandard 压缩日志，以及 `state_*.sqlite` 中的会话元数据。索引与偏好保存在 `%LOCALAPPDATA%\TokenGlass`。分享界面截图前请检查项目名、标题与路径。

累计值受本机保留记录限制。已删除、未同步或缺少计数的记录无法计入。项目按主会话归集，包含子代理及自动审查。输入包含缓存输入，输出包含推理部分。周额度显示日志中的最新快照，切换历史日期不会回溯额度。Token 总数与账户额度百分比没有固定换算关系。

## 从源码运行与打包

在 Windows 上准备 Python 3.12，在仓库根目录运行 PowerShell 命令。

```powershell
python -m venv build\venv
.\build\venv\Scripts\python.exe -m pip install -r requirements.txt
.\build\venv\Scripts\python.exe app.py
```

关闭正在运行的程序后，执行 `.\build.ps1` 即可在根目录生成单文件 TokenGlass.exe。构建过程需要下载安装依赖。
