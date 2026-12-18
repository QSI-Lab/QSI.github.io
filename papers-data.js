window.LAB_PAPERS_BUNDLE = {
  "papers": [
    {
      "id": "AAAI2023Purifier",
      "title": "Purifier: Defending Data Inference Attacks via Transforming Confidence Scores",
      "authors": "Ziqi Yang, Lijin Wang, Da Yang, Jie Wan, Ziming Zhao, Ee-Chien Chang, Fan Zhang*, Kui Ren",
      "year": 2023,
      "venue": "AAAI",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "人工智能"
      ],
      "researchDirections": [
        "模型隐私保护"
      ],
      "link": "https://www.aaai.org/Conferences/AAAI-23/",
      "abstract": "通过转换置信度分数来防御数据推理攻击，提出Purifier机制，在保持模型精度的前提下有效抵御成员推断攻击和属性推断攻击，实验验证了方法的有效性与通用性。"
    },
    {
      "id": "AAAI2026QuFid",
      "title": "Adaptive Fidelity Estimation for Quantum Programs with Graph-Guided Noise Awareness",
      "authors": "Tingting Li, Ziming Zhao*, Jianwei Yin*",
      "year": 2026,
      "venue": "AAAI",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "人工智能"
      ],
      "researchDirections": [
        "量子程序保真度估计"
      ],
      "link": "https://ojs.aaai.org/index.php/AAAI/article/view/37035",
      "abstract": "QuFid 是一种面向 NISQ 设备的自适应保真度估计框架，用于解决量子程序测试中测量成本高、预算难以预先设定的问题。它将量子程序表示为有向无环图，并通过结合控制流信息的随机游走来分析量子门依赖关系中的噪声传播。与此同时，QuFid 还考虑了转译过程带来的线路结构变化，以刻画不同量子硬件后端对程序执行的影响。在此基础上，方法利用噪声传播算子的谱特征量化线路复杂度，从而在线动态调整测量次数。实验结果表明，QuFid 在保持保真度估计误差可接受的同时，能够显著降低测量开销。"
    },
    {
      "id": "AAAI2026RelOpt",
      "title": "Relational Verification for Cost-Aware Quantum Program Optimization",
      "authors": "Ziming Zhao, Tingting Li*, Zhaoxuan Li, Jianwei Yin*",
      "year": 2026,
      "venue": "AAAI",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "人工智能"
      ],
      "researchDirections": [
        "量子程序验证",
        "量子程序优化",
        "形式化验证"
      ],
      "link": "https://ojs.aaai.org/index.php/AAAI/article/view/38457",
      "abstract": "RelOpt 是一种面向量子程序的语义保持优化框架，旨在在降低噪声影响和优化执行性能的同时，避免现有启发式或学习式方法可能引入的语义错误。它基于轻量级中间语言 QCore，构建了支持部分迹等价、测量分布保持以及近似正确性的关系操作语义，用于刻画优化前后程序之间的正确性关系。RelOpt 在优化过程中结合门数量、线路深度和纠错开销等多种目标进行综合权衡，并且只应用那些经过形式化验证、满足用户指定契约的重写规则。其核心引擎融合了符号模拟、SMT 推理和代价分析，从而实现安全且高效的量子程序优化。实验结果表明，在 QFT、Grover 和 QAOA 等标准基准上，RelOpt 在多项成本指标上均优于 Qiskit、t|ket> 和学习式优化器，同时保持严格的形式化保证。"
    },
    {
      "id": "ACL2026ASE",
      "title": "A.S.E: A Repository-Level Benchmark for Evaluating Security in AI-Generated Code",
      "authors": "Keke Lian#, Bing Wang#, Lei Zhang, Libo Chen, Junjie Wang, Ziming Zhao, Yujiu Yang, Miaoqian Lin, Haotong Duan, Haoran Zhao, Shuang Liao, Mingda Guo, Jiazheng Quan, Yilu Zhong, Chenhao He, Zichuan Chen, Jie Wu, Haoling Li, Zhaoxuan Li, Jiongchi Yu, Hui Li*, Dong Zhang*",
      "year": 2026,
      "venue": "ACL",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T1",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "智能代码生成",
        "代码安全",
        "软件基准测试"
      ],
      "link": "https://arxiv.org/pdf/2508.18106",
      "abstract": "现有针对 LLM 生成代码安全性的评测基准与真实 AI 辅助编程场景脱节，难以反映生产环境中的实际风险。为此，作者提出了更贴近真实仓库级编程任务的安全评测基准 A.S.E，并通过实验发现当前主流 LLM 在安全编码方面仍存在明显不足，尤其在复杂仓库场景下表现下降，而且更大的推理预算也未必能带来更好的代码生成效果。"
    },
    {
      "id": "ACL2026QRepair",
      "title": "Explainable Quantum Program Repair with Verifiable Proof Traces",
      "authors": "Tingting Li, Ziming Zhao*, Zhaoxuan Li, Jiongchi Yu, Xiaofei Yue, Jianwei Yin*",
      "year": 2026,
      "venue": "ACL",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "人工智能"
      ],
      "researchDirections": [
        "量子代码修复",
        "量子程序验证",
        "大模型代码修复"
      ],
      "link": "",
      "abstract": "这篇工作提出了一种“可解释的量子程序修复”框架，旨在解决现有大语言模型修复方法只给出事后自然语言解释、却无法执行和验证的问题。针对存在错误的量子电路，该方法不仅生成修复候选方案，还会同步产出结构化的变换依据，并将其编译为可由机器检查的可执行证明轨迹。系统结合电路等价性检查、ZX 演算、稳定子分析和量子模拟等形式化验证后端，只有在解释被完全验证通过时才接受修复结果。实验表明，在 QASMBench 的量子程序缺陷修复任务中，该方法在保持有竞争力修复成功率的同时，显著提升了语义准确性和解释可信度。"
    },
    {
      "id": "ACL2026QUARTZ",
      "title": "QUARTZ: Quantile-Aware Routing and Queueing for TTFT SLOs in LLM Serving",
      "authors": "Z Liu#, Yifan Zheng#, Fanqi Kong, Ziming Zhao*",
      "year": 2026,
      "venue": "ACL",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "人工智能"
      ],
      "researchDirections": [
        "大模型服务",
        "请求路由",
        "推理调度"
      ],
      "link": "",
      "abstract": "本论文关注大语言模型在线服务中的首 token 延迟（TTFT）问题，指出现有路由器在混合负载下往往忽略请求成本差异，容易造成队列阻塞和尾延迟放大。为此，提出 QUARTZ，一种面向 LLM Serving 的分位数感知路由与排队层，利用路由端可见的轻量信号预测保守的请求成本分位数，而非单一点估计。QUARTZ 结合这些成本分位数与 worker backlog 状态进行调度和准入决策，从而更好地满足 TTFT 尾延迟 SLO，同时兼顾公平性。作者将 QUARTZ 实现为 SGLang 的路由器升级，并在交互式与 RAG 工作负载上验证了其有效性，结果显示该方法能够降低 TTFT 尾延迟和 SLO 违约率。"
    },
    {
      "id": "ACNS2024DDoSMiner",
      "title": "DDoSMiner: An Automated Framework for DDoS Attack Characterization and Vulnerability Mining",
      "authors": "Xi Ling, Jiongchi Yu, Ziming Zhao, Zhihao Zhou, Haitao Xu, Binbin Chen, Fan Zhang",
      "year": 2024,
      "venue": "ACNS",
      "ccf": "C",
      "core": "B",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "DDoS攻击与防御",
        "符号执行",
        "漏洞检测"
      ],
      "link": "https://link.springer.com/chapter/10.1007/978-3-031-54773-7_12",
      "abstract": "本文针对不断演化的分布式拒绝服务攻击提出了一种自动化攻击特征分析与漏洞挖掘框架 DDoSMiner。面对基于规则的流量分析和深度包检测等传统防御手段，攻击者持续寻找新的攻击面和流量放大方式以绕过检测。为此，DDoSMiner 通过分析 TCP 类 DDoS 攻击的系统调用模式，构建攻击调用流图（ACFG），并识别攻击流量与正常流量之间的关键差异特征。进一步地，该框架提取丢弃节点和关键 TCP 状态，并结合符号执行技术探索 DDoS 攻击的变种。实验结果表明，DDoSMiner 能够发现新的 DDoS 攻击轨迹，且生成的攻击流量能够绕过 Snort 及其三种主流规则集的检测。"
    },
    {
      "id": "ACTAP2021MoS2",
      "title": "MoS2 Membranes with Photothermal Conversion Property for Nanofiltration and Antibacterial Activity",
      "authors": "Jiongchi Yu, Mengqi Ma, Chengye Zhu, Dengfeng Hu, Jian Ji, Zhikang Xu",
      "year": 2021,
      "venue": "ACTA POLYMERICA SINICA",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI3",
      "caai": "N",
      "cie": "N",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "POLYMER SCIENCE": "Q4"
      },
      "issn": "1000-3304",
      "casCategory": "化学",
      "xrCategory": "化学",
      "fields": [
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "功能膜材料"
      ],
      "link": "https://www.gfzxb.org/en/article/doi/10.11777/j.issn1000-3304.2020.20264/",
      "abstract": "针对二维纳米片构建的层状纳滤膜在稳定性差、盐截留性能不足以及制备复杂等问题，作者提出了一种基于单宁酸功能化二硫化钼纳米片并通过均苯三甲酰氯交联的新型薄层复合纳滤膜结构。该方法通过界面聚合构建致密交联网络，有效调控膜孔结构，从而显著提升膜的稳定性与分离性能。实验结果表明，该膜对多价盐（如 Na₂SO₄）具有较高截留率，对带负电染料的截留率超过98.5%，同时对染料/盐混合体系具有良好的选择性分离能力。此外，MoS₂ 纳米片赋予膜优异的光热转换性能，在近红外照射下可实现抗菌与自清洁功能，从而缓解膜污染问题。整体来看，该工作提出了一种兼具高效分离、稳定性和抗菌能力的多功能纳滤膜设计策略，在工业废水处理等场景具有应用潜力。"
    },
    {
      "id": "ACTAPH2021Calculation",
      "title": "Calculation and Optimization of Correlation Function in Distillation Method of Lattice Quantum Chromodynamcis",
      "authors": "Renqiang Zhang, Xiangyu Jiang, Jiongchi Yu, Chong Zeng, Ming Gong, Shun Xu",
      "year": 2021,
      "venue": "ACTA PHYSICA SINICA",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI3",
      "caai": "N",
      "cie": "T2",
      "casZone": "3区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "PHYSICS, MULTIDISCIPLINARY": "Q3"
      },
      "cieEdition": "2026",
      "issn": "1000-3290",
      "casCategory": "物理与天体物理",
      "xrCategory": "物理与天体物理",
      "fields": [
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "格点量子色动力学",
        "多层次并行优化"
      ],
      "link": "https://wulixb.iphy.ac.cn/en/article/doi/10.7498/aps.70.20210030",
      "abstract": "针对格点量子色动力学中蒸馏算法在构造关联函数时面临的数据规模大、计算复杂度高的问题，作者提出了一套多层次优化的计算方案。该方法基于蒸馏算法中约化传播子与拉普拉斯本征系统的结构，通过引入中间变量对计算过程进行重构，将原本随本征向量数四次方增长的计算复杂度降低为三次方，从而显著减少计算开销。在实现层面，作者结合MPI、OpenMP以及SIMD三层并行优化技术，并针对数据布局与复数运算进行向量化改造，以提升计算效率与内存访问性能。实验结果表明，该程序在大规模并行环境下具有良好的扩展性，在512个进程下仍可达到约70%的并行效率，同时相比串行计算实现显著加速。"
    },
    {
      "id": "ARXIV2026DataEfficient",
      "title": "Data-Efficient Large Language Model Training: A Survey",
      "authors": "Xinyang Liu, Qiang Hu∗, Yujie Ma, Zhenheng Tang, Jiongchi Yu, Tianlin Li, Yao Zhang, Junjie Wang, Hao Liu, Yongqiang Lyu, Yves Le Traon",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "数据高效训练"
      ],
      "link": "https://wellido.github.io/paper/DS4LLM.pdf",
      "abstract": "构建大语言模型通常依赖大规模高质量数据，代价高且计算开销大，因此本文系统综述了“有限数据下构建 LLM”的研究进展。文章梳理了数据高效训练的统一问题与术语，系统分析了如何识别对预训练和微调最关键的数据样本，并总结了该领域的挑战与未来研究方向。",
      "pdf": "https://wellido.github.io/paper/DS4LLM.pdf"
    },
    {
      "id": "ARXIV2026HSBenchmark",
      "title": "Benchmarking Hybrid Signatures: Resource Costs, Security Applicability, and Deployment Trade-offs",
      "authors": "Mengqi Feng, Runze Zhao, Fanqi Kong, Zhaoxuan Li, Ziming Zhao*",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "混合签名",
        "后量子密码性能评估",
        "后量子密码迁移"
      ],
      "link": "https://arxiv.org/html/2612.21855",
      "abstract": "本文围绕后量子密码迁移中的混合数字签名方案，研究传统签名与后量子签名不同组合方式对安全性和性能开销的影响。作者系统评估了串联（Concatenation）、嵌套（Nesting）和融合（Fusion）三类组合方式，覆盖六种算法配对和五种消息长度，并测量签名与验证的 CPU 开销及编码长度。实验结果表明，强嵌套方案在所有六种算法配对中的 CPU 开销均高于串联方案，而融合方案在部分配对中可将签名长度缩短 32 字节。最后，本文结合五类实际部署场景，分析不同签名组合在独立签名对象、密钥共享及传统验证路径保留等条件下的安全保证，为后量子混合签名方案的设计与部署提供参考。"
    },
    {
      "id": "ARXIV2026HumanintheLoopforFuzzTesting",
      "title": "Human in the Loop for Fuzz Testing: Literature Review and the Road Ahead",
      "authors": "JIONGCHI YU#, XIAOLIN WEN#, SIZHE CHENG, XIAOFEI XIE,QIANG HU*,  YONG WANG*",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "模糊测试"
      ],
      "link": "https://arxiv.org/pdf/2603.13411",
      "abstract": "传统模糊测试虽然有效，但依赖自动化启发式方法，难以发现深层或复杂漏洞，因此需要将人类专家引入模糊测试流程。文章据此提出了一个 Human-in-the-Loop 模糊测试研究路线图，重点关注人类监控、人类引导，以及人类与大语言模型协作，以构建下一代交互式、智能化的模糊测试体系。"
    },
    {
      "id": "ARXIV2026KVSurvey",
      "title": "Compute, Communication, and Cache: A Survey of Networked KV Cache Management for LLM Inference",
      "authors": "Xiaofei Yue, Fangming Zhao, Fulun Ye, Zhipeng Liu, Bozheng Hong, Ruijie Zhao, Zhifeng Bao, Zhaoxuan Li, ZimingZhao*",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "KV缓存管理",
        "网络与计算协同"
      ],
      "link": "",
      "abstract": "本文系统综述了2019年至2026年网络化大语言模型（LLM）KV Cache管理技术的发展，介绍了KV Cache在跨加速器、服务器、边缘节点及不同模型间传输与共享所面临的挑战。文章提出重计算强度（Recomputation Intensity）这一统一度量指标，将KV Cache的数据传输开销与重新计算所需的FLOPs联系起来，分析计算、通信与缓存（3C）之间的权衡关系。围绕编码、缓存、传输、编排和共享五个核心操作，系统梳理了从单节点到无线边缘场景的代表性研究，并通过随机几何模型与3GPP参数化下行链路分析验证相关结论。最后，文章总结了KV Cache网络化管理面临的关键挑战，包括率失真优化、拥塞感知传输、跨模型互操作性、安全性及能耗优化等。"
    },
    {
      "id": "ARXIV2026LEVERAGINGLLM",
      "title": "Leveraging LLM Agents for Automated Video Game Testing",
      "authors": "Chengjia Wang, Lanling Tang, Ming Yuan, Jiongchi Yu*, Xiaofei Xie, Jiajun Bu",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "游戏自动化测试",
        "游戏智能体",
        "大模型智能体"
      ],
      "link": "https://arxiv.org/pdf/2509.22170",
      "abstract": "提出了一个面向MMORPG测试的LLM驱动智能代理框架TITAN，通过状态抽象、动作优化、长程推理与自反纠错以及基于LLM的测试判定机制，显著提升了任务完成率和缺陷检测能力。实验表明，该方法在真实商业游戏中优于现有自动化测试方案，并已成功应用于多个实际QA流程中。"
    },
    {
      "id": "ARXIV2026PTCBENCH",
      "title": "PTCBENCH: Benchmarking Contextual Stability of Personality Traits in LLM Systems",
      "authors": "Jiongchi Yu#, Yuhan Ma#, Xiaoyu Zhang*, Junjie Wang, Qiang Hu, Chao Shen, and Xiaofei Xie",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "大模型行为评测",
        "模型可信性评测"
      ],
      "link": "https://arxiv.org/pdf/2602.00016",
      "abstract": "随着 LLM 被广泛用于情感陪伴和智能体系统，保持其人格的一致性对用户信任很重要，但现有研究忽视了人格会随情境变化这一心理学事实。为此，作者提出了 PTCBench，在不同地点与人生事件等 12 类情境下系统评估 LLM 的人格一致性，并发现某些情境会显著改变模型的人格特征，甚至影响其推理能力。"
    },
    {
      "id": "ARXIV2026StreamSTWM",
      "title": "Fast World Models Without Losing Sight of Objects",
      "authors": "Xingdong Li, Junyu Chen, Jiaxiang Zhou, Fangming Zhao, Xiaofei Xie, Ziming Zhao*",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "世界模型",
        "具身感知"
      ],
      "link": "https://arxiv.org/html/2612.20875",
      "abstract": "本文提出了 StreamST-WM，一种基于联合嵌入预测架构（JEPA）的物体中心世界模型，旨在解决现有世界模型在规划速度与物体级感知精度之间难以兼顾的问题。该方法将感知与动态预测解耦：通过多尺度特征金字塔 Tokenizer 提取像素对齐的物体时空特征，并利用因子化预测器对整个规划时域进行单次前向预测，从而兼顾精细的物体表征与高效的规划能力。模型仅需在训练阶段使用模拟器掩码或 SAM 2 生成的伪掩码，测试阶段即可直接基于原始 RGB 视频运行。在遮挡场景下的二维操作、三维多物体预测等任务中，StreamST-WM 相比基于 Slot 的 JEPA 基线实现约 30 倍的规划加速，同时显著提升遮挡条件下的控制性能与位姿预测精度。"
    },
    {
      "id": "ARXIV2026TheFoundationCracks",
      "title": "The Foundation Cracks: A Comprehensive Study on Bugs and Testing Practices in LLM Libraries",
      "authors": "Weipeng Jiang, Xiaoyu Zhang, Xiaofei Xie, Jiongchi Yu, Yuhan Zhi, Shiqing Ma, Chao Shen",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "大模型软件基础设施",
        "软件缺陷实证研究",
        "可靠性测试"
      ],
      "link": "https://arxiv.org/pdf/2506.12320",
      "abstract": "LLM 库作为大模型生态的基础设施，虽然至关重要，但存在大量影响系统可靠性的缺陷。本文通过对 HuggingFace Transformers 和 vLLM 中 313 个缺陷修复提交及 7,748 个测试函数的实证分析，系统总结了缺陷表现、根因和测试方法，并发现 API 误用已成为最主要的缺陷来源，而现有测试在用例、驱动和预言机方面仍明显不足。"
    },
    {
      "id": "ARXIV2026Understanding",
      "title": "Understanding the Supply Chain and Risks of Large Language Model Applications",
      "authors": "Yujie Ma, Lili Quan, Xiaofei Xie, Qiang Hu, Jiongchi Yu, Yao Zhang, Sen Chen",
      "year": 2026,
      "venue": "arxiv",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "大模型软件基础设施",
        "软件供应链分析",
        "软件供应链安全",
        "大模型安全"
      ],
      "link": "https://arxiv.org/pdf/2507.18105",
      "abstract": "LLM 系统依赖复杂的软件供应链（模型、数据集、库等），但现有风险研究多局限于模型或数据层面，缺乏系统性评估基准。为此，作者提出 LLMSCBench 数据集，刻画 LLM 生态中的依赖关系与安全风险，并通过实证分析揭示其广泛且复杂的供应链漏洞，强调加强安全与隐私防护的必要性。"
    },
    {
      "id": "ASE2025AutoFid",
      "title": "AutoFid: Adaptive and Noise-Aware Fidelity Measurement for Quantum Programs via Circuit Graph Analysis",
      "authors": "Tingting Li, Ziming Zhao*, Jianwei Yin*",
      "year": 2025,
      "venue": "ASE",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "量子程序保真度估计"
      ],
      "link": "https://conf.researchr.org/home/ase-2025",
      "abstract": "处于噪声高的中尺度量子（NISQ）时代，量子计算机面临着固有噪声和有限量子比特相干性的重大挑战。准确的量子态保真度评估需要多次重复测量以获得统计结果。但由于量子噪声的动态和器件依赖性，确定最佳测量次数仍是一个未解问题。现有方法要么假设对噪声模型有先验知识，要么固有地采用固定的测量策略，这限制了其在实际部署场景中的适用性。本文介绍了AutoFid，一种自适应且能感知噪声的保真度测量框架，能够根据电路结构和硬件反馈自动确定所需测试次数。AutoFid 将量子电路建模为有向无环图，并通过随机游走估计结构复杂度，从而实现测量工作量的估算。它还集成了对转译感知的功能，如门控保真度、深度膨胀和串扰，以优化迭代预算。运行期间，AutoFid 动态采样保真度结果，并基于置信区间采用早期停止策略，减少重复测量，同时保持准确性保证。我们基于18项在真实IBMQ硬件平台上执行的量子基准测试来评估AutoFid。实验结果显示，AutoFid 相比固定射击和基于学习的基线，测量成本降低了超过 50%，同时保真度偏差始终低于 0.01。利用经典软件测试指标和消融研究进行额外分析，展示了其在广泛量子工作负载下的有效性、鲁棒性和适应性。",
      "imageUrl": "figures/TIFS2025TDQDF.png"
    },
    {
      "id": "ASE2025Defects4C",
      "title": "Defects4C: Benchmarking Large Language Model Repair Capability with C/C++ Bugs",
      "authors": "Jian Wang, Xiaofei Xie, Qiang Hu, Shangqing Liu, Jiongchi Yu, Jiaolong Kong, Yi Li",
      "year": 2025,
      "venue": "International Conference on Automated Software Engineering",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "人工智能"
      ],
      "researchDirections": [
        "大模型代码修复",
        "软件基准测试"
      ],
      "link": "https://arxiv.org/abs/2510.11059",
      "abstract": "Defects4C 是一个面向 C/C++ 程序修复的高质量基准数据集，用于解决当前自动程序修复研究中缺乏真实世界 C/C++ 数据的问题。该方法从开源仓库中构建包含约 900 万条缺陷相关提交、248 个高质量缺陷函数和 102 个漏洞函数的数据集，并配套测试用例以支持可复现评估。在此基础上，基于 Defects4C 对 24 个主流大语言模型在 C/C++ 缺陷修复任务中的能力进行了系统实验分析。结果表明，尽管 LLM 在 Java 等语言上表现良好，但在真实 C/C++ 场景下修复性能显著下降，尤其在多行缺陷和依赖上下文信息的问题上表现不足。总体而言，Defects4C 为评估和改进 LLM 驱动的程序修复方法提供了关键基础，同时揭示了当前方法在复杂系统级语言中的局限性"
    },
    {
      "id": "ASE2026QGenome",
      "title": "The Gene Is Not the Gate: Conceptualizing the Semantic Genome of Quantum Software",
      "authors": "Jiongchi Yu, Yue Duan, Ziming Zhao*, Xiaofei Yue, Zhaoxuan Li",
      "year": 2026,
      "venue": "ASE Workshop",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言"
      ],
      "researchDirections": [
        "量子软件语义"
      ],
      "link": "",
      "abstract": "本文提出了 QGenome（Quantum Software Genome） 概念框架，旨在为量子软件建立一种类似“基因组”的语义描述体系，以解决现有软件抽象方法难以跨越应用、编译器、运行时和硬件层表达量子软件核心语义的问题。该方法将量子软件中的可复用责任单元定义为“软件基因”，通过类型化描述、依赖关系、演化路径和证据关联，实现对量子程序语义、实现过程和跨层行为的追踪。研究进一步构建了量子软件基因组的组织模型，为量子软件复用、演化分析、缺陷定位和自动化验证提供了新的理论基础。该工作为未来量子软件工程的发展提出了一种面向语义和生命周期管理的新型研究范式。"
    },
    {
      "id": "BIBM2024DCANet",
      "title": "DCA-Net:Data-Driven Collaborative Assistance Network  for Semi-supervised Medical Segmentation",
      "authors": "Yuhan Chen, Chunshi Wang, Bin Zhao*",
      "year": 2024,
      "venue": "BIBM",
      "ccf": "B",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T2",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "医学图像分割",
        "半监督学习"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10821880/",
      "abstract": "在本文当中，我们重点关注半监督医学图像分割问题中标记数据与未标记数据之间的经验匹配问题。当标记数据与未标记数据之间的经验匹配度不高时，网络无法更好的利用从标记数据当中学到的知识。为此，我们提出了一种高效优雅的方法，称为\"DCA-Net\"，该方法使用了频域中的数据增强模块-STM与数据双向复制粘贴-BCP, 可以更好的减少标记数据与未标记数据的分布差距。同时，我们将知识蒸馏领域与半监督学习相结合，促进更深入的特征学习和更稳定的模型行为。我们使用\"DCA-Net\"在LA数据集与ACDC数据集进行实验并取得Sota的效果。"
    },
    {
      "id": "CCS2023ThemisPoster",
      "title": "Poster: Detecting Adversarial Examples Hidden under Watermark Perturbation via Usable Information Theory",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li, Zhuoxue Song, Fan Zhang, Rui Zhang",
      "year": 2023,
      "venue": "ACM SIGSAC Conference on Computer and Communications Security",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "对抗样本检测"
      ],
      "link": "https://doi.org/10.1145/3576915.3624396",
      "abstract": "针对图像水印可被攻击者利用以构造对抗样本、从而混淆深度学习分类器，而现有针对噪声扰动的对抗样本检测方法对水印型扰动效果不佳的问题，本文提出基于可用信息论的水印对抗样本检测方法 Themis。该方法无需修改受保护的分类器，也不依赖对抗样本生成过程信息，而是通过辅助模型计算样本的点可用信息（PVI）分数，从而识别隐藏在水印扰动下的对抗样本。实验结果表明，在 InceptionV3 等常用模型及多种攻击设置下，Themis 相较于 5 种现有 SOTA 方法的检测准确率提升超过 15%，同时具有更高的 AUC 和较低的额外开销。"
    },
    {
      "id": "CCS2024SmartContractSymX",
      "title": "Demo: Enhancing Smart Contract Security Comprehensively through Dynamic Symbolic Execution",
      "authors": "Zhaoxuan Li, Ziming Zhao, Wenhao Li, Rui Zhang, Rui Xue, Siqi Lu, Fan Zhang",
      "year": 2024,
      "venue": "ACM SIGSAC Conference on Computer and Communications Security",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "网络与信息安全"
      ],
      "researchDirections": [
        "符号执行",
        "智能合约分析",
        "智能合约安全"
      ],
      "link": "https://doi.org/10.1145/3658644.3691365",
      "abstract": "针对智能合约漏洞仿真、结果验证与行为识别需求，以及传统符号执行难以还原合约真实执行路径的问题，本文提出一种基于动态符号执行的智能合约安全增强方法。该方法通过选择性规避策略尽可能保留相对完整的循环路径，结合真实合约执行以保证调用合约与被调用合约之间的数据一致性，并通过及时记录 EVM 操作过程中的状态变化来支持多交易连续执行。在此基础上，系统能够同时完成漏洞检测、漏洞验证和合约调用行为识别。实验结果表明，该方法实现了 90.22% 的漏洞检测准确率和 98.04% 的合约调用行为识别准确率，并能够有效验证重入、任意发送、合约自毁、整数溢出等典型漏洞。"
    },
    {
      "id": "CommPhys2024SimulatingUnsteadyFlows",
      "title": "Simulating unsteady flows on a superconducting quantum processor",
      "authors": "Zhaoyuan Meng, Jiarun Zhong, Shibo Xu, Ke Wang, Jiachen Chen, Feitong Jin, Xuhao Zhu, Yu Gao, Yaozu Wu, Chuanyu Zhang, Ning Wang, Yiren Zou, Aosai Zhang, Zhengyi Cui, Fanhao Shen, Zehang Bao, Zitian Zhu, Ziqi Tan, Tingting Li, Pengfei Zhang, Shiying Xiong, Hekang Li, Qiujiang Guo, Zhen Wang, Chao Song, H. Wang, Yue Yang",
      "year": 2024,
      "venue": "Communications Physics",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "PHYSICS, MULTIDISCIPLINARY": "Q1"
      },
      "issn": "2399-3650",
      "casCategory": "物理与天体物理",
      "xrCategory": "物理与天体物理",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子模拟",
        "超导量子处理器",
        "流体动力学"
      ],
      "link": "https://www.nature.com/articles/s42005-024-01845-w",
      "doi": "https://doi.org/10.1038/s42005-024-01845-w",
      "abstract": "该工作在超导量子处理器上实现了非定常流体的数字量子模拟，算法基于薛定谔方程流体力学形式下的哈密顿量演化。作者利用 10 个量子比特分别模拟二维可压缩发散流与二维衰减涡流，实验结果较好刻画了平均密度、动量分布及其时序变化。研究表明，量子计算有望在复杂流体动力学乃至湍流模拟中发挥作用。"
    },
    {
      "id": "CompNet2024metaNet",
      "title": "metaNet: Interpretable Unknown Mobile Malware Identification with a Novel Meta-features Mining Algorithm",
      "authors": "Zhaoxuan Li, Ziming Zhao, Rui Zhang, Haoyang Lu, Wenhao Li, Fan Zhang, Siqi Lu, Rui Xue",
      "year": 2024,
      "venue": "Computer Networks",
      "ccf": "B",
      "core": "B",
      "thcpl": "B",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T2",
      "casZone": "3区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q2",
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q2",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q2",
        "TELECOMMUNICATIONS": "Q2"
      },
      "cieEdition": "2022/2026",
      "issn": "1389-1286",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络",
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "恶意软件检测",
        "开放集识别",
        "未知威胁检测"
      ],
      "link": "https://dl.acm.org/doi/10.1016/j.comnet.2024.110563",
      "abstract": "针对已知与未知家族移动恶意软件在开放集场景下面临的准确性、鲁棒性、稳定性与可解释识别挑战，本文提出 metaNet 方法。该方法综合提取类别静态与动态特征，基于 FP-trees 挖掘类别特征频繁项，并结合差集过滤得到类别元特征；在此基础上，构建异构孪生 U-Net 网络模型 HSU-Net 以完成二分类与多分类任务。实验结果表明，metaNet 不仅能够实现已知家族样本的高精度识别，在未知家族识别场景下也具有优异表现：二分类任务中，已知家族识别准确率达到 99.52%，在已知 80% 家族条件下未知家族识别准确率达到 99.31%；多分类任务中，已知与未知家族样本识别准确率分别达到 99.05% 和 93.45%。此外，该方法还支持少样本识别并能有效缓解特征混淆带来的影响。在 16 个类别、112 个去中心化应用程序（DApps）流量数据集上，metaNet 也能够准确识别 94.6% 的全已知 DApp 样本和 81.36% 的已知 80% DApp 样本类别。"
    },
    {
      "id": "CompSecurity2024DDoSFamily",
      "title": "DDoS Family: A Novel Perspective for Massive Types of DDoS Attacks",
      "authors": "Ziming Zhao, Zhaoxuan Li, Zhihao Zhou, Jiongchi Yu, Zhuoxue Song, Xiaofei Xie, Fan Zhang*, Rui Zhang",
      "year": 2024,
      "venue": "Computers & Security",
      "ccf": "B",
      "core": "B",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T2",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1"
      },
      "cieEdition": "2026",
      "issn": "0167-4048",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "DDoS攻击与防御",
        "恶意流量检测"
      ],
      "link": "https://www.sciencedirect.com/science/article/pii/S0167404823005734",
      "abstract": "本文针对 DDoS 防御中攻击变种不断增多所带来的识别与响应难题，提出了“DDoS 家族”这一新概念。随着攻击策略日益复杂，传统机器学习方法在二分类和细粒度攻击分类两端都面临局限，同时大量攻击类别也会导致过滤规则表臃肿、缓解响应变慢。为此，本文从流量模式刻画、攻击指纹生成以及基于社区发现的交叉执行家族划分三个方面构建技术路线，以实现对相似攻击的统一建模。大量实验表明，该方法能够有效刻画攻击之间的相似性，辅助模型分类与未知攻击检测，并优化防御策略、提升过滤响应速度。特别地，研究发现仅用一条规则即可防御 15 种具有同质行为特征的攻击，同时“统计反向数据包”在应对部分攻击时比以往方案更高效、更鲁棒。"
    },
    {
      "id": "CSCWD2024AlertCrossVerification",
      "title": "An Automated Alert Cross-Verification System with Graph Neural Networks for IDS Events",
      "authors": "Liang Li, Feiyang Huang, Yuanhui He, Ziming Zhao, Zhuoxue Song, Tong Zhou, Zhenyuan Li, Fan Zhang*",
      "year": 2024,
      "venue": "CSCWD",
      "ccf": "C",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "入侵检测",
        "图神经网络",
        "智能威胁检测"
      ],
      "link": "http://2024.cscwd.org/",
      "abstract": "入侵检测系统（IDS）对于检测网络攻击以及确保网络资源的机密性和完整性至关重要。目前，行业标准的IDS主要依赖基于规则或异常检测技术。然而，现有的检测技术常常产生假阳性和假阴性，也称为警报疲劳问题。大量错误事件通过给安全分析师带来的负担，降低了IDS的效率。本文介绍了ACVS，一种创新的自动警报交叉验证系统，利用图神经网络识别安全事件中的错误分类。最初，ACVS利用IP地址和时间戳等属性生成事件图，并利用警报信息验证错误分类。最后，系统使用图神经网络自动分类和纠正这些安全事件。我们基于包含超过500万次安全事件的大量真实世界数据集进行ACVS评估，这些事件被划分为5个不同组别。结果显示，反腐化检测系统显著提升了入侵检测系统的准确性，并大幅减少了人工分析的需求。"
    },
    {
      "id": "DAC2026Bayesian",
      "title": "Time-Aware Active Calibration and Scheduling for N-Qubit Systems via Bayesian Optimization and Reinforcement Learning",
      "authors": "Ziming Zhao, Tingting Li*, Xiaofei Yue, Zhaoxuan Li, Jianwei Yin*",
      "year": 2026,
      "venue": "DAC",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子器件校准",
        "智能量子校准",
        "强化学习"
      ],
      "link": "",
      "abstract": "该工作提出了一种面向多量子比特系统的时间感知主动校准框架，用于在参数漂移和校准代价较高的情况下提升量子硬件维护效率。方法将校准过程建模为有向无环图，其中节点表示频率、振幅比、DRAG 和相位等硬件参数，边则刻画参数之间的依赖关系，并结合 OU 过程或指数衰减模型描述参数随时间的漂移特性。框架进一步融合贝叶斯优化与强化学习：前者用于自适应选择最有价值的校准实验，后者结合调度策略协调跨量子比特的校准与读出任务，以减少空闲时间和资源冲突。系统还利用在线 RB/XEB 健康指标触发自主重校准，从而在无人干预下实现对漂移的动态恢复。实验结果表明，该方法相比固定或启发式调度策略能够显著提高校准效率、延长重校准间隔，并降低整体校准开销。"
    },
    {
      "id": "DAC2026sMoE",
      "title": "sMoE: Elastic MoE-Based Inference with Serverless Computing via Fine-grained Expert Scaling",
      "authors": "Xiaofei Yue, Ziming Zhao*, Jiongchi Yu, Huidong Ma, Zhaoxuan Li, Tingting Li*, Jianwei Yin*",
      "year": 2026,
      "venue": "DAC",
      "ccf": "A",
      "core": "A*",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "混合专家模型推理",
        "无服务器计算",
        "强化学习"
      ],
      "link": "",
      "abstract": "针对MoE推理中专家负载偏斜与动态变化问题，提出sMoE细粒度专家弹性扩缩系统。将推理建模为专家DAG并结合DAGNN与强化学习实现资源调度优化。在满足P95延迟SLO的同时降低21.4%–39.2%推理成本。"
    },
    {
      "id": "DASFAA2025CyberLLM",
      "title": "CyberLLM: Enable Mapping CVE to Tactics and Techniques of Cyber Threats via LLM",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li, Fan Zhang*",
      "year": 2025,
      "venue": "DASFAA",
      "ccf": "B",
      "core": "A",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T2",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "数据库/数据挖掘/内容检索",
        "网络与信息安全"
      ],
      "researchDirections": [
        "威胁情报分析",
        "大模型辅助安全分析"
      ],
      "link": "https://link.springer.com/chapter/10.1007/978-981-95-4155-3_33",
      "abstract": "CyberLLM 是一种面向网络安全场景的大语言模型方法，用于将 CVE 自动映射到 ATT&CK 框架中的攻击战术与技术。该方法将这一任务建模为多标签分类问题，以适应一个漏洞可能对应多种攻击技术的实际情况。为提升语义表达能力，CyberLLM 对漏洞文本描述进行向量化处理，并结合多种数据增强策略丰富训练信息，同时利用基于 Jaccard 距离的检索机制引入外部知识以增强上下文。实验结果表明，CyberLLM 相比 7 种代表性现有方法具有更好的映射效果。除此之外，作者还通过消融实验和可解释性分析进一步验证了数据增强与检索信息的有效性。"
    },
    {
      "id": "DATE2025MoE",
      "title": "Empowering Quantum Error Traceability with MoE for Automatic Calibration",
      "authors": "Tingting Li, Ziming Zhao, Liqiang Lu*, Siwei Tan, Jianwei Yin*",
      "year": 2025,
      "venue": "DATE",
      "ccf": "B",
      "core": "A",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "智能量子校准",
        "量子器件校准"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10993074",
      "abstract": "该工作提出了一种基于专家混合（MoE）的量子校准错误回溯方法，用于解决传统自动校准过程中难以定位根因、往往需要反复尝试的问题。该方法借鉴大语言模型中的 MoE 思想，对校准失败进行可追踪分析，从而更快识别导致偏离校准状态的关键误差来源。相比仅依赖经验或固定流程的传统方法，这种机制能够在自动校准过程中实现更高效的错误定位与修正。实验结果表明，该方法在错误追踪能力和校准效率上均明显优于现有技术，并使 77 个量子比特的平均可见度提升了 25.5%。总体来看，这项研究为构建更可靠、可扩展的量子计算系统提供了一条有前景的技术路径。"
    },
    {
      "id": "EMNLP2026SRSD",
      "title": "Semantic Retrieval Speculative Decoding with Intermediate Representations",
      "authors": "Fangming Zhao#, Xiaofei Yue#, Fulun Ye, Yu Peng, Ziming Zhao*, Lewei Jin, Wei Wu, Tianxiang Chen, Tingting Li, Jianwei Yin",
      "year": 2026,
      "venue": "EMNLP 2026 Findings",
      "ccf": "B",
      "core": "A*",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "投机解码"
      ],
      "link": "https://openreview.net/forum?id=2XFRaU6aTT",
      "abstract": "自回归解码的逐 token 生成特性使其成为大语言模型推理的关键瓶颈。投机解码通过一次生成并验证多个 token 来减少目标模型前向次数，但现有方法要么引入额外的草稿模型开销，要么依赖脆弱的词法片段复用。本文观察到，在代码生成和文本编辑等结构化任务中，潜在语义上下文存在显著的引用局部性与语义冗余，据此提出无需训练的语义检索投机解码方法 SRSD，将中间层隐藏状态作为上下文语义索引，在每个解码步骤检索语义相似的历史位置，将多个候选合并为紧凑树并通过一次前向传播联合验证。SRSD 无需辅助模型或外部数据存储。在多种流行大语言模型上的实验表明，相较现有无需训练的方法和参数化草稿模型，SRSD 的吞吐速度最高可提升 5.42 倍。代码已开源于 https://github.com/Secbrain/SRSD。",
      "pdf": "https://openreview.net/pdf?id=2XFRaU6aTT"
    },
    {
      "id": "EMSE2022SmartFast",
      "title": "SmartFast: An Accurate and Robust Formal Analysis Tool for Ethereum Smart Contracts",
      "authors": "Zhaoxuan Li, Siqi Lu, Rui Zhang, Rui Xue, Wenqiu Ma, Rujin Liang, Ziming Zhao, Sheng Gao",
      "year": 2022,
      "venue": "Empirical Software Engineering",
      "ccf": "B",
      "core": "A",
      "thcpl": "B",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T2",
      "casZone": "2区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, SOFTWARE ENGINEERING": "Q2"
      },
      "cieEdition": "2022",
      "issn": "1382-3256",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "网络与信息安全"
      ],
      "researchDirections": [
        "智能合约分析",
        "形式化验证",
        "智能合约安全"
      ],
      "link": "https://doi.org/10.1007/s10664-022-10218-2",
      "abstract": "针对现有以太坊智能合约漏洞分析方法在漏洞覆盖范围有限、验证效率较低以及检测精度不足等方面的问题，本文提出了形式化分析工具 SmartFast。该方法设计了能够覆盖更丰富合约语义的中间表示 SmartIR，并实现 Solidity 源码到中间表示的转换；同时结合定制化漏洞安全模式与污点分析技术完成漏洞匹配与检测。实验结果表明，SmartFast 可检测 119 种智能合约漏洞，超过当时代表性工具 Slither 的 71 种，并取得 98.43% 的精确率和 85.12% 的召回率；此外，该方法对破坏数据依赖关系和上下文语义关联的代码混淆手段也表现出较强鲁棒性。"
    },
    {
      "id": "FSE2025CAShift",
      "title": "CAShift: Benchmarking Log-Based Cloud Attack Detection under Normality Shift",
      "authors": "Jiongchi Yu, Xiaofei Xie, Qiang Hu*, Bowen Zhang, Ziming Zhao, Yun Lin, Lei Ma, Ruitao Feng, Frank Liauw",
      "year": 2025,
      "venue": "ESEC/SIGSOFT FSE",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "网络与信息安全"
      ],
      "researchDirections": [
        "云安全",
        "入侵检测",
        "软件基准测试"
      ],
      "link": "https://dl.acm.org/doi/abs/10.1145/3729346",
      "abstract": "CAShift 是一个面向云环境日志异常检测的数据集，旨在弥补现有云系统数据集在行为覆盖范围和整体系统视角上的不足。该数据集综合考虑了云系统中不同软件角色，并支持应用变化、版本变化和云架构变化三种真实的正常性偏移场景，同时包含 20 种针对不同云组件的攻击场景。基于 CAShift，作者系统评估了现有日志异常检测方法在分布偏移条件下的表现，发现各类方法都会受到显著影响，性能最高可下降 34%。此外，论文还进一步研究了持续学习方法在偏移适应中的作用，结果表明其能够在一定程度上缓解性能退化，但效果高度依赖重训练数据比例和具体算法选择。总体来看，CAShift 为研究更鲁棒的云日志异常检测与分布偏移适应提供了重要基础。"
    },
    {
      "id": "FSE2026CrypFormBench",
      "title": "CrypFormBench: Benchmarking Formal Analysis Capability of Large Language Models for Cryptographic schemes",
      "authors": "Zhaoxuan Li, Qionglu Zhang, Hengyuan Liu, Xiaoyan Gu, Xianhui Lu, Hongbo Liu, Bingzheng Wang, Haihui Fan, Ziming Zhao, Rui Zhang, Li Zhou",
      "year": 2026,
      "venue": "ACM International Conference on the Foundations of Software Engineering",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "密码协议形式化分析",
        "大模型辅助安全分析",
        "软件基准测试"
      ],
      "link": "",
      "abstract": "针对密码方案形式化分析长期依赖专家手动抽象与编写工具特定规范、耗时高且门槛高，以及现有相关基准主要覆盖符号安全、规模有限、难以系统评估大语言模型在密码方案分析中核心能力的问题，本文提出 CrypFormBench 基准。该基准首次联合覆盖符号安全与计算安全，包含 700 个实例，覆盖 677 个密码方案、7 种主流形式验证语言和 160 个安全属性，并建立了自动化评估流水线与多维评分框架，用于系统衡量大语言模型在解释、生成、补全、转换和修正五项核心任务上的能力。基于对 9 个先进大语言模型的实验评估，结果表明模型在解释与补全任务上表现相对较好，但在生成、转换和修正任务上仍存在明显局限，其中 Claude-3.5 取得最高总分 48.7/100。进一步地，本文提出了少样本提示、Pass@K 采样和轻量级微调等优化建议，为大语言模型辅助密码方案形式化分析提供了系统评估基准与实践指导。"
    },
    {
      "id": "ICAIS2021KeyHierarchicalManagement",
      "title": "Secure and Efficient Key Hierarchical Management and Collaborative Signature Schemes of Blockchain",
      "authors": "Rui Zhang, Zhaoxuan Li, Lijuan Zheng",
      "year": 2021,
      "venue": "International Conference on Artificial Intelligence and Security",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "密钥管理",
        "协同签名"
      ],
      "link": "https://doi.org/10.1007/978-3-030-78612-0_27",
      "abstract": "为了提升区块链密钥管理的安全性与效率，并满足协同签名场景下的应用需求，本文提出了一种结合安全多方计算与特征加密的层次化密钥管理与协同签名方案。该方案能够保障各层级密钥的安全性，抵御数据篡改攻击、密钥窃取攻击、碎片泄漏攻击和明文窃取攻击；同时，在保证安全性的基础上减少用户文件共享时间和存储开销，提高系统资源利用率与整体运行效率。"
    },
    {
      "id": "ICDCS2026QCLink",
      "title": "QCLink: Offloading Hybrid Quantum-Classical Computation to SmartNICs via RDMA",
      "authors": "Xingdong Li#, Yongzhuo Lu#, Z Li, Xiaofei Yue, Junyu Chen, Yu Peng, Tingting Li*, Zhaoxuan Li, Ziming Zhao*, Jianwei Yin*",
      "year": 2026,
      "venue": "ICDCS",
      "ccf": "B",
      "core": "A",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子任务卸载",
        "量子经典混合加速",
        "智能网卡"
      ],
      "link": "",
      "abstract": "本文从网络系统视角研究混合量子-经典算法的端到端性能瓶颈，指出频繁细粒度通信、主机 CPU 介入和尾延迟放大会使经典优化控制环成为扩展性障碍。论文提出 QCLINK，一个基于 SmartNIC 的卸载框架，将参数扰动、梯度估计和迭代控制等混合优化逻辑下沉到网络数据平面执行。QCLINK 结合 RDMA 实现经典控制器与量子后端之间的低延迟、CPU-bypass 通信，从而降低每轮迭代开销并缓解控制环抖动。原型实验表明，相比以主机为中心的基线方案，QCLINK 能显著改善单次迭代延迟和端到端完成时间，同时稳定尾延迟并释放主机 CPU 资源。"
    },
    {
      "id": "ICLR2027ActCIBench",
      "title": "ActCI-Bench: Evaluating Selective Decisions in CI Maintenance Agents",
      "authors": "Fanqi Kong, Zhipeng Liu, Xiaofei Yue, Fulun Ye, Fangming Zhao, Ziming Zhao*",
      "year": 2027,
      "venue": "ICLR",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T1",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "代码智能体",
        "智能体评测",
        "持续集成维护"
      ],
      "link": "",
      "abstract": "本文提出了 ActCI-Bench，一个用于评估持续集成（CI）维护智能体选择性决策能力的基准，重点研究智能体面对 CI 运行失败时，能否正确判断是否应该修改代码、采取非代码修复措施或将问题交由其他负责人处理。该基准收集了1,543个真实 CI 失败案例，从当前开发者是否应介入、故障根因及合理响应方式三个维度进行标注，并结合日志、代码仓库上下文、CI 历史记录和开发者处理信息开展评估。实验发现，其中33%的失败案例不适合由当前开发者修复，现有仓库感知智能体虽然具有较高的分类性能，但仍会在41%–48%的不可修复案例中错误地提出代码补丁。研究进一步表明，丰富上下文信息以及先诊断、后响应的工作流程能够改善决策质量，强调了代码智能体不仅需要具备修复能力，还应具备判断何时不应修复的能力。"
    },
    {
      "id": "ICLR2027LaDyP",
      "title": "LaDyP: Phase-Aware Action Chunking",
      "authors": "Jiaxiang Zhou, Yuhao Chen, Fanqi Kong, Yiquan Zhou, Yizheng Huang, Yu Peng, Ziming Zhao*",
      "year": 2027,
      "venue": "ICLR",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T1",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "机器人动作规划"
      ],
      "link": "",
      "abstract": "本文提出了一种面向机器人动作分块策略的阶段感知方法 LaDyP（Phase-Aware Action Chunking），旨在解决长时序任务中动作衔接和子任务切换容易失败的问题。该方法通过离线标注交互阶段、角色进度及控制边界信息，预测当前任务阶段、局部执行进度以及未来动作切换的可能性，并将这些信息融入动作生成过程。实验在 LIBERO 的四个基准任务上开展，结果表明，LaDyP 将 LIBERO-Long 上 Flow 策略的成功率从 49.2% 提升至 57.5%，将 SmolVLA 的成功率从 71.8% 提升至 78.7%。进一步分析表明，该方法主要改善了机器人在物体交互、动作释放和子任务切换等关键阶段的执行表现。"
    },
    {
      "id": "ICLR2027SuffixSpec",
      "title": "SuffixSpec: Hierarchical Context-Aware Memory for Training-Free Speculative Decoding",
      "authors": "Fangming Zhao, Xiaofei Yue, Fulun Ye, Yu Peng, Junyu Chen, Tingting Li, Ziming Zhao*",
      "year": 2027,
      "venue": "ICLR",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T1",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "投机解码"
      ],
      "link": "",
      "abstract": "本文提出了 SuffixSpec，一种面向免训练推测解码（Training-Free Speculative Decoding）的层次化上下文感知记忆机制，旨在提升大语言模型长文本生成的推理效率。该方法构建了由后缀级、Token级和全局级记忆组成的分层结构，按照上下文相关性逐级检索目标模型的历史预测信息，并通过双时间尺度更新机制和预算约束的树形候选构建策略，提高候选 Token 的生成与验证效率。在7个任务、3种不同规模模型（8B–32B）的实验中，SuffixSpec 相比自回归解码最高实现2.37倍加速，相比最强免训练基线最高实现1.97倍加速。进一步在 SGLang 和 Qwen3-8B 上的实验表明，该方法在2K和8K上下文长度下分别实现2.26倍和2.51倍加速，同时仅增加约67 MiB的GPU显存开销。"
    },
    {
      "id": "ICME2026EMISCFEIG",
      "title": "Towards Efficient Medical Image Segmentation via Collaborative Feature Enhancement and Inception GroupMamba",
      "authors": "Fanqi Kong , Yuhan Chen, Ziming Zhao*",
      "year": 2026,
      "venue": "The IEEE International Conference on Multimedia & Expo 2026",
      "ccf": "B",
      "core": "A",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T2",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机图形学与多媒体",
        "人工智能"
      ],
      "researchDirections": [
        "医学图像分割"
      ],
      "link": "",
      "abstract": "本工作面向现代医疗多媒体系统中的医学图像分割场景，研究了兼顾全局建模能力与计算效率的轻量化分割方法。针对现有基于Mamba和状态空间模型的分割网络在复杂解剖结构与噪声干扰下难以有效筛选关键特征，以及多尺度信息融合易削弱长程依赖建模能力的问题，提出了一种轻量级U形网络CEIGM-UNet。该方法设计了协同特征增强层（CFEL）和调制式Inception分组Mamba层（MIGML）：前者在解码过程中强化并传递与分割任务相关的关键特征分布，后者通过通道级特征分配实现多尺度特征细化，同时保留主导性的长程信息传播路径。实验结果表明，CEIGM-UNet在Synapse数据集上取得85.61%的Dice相似系数和10.00 mm的95%豪斯多夫距离，在ACDC数据集上取得92.81%的Dice相似系数和1.05 mm的95%豪斯多夫距离，并在参数量和浮点运算量均低于多种竞争方法的情况下实现了更优的分割性能。此外，跨模态迁移与适配器式微调实验进一步验证了该方法在实际医疗影像分析场景中的部署潜力。"
    },
    {
      "id": "ICML2026CoFT2I",
      "title": "CoF-T2I: Video Models as Pure Visual Reasoners for Text-to-Image Generation",
      "authors": "Chengzhuo Tong, Mingkun Chang, Shenglong Zhang, Yuran Wang, Cheng Liang, Zhizheng Zhao, Ruichuan An, Bohan Zeng, Yang Shi, Yifan Dai, Ziming Zhao, Guanbin Li, Pengfei Wan, Yuanxing Zhang, Wentao Zhang",
      "year": 2026,
      "venue": "ICML",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T1",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "文生图",
        "视频生成模型"
      ],
      "link": "https://arxiv.org/abs/2601.10061",
      "abstract": "本文提出 CoF-T2I，将视频生成模型中的 Chain-of-Frame（CoF）推理能力 引入文本到图像生成任务，通过逐帧渐进式视觉细化，把中间帧作为显式推理过程，最终帧作为生成结果。 为构建这种可解释的生成流程，作者设计了 CoF-Evol-Instruct 数据集，用于刻画从语义到审美的连续生成轨迹。 同时，为了进一步提升生成质量并减少视频模型常见的运动伪影问题，方法中采用了对每一帧进行独立编码的策略。 实验结果表明，CoF-T2I 相比基础视频模型取得了显著提升，并在多个具有挑战性的基准测试中表现出较强竞争力，在 GenEval 上达到 0.86，在 Imagine-Bench 上达到 7.468。"
    },
    {
      "id": "ICSE2023GameRTS",
      "title": "GameRTS: A Regression Testing Framework for Video Games",
      "authors": "Jiongchi Yu#, Yuechen Wu#, Xiaofei Xie, Wei Le, Lei Ma, Yingfeng Chen, Yujing Hu, Fan Zhang",
      "year": 2023,
      "venue": "International Conference on Software Engineering",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言"
      ],
      "researchDirections": [
        "游戏回归测试",
        "回归测试"
      ],
      "link": "https://ieeexplore.ieee.org/document/10172905/",
      "abstract": "GameRTS 是一种面向视频游戏的软件回归测试框架，用于解决游戏开发中频繁更新、测试周期长等特点带来的测试效率问题。该方法首先通过实证研究分析游戏开发流程、缺陷特征及其上下文敏感性，在此基础上提出一种兼顾安全性与实用性的回归测试选择技术。具体而言，GameRTS 将游戏测试建模为状态转移图，并建立游戏状态/动作与多种游戏文件之间的依赖关系，通过变更影响分析识别受影响的测试路径，从而选择最小必要测试集合。实验结果表明，GameRTS 能显著减少测试开销，同时保持对回归缺陷的完整检测能力，并优于传统基于文件级的 RTS 方法，在减少测试规模的同时还能发现新的关键缺陷。"
    },
    {
      "id": "ICSEPOSTER2026AutoEmpirical",
      "title": "Towards Automatic Software Faults Analysis",
      "authors": "Jiongchi Yu#, Weipeng Jiang#, Xiaoyu Zhang*, Qiang Hu*, Xiaofei Xie, Chao Shen",
      "year": 2026,
      "venue": "International Conference on Software Engineering",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "人工智能"
      ],
      "researchDirections": [
        "软件故障分析",
        "软件缺陷实证研究"
      ],
      "link": "https://arxiv.org/abs/2510.04997",
      "abstract": "AutoEmpirical 是一种基于大语言模型的自动化软件故障实证研究框架，旨在解决传统故障分析过程中人工成本高、效率低的问题。该方法将实证研究流程划分为研究定义、数据准备和故障分析三个阶段，并通过多模型协作实现各阶段任务自动化。在具体实现中，大模型用于自动选择研究对象、筛选故障相关问题，并基于预定义分类体系对故障症状与根因进行标注与分析。实验结果表明，该框架可将原本需数周完成的分析任务缩短至约两小时，实现约20倍效率提升；但在细粒度分类任务中准确率仍有限，尤其在根因分析方面存在不足。总体而言，AutoEmpirical 展示了 LLM 在自动化软件工程研究中的潜力，同时也揭示了其在复杂推理与上下文理解方面的挑战。"
    },
    {
      "id": "ICWS2020SmartContractExecution",
      "title": "A Secure and Efficient Smart Contract Execution Scheme",
      "authors": "Zhaoxuan Li, Rui Zhang, Pengchao Li",
      "year": 2020,
      "venue": "IEEE International Conference on Web Services",
      "ccf": "B",
      "core": "A",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "网络与信息安全"
      ],
      "researchDirections": [
        "智能合约安全",
        "同态加密"
      ],
      "link": "https://doi.org/10.1007/978-3-030-59618-7_2",
      "abstract": "针对基于安全多方计算的智能合约执行过程中，攻击者可以执行与重构者相同过程以恢复共享秘密值、从而导致隐私泄露的问题，本文提出一种安全高效的智能合约执行方案。该方法改进了 DGHV 半同态加密算法，以减小公钥大小和密文长度并提升加密效率；在此基础上，进一步设计融合安全多方计算与同态加密的智能合约执行框架 SMPC-HE，在保证合约执行隐私性的同时确保计算结果的正确性，并提升执行公平性。理论分析与实验结果表明，该方案具有良好的安全性、较高的执行效率以及较低的空间开销。"
    },
    {
      "id": "ICWS2024Moirai",
      "title": "Moirai: Optimizing Quantum Serverless Function Orchestration via Device Allocation and Circuit Deployment",
      "authors": "Tingting Li, Ziming Zhao*",
      "year": 2024,
      "venue": "ICWS",
      "ccf": "B",
      "core": "B",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子函数编排",
        "量子线路部署",
        "无服务器计算"
      ],
      "link": "https://icws.conferences.computer.org/2024/",
      "abstract": "在快速发展的量子计算领域，云量子服务的出现为更广泛的用户群体打开了对这项尖端技术的访问。随着这些服务需求的增长，高效且及时地交付量子计算能力变得愈发关键。然而，当前在特定机器上执行量子任务的排队方法常常导致资源使用效率低下和等待时间延长。本文介绍了Moirai，一种量子无服务器功能编排框架，旨在缩短最大完成时间并提升设备利用率。利用量子电路的独特特性，Moirai引入了定制化的电路表示方案，结合了有向无环图（DAG）转换和图卷积网络（GCN）嵌入向量特征提取。Moirai的核心是强化学习的应用，它驱动一套用于设备分配和电路部署策略的决策流程。我们对95个主流量子算法电路、3∼7量子比特进行了广泛评估，利用10个IBM量子物理器件，采用三种芯片拓扑结构。结果表明，我们提出的框架显著提升了资源分配效率和整体性能，执行时间比基线方法显著缩短了30%以上。这凸显了Moirai作为优化量子云服务和释放量子计算技术潜力的实用解决方案的效果。"
    },
    {
      "id": "IJCAI2025QCDeploy",
      "title": "Empowering Quantum Serverless Circuit Deployment Optimization via Graph Contrastive Learning and Learning-to-Rank Co-designed Approaches",
      "authors": "Tingting Li, Ziming Zhao*, Jianwei Yin*",
      "year": 2025,
      "venue": "IJCAI",
      "ccf": "B",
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
        "量子线路部署",
        "量子线路学习与优化",
        "对比学习"
      ],
      "link": "https://ijcai-preprints.s3.us-west-1.amazonaws.com/2025/8845.pdf",
      "abstract": "QCDeploy 是一种面向量子云服务的量子线路部署优化框架，旨在为量子无服务器场景提供更优且更灵活的部署策略。该方法将量子线路表示为有向无环图，并结合图对比学习生成线路表示，再通过面向排序的学习架构输出一组按优先级排列的候选部署方案。与现有方法通常只给出单一启发式结果不同，QCDeploy 能够同时考虑用户需求，并提供多个有效策略供选择。实验结果表明，在多种量子算法线路和不同 IBM 量子设备上，QCDeploy 相比 IBMQ 默认部署方案显著降低了部署开销，并明显提升了线路执行成功率。"
    },
    {
      "id": "IJCAI2026FedCentra",
      "title": "Harmonizing Federated Heterogeneous Optimization via Adaptive Objective Rectification",
      "authors": "Jianrong Lu, Bangwei Li, Zhuoya Gu, Peng Fang, Ziming Zhao, Jianhai Chen",
      "year": 2026,
      "venue": "IJCAI",
      "ccf": "B",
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
        "联邦学习"
      ],
      "link": "",
      "abstract": "本文提出 FedCentra，一种面向数据异质性联邦优化的自适应目标校正方法。该方法通过解耦中心化目标，并利用动态泰勒级数展开，为每个客户端准确估计全局目标，从而使本地训练更接近理想的数据中心化训练。理论分析表明，其估计误差会随着训练推进收敛到零。大量真实数据集实验显示，FedCentra 在测试精度和通信效率上优于 SCAFFOLD、MimeLite 和 FedDyn 等先进方法，并且在低至 0.2% 客户端参与率的强异质环境中仍保持稳定优势。"
    },
    {
      "id": "INFOCOM2024Demeter",
      "title": "Demeter: Fine-grained Function Orchestration for Geo-distributed Serverless Analytics",
      "authors": "Xiaofei Yue, Song Yang*, Liehuang Zhu, Stojan Trajanovski, Xiaoming Fu",
      "year": 2024,
      "venue": "INFOCOM",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "无服务器计算",
        "云资源编排",
        "跨地域资源调度"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10621303",
      "abstract": "针对跨域服务器无感知数据分析中函数级资源调度复杂、SLO难以保证的问题，提出Demeter细粒度函数编排系统。通过分层GNN与多智能体强化学习实现函数级放置与资源分配协同优化，并设计拥塞控制机制。实验显示可降低23.3%–32.7%成本并减少27.4%以上SLO违约。"
    },
    {
      "id": "INFOCOM2024RIDS",
      "title": "RIDS: Towards Advanced IDS via RNN Model and Programmable Switches Co-Designed Approaches",
      "authors": "Ziming Zhao, Zhaoxuan Li, Zhuoxue Song, Fan Zhang, Binbin Chen",
      "year": 2024,
      "venue": "INFOCOM",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "入侵检测",
        "可编程交换机",
        "循环神经网络"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10621290",
      "abstract": "本文针对现有基于深度学习的入侵检测系统难以在网络内高效部署的问题，提出了一种面向可编程交换机协同设计的轻量级模型 RIDS。由于传统深度学习模型通常具有高度非线性和非凸性，其复杂结构不利于在数据平面中实现高性能推理。为此，RIDS 由两个核心组件构成：rLearner 负责设计具备网络内可部署性的 RNN 学习模型，rEnforcer 则实现模型在可编程交换机中的具体执行流水线。通过原型系统和真实测试床评估，结果表明 RIDS 能够在保持高检测精度的同时，实现对高速网络带宽的良好适配。实验进一步显示，RIDS 在实现约 99% F1 分数的同时，可支持每端口 100 Gbps 的吞吐，并仅引入纳秒级延迟，显著优于现有方案。"
    },
    {
      "id": "INFOCOM2025Fortuna",
      "title": "Fortuna: Towards Efficient Selection of High-Fidelity Link for Quantum Network in the Wild",
      "authors": "Tingting Li, Ziming Zhao, Jianwei Yin*",
      "year": 2025,
      "venue": "INFOCOM",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "量子链路选择"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11044624/",
      "abstract": "Fortuna 是一种面向量子网络的高保真链路选择算法，旨在解决现有方法依赖保真度分布假设、因而难以适应真实环境的问题。该方法在不预设保真度分布形式的前提下，将链路选择建模为多臂老虎机问题，并结合变异系数与 Thompson Sampling 设计了针对性的链路探索与选择策略。通过这种方式，Fortuna 能够更好地平衡探索与利用之间的关系，从而在噪声环境下更高效地找到高质量链路。实验结果表明，在多种生成分布和基于 10 台 IBMQ 设备提取的真实分布上，Fortuna 相比三种代表性方法都表现更优。特别是，该方法能够显著减少低质量链路选择次数，并明显降低链路保真度偏差。"
    },
    {
      "id": "INFOCOM2026Rocket",
      "title": "Rocket: Warming Serverless Inference via Hierarchical ML Artifact Pre-loading and Sharing",
      "authors": "Xiaofei Yue, Song Yang*, Fan Li, Youqi Li, Yu Wang",
      "year": 2026,
      "venue": "INFOCOM",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "无服务器计算",
        "冷启动优化"
      ],
      "link": "",
      "abstract": "针对服务器无感知AI推理冷启动中模型加载延迟与内存浪费问题，提出Rocket分层ML工件预加载与共享机制。基于双时间尺度预测与上下文老虎机实现动态预加载，并通过共享感知调度提升复用效率。实验显示降低约38%延迟并节省43.8%内存。"
    },
    {
      "id": "INS2026Portray",
      "title": "Portray learning: A novel learning paradigm for streaming emerging class detection",
      "authors": "Ziming Zhao, Zhaoxuan Li, Xiaofei Yue*, Tingting Li, Fan Zhang*",
      "year": 2026,
      "venue": "Information Sciences (INS)",
      "ccf": "B",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T2",
      "casZone": "2区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1"
      },
      "cieEdition": "2026",
      "issn": "0020-0255",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "数据库/数据挖掘/内容检索"
      ],
      "researchDirections": [
        "新类别发现",
        "持续学习"
      ],
      "link": "",
      "abstract": "该工作提出了一种面向流数据中新类别发现与增量更新的学习范式Portray Learning。其核心思想是为每个类别维护一个独立的“画像器”（如自编码器），将新类/已知类识别问题转化为多个彼此独立的异常检测任务。每个画像器只负责判断样本是否属于自身类别，因此不同类别之间相互独立，既支持并行处理，也便于在新类别出现时进行增量扩展。与此同时，方法引入极值理论自动确定各画像器的异常阈值，从而减少人工设定参数的需求。实验结果表明，在多个数据集和真实流场景中，Portray Learning 即使在先验知识有限的情况下也优于现有方法。"
    },
    {
      "id": "ISSTA2024BugsPods",
      "title": "Bugs in Pods: Understanding Bugs in Container Runtime Systems",
      "authors": "Jiongchi Yu, Xiaofei Xie, Cen Zhang, Sen Chen, Yuekang Li, Wenbo Shen",
      "year": 2024,
      "venue": "The ACM SIGSOFT International Symposium on Software Testing and Analysis",
      "ccf": "A",
      "core": "A",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言"
      ],
      "researchDirections": [
        "容器运行时",
        "软件缺陷实证研究"
      ],
      "link": "https://dl.acm.org/doi/10.1145/3650212.3680366",
      "abstract": "该论文针对容器运行时系统（CRS）这一云计算核心基础设施，开展了首个系统性的缺陷实证研究。作者从主流 CRS 项目中收集了 429 个真实缺陷，并通过人工分析构建了涵盖 16 类症状和 13 类根因的分类体系。在此基础上，论文进一步评估了单元测试、集成测试和模糊测试等主流方法对这些缺陷的检测能力。结果表明，大部分缺陷难以被现有测试方法发现，主要原因在于缺乏测试驱动、测试预言和有效测试用例。总体而言，该研究揭示了 CRS 缺陷的特征与检测挑战，为改进容器基础设施的测试与质量保障提供了重要参考。"
    },
    {
      "id": "JSAC2025FCPlane",
      "title": "Verify All Traffic: Towards Zero-Trust In-Network Intrusion Detection against Multipath Routing",
      "authors": "Ziming Zhao, Zhaoxuan Li, Xiaofei Xie, Zhipeng Liu, Tingting Li, Jiongchi Yu, Fan Zhang, Binbin Chen",
      "year": 2025,
      "venue": "IEEE Journal on Selected Areas in Communications (JSAC)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1",
        "TELECOMMUNICATIONS": "Q1"
      },
      "cieEdition": "2026",
      "issn": "0733-8716",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "网内计算",
        "入侵检测"
      ],
      "link": "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=49",
      "abstract": "FCPlane 是一种面向零信任入侵检测的转发与计算一体化数据平面框架，旨在解决多交换机部署和多路径路由环境下线速流量分析面临的实际挑战。与现有工作大多只在单一交换机节点上验证不同，FCPlane 进一步考虑了真实网络中广泛存在的多路径转发现象，以及由此带来的负载均衡与检测结果一致性问题。其核心思想是在 flowlet 粒度上协同设计数据转发与模型计算，并引入专门的马尔可夫链模型来支持高效调度与可靠推断。基于两个公开流量数据集、七种先进的网内流量分析模型和多种网络拓扑的实验结果表明，FCPlane 能够在复杂网络环境中实现更稳定有效的流量检测。总体来看，该工作为可编程交换机支持下的高性能零信任流量分析提供了一种更贴近真实部署场景的解决方案。"
    },
    {
      "id": "LANGMUIR2022Porous",
      "title": "Porous Photo-Fenton Catalysts Rapidly Triggered by Levodopa-Based Mussel-Inspired Coatings for Enhanced Dye Degradation and Sterilization",
      "authors": "Shangjin Yang, Zhiyuan Xu, Lingyun Zou, Jiongchi Yu, Jian Ji, Zhikang Xu",
      "year": 2022,
      "venue": "Langmuir",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI2",
      "caai": "N",
      "cie": "N",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "CHEMISTRY, MULTIDISCIPLINARY": "Q2",
        "CHEMISTRY, PHYSICAL": "Q2",
        "MATERIALS SCIENCE, MULTIDISCIPLINARY": "Q2"
      },
      "issn": "0743-7463",
      "casCategory": "化学",
      "xrCategory": "化学",
      "fields": [
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "光催化材料"
      ],
      "link": "https://pubs.acs.org/doi/10.1021/acs.langmuir.2c00999",
      "abstract": "针对传统光-Fenton催化剂存在活性位点固定困难、制备周期长以及光催化效率受限等问题，作者提出了一种基于左旋多巴-聚乙烯亚胺仿贻贝涂层的快速构建策略，用于在多孔基底上原位生长纳米棒催化剂。该涂层通过儿茶酚和羧基与Fe离子的强配位作用，不仅实现了催化剂的高效固定，还将矿化时间从传统的24-48小时显著缩短至约2小时，同时改善了催化剂的能带结构，提升了光吸收与电子传输效率。实验结果表明，优化条件下材料在30分钟内对亚甲基蓝的降解率可达99%，并能高效降解多种染料体系；同时在20分钟光照下对大肠杆菌和金黄色葡萄球菌的灭活率分别达到93%和94%。此外，该催化剂具有良好的循环稳定性，多次使用后仍保持90%以上的降解效率。"
    },
    {
      "id": "MICCAI2025NovelTwoStageApproach3DDental",
      "title": "A Novel Two-Stage Approach for 3D Dental Tooth  Instance Segmentation",
      "authors": "Yuhan Chen, Chunshi Wang, Bin Zhao*",
      "year": 2025,
      "venue": "MICCAI",
      "ccf": "B",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T2",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "医学图像分割",
        "口腔医学影像",
        "半监督学习"
      ],
      "link": "https://link.springer.com/chapter/10.1007/978-3-031-88977-6_18",
      "abstract": "牙齿CBCT实例分割是推动数字化牙科保健系统的基础步骤，其中牙齿分割的精度在准确的医学诊断中发挥着关键作用。传统神经网络在准确定位和分类3D牙科图像中的牙齿方面面临着重大挑战。这在CBCT扫描中存在复杂解剖结构的情况下尤为棘手。此外，从这些扫描中手动识别和标注每颗牙齿对医疗专业人员来说是一项非常耗时且繁重的任务。为了解决这些问题，在本文，我们提出了两阶段进行牙齿实例分割的半监督方法,并进行了创新性的数据预处理，我们的网络在\"MICCAI STS 2024 Challenge Task 2\"验证集当中取得了排名第四的优异成绩，并且性能超出其他主流的半监督网络。"
    },
    {
      "id": "MM2024Minerva",
      "title": "Minerva: Enhancing Quantum Network Performance for High-Fidelity Multimedia Transmission",
      "authors": "Tingting Li, Ziming Zhao, Jianwei Yin*",
      "year": 2024,
      "venue": "ACM Multimedia (MM)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "计算机图形学与多媒体",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "量子多媒体传输"
      ],
      "link": "https://2024.acmmm.org/",
      "abstract": "本文面向量子网络中多任务、多数据包场景下的高保真链路分配问题展开研究。现有工作大多只关注单个数据包的高保真链路选择，忽视了多数据包传输中的链路分配与调度需求，从而限制了量子网络在实际多媒体应用中的可扩展性。为此，本文提出了一个新的框架 Minerva，通过中值淘汰方法估计链路保真度，并结合传输策略为多个任务选择高保真链路。与此同时，针对多媒体分块传输场景，本文进一步引入调度策略，在综合考虑链路保真度与网络整体利用率的基础上，最大化分块传输的累计收益。实验结果表明，相比随机方法和均匀分布方法，Minerva 在减少跳数和执行时间的同时，能够显著提升平均保真度，展现出良好的性能优势与应用潜力。"
    },
    {
      "id": "MM2025StealthyAE",
      "title": "Stealthy-AE: Generating Stealthy Adversarial Examples through Online Social Networks",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li*, Fan Zhang*",
      "year": 2025,
      "venue": "ACM Multimedia (MM)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "计算机图形学与多媒体",
        "网络与信息安全"
      ],
      "researchDirections": [
        "对抗样本生成"
      ],
      "link": "https://dl.acm.org/doi/abs/10.1145/3746027.3755240",
      "abstract": "该工作提出了“隐蔽对抗样本”这一新概念，即样本在通过在线社交网络传播前表现为正常图像，但在经过平台的压缩、格式转换等处理后会激活其对抗性。围绕这一现象，作者设计了一套隐蔽对抗样本生成框架，通过质量因子计算、结合差分 JPEG 层的扩散模型来模拟社交平台传输过程，并利用拉格朗日乘子方法对生成过程进行优化。与传统对抗样本不同，这类方法能够更贴近真实网络传播场景中的攻击方式，因此具有更强的隐蔽性和现实威胁。实验结果表明，该方法在多个社交平台和多种目标模型上均优于七种现有先进对抗样本生成技术。进一步的抗检测评估和不同攻击设置下的扩展实验也验证了该方案的可扩展性与有效性。"
    },
    {
      "id": "MM2026QNav",
      "title": "Quantum-Classical Hybrid Route Planning for Multi-Goal Embodied Navigation",
      "authors": "Tingting Li, Ziming Zhao*, Xiaofei Yue, Jiongchi Yu, Zhaoxuan Li, Jianwei Yin*",
      "year": 2026,
      "venue": "ACM Multimedia (MM)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "计算机图形学与多媒体"
      ],
      "researchDirections": [
        "量子具身智能",
        "具身导航"
      ],
      "link": "",
      "abstract": "这篇论文提出了 Q-Nav，一种面向多目标具身导航的量子—经典混合路径规划框架。该方法将导航任务分为高层全局规划与低层控制。前者通过二次无约束二进制优化（QUBO）确定目标访问顺序和中间路径点，后者利用强化学习完成局部导航与避障。实验在 Q-Nav、MultiON 和 GOAT-Bench 等基准上进行，结果显示其成功率最高可提升 7.5%，规划成本可降低约 30%-40%。研究表明，量子辅助组合优化有望成为长时程、多目标具身导航中的有效高层规划手段。"
    },
    {
      "id": "MobiCom2024QLSel",
      "title": "QLSel: Demonstrating Efficient High-Fidelity Link Selection for Quantum Networks in the Wild",
      "authors": "Tingting Li, Ziming Zhao, Jianwei Yin*",
      "year": 2024,
      "venue": "MobiCom Demo",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "量子链路选择"
      ],
      "link": "https://dl.acm.org/doi/abs/10.1145/3636534.3698853",
      "abstract": "本文面向 NISQ 时代量子网络中高保真链路选择这一关键问题展开研究。由于量子噪声的普遍存在，量子链路保真度较低且波动明显，使得安全通信与高质量数据传输面临挑战。为此，本文提出了一种无需预先假设保真度分布的高效链路选择算法 QLSel，并将问题建模为多臂赌博机问题，以应对探索与利用之间的权衡。具体而言，QLSel 结合变异系数与 Thompson Sampling，设计了定制化的链路探索策略和链路选择概率机制。大量实验结果表明，QLSel 在性能上显著优于现有代表性方法。"
    },
    {
      "id": "MobiCom2026QASISAC",
      "title": "QAS-ISAC: Quantum-Assisted Secure ISAC with Encrypted Inference",
      "authors": "Ziming Zhao, Tingting Li*, Zhaoxuan Li, Xiaofei Yue, Jianwei Yin*",
      "year": 2026,
      "venue": "MobiCom WiP",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "量子感知与通信",
        "后量子加密",
        "隐私保护推理"
      ],
      "link": "",
      "abstract": "本文提出了一种量子辅助安全融合感知与通信（QAS-ISAC）框架，旨在解决集成感知与通信系统中通信数据、感知信息以及人工智能推理过程面临的窃听和篡改风险。该方法将量子纠缠辅助安全标记技术与后量子加密（LWE）推理保护机制相结合，实现对无线信号传输和AI推理过程的联合安全防护。实验结果表明，QAS-ISAC能够有效提升量子攻击场景下的检测能力和推理安全性，同时保持较低的计算开销。该研究为未来6G网络中兼顾高效感知、通信与量子安全防护的智能无线系统提供了一种新的解决方案。"
    },
    {
      "id": "NatCommun2024CreatingAndControllingGlobalGHZEntanglement",
      "title": "Creating and controlling global Greenberger-Horne-Zeilinger entanglement on quantum processors",
      "authors": "Zehang Bao, Shibo Xu, Zixuan Song, Ke Wang, Liang Xiang, Zitian Zhu, Jiachen Chen, Feitong Jin, Xuhao Zhu, Yu Gao, Yaozu Wu, Chuanyu Zhang, Ning Wang, Yiren Zou, Ziqi Tan, Aosai Zhang, Zhengyi Cui, Fanhao Shen, Jiarun Zhong, Tingting Li, Jinfeng Deng, Xu Zhang, Hang Dong, Pengfei Zhang, Yang-Ren Liu, Liangtian Zhao, Jie Hao, Hekang Li, Zhen Wang, Chao Song, Qiujiang Guo, Biao Huang, H. Wang",
      "year": 2024,
      "venue": "Nature Communications",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "MULTIDISCIPLINARY SCIENCES": "Q1"
      },
      "issn": "2041-1723",
      "casCategory": "综合性期刊",
      "xrCategory": "综合性期刊",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子态制备",
        "量子多体物理"
      ],
      "link": "https://www.nature.com/articles/s41467-024-53140-5",
      "doi": "https://doi.org/10.1038/s41467-024-53140-5",
      "abstract": "该工作提出了一套面向大规模 GHZ 纠缠态的创建、保护与操控策略，并在高保真数字量子电路支持下完成系列实验。作者在超导量子处理器上成功制备了最多 60 比特的真多体 GHZ 态，并将其嵌入特制的 cat scar 离散时间晶体本征态中，以延长其寿命并实现可控操纵。结果为大规模脆弱纠缠态的稳定操作提供了新路径，也凸显了超导处理器在研究非平衡量子物态方面的潜力。"
    },
    {
      "id": "NatCommun2024EmergenceOfSteadyQuantumTransport",
      "title": "Emergence of steady quantum transport in a superconducting processor",
      "authors": "Pengfei Zhang, Yu Gao, Xiansong Xu, Ning Wang, Hang Dong, Chu Guo, Jinfeng Deng, Xu Zhang, Jiachen Chen, Shibo Xu, Ke Wang, Yaozu Wu, Chuanyu Zhang, Feitong Jin, Xuhao Zhu, Aosai Zhang, Yiren Zou, Ziqi Tan, Zhengyi Cui, Zitian Zhu, Fanhao Shen, Tingting Li, Jiarun Zhong, Zehang Bao, Liangtian Zhao, Jie Hao, Hekang Li, Zhen Wang, Chao Song, Qiujiang Guo, H. Wang, Dario Poletti",
      "year": 2024,
      "venue": "Nature Communications",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "MULTIDISCIPLINARY SCIENCES": "Q1"
      },
      "issn": "2041-1723",
      "casCategory": "综合性期刊",
      "xrCategory": "综合性期刊",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子输运",
        "超导量子处理器"
      ],
      "link": "https://www.nature.com/articles/s41467-024-54332-9",
      "doi": "https://doi.org/10.1038/s41467-024-54332-9",
      "abstract": "该工作在超导量子处理器上通过量子比特梯形结构模拟热浴，实验演示了非平衡稳态量子输运的形成过程。作者观测到粒子流对热浴初始化细节并不敏感，且其时间涨落会随热浴规模增大而迅速减小，呈现出类似热力学极限下的稳态行为。结合单站点分辨控制与测量，研究进一步展示了通过调节热浴填充与谱性质来调控稳态流的能力。"
    },
    {
      "id": "NatCommun2024LongLivedTopologicalTimeCrystallineOrder",
      "title": "Long-lived topological time-crystalline order on a quantum processor",
      "authors": "Liang Xiang, Wenjie Jiang, Zehang Bao, Zixuan Song, Shibo Xu, Ke Wang, Jiachen Chen, Feitong Jin, Xuhao Zhu, Zitian Zhu, Fanhao Shen, Ning Wang, Chuanyu Zhang, Yaozu Wu, Yiren Zou, Jiarun Zhong, Zhengyi Cui, Aosai Zhang, Ziqi Tan, Tingting Li, Yu Gao, Jinfeng Deng, Xu Zhang, Hang Dong, Pengfei Zhang, Si Jiang, Weikang Li, Zhide Lu, Zheng-Zhi Sun, Hekang Li, Zhen Wang, Chao Song, Qiujiang Guo, Fangli Liu, Zhe-Xuan Gong, Alexey V. Gorshkov, Norman Y. Yao, Thomas Iadecola, Francisco Machado, H. Wang, Dong-Ling Deng",
      "year": 2024,
      "venue": "Nature Communications",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "MULTIDISCIPLINARY SCIENCES": "Q1"
      },
      "issn": "2041-1723",
      "casCategory": "综合性期刊",
      "xrCategory": "综合性期刊",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子多体物理",
        "量子模拟"
      ],
      "link": "https://www.nature.com/articles/s41467-024-53077-9",
      "doi": "https://doi.org/10.1038/s41467-024-53077-9",
      "abstract": "该工作在方格排布的可编程超导量子处理器上，通过周期驱动表面码哈密顿量，观测到预热拓扑有序时间晶体的关键信号。实验中，离散时间平移对称性破缺并不体现在局域量上，而是反映在非局域逻辑算符的次谐响应之中；同时，作者还结合拓扑纠缠熵测量验证了其背后的拓扑有序。结果展示了利用噪声中等规模量子处理器探索非平衡拓扑物态的可行性。"
    },
    {
      "id": "NatCommun2025DemonstratingQuantumErrorMitigation",
      "title": "Demonstrating quantum error mitigation on logical qubits",
      "authors": "Aosai Zhang, Haipeng Xie, Yu Gao, Jia-Nan Yang, Zehang Bao, Zitian Zhu, Jiachen Chen, Ning Wang, Chuanyu Zhang, Jiarun Zhong, Shibo Xu, Ke Wang, Yaozu Wu, Feitong Jin, Xuhao Zhu, Yiren Zou, Ziqi Tan, Zhengyi Cui, Fanhao Shen, Tingting Li, Yihang Han, Yiyang He, Gongyu Liu, Jiayuan Shen, Han Wang, Yanzhe Wang, Hang Dong, Jinfeng Deng, Hekang Li, Zhen Wang, Chao Song, Qiujiang Guo, Pengfei Zhang, Ying Li, H. Wang",
      "year": 2025,
      "venue": "Nature Communications",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "MULTIDISCIPLINARY SCIENCES": "Q1"
      },
      "issn": "2041-1723",
      "casCategory": "综合性期刊",
      "xrCategory": "综合性期刊",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子误差缓解"
      ],
      "link": "https://www.nature.com/articles/s41467-025-67768-4",
      "doi": "https://doi.org/10.1038/s41467-025-67768-4",
      "abstract": "该工作将零噪声外推这一实用量子误差缓解技术应用到超导处理器上的量子纠错电路中，用于降低逻辑层错误。通过人为放大物理量子比特上的噪声并建立输出结果与噪声强度之间的多项式关系，作者实现了对逻辑误差的有效外推抑制。实验表明，该方法在重复码和表面码等多种容错电路中都能稳定降低逻辑错误，并在多轮纠错场景下依然保持效果。"
    },
    {
      "id": "NatCommun2025ObservationOfMinimalAndMaximalSpeedLimits",
      "title": "Observation of minimal and maximal speed limits for few and many-body states",
      "authors": "Zitian Zhu, Lei Gao, Zehang Bao, Liang Xiang, Zixuan Song, Shibo Xu, Ke Wang, Jiachen Chen, Feitong Jin, Xuhao Zhu, Yu Gao, Yaozu Wu, Chuanyu Zhang, Ning Wang, Yiren Zou, Ziqi Tan, Aosai Zhang, Zhengyi Cui, Fanhao Shen, Jiarun Zhong, Tingting Li, Jinfeng Deng, Xu Zhang, Hang Dong, Pengfei Zhang, Zhen Wang, Chao Song, Chen Cheng, Qiujiang Guo, Hekang Li, H. Wang, Hai-Qing Lin, Rubem Mondaini",
      "year": 2025,
      "venue": "Nature Communications",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "MULTIDISCIPLINARY SCIENCES": "Q1"
      },
      "issn": "2041-1723",
      "casCategory": "综合性期刊",
      "xrCategory": "综合性期刊",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子多体物理",
        "超导量子处理器"
      ],
      "link": "https://www.nature.com/articles/s41467-025-56451-3",
      "doi": "https://doi.org/10.1038/s41467-025-56451-3",
      "abstract": "该工作基于可编程超导量子处理器，对单体和多体量子系统的演化过程进行了系统实验研究，用于检验量子态变化速度的基本极限。作者不仅验证了已知的最大量子速度极限，还通过调节哈密顿量参数，观测到不同界之间的交叉行为以及较少被实验验证的最小速度极限。结果为理解量子态演化约束及其在更复杂开放系统中的推广提供了实验基础。"
    },
    {
      "id": "NatPhys2026LowOverheadQuantumErrorCorrectionCodes",
      "title": "Demonstration of low-overhead quantum error correction codes",
      "authors": "Ke Wang, Zhide Lu, Chuanyu Zhang, Gongyu Liu, Jiachen Chen, Yanzhe Wang, Yaozu Wu, Shibo Xu, Xuhao Zhu, Feitong Jin, Yu Gao, Ziqi Tan, Zhengyi Cui, Ning Wang, Yiren Zou, Aosai Zhang, Tingting Li, Fanhao Shen, Jiarun Zhong, Zehang Bao, Zitian Zhu, Yihang Han, Yiyang He, Jiayuan Shen, Han Wang, Jia-Nan Yang, Zixuan Song, Jinfeng Deng, Hang Dong, Zheng-Zhi Sun, Weikang Li, Qi Ye, Si Jiang, Yixuan Ma, Pei-Xin Shen, Pengfei Zhang, Hekang Li, Qiujiang Guo, Zhen Wang, Chao Song, H. Wang, Dong-Ling Deng",
      "year": 2026,
      "venue": "Nature Physics",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "PHYSICS, MULTIDISCIPLINARY": "Q1"
      },
      "issn": "1745-2473",
      "casCategory": "物理与天体物理",
      "xrCategory": "物理与天体物理",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子纠错"
      ],
      "link": "https://www.nature.com/articles/s41567-025-03157-4",
      "doi": "https://doi.org/10.1038/s41567-025-03157-4",
      "abstract": "该工作在 32 比特超导量子处理器上实验演示了两类低开销量子低密度奇偶校验纠错码，包括距离为 4 的双变量自行车码和距离为 3 的穿孔双变量自行车码。作者利用带有重叠长程耦合器的二维架构，实现了所有非局域权重 6 稳定子的同步测量，并报告了对应逻辑比特每周期的逻辑错误率。结果表明，长程耦合超导处理器上实施低开销量子纠错是可行的，为可扩展容错量子计算提供了实验依据。"
    },
    {
      "id": "Nature2025TopologicalPrethermalStrongZeroModes",
      "title": "Topological prethermal strong zero modes on superconducting processors",
      "authors": "Feitong Jin, Si Jiang, Xuhao Zhu, Zehang Bao, Fanhao Shen, Ke Wang, Zitian Zhu, Shibo Xu, Zixuan Song, Jiachen Chen, Ziqi Tan, Yaozu Wu, Chuanyu Zhang, Yu Gao, Ning Wang, Yiren Zou, Aosai Zhang, Tingting Li, Jiarun Zhong, Zhengyi Cui, Yihang Han, Yiyang He, Han Wang, Jia-Nan Yang, Yanzhe Wang, Jiayuan Shen, Gongyu Liu, Jinfeng Deng, Hang Dong, Pengfei Zhang, Weikang Li, Dong Yuan, Zhide Lu, Zheng-Zhi Sun, Hekang Li, Junxiang Zhang, Chao Song, Zhen Wang, Qiujiang Guo, Francisco Machado, Jack Kemp, Thomas Iadecola, Norman Y. Yao, H. Wang, Dong-Ling Deng",
      "year": 2025,
      "venue": "Nature",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "MULTIDISCIPLINARY SCIENCES": "Q1"
      },
      "issn": "0028-0836",
      "casCategory": "综合性期刊",
      "xrCategory": "综合性期刊",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "超导量子处理器",
        "量子多体物理"
      ],
      "link": "https://www.nature.com/articles/s41586-025-09476-z",
      "doi": "https://doi.org/10.1038/s41586-025-09476-z",
      "abstract": "该工作在 100 比特可编程超导量子处理器上，通过数字量子模拟一维无序自由稳定子哈密顿量，观测到由预热区间涌现对称性保护的拓扑边界模。实验表明，这类拓扑零模能够在有限温度和无无序条件下保持长寿命，并可通过稳定子强度二聚化进一步抑制其与体激发的耦合。作者还利用这些边界模编码逻辑量子比特并制备逻辑 Bell 态，展示了其作为稳健边界量子存储单元的潜力。"
    },
    {
      "id": "NDSS2026Chimera",
      "title": "Chimera: Harnessing Multi-Agent LLMs for Automatic Insider Threat Simulation",
      "authors": "Jiongchi Yu, Xiaofei Xie, Qiang Hu*, Yuhan Ma, Ziming Zhao*",
      "year": 2026,
      "venue": "NDSS",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "多智能体协作",
        "大模型智能体",
        "内部威胁分析"
      ],
      "link": "https://www.ndss-symposium.org/ndss-paper/chimera-harnessing-multi-agent-llms-for-automatic-insider-threat-simulation/",
      "abstract": "Chimera 是一种基于大语言模型的多智能体框架，旨在解决内部威胁检测中高质量、真实训练数据匮乏的问题。它将不同智能体建模为具有细粒度角色的企业员工，通过会议、双人互动和自主日程安排来模拟真实组织环境中的正常与恶意行为。基于从真实事件中抽象出的 15 类内部攻击，作者在三种典型的高敏感组织场景中构建了新的日志数据集 ChimeraLog。实验与人工评估表明，ChimeraLog 在多样性和真实性方面表现较好，而且相较现有数据集更具挑战性。进一步结果显示，在 ChimeraLog 上训练的内部威胁检测模型具有较强的泛化能力，说明基于大模型的多智能体仿真在推动该领域研究方面具有实际价值。",
      "imageUrl": "figures/NDSS2026Chimera.png"
    },
    {
      "id": "NEURIPS2026FLECAR",
      "title": "Dispatchable Coordination Envelopes for Embodied Collaboration Under Sequential Uncertainty",
      "authors": "Yuchen Wang, Fanqi Kong, Ke Shi, Zhipeng Liu, Xiaofei Yue, Zhaoxuan Li, Tingting Li, Ziming Zhao*",
      "year": 2026,
      "venue": "NeurIPS",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "具身协作",
        "多智能体协作"
      ],
      "link": "N/A",
      "abstract": "本文提出 FLECAR，用于提升多智能体协作在突发延误、资源冲突和任务变化下的执行能力。该方法通过灵活包络合成保留任务的可执行时间窗口和协调约束，并在事件发生后利用局部修复维持后续执行。在生成的协调任务上，相较传统点调度修复，FLECAR 将事件后可行率从 0.388 提高到 0.840，将终局成功率从 0.580 提高到 0.840，并将归一化修复负担从 0.536 降至 0.296。结果表明，执行过程中保留时间灵活性和协调选择，有助于系统更稳健地应对连续不确定性。"
    },
    {
      "id": "NEURIPS2026QCoMove",
      "title": "Q-CoMove: Differentiable Quantum Circuit Priors for Coordinated Motion in Multi-Component Embodied Systems",
      "authors": "Ke Shi, Fanqi Kong, Yuchen Wang, Zhipeng Liu, Tingting Li, Ziming Zhao",
      "year": 2026,
      "venue": "NeurIPS",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "量子具身智能",
        "具身动力学建模"
      ],
      "link": "https://openreview.net/forum?id=KQmzoa2vU6",
      "pdf": "https://openreview.net/pdf?id=KQmzoa2vU6",
      "abstract": "多组件具身机器人需要在共享的空间与时间约束下协调底座、机械臂、相机、夹爪及局部环境。Q-CoMove 将其建模为耦合动力系统，使用在经典硬件上运行的可微分量子线路式先验表征组件间依赖，并将测量得到的协调信息融入物理残差动力学模型和联合动作生成器。论文在模拟环境中与参数量匹配的 Transformer、图神经网络及联合模型预测控制等基线比较，并进行了消融与鲁棒性测试。结果显示，该方法在有限推理开销下改善协调指标；现有证据仅来自模拟环境，尚未与结构匹配的经典协调瓶颈进行直接对比。"
    },
    {
      "id": "NEURIPS2026QResidualPhysics",
      "title": "Q-Residual Physics: Hamiltonian-Structured Quantum Residual Learning for Embodied Dynamics",
      "authors": "Fanqi Kong, Ke Shi, Yuchen Wang, Zhipeng Liu, Xiaofei Yue, Zhaoxuan Li, Tingting Li, Ziming Zhao*",
      "year": 2026,
      "venue": "NeurIPS",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "量子具身智能",
        "具身动力学建模",
        "AI for Science"
      ],
      "link": "",
      "abstract": "具身智能体在接触密集环境中需要建模摩擦不确定性、接触不连续、柔顺性、执行器缺陷、感知噪声及质量或惯量失配等因素。现有残差动力学方法通常用无约束神经网络修正名义物理预测，在未见接触状态、物理参数变化、长时域预测及少样本适应中泛化不足。本文提出 Q-Residual Physics，一种面向具身动力学的哈密顿量结构化量子残差学习框架。该方法以量子比特表示接触冲量、摩擦、滑移、柔顺性、阻尼、感知误差及质量或惯量失配等可解释物理模式，由物理交互图构建哈密顿量残差结构，并通过 Trotter 化参数化量子线路建模模式激活、物理耦合、不确定切换、动态模式交换和高阶交互，最终将量子测量解码为对名义物理预测的修正。在 OmniPush、ManiSkill2、robomimic、D4RL 和 Physion 等基准上，论文报告长时域预测误差降低 23.8%、接触转换预测提升 16.4%、分布外参数误差降低 21.7%，少样本适应提升 28.5%。"
    },
    {
      "id": "NeurIPS2026RSymX",
      "title": "Reinforcement Learning-Guided Symbolic Execution for Efficient and Exploitable Smart Contract Analysis",
      "authors": "Zhaoxuan Li, Ziming Zhao, Siqi Lu, Rui Zhang, Wenhao Li, Xiaofei Yue, Fan Zhang",
      "year": 2026,
      "venue": "NeurIPS",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": false,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T1",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能",
        "网络与信息安全"
      ],
      "researchDirections": [
        "符号执行",
        "强化学习",
        "智能合约安全"
      ],
      "link": "https://github.com/ContractAudit/Code",
      "abstract": "以太坊智能合约频繁发生安全事件，现有基于符号执行和模糊测试的漏洞检测方法受到跨合约调用、循环分支以及多交易协同等复杂合约行为引发的状态空间爆炸问题影响，难以在有限分析预算内兼顾代码覆盖率、漏洞发现效率以及可利用攻击调用序列的生成。为解决这一问题，本文提出RSymX，一种基于强化学习动态策略引导的智能合约符号执行框架。RSymX建立在SymX基础之上，设计了由时间归一化代码覆盖奖励和漏洞严重程度加权奖励组成的混合奖励机制，并利用3DQN模型学习符号状态的动态调度策略，从而优先探索具有较高覆盖收益和漏洞发现潜力的状态，有效缓解符号执行中的状态空间爆炸问题。实验结果表明，RSymX在Dataset1上取得92.39%的Overlap Score和96.06%的F1，在Dataset2上取得99.21%的准确率和84.87%的F1；相比基础系统SymX，其平均分析时间由68.4秒降低至30.7秒，状态探索效率通常提升2至4倍，部分漏洞场景最高可达到10倍加速。同时，RSymX能够检测出多种现有主流方法漏报的真实世界智能合约漏洞，表明强化学习引导的动态状态调度能够有效提升智能合约符号执行的漏洞检测效果和分析效率。"
    },
    {
      "id": "NeurIPS2026SpectralKV",
      "title": "SpectralKV: Redundancy-Aware KV Cache Compression via Spectral Coreset Selection",
      "authors": "Fangming Zhao#, Xiaofei Yue#, Fulun Ye, Yu Peng, Tingting Li, Junyu Chen, Ziming Zhao*",
      "year": 2026,
      "venue": "NeurIPS",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "人工智能"
      ],
      "researchDirections": [
        "KV缓存压缩"
      ],
      "link": "",
      "abstract": "大语言模型的长上下文推理受到键值（KV）缓存的限制：缓存大小随输入长度线性增长，且每个解码步骤都需要读取缓存。现有压缩方法大多独立评估每个缓存词元，保留得分最高的词元并删除其余词元。本文从注意力输出的角度重新审视这一做法，证明当被移除词元可以合并到保留词元时，输出误差可按被移除词元精确分解；如果某个保留词元的注意力与被移除词元成比例，它就能恢复后者的贡献，因此保留一个词元的收益取决于其他保留词元是否已能代表它。基于这一分析，本文提出无需训练的 SpectralKV，将提示词的 KV 缓存压缩为加权核心集。该方法利用观测查询的协方差谱和输出投影构建键值空间，寻找候选代表词元并评估其对各词元贡献的恢复程度，随后跨注意力头联合选择代表词元，以最大化重要性加权覆盖，并将剩余词元合并到代表词元中，同时保持其注意力质量。在 Llama-3.1-8B-Instruct 和 Qwen3-4B 上，基于 LongBench 与 RULER 共 29 个数据集的实验表明，在分别保留 5% 和 10% 提示词缓存的设置下，SpectralKV 保持了完整缓存性能的 98.1%，并比六种近期淘汰方法中最强的基线平均高出 3.2 个百分点。"
    },
    {
      "id": "NPJQI2025QuantumEnsembleLearning",
      "title": "Quantum ensemble learning with a programmable superconducting processor",
      "authors": "Jiachen Chen, Yaozu Wu, Zhen Yang, Shibo Xu, Xuan Ye, Daili Li, Ke Wang, Chuanyu Zhang, Feitong Jin, Xuhao Zhu, Yu Gao, Ziqi Tan, Zhengyi Cui, Aosai Zhang, Ning Wang, Yiren Zou, Tingting Li, Fanhao Shen, Jiarun Zhong, Zehang Bao, Zitian Zhu, Zixuan Song, Jinfeng Deng, Hang Dong, Pengfei Zhang, Wei Zhang, Hekang Li, Qiujiang Guo, Zhen Wang, Ying Li, Xiaoting Wang, Chao Song, H. Wang",
      "year": 2025,
      "venue": "npj Quantum Information",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "PHYSICS, APPLIED": "Q1",
        "PHYSICS, ATOMIC, MOLECULAR & CHEMICAL": "Q1",
        "PHYSICS, CONDENSED MATTER": "Q1",
        "QUANTUM SCIENCE & TECHNOLOGY": "Q1"
      },
      "issn": "2056-6387",
      "casCategory": "物理与天体物理",
      "xrCategory": "物理与天体物理",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子集成学习",
        "超导量子处理器"
      ],
      "link": "https://www.nature.com/articles/s41534-025-01037-6",
      "doi": "https://doi.org/10.1038/s41534-025-01037-6",
      "abstract": "该工作提出了 AdaBoost.Q，一种面向量子分类器的集成学习方法，通过在自适应训练与组合过程中重新分配注意力来提升量子模型的学习能力。作者在可编程超导量子处理器上验证了该方法对量子神经网络和量子卷积网络等多种模型的增强效果，在多类分类和量子特征识别任务上均取得明显性能提升。研究为推动量子机器学习从噪声设备走向实际应用提供了基础工具。"
    },
    {
      "id": "NPJQI2026QuantumContinualLearning",
      "title": "Experimental demonstration of quantum continual learning with superconducting qubits",
      "authors": "Chuanyu Zhang, Zhide Lu, Liangtian Zhao, Shibo Xu, Weikang Li, Ke Wang, Jiachen Chen, Yaozu Wu, Feitong Jin, Xuhao Zhu, Yu Gao, Ziqi Tan, Zhengyi Cui, Aosai Zhang, Ning Wang, Yiren Zou, Tingting Li, Fanhao Shen, Jiarun Zhong, Zehang Bao, Zitian Zhu, Zixuan Song, Jinfeng Deng, Hang Dong, Pengfei Zhang, Wenjie Jiang, Zheng-Zhi Sun, Pei-Xin Shen, Hekang Li, Qiujiang Guo, Zhen Wang, Jie Hao, H. Wang, Dong-Ling Deng, Chao Song",
      "year": 2026,
      "venue": "npj Quantum Information",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NCS_SUB",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "PHYSICS, APPLIED": "Q1",
        "PHYSICS, ATOMIC, MOLECULAR & CHEMICAL": "Q1",
        "PHYSICS, CONDENSED MATTER": "Q1",
        "QUANTUM SCIENCE & TECHNOLOGY": "Q1"
      },
      "issn": "2056-6387",
      "casCategory": "物理与天体物理",
      "xrCategory": "物理与天体物理",
      "fields": [
        "交叉/综合/新兴",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子持续学习",
        "超导量子处理器"
      ],
      "link": "https://www.nature.com/articles/s41534-025-01174-y",
      "doi": "https://doi.org/10.1038/s41534-025-01174-y",
      "abstract": "该工作在超导量子处理器上实验演示了量子持续学习，并系统展示了量子分类器在顺序任务训练中的灾难性遗忘现象。为缓解这一问题，作者引入弹性权重巩固策略，使模型在连续三项任务训练后仍能保留先前知识，并取得超过 92.3% 的平均准确率。研究结果表明，量子学习系统可以通过合适机制获得面向连续任务的适应能力，为量子机器学习的长期部署提供了可行路径。"
    },
    {
      "id": "NSDI2027ETP",
      "title": "ETP: An Entanglement Transport Protocol for Deadline- and Reliability-Aware Quantum Networks",
      "authors": "Ziming Zhao, Junyu Chen, Yu Peng, Fanqi Kong, Yuhan Chen, Xiaofei Yue, Zhaoxuan Li, Jiongchi Yu, Tingting Li, Jianwei Yin",
      "year": 2027,
      "venue": "NSDI",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "量子纠缠传输"
      ],
      "link": "",
      "abstract": "本文提出了一种面向量子网络的纠缠传输协议 ETP，旨在为应用提供统一的端到端纠缠服务抽象，使应用能够根据纠缠对数量、保真度、时延和可靠性等需求声明服务契约，而无需关心底层网络的具体实现。ETP 通过准入控制、多路径纠缠生成、时限感知调度、自适应纠缠纯化与重试等机制，实现对纠缠资源的高效管理与分配。与此同时，本文提出纠缠有效吞吐量（Entanglement Goodput）指标，仅统计满足保真度要求且在截止时间内成功交付的纠缠对，并兼顾不同业务流之间的公平性。实验结果表明，ETP 能够提升有效纠缠吞吐量、降低时限违约率，并在网络竞争与动态变化环境下保持较好的公平性。"
    },
    {
      "id": "QCNC2025QuFM",
      "title": "QuFM: Towards Efficient Quantum Link Fidelity Measurements in Quantum Networks",
      "authors": "Ziming Zhao, Tingting Li*, Zhaoxuan Li",
      "year": 2025,
      "venue": "QCNC",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "链路保真度测量"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11000192/",
      "abstract": "本文聚焦于量子网络中的链路保真度测量问题。量子网络凭借叠加态、纠缠等量子力学特性，具备超越经典通信系统的潜力，但在当前 NISQ 设备条件下，噪声、误差与退相干会显著影响通信质量。针对现有保真度测量方法在测量开销与测量精度之间难以兼顾的问题，本文提出了一种自适应测量方案 QuFM。该方法利用卡尔曼滤波对量子态层析过程进行建模，判断系统是否达到稳定状态，从而提前终止迭代、减少测量次数。实验结果表明，QuFM 在保证测量准确性的同时显著提升了测量效率，并能够适用于不同误差类型和多种网络拓扑。"
    },
    {
      "id": "QCNC2025QuFrame",
      "title": "QuFrame: A Novel Encoding Ensemble Framework for Quantum Neural Networks",
      "authors": "Tingting Li, Ziming Zhao, Liqiang Lu*, Jianwei Yin*",
      "year": 2025,
      "venue": "QCNC",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能"
      ],
      "researchDirections": [
        "量子神经网络",
        "量子集成学习"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11000218",
      "abstract": "本文关注量子神经网络在经典任务中的数据编码问题。由于经典数据需要先映射为量子态，其编码方式将直接影响模型的特征表达能力和整体性能，而现有方法在编码空间、容错性等方面仍存在不足。为此，本文提出了一种新的量子编码集成框架 QuFrame，通过融合多种编码方法的优势，设计了包含复数线性层加权编码、L2 归一化以及基于梯度下降的权重优化在内的完整流程。与此同时，论文还引入了一系列量子态分布评估指标，并构建了多种量子核函数，为 QuFrame 提供理论分析和可视化支持。实验结果表明，与四种典型量子态编码方法相比，QuFrame 在平均准确率和 F1 分数上分别提升了 7.2%∼31.85% 和 11%∼37.74%。"
    },
    {
      "id": "RTSS2023RealTimeIDS",
      "title": "Work-in-Progress: Towards Real-Time IDS via RNN and Programmable Switches Co-Designed Approach",
      "authors": "Ziming Zhao, Zhaoxuan Li, Zhuoxue Song, Fan Zhang",
      "year": 2023,
      "venue": "IEEE Real-Time Systems Symposium",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络",
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "入侵检测",
        "可编程交换机",
        "循环神经网络"
      ],
      "link": "https://doi.org/10.1109/RTSS59052.2023.00045",
      "abstract": "针对实时入侵检测系统在高带宽网络环境下面临的时延、吞吐与检测精度难以兼顾的问题，本文提出一种结合循环神经网络与可编程交换机协同设计的实时入侵检测方法。该方法基于可编程交换机数据平面的计算能力与部署约束，对 GRU 模型进行轻量化简化与重构，使检测过程能够在交换机侧高效执行。实验结果表明，RIDS 可在 100Gbps 带宽的数据平面中实现纳秒级处理时延，并取得显著的入侵与恶意软件检测效果，F1 值约为 99%。"
    },
    {
      "id": "RTSS2024DDoSScrub",
      "title": "Work-in-Progress: Analyzing Worst-Case DDoS Traffic Scrub Effect and Recovery Delay via Attack Vector Combination",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li",
      "year": 2024,
      "venue": "IEEE Real-Time Systems Symposium",
      "ccf": "A",
      "core": "A*",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "DDoS攻击与防御"
      ],
      "link": "https://doi.org/10.1109/RTSS62706.2024.00052",
      "abstract": "针对学术界和工业界广泛关注的 DDoS 缓解问题，本文研究了强攻击者通过组合不同 DDoS 攻击向量，以最大化绕过流量过滤与检测器的数据包数量，并进一步影响清洗效果和恢复时延的现象。为此，本文将攻击向量组合建模为组合优化问题，分析最坏情况下攻击流量清洗效果与恢复延迟，为理解和设计面向极端对抗场景的 DDoS 防御方法提供了新的视角和深刻见解。"
    },
    {
      "id": "RTSS2026RTPreQEC",
      "title": "RT-PreQEC: Certified Selective Decoding with Pauli-Frame-Lag-Aware Scheduling for Real-Time Quantum Error Correction",
      "authors": "Yu Peng, Junyu Chen, Fanqi Kong, Ke Shi, Fulun Ye, Fangming Zhao, Tingting Li, Xiaofei Yue, Zhaoxuan Li, Ziming Zhao*",
      "year": 2026,
      "venue": "RTSS",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子纠错"
      ],
      "link": "",
      "abstract": "该论文提出了一种面向实时量子纠错（QEC）的 RT-PreQEC 框架，通过感知 Pauli 帧延迟的调度策略优化量子错误解码过程。该方法将量子纠错任务视为混合关键任务流，在保证纠错安全性的前提下，根据任务风险和时延需求动态选择快速或高精度解码路径。论文设计了带有认证机制的选择性解码方案，有效缓解了传统解码方法中准确性与实时性之间的矛盾。实验结果表明，RT-PreQEC 能显著降低响应延迟，同时保持较高的逻辑错误保护能力，适用于实时量子计算系统。"
    },
    {
      "id": "SC2026SQTrace",
      "title": "End-to-End Modeling and Trace-Driven Replay for Hybrid Quantum-Classical Supercomputing",
      "authors": "Ziming Zhao, Tingting Li, Zhaoxuan Li, Xiaofei Yue, Jiongchi Yu, Jianwei Yin*",
      "year": 2026,
      "venue": "SC",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "量子超算系统模拟",
        "超级计算"
      ],
      "link": "",
      "abstract": "这篇论文提出了 QTrace，一种面向混合量子-经典（Hybrid Quantum-Classical）计算工作流的端到端建模与基于轨迹（Trace）的重放分析方法。该方法通过统一记录经典计算、模拟器、云服务和量子后端等不同组件的执行轨迹，并支持可控重放，实现对工作流关键路径和性能瓶颈的精准分析。实验结果表明，QTrace能够高保真地复现真实执行过程，发现传统后端指标难以揭示的性能瓶颈，并准确评估不同调度策略、网络延迟和后端条件对整体性能的影响。该工作为大规模混合量子-经典计算系统的性能分析、优化与可重复实验提供了有效的技术方案。"
    },
    {
      "id": "sec2022Traffic",
      "title": "基于流谱理论的 SSL/TLS 协议攻击检测方法",
      "authors": "郭世泽, 张帆, 宋卓学, 赵子鸣, 赵新杰, 王小娟, 罗向阳",
      "year": 2022,
      "venue": "网络与信息安全学报",
      "ccf": "C",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "T2",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "cieEdition": "2026",
      "issn": "2096-109X",
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "恶意流量检测",
        "加密流量",
        "入侵检测"
      ],
      "link": "",
      "abstract": "网络攻击检测在网络安全中扮演着重要角色。网络攻击检测的对象主要为僵尸网络, SQL 注入等攻击行为。随着安全套接层/安全传输层 (SSL/TLS) 加密协议的广泛使用, 针对 SSL/TLS 协议本身发起的 SSL/TLS 攻击日益增多, 因此通过搭建网络流采集环境, 构建了包含 4 种 SSL/TLS 攻击网络流与正常网络流的网络流数据集。针对当前网络攻击流检测的可观测性有限, 网络流原始时空域分离性有限等问题, 提出流谱理论, 将网络空间中的威胁行为通过 “势变” 过程从原始时空域空间映射到变换域空间, 具象为 “势变谱”, 形成可分离, 可观测的特征表示集合, 实现对网络流的高效分析。流谱理论在实际网络空间威胁行为检测中的应用关键是在给定变换算子的情况下, 针对特定威胁网络流找到势变基底矩阵。"
    },
    {
      "id": "SEC2026AccelerationFrameworkPrivacyPreservingNeuralNetwork",
      "title": "An Acceleration Framework for Privacy-Preserving Neural Network Inference Using Fully Homomorphic Encryption",
      "authors": "Fanqi Kong, Ziming Zhao, Yongheng Li, Jing Wen, ShaolingLiang, Baohua Huang*",
      "year": 2026,
      "venue": "SEC",
      "ccf": "C",
      "core": "N",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统",
        "人工智能",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "同态加密",
        "隐私保护推理"
      ],
      "link": "",
      "abstract": "本工作面向隐私保护机器学习服务场景，研究了全同态加密（FHE）下神经网络推理的高效实现方法。针对加密推理中计算代价最高的“密文与明文权重乘法”操作，提出了一种基于门控机制和常数感知编译优化的加速框架，将复杂乘法转换为更低成本的加减法与位移操作，从而显著降低FHE推理开销。实验结果表明，该方法可将平均执行时间提升至原来的4.23倍、初始化门数最高减少65%，并使加密CNN推理速度提升近3倍，为实际MLaaS场景下的隐私保护神经网络推理提供了更高效的技术方案。"
    },
    {
      "id": "SECON2024P2PBotnetDetection",
      "title": "A Large-Scale P2P Botnet Detection Framework via Topology and Traffic Co-Verification",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li, Fan Zhang*",
      "year": 2024,
      "venue": "SECON",
      "ccf": "B",
      "core": "A",
      "thcpl": "B",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "僵尸网络检测",
        "恶意流量检测"
      ],
      "link": "https://secon2024.ieee-secon.org/",
      "abstract": "TNT 是一种面向大规模 P2P 僵尸网络的检测框架，结合通信拓扑分析与部分节点流量检测，通过 tScouter、tCommander 和 tPatroller 三个紧耦合组件，在检测精度与分析开销之间取得了有效平衡。实验基于 42 组数据、覆盖 6 类僵尸网络和 7 类合法 P2P 流量，结果表明 TNT 在超过 14 万节点的通信图中仅检查约 2 万个节点即可达到约 99.9% 的检测准确率。"
    },
    {
      "id": "SIGCOMM2024P2PBotnetPoster",
      "title": "Poster: Combine Topology and Traffic to Calibrate P2P Botnet Identification in Large-Scale Network",
      "authors": "Ziming Zhao, Zhaoxuan Li, Fan Zhang, Tingting Li, Jianwei Yin",
      "year": 2024,
      "venue": "ACM SIGCOMM 2024 Conference: Posters and Demos",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "计算机网络",
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "僵尸网络检测",
        "恶意流量检测"
      ],
      "link": "https://doi.org/10.1145/3672202.3673720",
      "abstract": "针对超过 100K 海量僵尸网络节点对互联网基础设施造成严重破坏，以及大规模 P2P 僵尸网络识别结果中存在误识别校准困难的问题，本文提出一种结合网络拓扑与流量特征的校准方法。该方法设计了基于强化学习的智能节点检索过程，能够以尽可能少的检索开销校准更多错误识别结果，从而提升大规模网络环境下 P2P 僵尸网络识别的准确性与效率。基于超过 10 万个通信节点和 7 种常见 P2P 协议构建的测试实验床结果表明，该方法在误识别校准效果上优于现有方法。"
    },
    {
      "id": "SIGKDD2025TrafficScope",
      "title": "Towards Context-Aware Traffic Classification via Time-Wavelet Fusion Network",
      "authors": "Ziming Zhao, Zhuoxue Song, Xiaofei Xie, Zhaoxuan Li, Jiongchi Yu, Fan Zhang, Tingting Li",
      "year": 2025,
      "venue": "KDD",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "数据库/数据挖掘/内容检索",
        "人工智能"
      ],
      "researchDirections": [
        "加密流量",
        "流量分类"
      ],
      "link": "https://dl.acm.org/doi/abs/10.1145/3690624.3709315",
      "abstract": "TrafficScope 是一种面向加密流量分类的时域—小波融合 Transformer 网络，旨在解决仅依赖流内语义特征时难以区分相似攻击与正常行为的问题。该方法不仅提取流内特征，还进一步建模流量的上下文信息，以形成更全面的表示。针对上下文流量具有非平稳、动态变化的特点，TrafficScope 引入小波变换提取更稳定的不变特征，并通过交叉注意力机制融合时域特征与小波域特征。实验结果表明，TrafficScope 在多组真实流量数据集上优于现有多种先进方法。进一步的相似流内特征、数据污染、流操纵和动态上下文实验也验证了该方法的鲁棒性、稳定性以及跨数据集应用潜力。"
    },
    {
      "id": "SIGKDD2026QBench",
      "title": "Towards Quantum Program Bug Datasets and Benchmarking",
      "authors": "Tingting Li#, Jiongchi Yu#, Zhikang Fan, Junqing Wang, Yao Zhai, Shenglong Zhang, Yu Peng, Yuhan Chen, Junyu Chen, Fanqi Kong, Zhaoxuan Li, Xiaofei Yue, Ziming Zhao*, Jianwei Yin*",
      "year": 2026,
      "venue": "SIGKDD",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "数据库/数据挖掘/内容检索"
      ],
      "researchDirections": [
        "量子程序缺陷基准",
        "量子代码修复",
        "自动程序修复"
      ],
      "link": "",
      "abstract": "本文提出 QBench，一个面向量子软件真实缺陷修复场景的持续维护型基准，覆盖从底层库与基础设施到用户脚本和实验流程的多层量子软件栈。QBench 从公开量子项目中的开发者修复记录中挖掘实例，并将每个缺陷封装为可复现的修复任务，包含固定环境、失败测试或最小复现样例、真实补丁以及统一评测框架。该基准特别考虑量子软件中的正确性挑战，支持确定性断言以及面向随机测量结果、期望值和容差等价的概率性评测机制。通过对代表性自动程序修复方法进行实验评估，QBench 揭示了随机 oracle 不稳定、依赖版本漂移导致的复现失败，以及编译与模拟边界上的跨层缺陷等量子软件特有问题。"
    },
    {
      "id": "SIGKDD2026QuMap",
      "title": "QuaMap: A Multi-Backend Benchmark Dataset for Quantum Circuit Mapping and Learning-Based Compiler Evaluation",
      "authors": "Ziming Zhao#, Tingting Li#*, Jianwei Yin*",
      "year": 2026,
      "venue": "SIGKDD",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "数据库/数据挖掘/内容检索"
      ],
      "researchDirections": [
        "量子编译基准",
        "量子线路映射",
        "量子线路学习与优化"
      ],
      "link": "",
      "abstract": "QuaMap 是首个面向量子线路硬件映射的大规模开放基准数据集，旨在系统刻画量子程序在不同硬件后端上的转译与映射效果。该数据集将 75 个代表性量子算法与 10 台 IBM Quantum 设备上的超过 21 万个硬件感知转译线路进行关联，并同时提供原始线路和转译后线路。与已有数据集不同，QuaMap 重点记录了拓扑约束编译带来的影响，包含线路深度、门数量以及 CNOT 数等丰富的结构与性能指标。基于这些数据，作者设计了线路嵌入分类、转译指标预测、映射质量排序和迁移性评估四类基准任务，并提供了可复现的基线方法。实验结果表明，图神经网络在这些任务上明显优于启发式方法和传统模型，为数据驱动的量子编译研究提供了标准化基础。"
    },
    {
      "id": "SIGKDD2026SQChip",
      "title": "SQChip-EM: A Qiskit-Metal-Based Layout-to-EM Simulation Dataset for Superconducting Quantum Chips",
      "authors": "Yu Peng, Junyu Chen, Yuhan Chen, Shenglong Zhang, Xingdong Li, Tingting Li*, Ziming Zhao*, Jianwei Yin*",
      "year": 2026,
      "venue": "SIGKDD",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "数据库/数据挖掘/内容检索"
      ],
      "researchDirections": [
        "量子芯片仿真数据集",
        "量子芯片设计",
        "量子EDA"
      ],
      "link": "",
      "abstract": "本文提出 SQChip-EM，一个基于 Qiskit Metal 构建的开放基准数据集，用于连接超导量子芯片的参数化版图设计与高保真 Ansys HFSS/Q3D 电磁仿真结果。与传统抽象电路模型不同，SQChip-EM 通过提供 GDSII 几何文件、原始仿真输出以及包含频率、非简谐性、色散位移和耦合参数等物理信息的 JSON 标注，显式刻画版图几何对电磁响应的影响。这些物理标注可作为“虚拟芯片”实例，直接支持器件初始化、校准调优和控制脉冲优化等下游流程。SQChip-EM 进一步定义了设计到指标回归、规格可行性分类和逆向设计检索三类基准任务，并提供可复现的基线方法，为数据驱动的量子电子设计自动化研究提供了标准化基础。"
    },
    {
      "id": "SIGKDD2026VQFlow",
      "title": "VQFlow: A Benchmark Dataset for Encrypted Video Streaming Traffic across QoS Configurations",
      "authors": "Ziming Zhao, Zhaoxuan Li*, Tingting Li, Fan Zhang*",
      "year": 2026,
      "venue": "SIGKDD",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "数据库/数据挖掘/内容检索"
      ],
      "researchDirections": [
        "网络流量数据集",
        "加密流量",
        "服务质量保障"
      ],
      "link": "",
      "abstract": "VQFlow 是一个大规模、公开可用的视频流量数据集，旨在研究不同 QoS 条件下的视频传输行为。该数据集在受控环境中系统采集了加密视频流量，并覆盖分辨率、帧率和码率控制策略等关键参数变化。与以往数据集不同，VQFlow 将数据包级流量与时间对齐的播放配置和网络状态标注相结合，支持细粒度分析。基于该数据集，作者开展了 QoS 分类、码率估计、流量建模和异常检测等任务的基准实验。结果表明，VQFlow 为多媒体系统、网络管理及加密流量机器学习研究提供了可靠且可复现的基础。"
    },
    {
      "id": "SMC2025ConsMatch",
      "title": "ConsMatch: Semi-Supervised Medical Image Segmentation via Multi-View Contrast and Feature Consistency",
      "authors": "Yuhan Chen, You Li*, Bin Zhao*",
      "year": 2025,
      "venue": "SMC",
      "ccf": "C",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T3",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "人工智能",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "医学图像分割",
        "半监督学习",
        "对比学习"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11342848",
      "abstract": "在半监督医学图像分割任务中，重点在于如何充分利用未标记数据。然而， 当前大多数方法难以解决医学图像轮廓难以分割，对于未标记数据的特征探索不足等问题。为克服上述问题，本文提出了一种基于对比学习的半监督医学图像分割框架-ConsMatch。我们设计了两个关键模块：MCR（Multi-View Contrastive Representation）模块，利用对比学习思想最大化同一图像在不同扰动下的特征相似度，同时最小化不同图像之间的冗余结构相似性；FCR（Feature-level Consistency Regularization）模块，通过最小化不同增强视图下的结构相似矩阵分布差异，引导模型学习具有稳定结构表达的特征。该方法引入特征空间的结构约束，通过多视图对比表示学习和结构一致性正则化，从多个维度强化模型对未标记数据的学习能力。我们在ACDC数据集以及LA数据集进行广泛实验,均取得较好结果。我们的代码在https://github.com/magic-fortune/ConsMatch中可以找到。"
    },
    {
      "id": "soft2022Flink",
      "title": "面向Flink迭代作业的动态资源分配策略",
      "authors": "岳晓飞, 史岚, 赵宇海*, 季航旭，王国仁",
      "year": 2022,
      "venue": "软件学报",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "T1",
      "cie": "T1",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "cieEdition": "2022",
      "issn": "1000-9825",
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统",
        "软件工程/系统软件/程序设计语言"
      ],
      "researchDirections": [
        "动态资源分配",
        "作业运行时间预测"
      ],
      "link": "",
      "abstract": "针对Flink迭代作业静态资源分配低效问题，提出基于运行时间预测的动态资源分配策略RABORP，通过预测超步运行时间并动态调整资源，实现最小资源满足SLO约束。"
    },
    {
      "id": "TASE2026CMGFuzz",
      "title": "Learn by Analogy: Distribution-aware Fuzz Testing for DNNs via Cross-Modal Generation",
      "authors": "Boli Huang, Tianlin Li, Ming Hu, Ziming Zhao and Mingsong Chen",
      "year": 2023,
      "venue": "TASE",
      "ccf": "C",
      "core": "NONE",
      "thcpl": "NONE",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "软件工程/系统软件/程序设计语言"
      ],
      "researchDirections": [
        "模糊测试",
        "神经网络测试",
        "模型鲁棒性"
      ],
      "link": "",
      "abstract": "这篇论文关注安全关键场景中 DNN 的可靠性测试问题，指出现有基于训练数据变异的测试方法容易受训练分布限制，难以覆盖真实部署中更广泛的目标分布。提出一种分布感知的模糊测试框架，利用成熟的 AIGC 模型将训练数据先转换到抽象模态，从而保留任务相关语义并弱化颜色、背景、姿态等无关特征。随后，框架基于这些抽象中间数据生成更加多样化的测试样例，并通过聚类式数据清洗机制过滤无效输入。实验结果表明，该方法相比现有 DNN 测试技术可显著提升覆盖率，最高提升 39.47%，同时发现更多模型错误，并带来更好的测试集精度改进。"
    },
    {
      "id": "TCAD2024QuST",
      "title": "QuST: Optimizing Quantum Neural Network against Spatial and Temporal Noise Biases",
      "authors": "Tingting Li, Liqiang Lu*, Ziming Zhao, Ziqi Tan, Siwei Tan, Jianwei Yin*",
      "year": 2024,
      "venue": "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD)",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T1",
      "casZone": "3区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q2",
        "COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS": "Q2",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q2"
      },
      "cieEdition": "2026",
      "issn": "0278-0070",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统",
        "人工智能"
      ],
      "researchDirections": [
        "量子神经网络",
        "模型鲁棒性"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10701050/",
      "abstract": "本文针对量子神经网络在噪声环境下性能下降及频繁重训练成本高的问题，提出了一种一次训练即可适应动态噪声变化的鲁棒训练框架 QuST。该方法旨在同时应对不同量子设备之间的空间噪声差异以及同一设备随时间变化的时间噪声偏移，从而在不断变化的噪声条件下保持模型精度。具体而言，QuST 首先提出电路序列正确性（CSC）指标来刻画噪声环境中的电路可靠性，并将其作为训练权重融入损失函数，同时利用 KL 散度对齐有噪声与无噪声推理结果，以提升模型抗噪能力。进一步地，QuST 通过多尺度噪声感知训练增强模型在不同噪声强度下的鲁棒性。基于 MNIST、FashionMNIST、190 天历史噪声模拟以及 7 台真实 IBMQ 量子计算机的实验结果表明，QuST 在时间维度和空间维度上均显著提升了模型准确率，并能够在无需重训练的情况下持续保持较高性能。"
    },
    {
      "id": "TCAD2024TPEDet",
      "title": "TPE-Det: A Tamper-Proof External Detector via Hardware Traces Analysis against IoT Malware",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li, Fan Zhang*",
      "year": 2024,
      "venue": "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD)",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T1",
      "casZone": "3区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q2",
        "COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS": "Q2",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q2"
      },
      "cieEdition": "2026",
      "issn": "0278-0070",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全",
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "物联网安全",
        "恶意软件检测"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10745786/",
      "abstract": "本文针对物联网设备中恶意软件检测面临的监控易被篡改和日志数据量过大的问题，提出了一种基于侧信道的外部监测方案 TPE-Det。与依赖系统调用、系统日志或硬件性能计数器的传统方法不同，TPE-Det 通过 SPI 总线提取芯片级运行痕迹，并设计日志恢复流程，以实现对设备行为的外部感知。该方法具有对抗者难以察觉且难以篡改的优势，同时恢复得到的日志主要聚焦于文件操作命令，相比完整系统日志更加轻量。基于这些恢复日志，本文进一步结合统计特征、序列特征和图特征，构建多种机器学习模型用于恶意软件识别。实验结果表明，TPE-Det 在保证较高检测准确率的同时，还具备良好的防篡改能力以及较低的时间和空间开销。"
    },
    {
      "id": "TCAD2026PivotOT",
      "title": "PivotOT: Resource-Constrained Cross-Layer Security EventAlignment for Edge and Embedded Systems",
      "authors": "Fanqi Kong, Zhipeng Liu, Ziming Zhao, Junyu Chen,Zhaoxuan Li,Tingting Li,Meng Wang,Dujuan Gu,Yu Li,Qiang Xu*",
      "year": 2026,
      "venue": "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "T1",
      "casZone": "3区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q2",
        "COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS": "Q2",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q2"
      },
      "cieEdition": "2026",
      "issn": "0278-0070",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "边缘计算",
        "跨层安全监测"
      ],
      "link": "",
      "abstract": "本文提出了一种面向边缘和嵌入式系统的跨层安全事件对齐框架 PivotOT，旨在解决主机遥测与网络遥测之间由于数据异构、时间不同步以及缺乏统一标识导致的安全事件关联困难问题。该方法通过构建少量高置信度“枢轴事件（pivot）”，结合最优传输算法和跨模态特征编码，实现不同安全数据源之间的精准匹配与证据关联。在资源受限的计算环境下，PivotOT 能够降低事件关联开销，提高安全分析的准确性、可解释性和审计能力。实验结果表明，该框架适用于边缘网关和嵌入式设备的轻量化安全监测，为跨层威胁检测提供了一种高效解决方案。"
    },
    {
      "id": "TCAD2026TopoCache",
      "title": "TopoCache: Data-Centric Fast Recovery and Reconfiguration for Distributed LLM Training",
      "authors": "Xiaofei Yue, Ziming Zhao*, Tingting Li, Zhaoxuan Li, Jianwei Yin*",
      "year": 2026,
      "venue": "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "T1",
      "casZone": "3区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q2",
        "COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS": "Q2",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q2"
      },
      "cieEdition": "2026",
      "issn": "0278-0070",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "分布式大模型训练"
      ],
      "link": "",
      "abstract": "随着大语言模型（LLM）的参数规模和上下文长度持续增长，生产环境中的模型训练越来越需要跨越数千块 GPU。尽管已有研究显著提升了单次迭代中的算子性能和优化器效率，但我们发现了一个与之正交的系统瓶颈：在故障恢复、计划内训练阶段切换（例如从预训练切换到监督微调，以及 ZeRO 阶段变更）和弹性扩缩容过程中，会出现长时间的生命周期停顿。这些停顿的根本原因在于，现有系统通常需要从临时构建的内存对象和扁平化快照中重建执行拓扑，并以近乎串行的方式重新初始化通信组。在大规模集群中，这会导致大量集群级空闲时间。为解决这一问题，我们提出 TopoCache，一种面向分布式大语言模型训练快速恢复与重配置的数据中心化系统。TopoCache 将训练状态表示为持久化、可查询的执行拓扑图（Execution Topology Graph，ETG），并采用紧凑的内容寻址格式，将其存储为分块、依赖索引化且具备版本管理的二进制对象，同时结合共享内存缓存提升访问效率。TopoCache 采用依赖感知的加载调度器，将 I/O、反序列化和通信组初始化相互重叠，从而加速执行拓扑的重建。此外，系统通过增量 ETG 补丁，在故障、训练阶段切换和规模变化期间，仅对受影响的子图进行重配置。TopoCache 还向运行时开放 ETG 索引，以支持通信与计算重叠、数据预取以及轻量级自适应微重分区。我们在 DeepSpeed 之上实现了TopoCache，并在最多包含 1024 块 GPU 的集群上，使用真实工作负载对其进行了评估。实验结果表明，TopoCache 可将启动与恢复延迟降低 6 至 10 倍，将训练阶段切换停顿减少 80% 以上，同时仅引入可忽略不计的运行时开销。"
    },
    {
      "id": "TDSC2023ERNN",
      "title": "ERNN: Error-Resilient RNN for Encrypted Traffic Detection towards Network-Induced Phenomena",
      "authors": "Ziming Zhao, Zhaoxuan Li, Jialun Jiang, Fengyuan Yu, Fan Zhang*, Congyuan Xu*, Xinjie Zhao, Rui Zhang, Shize Guo",
      "year": 2023,
      "venue": "IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "ccf": "A",
      "core": "A",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T2",
      "cie": "T1",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q1",
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1",
        "COMPUTER SCIENCE, SOFTWARE ENGINEERING": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1545-5971",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全",
        "计算机网络"
      ],
      "researchDirections": [
        "加密流量",
        "循环神经网络",
        "流量分类"
      ],
      "link": "https://www.computer.org/csdl/journal/tq",
      "abstract": "ERNN 是一种面向网络诱发现象的鲁棒端到端 RNN 流量检测模型，通过引入 session gate，在训练中模拟丢包、重传、乱序等常见异常，并结合 Mealy 机动态调整这些现象的概率分布，从而提升真实网络环境下的检测稳健性。实验表明，ERNN 在 10 Gbps 数据平面、约 16% 异常报文序列条件下仍可识别 98.63% 的加密入侵流量，在多用户并发场景下对加密恶意流量的识别率超过 97%，整体准确率比现有最优方法提升约 4%，且具有更好的稳定性与可扩展性。"
    },
    {
      "id": "TDSC2023I2RNN",
      "title": "I2RNN: An Incremental and Interpretable Recurrent Neural Network for Encrypted Traffic Classification",
      "authors": "Zhuoxue Song, Ziming Zhao, Fan Zhang*, Gang Xiong, Guang Cheng, Xinjie Zhao, Shize Guo",
      "year": 2023,
      "venue": "IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "ccf": "A",
      "core": "A",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T2",
      "cie": "T1",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q1",
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1",
        "COMPUTER SCIENCE, SOFTWARE ENGINEERING": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1545-5971",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "加密流量",
        "流量分类",
        "循环神经网络"
      ],
      "link": "https://www.computer.org/csdl/journal/tq",
      "abstract": "I²RNN 是一种面向加密流量分类的增量式可解释循环神经网络，通过新的序列传播过程提取具有局部鲁棒性的会话指纹，同时提供时间序列特征归因与类别间相似性刻画，从而兼顾分类性能与可解释性。相比需要整体重训练的传统方法，I²RNN 仅需为新增流量类别训练一组额外参数即可完成增量学习，实验表明其在流量分类、增量适应和解释稳定性、鲁棒性与有效性方面均表现突出。"
    },
    {
      "id": "TDSC2024DFNet",
      "title": "Effective DDoS Mitigation via ML-Driven In-network Traffic Shaping",
      "authors": "Ziming Zhao, Zhuotao Liu, Huan Chen, Fan Zhang*, Zhuoxue Song, Zhaoxuan Li",
      "year": 2024,
      "venue": "IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "ccf": "A",
      "core": "A",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T2",
      "cie": "T1",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q1",
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1",
        "COMPUTER SCIENCE, SOFTWARE ENGINEERING": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1545-5971",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "DDoS攻击与防御",
        "网内计算"
      ],
      "link": "https://www.computer.org/csdl/journal/tq",
      "abstract": "DFNet 提出了一种新的 DDoS 防御范式，即“偏好驱动、网络内强制执行的流量整形”，核心目标不是持续追逐攻击特征，而是在未知攻击条件下优先保障受害者真正期望的流量被可靠转发。实验表明，DFNet 将受害者流量偏好编码进数据平面调度机制后，即使面对未见过的攻击，也能在 80 Gbps 上行、40 Gbps 瓶颈链路条件下转发 99.93% 的目标流量，同时额外转发开销低于 0.1%。"
    },
    {
      "id": "TDSC2024NotJustSumming",
      "title": "Not Just Summing: The Identifier Leakage of Private-Join-and-Compute and its Improvement",
      "authors": "Siqi Lu, Hanjie Dong, Zhaoxuan Li, Laurence T. Yang",
      "year": 2024,
      "venue": "IEEE Transactions on Dependable and Secure Computing",
      "ccf": "A",
      "core": "A",
      "thcpl": "A",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T2",
      "cie": "T1",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q1",
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1",
        "COMPUTER SCIENCE, SOFTWARE ENGINEERING": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1545-5971",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "隐私集合求交"
      ],
      "link": "https://doi.org/10.1109/TDSC.2024.3371569",
      "abstract": "针对隐私交集求和（Private Intersection-Sum, PIS）协议在诚实且好奇敌手模型下存在用户标识符泄露风险的问题，本文系统分析了 Google 开源 Private-Join-and-Compute 库中的安全缺陷，指出攻击者可通过构造特殊输入数据结构推断交集项，从而实施用户标识符窃取攻击。为解决该问题，本文基于差分隐私技术提出了一种改进的 PIS 协议，并对 Private-Join-and-Compute 开源库进行了优化。通过基于 Game 序列的形式化分析以及基于 Tamarin 工具的安全性证明，结果表明改进后的协议在几乎不引入明显额外开销的情况下，有效抵御了已发现的攻击，并提升了协议在实际应用场景中的安全性。"
    },
    {
      "id": "TDSC2026RearView",
      "title": "RearView: Secure Two-Stage Malicious Traffic Identification with Dynamic Relationship Awareness",
      "authors": "Peng Fang, Ziming Zhao, Ziqi Yang, Yixin Jiang, Wenqian Xu, Zhihong Liang, Fan Zhang",
      "year": 2026,
      "venue": "IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "ccf": "A",
      "core": "A",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T2",
      "cie": "T1",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q1",
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1",
        "COMPUTER SCIENCE, SOFTWARE ENGINEERING": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1545-5971",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全",
        "计算机网络"
      ],
      "researchDirections": [
        "恶意流量检测",
        "智能威胁检测"
      ],
      "link": "https://www.computer.org/csdl/journal/tq",
      "abstract": "该论文提出了一种名为 RearView 的安全框架，用于高吞吐企业网络中的恶意流量实时识别。该方法采用两阶段检测策略：首先利用服务个性化变分自编码器（VAE）快速筛选可疑流量，其次通过动态会话图和图神经网络挖掘隐藏的攻击关系模式。论文通过动态关系建模和自监督学习提升了对伪装攻击、流量模仿和数据污染的识别能力。实验结果表明，RearView 在多个真实数据集上取得较高检测精度，同时降低误报率和检测延迟，具备较好的实时性与鲁棒性。"
    },
    {
      "id": "TIFS2023SAGE",
      "title": "SAGE: Steering the Adversarial Generation of Examples With Accelerations",
      "authors": "Ziming Zhao, Zhaoxuan Li, Fan Zhang, Ziqi Yang, Shuang Luo, Tingting Li, Rui Zhang, Kui Ren",
      "year": 2023,
      "venue": "IEEE Transactions on Information Forensics and Security (TIFS)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, THEORY & METHODS": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1556-6013",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "对抗样本生成"
      ],
      "link": "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=10206",
      "abstract": "SAGE 是一个用于加速黑盒图像对抗样本生成的框架，通过 sLocator 优化初始点、sRudder 优化搜索过程，并结合显著图与边界框信息将扰动更高效地引导到最具攻击性的方向，从而显著降低查询开销。实验表明，SAGE 在 MNIST、CIFAR10、ImageNet 及真实世界 Google Cloud Vision API 上均有效，可将查询次数减少 20% 以上，并将攻击成功率提升至 95%–100%，即使面对经过对抗训练的鲁棒模型仍表现出良好的灵活性、稳定性和低开销。"
    },
    {
      "id": "TIFS2025CGIFuzz",
      "title": "CGIFuzz: Enabling Gray-Box Fuzzing for Web CGI of IoT Devices",
      "authors": "Cheng Shi, Jiongchi Yu, Ziming Zhao*, Jiongyi Chen, Fan Zhang*",
      "year": 2025,
      "venue": "IEEE Transactions on Information Forensics and Security (TIFS)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, THEORY & METHODS": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1556-6013",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全",
        "软件工程/系统软件/程序设计语言"
      ],
      "researchDirections": [
        "模糊测试",
        "物联网安全",
        "漏洞检测"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11199890/",
      "abstract": "CGIFuzz 是首个面向 Linux 物联网设备中 CGI 程序的灰盒模糊测试框架，旨在弥补现有 IoT 漏洞挖掘方法对 CGI 组件关注不足的问题。该方法首先通过 Relay-Pass Instrumentation 实现 CGI 程序的动态插桩，从而支持更有效的执行反馈收集。随后，CGIFuzz 利用大语言模型辅助生成高质量的测试输入，并结合程序运行过程中的关键特征设计漏洞检测预言机，用于识别命令注入和内存破坏等安全问题。实验结果表明，CGIFuzz 在 10 款主流 IoT 设备上相比现有先进模糊测试工具具有更强的路径覆盖和漏洞发现能力。最终，该框架共发现 69 个漏洞，其中包括 13 个此前未知漏洞，并已有 9 个获得 CVE 编号。",
      "imageUrl": "figures/TIFS2025CGIFuzz.png"
    },
    {
      "id": "TIFS2025TDQDF",
      "title": "Task-Driven Device Fingerprinting for Quantum Cloud Platforms via Modeling QNN Outcomes under Noise",
      "authors": "Tingting Li, Ziming Zhao, Jianwei Yin",
      "year": 2025,
      "venue": "IEEE Transactions on Information Forensics and Security (TIFS)",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, THEORY & METHODS": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1556-6013",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "量子设备指纹",
        "量子云平台",
        "量子神经网络"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11202567/",
      "abstract": "该工作提出了一种基于量子任务输出的任务驱动量子设备指纹识别方法 TD-QDF，用于从含噪量子计算结果中提取设备特征。与以往依赖硬件细节或噪声先验信息的方法不同，TD-QDF 仅利用量子任务输出即可完成设备识别，因此具有更强的实用性和可部署性。作者在 10 台 IBM 量子计算机上基于 6 种量子神经网络线路进行了大规模实验，并进一步扩展到 4 类经典量子算法和 3 个 127 比特处理器，以验证方法的通用性与可扩展性。实验结果表明，该方法在 3 分类、7 分类和 10 分类设备识别任务中分别取得了较高的准确率，表现出较强的区分能力。总体来看，TD-QDF 为量子云服务中的设备问责、异常检测与安全分析提供了一种新的技术路径。",
      "imageUrl": "figures/TIFS2025TDQDF.png"
    },
    {
      "id": "TIFS2026GraphWave",
      "title": "GraphWave: A Dynamic Context-Adaptive Multimodal Feature Fusion Framework for Threat Detection",
      "authors": "Peng Fang, Ziming Zhao*, Feiyang Huang, Fan Zhang*, Jianrong Lu",
      "year": 2026,
      "venue": "IEEE Transactions on Information Forensics and Security (TIFS)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, THEORY & METHODS": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1556-6013",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "智能威胁检测",
        "多模态融合",
        "恶意流量检测"
      ],
      "link": "",
      "abstract": "论文提出了 GraphWave，一种面向网络威胁检测的动态上下文自适应多模态特征融合框架，旨在解决仅依赖流内特征时难以识别高相似度恶意流量的问题。该方法基于异构图结构建模攻击者、目标与时间上下文，并结合图注意力网络、Transformer 和多模态交叉注意力机制，同时学习短期交互关系与长程流内时序特征。实验结果表明，GraphWave 在六个真实数据集上的平均 F1 分数达到 99.13%，较现有先进方法平均提升 7.62%。此外，该模型在流量混淆、时间扰动、流内相似和低速攻击等复杂场景下仍表现出较强鲁棒性。"
    },
    {
      "id": "TIFS2026RFC",
      "title": "Assessing and Improving DNN Robustness against Adversarial Examples from the Perspective of Fully Connected Layers",
      "authors": "Ziming Zhao#, Zhaoxuan Li#, Tingting Li*, Fan Zhang*",
      "year": 2026,
      "venue": "IEEE Transactions on Information Forensics and Security (TIFS)",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "T1",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "1区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, THEORY & METHODS": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1556-6013",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "模型鲁棒性"
      ],
      "link": "",
      "abstract": "该工作提出了一种可插拔的冗余全连接层，用于提升深度神经网络在对抗样本攻击下的鲁棒性。与现有防御方法相比，该方法更强调对多种攻击的适应能力，同时尽量减少对正常样本分类精度和训练开销的影响。为此，作者设计了专门的损失函数，利用余弦相似度增强多个全连接分支之间的差异性和多样性，从而提高模型抵御攻击的能力。基于两个常用数据集和 12 种典型白盒、黑盒攻击的实验结果表明，该方法在几乎不增加训练成本的情况下，能够显著提升防御效果，并基本保持干净样本上的分类性能。"
    },
    {
      "id": "TJSC2024TimeLink",
      "title": "TimeLink: Enabling Dynamic Runtime Prediction for Flink Iterative Jobs",
      "authors": "Xiaofei Yue, Qingyang Ding*, Jianming Zhu, Yanbing Ding",
      "year": 2024,
      "venue": "The Journal of Supercomputing",
      "ccf": "C",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI2",
      "caai": "N",
      "cie": "T3",
      "casZone": "4区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q2",
        "COMPUTER SCIENCE, THEORY & METHODS": "Q2",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q2"
      },
      "cieEdition": "2022",
      "issn": "0920-8542",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "作业运行时间预测"
      ],
      "link": "https://link.springer.com/article/10.1007/s11227-024-06085-x",
      "abstract": "针对Flink迭代作业运行时间预测问题，提出TimeLink动态预测方法，通过融合离线与在线特征并进行相似作业匹配，实现实时预测。实验表明误差低至5.91%，显著优于现有方法。"
    },
    {
      "id": "TMC2023CMD",
      "title": "CMD: Co-Analyzed IoT Malware Detection and Forensics via Network and Hardware Domains",
      "authors": "Ziming Zhao, Zhaoxuan Li, Jiongchi Yu, Fan Zhang*, Xiaofei Xie, Haitao Xu, Binbin Chen",
      "year": 2023,
      "venue": "IEEE Transactions on Mobile Computing (TMC)",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, INFORMATION SYSTEMS": "Q1",
        "TELECOMMUNICATIONS": "Q1"
      },
      "cieEdition": "2026",
      "issn": "1536-1233",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "网络与信息安全",
        "计算机网络"
      ],
      "researchDirections": [
        "物联网安全",
        "恶意软件检测",
        "系统取证"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10237298/",
      "abstract": "CMD 是一种结合硬件域与网络域的物联网恶意软件检测与取证系统，旨在弥补现有单一视角方法难以完整刻画恶意软件多阶段行为的问题。其网络侧通过定制化胶囊神经网络建模跨源流量的上下文语义，提升对复杂恶意通信行为的识别能力；硬件侧则利用芯片上的 SPI 信号，以旁路方式恢复文件操作过程，实现对设备行为的外部取证。相比传统主机侧方法，这种设计更不易被攻击者感知或篡改，同时不会给 IoT 设备带来明显时延和计算负担。实验结果表明，CMD 在检测性能上优于多种现有方法，并且即使面对自适应攻击者，也能较高精度地恢复关键操作日志。总体来看，CMD 为物联网恶意软件的检测、溯源与取证提供了一种高效且实用的联合分析方案。"
    },
    {
      "id": "TON2024FOSS",
      "title": "FOSS: Towards Fine-Grained Unknown Class Detection against the Open-Set Attack Spectrum with Variable Legitimate Traffic",
      "authors": "Ziming Zhao, Zhaoxuan Li, Xiaofei Xie, Jiongchi Yu, Fan Zhang, Rui Zhang, Binbin Chen, Xiangyang Luo, Ming Hu, Wenrui Ma",
      "year": 2024,
      "venue": "IEEE/ACM Transactions on Networking (TON)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "3区",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "Q1",
        "COMPUTER SCIENCE, THEORY & METHODS": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1",
        "TELECOMMUNICATIONS": "Q2"
      },
      "issn": "1063-6692",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "未知威胁检测",
        "入侵检测"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10638516",
      "abstract": "FOSS 是一种面向异常检测的网络入侵检测方法，旨在解决未知攻击细粒度识别和合法流量持续变化带来的适应性问题。该方法以孤立树为核心构建模型，通过划分数据分布空间并结合隔离思想，更有效地区分正常流量与异常行为。与此同时，FOSS 还强调增量式模型更新，使系统能够随着网络环境变化不断调整和演进。基于公开网络入侵数据集和与运营商合作的真实部署实验，结果表明 FOSS 在检测性能上优于现有先进方法。尤其在 DDoS 等此前未见攻击的细粒度识别方面，FOSS 展现出较强的实用价值。",
      "imageUrl": "figures/TON2024FOSS.png"
    },
    {
      "id": "ToN2025Exploiting",
      "title": "Exploiting Wide-Area Resource Elasticity with Fine-Grained Orchestration for Serverless Analytics",
      "authors": "Xiaofei Yue, Song Yang*, Liehuang Zhu, Stojan Trajanovski, Fan Li, Xiaoming Fu",
      "year": 2025,
      "venue": "IEEE/ACM Transactions on Networking (ToN)",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "N/A",
        "COMPUTER SCIENCE, THEORY & METHODS": "N/A",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "N/A",
        "TELECOMMUNICATIONS": "N/A"
      },
      "issn": "2998-4157",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络"
      ],
      "researchDirections": [
        "无服务器计算",
        "跨地域资源调度",
        "云资源编排"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/10742121",
      "abstract": "针对广域环境下服务器无感知分析中粗粒度调度低效问题，提出函数粒度资源弹性利用框架Demeter，通过多智能体强化学习联合优化放置与资源分配，并结合拥塞控制机制。实验表明成本降低最高46.6%，SLO违约率降至15%以下。"
    },
    {
      "id": "TON2025SOFA",
      "title": "SOFA: Service-Oriented Fine-Grained Attack Traffic Detection with Meta Learning",
      "authors": "Peng Fang, Feiyang Huang, Ziming Zhao*, Fan Zhang*, Wenrui Ma",
      "year": 2025,
      "venue": "IEEE/ACM Transactions on Networking (TON)",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "N/A",
        "COMPUTER SCIENCE, THEORY & METHODS": "N/A",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "N/A",
        "TELECOMMUNICATIONS": "N/A"
      },
      "issn": "2998-4157",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "恶意流量检测",
        "元学习",
        "未知威胁检测"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11316161",
      "abstract": "SOFA 是一种面向企业网络的两阶段流量检测框架，旨在提升对已知与未知网络攻击的细粒度识别能力。该方法首先从服务类型出发，对不同业务流量进行区分，并为每类正常流量分别训练独立的一类模型，从而更准确地发现服务相关的异常行为。随后，SOFA 在第二阶段引入基于 ResNet 的孪生网络，利用元学习构建稳健的度量空间，以缓解恶意样本稀缺带来的检测困难。实验结果表明，SOFA 在四个常用网络流量数据集上均取得了优于现有方法的性能，尤其在细粒度攻击检测方面表现突出。总体来看，SOFA 为动态且样本不平衡的企业网络环境提供了一种更具适应性的入侵检测方案。"
    },
    {
      "id": "TON2025TNT",
      "title": "TNT: A Large-Scale P2P Botnet Detection Framework via Communication Topology and Network Traffic",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li, Zhijian Xu, Yu Li, Qiang Xu*, Fan Zhang*",
      "year": 2025,
      "venue": "IEEE/ACM Transactions on Networking (TON)",
      "ccf": "A",
      "core": "A*",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "3区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE": "N/A",
        "COMPUTER SCIENCE, THEORY & METHODS": "N/A",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "N/A",
        "TELECOMMUNICATIONS": "N/A"
      },
      "issn": "2998-4157",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机网络",
        "网络与信息安全"
      ],
      "researchDirections": [
        "僵尸网络检测",
        "恶意流量检测"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11168124",
      "abstract": "TNT 是一种面向大规模 P2P 僵尸网络的检测框架，旨在解决传统拓扑识别方法难以区分、流量分析方法又容易受到海量背景流量干扰的问题。该框架结合通信拓扑与网络流量两类信息，由 tScouter、tCommander 和 tPatroller 三个紧密协作的模块分别完成拓扑刻画、节点检查规划和节点流量分析。通过有计划地只检测部分节点流量，TNT 在检测精度与系统开销之间实现了更好的平衡。实验结果表明，在包含 6 类僵尸网络和 7 类正常 P2P 流量的多组场景中，TNT 能够在较少节点检查条件下实现接近 99.9% 的检测准确率。除此之外，论文还从异构节点、精度损失和归因矩阵等角度进行了扩展分析，体现了该方法较强的可解释性与实用价值。"
    },
    {
      "id": "TPDS2026HyFaaS",
      "title": "HyFaaS: Accelerating Serverless Workflows by Unleashing Hybrid Resource Elasticity",
      "authors": "Xiaofei Yue, Song Yang*, Fan Li, Liehuang Zhu, Xu Wang, Zhen Feng, Fernando A. Kuipers",
      "year": 2026,
      "venue": "IEEE TPDS",
      "ccf": "A",
      "core": "N",
      "thcpl": "N",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T1",
      "casZone": "2区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, THEORY & METHODS": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1"
      },
      "cieEdition": "2022",
      "issn": "1045-9219",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "计算机体系结构/并行与分布计算/存储系统"
      ],
      "researchDirections": [
        "无服务器计算",
        "云资源编排"
      ],
      "link": "https://ieeexplore.ieee.org/abstract/document/11242003",
      "abstract": "针对服务器无感知ETL工作流中计算与通信资源需求异构问题，提出HyFaaS通算分离编排框架，通过HyDAG建模、灰盒性能建模与两级图分区实现优化部署，并结合运行时调优减少资源浪费。实验显示延迟降低32.7%–50.4%，成本提升1.37倍效率。"
    },
    {
      "id": "TSE2023VulHunter",
      "title": "VulHunter: Hunting Vulnerable Smart Contracts at EVM Bytecode-level via Multiple Instance Learning",
      "authors": "Zhaoxuan Li, Siqi Lu, Rui Zhang, Ziming Zhao, Rujin Liang, Rui Xue, Wenhao Li, Fan Zhang, Sheng Gao",
      "year": 2023,
      "venue": "IEEE Transactions on Software Engineering",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "journal",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "SCI1",
      "caai": "N",
      "cie": "T1",
      "casZone": "1区",
      "xrZone": "2区",
      "jcrQuartiles": {
        "COMPUTER SCIENCE, SOFTWARE ENGINEERING": "Q1",
        "ENGINEERING, ELECTRICAL & ELECTRONIC": "Q1"
      },
      "cieEdition": "2022",
      "issn": "0098-5589",
      "casCategory": "计算机科学",
      "xrCategory": "计算机科学",
      "fields": [
        "软件工程/系统软件/程序设计语言",
        "网络与信息安全",
        "人工智能"
      ],
      "researchDirections": [
        "智能合约分析",
        "漏洞检测",
        "智能合约安全"
      ],
      "link": "https://doi.org/10.1109/TSE.2023.3317209",
      "abstract": "针对智能合约字节码级漏洞分析中存在的分析需求强、人工规则制定困难以及现有人工智能方法检测结果难以直接利用等问题，本文提出了面向 EVM 字节码的智能合约漏洞检测方法 VulHunter。该方法利用多示例学习机制缓解细粒度执行路径标签缺失条件下模型训练困难的问题，并结合符号执行对检测结果进行可达性验证，从而自动消除部分误报。实验结果表明，VulHunter 能够以更高的准确性、更高的效率和更强的鲁棒性完成合约漏洞检测，达到 90.04% 的准确率，在 121KB 合约上的平均分析时间为 4.4 秒，分析失败率为 0%，并实现了从漏洞检测、漏洞代码定位到结果验证的全流程自动化执行。"
    },
    {
      "id": "USENIXSecurity2027QCross",
      "title": "Exploiting Cross-Layer Mismatches to Bypass Gate-Level Defenses in Quantum Control",
      "authors": "Ziming Zhao, Zhaoxuan Li, Junyu Chen, Fanqi Kong, Yu Peng, Jiongchi Yu, Xiaofei Yue, Tingting Li, Jianwei Yin",
      "year": 2027,
      "venue": "USENIX Security",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "网络与信息安全"
      ],
      "researchDirections": [
        "量子云安全",
        "量子云平台",
        "跨层安全监测"
      ],
      "link": "",
      "abstract": "本文提出了一种新型跨层串扰攻击（Cross-layer Crosstalk Attacks），揭示了量子云平台中仅依赖门级电路特征进行安全检测的局限性。攻击者可以提交满足门类型、门数量、交互图及调度结构等防御约束的合法电路，但通过影响编译与脉冲合成过程，使最终执行产生显著增强的量子串扰，从而干扰指定受害量子比特。本文进一步评估了多种现有缓解策略，发现仅依赖门级检测和调度机制难以有效限制脉冲级干扰，而防御需要进一步考虑脉冲重叠与控制通道活动。最后，本文强调跨层一致性（Cross-layer Consistency）是构建可靠量子计算安全防护体系的重要基础。"
    },
    {
      "id": "WISA2021Online",
      "title": "Online Runtime Prediction Method for Distributed Iterative Jobs",
      "authors": "Xiaofei Yue, Lan Shi, Yuhai Zhao*, Hangxu Ji, Guoren Wang",
      "year": 2021,
      "venue": "WISA",
      "ccf": "C",
      "core": "C",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "数据库/数据挖掘/内容检索"
      ],
      "researchDirections": [
        "作业运行时间预测"
      ],
      "link": "https://link.springer.com/chapter/10.1007/978-3-030-87571-8_14",
      "abstract": "针对分布式迭代作业运行时间预测问题，提出基于在线机器学习的多阶段预测方法，通过迭代建模与序列学习显著提升预测精度，在典型场景中提升超过15%。"
    },
    {
      "id": "WWW2024RFCL",
      "title": "Improving Model Robustness against Adversarial Examples with Redundant Fully Connected Layer",
      "authors": "Ziming Zhao, Zhaoxuan Li, Tingting Li, Jiongchi Yu, Fan Zhang*, Rui Zhang",
      "year": 2024,
      "venue": "WWW Short",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "模型鲁棒性"
      ],
      "link": "https://doi.org/10.1145/3589335.3651524",
      "abstract": "针对现有对抗样本防御技术在跨攻击场景适应性、干净样本识别准确性、模型鲁棒性与训练效率之间难以兼顾的问题，本文提出一种冗余全连接层方法。该方法通过设计多个相互正交的全连接层，并将其与现有检测模型结合，缓解原始模型在对抗扰动下的性能退化，从而提升模型对对抗样本的鲁棒性。实验结果表明，该方法在 12 种白盒和黑盒攻击设置下均可实现超过 20% 的准确率提升，同时基本不影响模型对干净样本的识别性能。"
    },
    {
      "id": "WWW2024TDQDF",
      "title": "Task-Driven Quantum Device Fingerprint Identification via Modeling QNN Outcome Shift Induced by Quantum Noise",
      "authors": "Tingting Li, Ziming Zhao, Jianwei Yin*",
      "year": 2024,
      "venue": "WWW Short",
      "ccf": "N",
      "core": "N",
      "thcpl": "N",
      "type": "conference",
      "accepted": true,
      "ncsCategory": "NONE",
      "sciZone": "NONE",
      "caai": "N",
      "cie": "N",
      "casZone": "NONE",
      "xrZone": "NONE",
      "jcrQuartiles": {},
      "fields": [
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "量子设备指纹",
        "量子神经网络"
      ],
      "link": "https://dl.acm.org/doi/abs/10.1145/3589335.3651567",
      "abstract": "本文关注云端量子计算服务中的设备指纹识别与安全问题。尽管云量子计算为用户提供了便捷的资源访问方式，但也带来了隐私泄露、恶意程序注入等潜在风险，而量子设备指纹识别可能正是此类攻击的前置步骤。为此，本文提出了一种基于量子神经网络任务结果的任务驱动量子设备指纹识别方法 TD-QDF。与以往依赖硬件细节的方案不同，TD-QDF 无需获取底层硬件信息，因此在实际场景中具有更高的可用性。基于 10 台真实 IBM 量子计算机和 3 类 QNN 电路的大量实验表明，该方法能够有效区分不同量子设备，并为提升量子计算系统的安全性与可追责性提供了新的思路。"
    },
    {
      "id": "WWW2024Trident",
      "title": "Trident: A Universal Framework for Fine-Grained and Class-Incremental Unknown Traffic Detection",
      "authors": "Ziming Zhao, Zhaoxuan Li, Zhuoxue Song, Wenhao Li, Fan Zhang",
      "year": 2024,
      "venue": "WWW",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "计算机网络",
        "人工智能",
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "未知威胁检测",
        "加密流量",
        "新类别发现"
      ],
      "link": "https://dl.acm.org/doi/abs/10.1145/3589334.3645407",
      "abstract": "Trident 是一种面向未知加密攻击流量检测的通用框架，旨在解决现有异常检测方法在细粒度新型攻击识别和增量更新适应性方面的不足。其核心思想是将已知类与新类识别问题解耦，转化为多个彼此独立的一类学习任务，从而提升对未知攻击的检测能力。基于这一思路，Trident 设计了 tSieve、tScissors 和 tMagnifier 三个主要模块，分别用于流量表征、异常阈值确定和聚类分析，并支持灵活配置。实验结果表明，在四个常用网络流量数据集上，Trident 显著优于 16 种现有先进方法。进一步的概念漂移、开销和参数分析也证明了该框架在稳定性、可扩展性和实用性方面的优势。"
    },
    {
      "id": "WWW2026BitFlip",
      "title": "Has the Two-Decade-Old Prophecy Come True? Artificial Bad Intelligence Triggered by Merely a Single-Bit Flip in Large Language Models",
      "authors": "Yu Yan, Siqi Lu, Yang Gao, Zhaoxuan Li, Ziming Zhao, Qingjun Yuan, Yongjuan Wang",
      "year": 2026,
      "venue": "WWW",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "大模型安全",
        "比特翻转攻击"
      ],
      "link": "",
      "abstract": "本论文系统研究了以 .gguf 单文件格式部署的大语言模型在硬件层面面临的 单比特翻转攻击 风险，并首次验证：只需翻转权重文件中的一个关键比特，就可能引发语义层面的严重异常。作者发现，这类攻击可导致三种典型后果：模型输出事实性错误、模型能力灾难性退化，以及生成有害甚至极端恶意内容。为高效定位海量参数中的脆弱比特，论文提出了基于信息论的权重敏感性熵模型和概率启发式扫描框架 BitSifter。此外，作者还设计了一个端到端远程攻击链，表明在仅具备普通网络连接、无需昂贵设备和复杂提示工程的条件下，也能在现实 Web 服务部署场景中较快触发成功攻击。该研究揭示了 LLM 在底层硬件攻击面上的普遍安全隐患，说明单一比特扰动就可能使在线模型产生自然流畅却难以察觉的错误回复，甚至输出极端危险内容。"
    },
    {
      "id": "WWW2026Carbon",
      "title": "Fair and Carbon-Aware LLM Routing for Web Services",
      "authors": "Tingting Li, Ziming Zhao*, Zhaoxuan Li*, Xiaofei Yue, Jiongchi Yu",
      "year": 2026,
      "venue": "WWW",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "碳感知计算",
        "请求路由",
        "大模型服务"
      ],
      "link": "",
      "abstract": "该工作提出了一种面向 LLM 网络服务的碳感知与公平性感知路由框架，旨在同时优化能耗、输出质量和群体公平性。方法通过轻量级复杂度与风险预测器，为每个请求估计满足质量与安全约束所需的最小模型规模，并结合实时碳强度信号，将请求分配到合适的模型与硬件组合上。作者将这一过程建模为带约束的优化问题，以平衡潜在质量损失、能源成本以及不同地区和群体之间的公平性要求。与此同时，论文还设计了基于真实 Web 工作负载轨迹的评估方法，从质量、时延和碳排放等多个维度进行分析。实验结果表明，该框架能够在保证服务质量基本可接受的前提下有效降低能耗，并避免弱势群体持续获得较低质量服务的问题。"
    },
    {
      "id": "WWW2026HeteroSim",
      "title": "HeteroSim: Towards High-Fidelity Heterogeneous LLM Training Simulation on GPUs",
      "authors": "Xiaofei Yue#, Fangming Zhao#, Fulun Ye, Jiongchi Yu, Zhaoxuan Li, Ziming Zhao*, Tingting Li*, Jianwei Yin*",
      "year": 2026,
      "venue": "ACM WWW",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "大模型训练模拟",
        "异构计算"
      ],
      "link": "",
      "abstract": "针对异构集群下大语言模型训练系统设计空间巨大、难以高效评估的问题，提出HeteroSim高保真异构LLM训练仿真框架。该方法通过可插拔IR编译器显式刻画并行策略，并结合异构感知的计算规划器与类NCCL的集合通信规划器，在多种异构强度下实现接近真实训练行为的高精度模拟。实验表明，HeteroSim可在分钟级开销下将模拟误差保持在5%以下。"
    },
    {
      "id": "WWW2026RegimeGuard",
      "title": "RegimeGuard: Continual Learning Queue Scheduling for Socially Critical Web Services",
      "authors": "Zhipeng Liu, Ziming Zhao*, Fan Zhang*",
      "year": 2026,
      "venue": "WWW",
      "ccf": "A",
      "core": "A*",
      "thcpl": "A",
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
        "交叉/综合/新兴"
      ],
      "researchDirections": [
        "队列调度",
        "可编程交换机",
        "持续学习"
      ],
      "link": "",
      "abstract": "本论文提出了 RegimeGuard，一种面向可编程交换机队列调度的持续学习框架，旨在提升在线心理咨询、危机热线、远程医疗等社会关键型 Web 服务在网络拥塞下的可靠性。其核心思路是在数据平面提供少量可解释的队列优先级和主动队列管理（AQM）阈值，并由交换机外控制器针对正常期与突发期等反复出现的负载环境持续学习调度策略。为避免在环境切换中遗忘已有有效策略，RegimeGuard结合了经验回放、参数正则化和轻量级适配器等方法，以缓解灾难性遗忘问题。作者在 BMv2 软件交换机上实现了该系统，并通过包含后台流量与社会关键会话的多租户追踪驱动工作负载进行评估。结果表明，相比静态配置、多配置基线和朴素在线学习方法，RegimeGuard能够更有效地降低关键业务的尾时延和 SLO 违约率，并在满足关键目标时提升后台流量吞吐。"
    }
  ],
  "ccfFields": [
    "计算机体系结构/并行与分布计算/存储系统",
    "计算机网络",
    "网络与信息安全",
    "软件工程/系统软件/程序设计语言",
    "数据库/数据挖掘/内容检索",
    "计算机科学理论",
    "计算机图形学与多媒体",
    "人工智能",
    "人机交互与普适计算",
    "交叉/综合/新兴"
  ],
  "directionTree": [
    {
      "label": "量子科技",
      "children": [
        {
          "label": "量子计算与系统",
          "children": [
            {
              "label": "量子硬件与芯片",
              "children": [
                "超导量子处理器",
                "量子芯片设计",
                "量子器件校准",
                "量子EDA"
              ]
            },
            {
              "label": "量子算法与容错",
              "children": [
                "量子模拟",
                "量子纠错",
                "量子误差缓解",
                "量子态制备"
              ]
            },
            {
              "label": "量子经典混合计算",
              "children": [
                "量子任务卸载",
                "量子经典混合加速",
                "量子超算系统模拟"
              ]
            },
            {
              "label": "量子云计算",
              "children": [
                "量子云平台",
                "量子线路部署",
                "量子函数编排"
              ]
            }
          ]
        },
        {
          "label": "量子软件工程",
          "children": [
            {
              "label": "量子程序设计与编译",
              "children": [
                "量子软件语义",
                "量子程序优化",
                "量子线路映射"
              ]
            },
            {
              "label": "量子软件测试与验证",
              "children": [
                "量子程序保真度估计",
                "量子程序验证",
                "量子代码修复"
              ]
            },
            {
              "label": "量子数据集与基准评测",
              "children": [
                "量子程序缺陷基准",
                "量子编译基准",
                "量子芯片仿真数据集"
              ]
            }
          ]
        },
        {
          "label": "量子人工智能",
          "children": [
            {
              "label": "量子机器学习",
              "children": [
                "量子神经网络",
                "量子集成学习",
                "量子持续学习"
              ]
            },
            "量子具身智能",
            {
              "label": "AI for Quantum",
              "children": [
                "智能量子校准",
                "量子线路学习与优化"
              ]
            }
          ]
        },
        {
          "label": "量子网络与通信",
          "children": [
            {
              "label": "量子链路与传输",
              "children": [
                "量子链路选择",
                "链路保真度测量",
                "量子纠缠传输",
                "量子多媒体传输"
              ]
            },
            "量子感知与通信"
          ]
        },
        {
          "label": "后量子密码与安全",
          "children": [
            "后量子加密",
            "混合签名",
            "后量子密码性能评估",
            "后量子密码迁移"
          ]
        }
      ]
    },
    {
      "label": "先进计算与网络",
      "children": [
        {
          "label": "高性能计算与云计算",
          "children": [
            {
              "label": "并行与分布式计算",
              "children": [
                "超级计算",
                "多层次并行优化",
                "异构计算"
              ]
            },
            {
              "label": "云计算与无服务器计算",
              "children": [
                "无服务器计算",
                "云资源编排",
                "冷启动优化",
                "容器运行时"
              ]
            },
            {
              "label": "大数据系统优化",
              "children": [
                "作业运行时间预测",
                "动态资源分配"
              ]
            }
          ]
        },
        {
          "label": "计算机网络与算网融合",
          "children": [
            {
              "label": "算力网络",
              "children": [
                "跨地域资源调度",
                "网络与计算协同"
              ]
            },
            {
              "label": "可编程网络",
              "children": [
                "可编程交换机",
                "智能网卡",
                "网内计算",
                "队列调度"
              ]
            },
            {
              "label": "网络测量与流量分析",
              "children": [
                "加密流量",
                "流量分类",
                "网络流量数据集",
                "服务质量保障"
              ]
            }
          ]
        },
        {
          "label": "云边端协同与空天计算",
          "children": [
            {
              "label": "云边端协同",
              "children": [
                "边缘计算"
              ]
            }
          ]
        },
        {
          "label": "绿色计算与可持续智能",
          "children": [
            "碳感知计算"
          ]
        }
      ]
    },
    {
      "label": "人工智能",
      "children": [
        {
          "label": "人工智能与机器学习",
          "children": [
            {
              "label": "学习方法",
              "children": [
                "强化学习",
                "半监督学习",
                "联邦学习",
                "元学习",
                "持续学习",
                "对比学习"
              ]
            },
            {
              "label": "神经网络与表示学习",
              "children": [
                "图神经网络",
                "循环神经网络",
                "多模态融合"
              ]
            },
            {
              "label": "开放环境学习",
              "children": [
                "开放集识别",
                "新类别发现"
              ]
            },
            {
              "label": "生成式人工智能",
              "children": [
                "文生图",
                "视频生成模型"
              ]
            }
          ]
        },
        {
          "label": "大模型与智能计算系统",
          "children": [
            {
              "label": "大模型训练",
              "children": [
                "数据高效训练",
                "分布式大模型训练",
                "大模型训练模拟"
              ]
            },
            {
              "label": "大模型推理优化",
              "children": [
                "投机解码",
                "KV缓存管理",
                "KV缓存压缩",
                "混合专家模型推理"
              ]
            },
            {
              "label": "大模型服务与调度",
              "children": [
                "大模型服务",
                "请求路由",
                "推理调度"
              ]
            },
            {
              "label": "基础模型与评测",
              "children": [
                "大模型行为评测",
                "大模型软件基础设施"
              ]
            }
          ]
        },
        {
          "label": "智能体与多智能体系统",
          "children": [
            "大模型智能体",
            "多智能体协作",
            "代码智能体",
            "智能体评测"
          ]
        },
        {
          "label": "具身智能与世界模型",
          "children": [
            "具身感知",
            "世界模型",
            "具身导航",
            "机器人动作规划",
            "具身协作",
            "具身动力学建模"
          ]
        }
      ]
    },
    {
      "label": "交叉科学与智能应用",
      "children": [
        {
          "label": "科学计算与科学智能",
          "children": [
            {
              "label": "计算物理",
              "children": [
                "格点量子色动力学",
                "流体动力学",
                "量子多体物理",
                "量子输运"
              ]
            },
            {
              "label": "材料与化学",
              "children": [
                "功能膜材料",
                "光催化材料"
              ]
            },
            "AI for Science"
          ]
        },
        {
          "label": "医学人工智能",
          "children": [
            {
              "label": "医学影像分析",
              "children": [
                "医学图像分割",
                "口腔医学影像"
              ]
            }
          ]
        }
      ]
    },
    {
      "label": "软件工程",
      "children": [
        {
          "label": "智能软件工程",
          "children": [
            "自动程序修复",
            "大模型代码修复",
            "智能代码生成",
            "持续集成维护",
            "软件故障分析"
          ]
        },
        {
          "label": "程序分析与形式化验证",
          "children": [
            "符号执行",
            "形式化验证",
            "密码协议形式化分析",
            "智能合约分析"
          ]
        },
        {
          "label": "软件测试与质量保障",
          "children": [
            "模糊测试",
            "回归测试",
            "可靠性测试",
            "软件缺陷实证研究",
            "软件基准测试",
            "软件供应链分析"
          ]
        },
        {
          "label": "游戏智能与游戏测试",
          "children": [
            "游戏自动化测试",
            "游戏回归测试",
            "游戏智能体"
          ]
        }
      ]
    },
    {
      "label": "网络空间安全",
      "children": [
        {
          "label": "网络与系统安全",
          "children": [
            {
              "label": "网络攻击检测与防御",
              "children": [
                "入侵检测",
                "DDoS攻击与防御",
                "僵尸网络检测",
                "恶意流量检测",
                "未知威胁检测",
                "威胁情报分析"
              ]
            },
            {
              "label": "设备与系统安全",
              "children": [
                "物联网安全",
                "恶意软件检测",
                "系统取证",
                "云安全",
                "内部威胁分析",
                "跨层安全监测"
              ]
            },
            {
              "label": "软件与合约安全",
              "children": [
                "代码安全",
                "漏洞检测",
                "智能合约安全",
                "软件供应链安全"
              ]
            },
            {
              "label": "量子系统安全",
              "children": [
                "量子设备指纹",
                "量子云安全"
              ]
            }
          ]
        },
        {
          "label": "密码学与隐私计算",
          "children": [
            "同态加密",
            "隐私保护推理",
            "隐私集合求交",
            "密钥管理",
            "协同签名"
          ]
        },
        {
          "label": "人工智能安全与可信智能",
          "children": [
            {
              "label": "对抗机器学习",
              "children": [
                "对抗样本生成",
                "对抗样本检测",
                "模型鲁棒性",
                "比特翻转攻击"
              ]
            },
            {
              "label": "模型安全与可信评测",
              "children": [
                "大模型安全",
                "模型隐私保护",
                "神经网络测试",
                "模型可信性评测"
              ]
            },
            {
              "label": "人工智能赋能安全",
              "children": [
                "大模型辅助安全分析",
                "智能威胁检测"
              ]
            }
          ]
        }
      ]
    }
  ],
  "ncsCategories": [
    "NCS",
    "NCS_SUB"
  ],
  "sciZones": [
    "SCI1",
    "SCI2",
    "SCI3",
    "SCI4"
  ]
};
