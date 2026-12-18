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

默认构建会更新两个文件。首页从 `papers-data.js` 读取论文和有成果的研究方向，录入表单从 `data.js` 读取完整方向树、CCF 领域和已有刊会的分级。两个页面均可在项目目录中直接打开。

### 录入刊会分级

先选择论文类型，填写会议或期刊名称，再点击「匹配已有分级」。生成器会从已收录论文中查找下表五项分级，可手动核对和修改。同名期刊有多个刊号时，请填写论文对应的 ISSN 或 eISSN。首次收录的刊会请查阅 [分级目录](Publication-Rankings/) 和 [期刊分区表](Publication-Rankings/Journal-Quartiles/)。

| 分级 | 本次匹配依据 | JSON 字段 |
| --- | --- | --- |
| CAAI | 2026 年公示稿，覆盖会议和期刊。未将主会等级沿用到 Findings、短文、演示或研讨会 | `caai` 存 T1、T2、T3 或 N |
| CIE | 电子科学与技术、信息与通信工程、综合用 2026 年版，计算机技术用 2022 年版 | `cie` 存 T1、T2、T3 或 N，`cieEdition` 记录 2022、2026 或 2022/2026 |
| 中科院 | 2025 年升级版大类分区 | `casCategory` 存大类名，`casZone` 存 1区 至 4区 或 NONE |
| 新锐 | 2026 年大类分区 | `xrCategory` 存大类名，`xrZone` 存 1区 至 4区 或 NONE |
| JCR | 2026 年发布的 2025 JIF 学科分区 | `jcrQuartiles` 按学科存 Q1 至 Q4，已有学科但暂无分区时存 N/A |

各年份论文统一按表中版本匹配。未匹配或不适用时，使用下方示例中的空值（CAAI 未匹配填 `"N"`），首页隐藏相应标签。期刊用 `issn` 保存匹配所用的刊号。原有 `sciZone` 独立保留，不参与其他分区的计算。

JCR 在生成器中每行填一个分区和学科，如 `Q2 TELECOMMUNICATIONS`。可参考 [FOSS 的完整记录](datas/TON2024FOSS.json)。这篇论文在不同学科分别为 Q1 和 Q2，两个筛选项都能找到它，每项内只计一次。

### 维护研究方向树

[research-directions.json](research-directions.json) 定义六个板块和 23 个二级方向。分组用 `label` 和 `children` 表示，末级标签为字符串。具体标签可以放在第三级，也可以按主题再分一层。

| 板块 | 二级方向 |
| --- | --- |
| 量子科技 | 量子计算与系统、量子软件工程、量子人工智能、量子网络与通信、后量子密码与安全 |
| 先进计算与网络 | 高性能计算与云计算、计算机网络与算网融合、云边端协同与空天计算、绿色计算与可持续智能 |
| 人工智能 | 人工智能与机器学习、大模型与智能计算系统、智能体与多智能体系统、具身智能与世界模型 |
| 交叉科学与智能应用 | 科学计算与科学智能、脑机接口与类脑智能、医学人工智能 |
| 软件工程 | 智能软件工程、程序分析与形式化验证、软件测试与质量保障、游戏智能与游戏测试 |
| 网络空间安全 | 网络与系统安全、密码学与隐私计算、人工智能安全与可信智能 |

首页默认展开一级板块。点击箭头展开或收起，点击任一级名称筛选该分支下的论文。数量按该分支内的论文去重，同一篇论文可以出现在多个板块。搜索框也能匹配上级分类名称。

例如，[QRepair](datas/ACL2026QRepair.json) 同时涉及量子软件工程和智能软件工程。论文只需填写末级标签，页面会根据分类树找到所有上级方向。

```json
{
  "researchDirections": ["量子代码修复", "量子程序验证", "大模型代码修复"]
}
```

- 各层的分组名和标签名在整棵树中必须唯一，不能使用 `ALL`。根数组和每个 `children` 各含 1 至 6 项。
- 可预留尚无论文的标签，录入表单可搜索和选择，首页会隐藏空分支。重命名末级标签时，同步修改 `datas/` 中引用它的论文。
- 修改分类或论文后运行 `python3 scripts/build_papers_bundle.py`，将生成的 `papers-data.js` 和 `data.js` 与 JSON 一起提交。不要直接编辑生成文件。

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
  "caai": "T1",
  "cie": "N",
  "casZone": "NONE",
  "xrZone": "NONE",
  "jcrQuartiles": {},
  "fields": [
    "人工智能",
    "交叉/综合/新兴"
  ],
  "researchDirections": [
    "量子任务卸载",
    "多智能体协作"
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
- `sciZone` 为原始标注，可填 `SCI1` / `SCI2` / `SCI3` / `SCI4` / `NONE`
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
  "researchDirection": "量子具身智能"
}
```

但现在推荐统一使用：

```json
{
  "researchDirections": ["量子具身智能", "AI for Science"]
}
```



## 5. 可选参考

现有示例文件：

- [模型隐私保护](datas/AAAI2023Purifier.json)
- [量子线路部署与对比学习](datas/IJCAI2025QCDeploy.json)

## 访问记录

网站可在后台记录访问、论文链接点击和筛选操作。[采集与导出说明](analytics/README.md) 介绍了本地文件保存、线上接收端配置和原始记录格式。
