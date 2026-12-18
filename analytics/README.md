# 访问记录

网页不展示统计结果。默认只对本地预览服务发送事件。GitHub Pages 只托管静态页面，线上采集需要先部署接收端，再发布已配置的网页。

## 本地使用

在仓库根目录运行 `python3 analytics/serve.py`，用浏览器打开 <http://127.0.0.1:8765/>。本次启动期间的实际访问会追加到 `analytics/raw/YYYY-MM-DD.jsonl`。按 UTC 日期分文件，每行一个 JSON 对象。用 Ctrl+C 停止服务。直接双击 HTML 文件不记录访问。

## 在 GitHub Pages 启用

下面的可选方案使用 [Cloudflare Workers 和 D1](https://developers.cloudflare.com/workers/wrangler/configuration/#automatic-provisioning)。采集服务使用名称 `qsi-lab-visits`。项目使用 Node.js 22 和 Wrangler 4，在其他电脑上请先安装带 npx 的 Node.js。

1. 在仓库根目录运行 `python3 analytics/cloud.py deploy`。在浏览器中登录自己的 Cloudflare 账号并完成授权。首次使用可能需要设置 workers.dev 子域名。该命令会部署接收端、初始化数据库并写入网站的公开接收地址。
2. 检查 `analytics/track.js` 中的 `endpoint` 已填写，连同更新的 `analytics/wrangler.json` 和本次网站改动一起发布。仅推送未配置地址的代码不会开启线上采集。将来更换网站域名时，同步更新 `worker.js` 的 `ORIGIN` 并重新部署。
3. 访问一次线上首页，运行 `python3 analytics/cloud.py export`。导出的记录在 `analytics/raw/online/` 中，每批最多 500 条。之后重复运行可增量导出。文件名包含起止编号，请保留已有文件。导出不会删除云端记录。
4. 需要暂停时，将 `track.js` 中的 `endpoint` 恢复为空字符串并重新发布网页。若要彻底关闭接收端，在 Cloudflare 后台停用对应 Worker。请定期查看用量，按需要备份和清理记录。

接收端只提供写入接口，导出使用本机的 Cloudflare 授权。不要在网页文件中填写账号密钥。只允许来自 `https://qsi-lab.github.io` 的浏览器请求，来源检查无法排除伪造请求或机器人。原始记录和本地数据库已排除在 Git 提交之外。请勿强制添加这些文件，也不要用可公开浏览整个仓库目录的服务托管本地记录。

## 记录内容

- `page_view` 在页面首次可见时记录一次。区分论文首页和生成器，来源只保留直接访问、站内或外部三类。浏览器隐藏来源时会计入直接访问。
- `paper_click` 记录论文 ID 与链接类型（原文、PDF、DOI）。点击次数无法证明下载或阅读完成。
- `filter` 记录选择的筛选项和值，包括研究方向与分级。重复选择当前值、选择全部和搜索输入不会写入。
- 时间由接收端生成。随机会话标识保存在当前标签页，闲置 30 分钟后更新，无法用来精确计算独立人数。云端在可用时另存国家或地区代码。
- 应用记录不包含 IP、完整网址、搜索词、表单内容或浏览器指纹。启用 GPC 或 DNT 的浏览器跳过采集。网络故障、拦截器和禁用脚本会导致漏记。启用线上统计前，请核对网站的隐私告知和数据保留安排。
