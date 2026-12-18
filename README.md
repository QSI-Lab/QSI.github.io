# 新增论文说明

本项目中，每篇论文使用一个独立 JSON 文件，放在 `datas/` 目录中。

## 1. 新增论文操作

推荐先使用网页生成器：

- 打开https://qsi-lab.github.io/QSI.github.io/ 页面底部“打开论文 JSON 生成器”按钮跳转到生成器页面
- 在网页中填写论文信息
- “会议 / 期刊预设”现在是文本框，可直接输入如 `IJCAI`、`TIFS`、`DAC`
- 生成器会自动给出：
  - 推荐 `id`
  - 推荐 JSON 文件名：`datas/<id>.json`
  - 推荐图片文件名：`figures/<id>.png`
  - 可直接复制的 JSON 内容

然后按下面步骤落地：

1. 把生成的 JSON代码保存为json文件，json文件保存到 `datas/` 目录
2. 手动把对应 PNG 图片放到 `figures/` 目录
3. 如果论文用到了新的研究方向，先在根目录的 [research-directions.json](research-directions.json) 中给它归类。
4. 自行或联系管理员重新生成合并文件：

```bash
#在项目根目录执行
python scripts/build_papers_bundle.py
```

生成后会更新：

- `papers-data.js`

页面从 `papers-data.js` 一次读取论文和研究方向树。本地可以直接打开 `index.html` 预览。

### 维护研究方向树

在 [research-directions.json](research-directions.json) 中调整分组、名称和顺序。首页默认显示前两层，点击分组可展开或收起，点击具体方向才会筛选论文。

下面的片段展示了一个一级分组和两个二级分组。

```json
{
  "label": "量子科技",
  "children": [
    { "label": "量子计算与硬件", "children": ["量子计算", "量子芯片"] },
    { "label": "量子智能与软件", "children": ["量子智能", "量子软工"] }
  ]
}
```

- 根数组及各分组的 `children` 均为 1 到 6 项。满 6 项时可增加子分组，把相关方向移入其中。
- 分组用 `label` 和 `children` 表示。叶节点是字符串，须与论文的 `researchDirections` 中的名称一致，每个方向在树中只写一次。
- 可以预留暂无论文的方向。打包时会隐藏这些方向和空分组。遗漏论文使用的方向、重复填写方向或超过分支上限时，脚本会报错并保留原来的合并文件。

只改分组也要在项目根目录运行 `python scripts/build_papers_bundle.py`，并将更新后的 `papers-data.js` 与 JSON 一起提交。

## 2. 文件命名规则

JSON 文件名格式：

```text
会议名 + 年份 + 论文名
```

例如：

```text
IJCAI2026QAgent.json
```

对应图片文件放在 `figures/` 目录中，命名保持一致：

```text
IJCAI2026QAgent.png
```

## 3. JSON 格式

示例：

```json
{
  "id": "IJCAI2026QAgent",
  "title": "QAgent: Quantum Task Planning with Multi-Agent Coordination",
  "authors": "Alice Zhang#, Bob Li#, Carol Wang*",
  "year": 2026,
  "venue": "IJCAI",
  "ccf": "A",
  "core": "A*",
  "thcpl": "B",
  "type": "conference",
  "accepted": true,
  "ncsCategory": "NONE",
  "sciZone": "NONE",
  "fields": [
    "人工智能",
    "交叉/综合/新兴"
  ],
  "researchDirections": [
    "量子智能",
    "大模型推理与训练"
  ],
  "link": "https://ijcai.org/",
  "abstract": "这里填写论文摘要。"
}
```

## 4. 字段说明

- `id`: 必须和文件名一致，不带 `.json`
- `title`: 论文标题
- `authors`: 作者列表，字符串
  约定：`#` 表示共一，`*` 表示通讯
- `year`: 年份，数字
- `venue`: 会议或期刊名称
- `ccf`: `A` / `B` / `C` / `N`
- `core`: `A*` / `A` / `B` / `C` / `N`
- `thcpl`: `A` / `B` / `N`
- `type`: `conference` 或 `journal`
- `accepted`: `true` 或 `false`
- `ncsCategory`: `NCS` / `NCS_SUB` / `NONE`
- `sciZone`: `SCI1` / `SCI2` / `SCI3` / `NONE`
- `fields` 为研究领域数组，可多选。请使用 CCF 2026 第七版的 10 个领域全称，见 [KNOWN_CCF_FIELDS](scripts/build_papers_bundle.py)。构建时会拒绝简称和自定义领域。
- `researchDirections` 为细分研究方向数组，可多选。例如医学图像分割论文可以在 `fields` 选择“计算机图形学与多媒体”和“人工智能”，在 `researchDirections` 填写“医学图像分割”。
- `link`: 原文链接、会议主页、期刊主页等
- `abstract`: 摘要

填写约定：

- 会议论文统一使用 `ncsCategory: "NONE"`、`sciZone: "NONE"`
- 期刊论文按实际情况手工填写 `NCS` / `NCS子刊` / `SCI分区`

兼容旧格式：

```json
{
  "researchDirection": "量子智能"
}
```

但现在推荐统一使用：

```json
{
  "researchDirections": ["量子智能", "AI for Science"]
}
```



## 5. 可选参考

现有示例文件：

- [datas/AAAI2023Purifier.json](/mnt/c/Users/11607/Desktop/lab-papers-static/datas/AAAI2023Purifier.json)
- [datas/IJCAI2025QuantumServerlessDeployment.json](/mnt/c/Users/11607/Desktop/lab-papers-static/datas/IJCAI2025QuantumServerlessDeployment.json)
