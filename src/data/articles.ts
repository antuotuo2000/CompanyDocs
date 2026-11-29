import { getCompanyByTicker, type Company } from './companies';
import { getDimensionById, type DimensionId } from './dimensions';

export interface ArticleSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: { lead: string; text: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ResearchArticle {
  slug: string;
  group: string;
  navLabel: string;
  ticker: string;
  dimensionId: DimensionId;
  title: string;
  subtitle: string;
  updatedAt: string;
  wordCount: string;
  sourceNote: string;
  isNew?: boolean;
  kpis: { label: string; value: string; note?: string }[];
  sections: ArticleSection[];
}

export interface ArticleNavGroup {
  groupTitle: string;
  items: ResearchArticle[];
}

interface PageBlueprint {
  slugSuffix: string;
  group: string;
  navLabel: string;
  isNew?: boolean;
  wordCount: string;
  sectionTitles: [string, string, string, string, string, string, string, string];
}

const DIMENSION_DEEP_DIVE_PAGES: Record<DimensionId, PageBlueprint[]> = {
  'products-services': [
    {
      slugSuffix: 'product-matrix',
      group: '核心专题深拆',
      navLabel: '核心产品矩阵拆解',
      isNew: true,
      wordCount: '19.4k 字',
      sectionTitles: [
        '01. 旗舰产品线收入与利润贡献全景',
        '02. 核心硬件/软件技术底座代差分析',
        '03. 产品分层策略与客单价（ASP）演进',
        '04. 用户高频场景覆盖与使用时长占比',
        '05. 跨产品协同与生态交叉销售漏斗',
        '06. 供应链垂直整合与交付成本优势',
        '07. 客户净推荐值（NPS）与留存率追踪',
        '08. 产品生命周期阶段与迭代路线图',
      ],
    },
    {
      slugSuffix: 'ecosystem-lockin',
      group: '核心专题深拆',
      navLabel: '生态协同与转换成本',
      wordCount: '15.2k 字',
      sectionTitles: [
        '01. 账户、数据与工作流三重锁定机制',
        '02. 开发者与第三方合作伙伴生态规模',
        '03. 平台抽佣率与生态健康度平衡点',
        '04. 存量老客迁移摩擦成本量化测算',
        '05. 家庭/企业多席位渗透率提升路径',
        '06. 隐私安全与合规标准构筑的隐性壁垒',
        '07. 竞品补贴挖角历史案例复盘',
        '08. 生态粘性中长期监测指标体系',
      ],
    },
    {
      slugSuffix: 'second-curve-pipeline',
      group: '核心专题深拆',
      navLabel: '第二增长曲线与 AI 管线',
      isNew: true,
      wordCount: '16.8k 字',
      sectionTitles: [
        '01. AI 原生功能嵌入进展与商业化定价',
        '02. 新兴品类孵化方法论与资源倾斜度',
        '03. 海外新兴市场本土化产品适配策略',
        '04. B2B 企业级/高阶增值服务扩张空间',
        '05. 研发管线商业化落地的里程碑节点',
        '06. 新业务早期单位经济模型（UE）验证',
        '07. 潜在天花板（TAM）重估测算',
        '08. 2026–2030 新品贡献营收敏感性分析',
      ],
    },
  ],
  'executives-board': [
    {
      slugSuffix: 'founder-ceo-track',
      group: '核心专题深拆',
      navLabel: '创始人与 CEO 决策轨迹',
      isNew: true,
      wordCount: '17.6k 字',
      sectionTitles: [
        '01. 掌舵人创业背景与底层商业世界观',
        '02. 历次行业危机与战略转折点决策复盘',
        '03. 过往十年资本配置（研发/并购/回购）成绩单',
        '04. 言行一致性：过往股东信承诺兑现度检验',
        '05. 对待短期华尔街预期与长期壁垒的取舍',
        '06. 核心业务亲历度与一线细节掌控方式',
        '07. 关键失误坦诚度与战略纠偏响应速度',
        '08. 掌舵人长期留任预期与精力分配评估',
      ],
    },
    {
      slugSuffix: 'executive-bench',
      group: '核心专题深拆',
      navLabel: '高管梯队与接班人体系',
      wordCount: '13.9k 字',
      sectionTitles: [
        '01. 核心管理层组织架构图与汇报关系',
        '02. 业务线核心负责人司龄与战功盘点',
        '03. 内部培养晋升与外部空降高管比例',
        '04. 技术工程高管在最高决策层的话语权',
        '05. 关键岗位（CFO / COO / CTO）稳定性分析',
        '06. 潜在 CEO 接班人梯队储备与考察机制',
        '07. 近三年核心高管离职流向与竞业影响',
        '08. 管理团队代际传承风险综合评级',
      ],
    },
    {
      slugSuffix: 'board-compensation',
      group: '核心专题深拆',
      navLabel: '董事会治理与薪酬激励',
      wordCount: '12.4k 字',
      sectionTitles: [
        '01. 股权结构、投票权设计与控制权稳固度',
        '02. 董事会独立董事背景与专业互补性',
        '03. 审计、薪酬与提名委员会运作有效性',
        '04. CEO 及高管薪酬包结构（底薪/奖金/PSU）',
        '05. 股权激励考核锚点（ROIC / FCF / TSR）质量',
        '06. SBC 股份支付费用占营收及现金流比重',
        '07. 管理层个人持股增减持历史记录穿透',
        '08. 中小股东权益保护与公司治理综合评分',
      ],
    },
  ],
  'business-model': [
    {
      slugSuffix: 'flywheel-value-chain',
      group: '核心专题深拆',
      navLabel: '增长飞轮与价值链卡位',
      isNew: true,
      wordCount: '20.1k 字',
      sectionTitles: [
        '01. 商业模式底层公理与第一性原理拆解',
        '02. 产业链上下游利润池分布与卡位优势',
        '03. 核心增长飞轮启动条件与正向增强回路',
        '04. 双边/多边网络效应密度与跨边协同',
        '05. 规模经济曲线：固定成本摊薄斜率测算',
        '06. 负营运资本与上下游账期议价权分析',
        '07. 轻重资产配比选择与自由现金流效率',
        '08. 商业飞轮减速潜在阻力与破局支点',
      ],
    },
    {
      slugSuffix: 'unit-economics',
      group: '核心专题深拆',
      navLabel: '单位经济模型与变现引擎',
      wordCount: '16.5k 字',
      sectionTitles: [
        '01. 核心收入流拆分：经常性收入与交易收入',
        '02. 单客获客成本（CAC）与自然流量占比',
        '03. 客户生命周期价值（LTV）与留存衰减曲线',
        '04. 货币化率（Take Rate）构成与提升空间',
        '05. 履约、算力或交付边际成本下降路径',
        '06. 高毛利增值业务（广告/服务/订阅）接力机制',
        '07. 成熟市场与成长市场 UE 模型分层对比',
        '08. 稳态经营利润率（OPM）天花板推演',
      ],
    },
    {
      slugSuffix: 'pricing-power-moat',
      group: '核心专题深拆',
      navLabel: '护城河宽度与定价权实证',
      wordCount: '14.8k 字',
      sectionTitles: [
        '01. 四大护城河来源（无形资产/转换成本/网络/成本）评级',
        '02. 历次产品提价后的销量与流失率弹性实证',
        '03. 通胀周期下原材料与人力成本向下游传导力',
        '04. 品牌心智占领与默认入口（Default）稀缺价值',
        '05. 资本密集度门槛对潜在新进入者的威慑',
        '06. 技术范式迁移期护城河的延续或重构验证',
        '07. 跨界巨头进攻受挫的典型历史战役复盘',
        '08. 十年维度商业模式可预测性与久期评估',
      ],
    },
  ],
  'corporate-culture': [
    {
      slugSuffix: 'culture-dna-values',
      group: '核心专题深拆',
      navLabel: '核心价值观与组织基因',
      isNew: true,
      wordCount: '15.9k 字',
      sectionTitles: [
        '01. 文化起源：早期生存环境塑造的组织底色',
        '02. 核心价值观准则如何转化为日常考核红线',
        '03. 客户导向与长期主义在一线业务中的落点',
        '04. 对待失败与前瞻性试错的容忍边界设计',
        '05. 内部沟通坦诚度与去政治化信息流动机制',
        '06. 危机时刻（竞争奇袭/转型阵痛）的组织凝聚力',
        '07. 文化手册/内部大学案例沉淀与新员工同化',
        '08. 企业文化真实落地度与外部口碑交叉验证',
      ],
    },
    {
      slugSuffix: 'org-efficiency-talent',
      group: '核心专题深拆',
      navLabel: '组织架构、人效与人才密度',
      wordCount: '14.3k 字',
      sectionTitles: [
        '01. 职能制 vs 事业部制：组织形态与战略匹配度',
        '02. 管理层级跨度与一线决策授权颗粒度',
        '03. 人均营收、人均创利与同行人效五年对比',
        '04. 顶尖工程与产品人才招聘标准及留存机制',
        '05. 绩效分布、末位淘汰与超额回报激励体系',
        '06. AI 工具普及对内部研发与运营人效的放大',
        '07. 抵御“大公司病”与部门墙内耗的制度解药',
        '08. 全球跨时区团队协同与文化稀释防范',
      ],
    },
    {
      slugSuffix: 'operating-system',
      group: '核心专题深拆',
      navLabel: '内部运营系统与执行力',
      wordCount: '13.7k 字',
      sectionTitles: [
        '01. 战略规划（OKR / 年度复盘）到月度执行闭环',
        '02. 单一直接责任人（DRI）与跨部门协同规则',
        '03. 数据驱动文化：核心经营看板与异常响应速度',
        '04. 资源动态调配：重点战役“饱和式投入”能力',
        '05. 低效项目果断止损与关停复盘纪律',
        '06. 成本节俭意识（Frugality）在日常费用中的体现',
        '07. 合规风控与商业扩张速度的内部制衡机制',
        '08. 组织进化力：过去十年三次关键自我革新复盘',
      ],
    },
  ],
  'financial-analysis': [
    {
      slugSuffix: 'latest-earnings-deepdive',
      group: '核心专题深拆',
      navLabel: '最新季报业绩深度拆解',
      isNew: true,
      wordCount: '21.3k 字',
      sectionTitles: [
        '01. 核心财务成绩单速览：营收/利润超预期归因',
        '02. 分业务板块与分地理区域收入增速拆解',
        '03. 量价拆分：核心增长来自客群扩张还是单价抬升',
        '04. 递延收入、RPO 与前瞻需求景气度先导信号',
        '05. 经营性费用（研发/销售/管理）杠杆释放节奏',
        '06. 非经常性损益剔除后的核心经营利润成色',
        '07. 下季度管理层业绩指引（Guidance）保守度评估',
        '08. 季报后关键盈利预测模型参数上调/下修说明',
      ],
    },
    {
      slugSuffix: 'margins-cashflow-roic',
      group: '核心专题深拆',
      navLabel: '利润率、现金流与 ROIC 质量',
      wordCount: '17.2k 字',
      sectionTitles: [
        '01. 五年毛利率演进轨迹与产品组合优化贡献',
        '02. 经营利润率（OPM）与同行盈利能力剪刀差',
        '03. 自由现金流转化率（FCF / Net Income）含金量',
        '04. 资本开支（CapEx）强度与未来折旧摊销压力',
        '05. 营运资本周转效率（应收/存货/应付天数拆解）',
        '06. 投入资本回报率（ROIC）与加权资本成本（WACC）利差',
        '07. 资产负债表稳健度：净现金储备与债务久期结构',
        '08. 股东回报兑现：股票回购注销节奏与股息率追踪',
      ],
    },
    {
      slugSuffix: 'dcf-valuation-scenarios',
      group: '核心专题深拆',
      navLabel: '多情景估值模型与安全边际',
      isNew: true,
      wordCount: '15.6k 字',
      sectionTitles: [
        '01. 估值方法论选择：DCF、分部加总（SOTP）与稳态 PE',
        '02. 未来五年核心营收与自由现金流复合增速假设',
        '03. 折现率（WACC）与永续增长率敏感性矩阵',
        '04. 悲观/基准/乐观三情景目标估值区间测算',
        '05. 当前市场隐含预期（Reverse DCF）反推检验',
        '06. 历史十年估值中枢（PE / EV-FCF）分位点对比',
        '07. 剔除账面净现金后的核心业务真实估值倍数',
        '08. 潜在重估催化剂（Catalysts）与建仓安全边际锚点',
      ],
    },
  ],
};

function getOverviewBlueprints(): PageBlueprint[] {
  return [
    {
      slugSuffix: 'overview',
      group: '研究导读',
      navLabel: '全景研究总览',
      wordCount: '18.5k 字',
      sectionTitles: [
        '01. 核心研究结论与一句话商业本质',
        '02. 行业所处阶段与长期空间定位',
        '03. 三大结构性竞争支柱深度拆解',
        '04. 关键量化指标与财务质量画像',
        '05. 全球同业竞争身位横向校准',
        '06. 2026–2030 中长期增长驱动引擎',
        '07. 核心风险边界与反脆弱性评估',
        '08. 下阶段核心跟踪路标与验证清单',
      ],
    },
    {
      slugSuffix: 'investment-thesis',
      group: '研究导读',
      navLabel: '核心投资逻辑',
      wordCount: '12.8k 字',
      sectionTitles: [
        '01. 长期复利核心假设（3–5 年视角）',
        '02. 市场共识与我们差异化认知的来源',
        '03. 护城河加宽还是收窄的边际证据',
        '04. 资本配置效率与股东回报友好度',
        '05. 商业模型抗通胀与跨周期特征',
        '06. 关键看多期权（AI / 出海 / 新业务）重估弹性',
        '07. 逻辑证伪条件（何时应当果断退出）',
        '08. 综合投研评级与跟踪优先级说明',
      ],
    },
    {
      slugSuffix: 'kpi-handbook',
      group: '研究导读',
      navLabel: '关键经营指标手册',
      wordCount: '10.6k 字',
      sectionTitles: [
        '01. 核心经营指标（KPI）口径定义与演进',
        '02. 量价驱动拆解与季节性波动规律',
        '03. 分部利润率与成本费用结构透视',
        '04. 用户规模、活跃度与单客贡献追踪',
        '05. 研发转化效率与资本开支回报追踪',
        '06. 现金转换周期与资产周转健康度',
        '07. 管理层指引历史准确度回溯检验',
        '08. 季度财报速读“五分钟核心核对表”',
      ],
    },
    {
      slugSuffix: 'ai-catalysts',
      group: '研究导读',
      navLabel: 'AI 战略与新曲线',
      isNew: true,
      wordCount: '14.2k 字',
      sectionTitles: [
        '01. AI 技术栈布局与自研/合作路线选择',
        '02. 核心产品 AI 商业化提价与付费渗透率',
        '03. 内部研发与运营提效对费用率的改善',
        '04. 算力与基础设施资本开支（CapEx）节奏',
        '05. 专有数据闭环构筑的差异化模型壁垒',
        '06. 新兴业务形态对既有商业模式的防御或颠覆',
        '07. 同业 AI 落地进度横向评分表',
        '08. 未来四年 AI 增量收入贡献敏感性测算',
      ],
    },
    {
      slugSuffix: '13f-holdings-note',
      group: '研究导读',
      navLabel: '13F 顶级买方持仓跟踪',
      isNew: true,
      wordCount: '9.4k 字',
      sectionTitles: [
        '01. 代表性长线买方机构重仓历史复盘',
        '02. 近四个季度机构增减持动作与仓位占比',
        '03. 价值派与成长派买方的核心共识交集',
        '04. 建仓成本区间估算与持有久期特征',
        '05. 大师公开访谈与股东信相关论述摘录',
        '06. 机构分歧点：获利了结还是继续加仓',
        '07. 筹码结构稳定性与长期股东基础分析',
        '08. 买方视角长期复利启示录',
      ],
    },
    {
      slugSuffix: 'faq-notes',
      group: '研究导读',
      navLabel: '常见疑问解答 (FAQs)',
      wordCount: '8.8k 字',
      sectionTitles: [
        '01. 如何理解该公司当前的估值水平与历史中枢？',
        '02. 主营业务渗透率接近高位后靠什么持续增长？',
        '03. 海外业务面临的地缘与监管风险有多大？',
        '04. 管理层股份支付费用（SBC）是否稀释股东利益？',
        '05. 若宏观消费走弱，哪块业务最具防御韧性？',
        '06. 竞争对手低价补贴是否会侵蚀核心毛利率？',
        '07. 账面巨额现金未来最可能的配置方向是什么？',
        '08. 普通投资者跟踪该标的只需盯紧哪三个指标？',
      ],
    },
  ];
}

function getExtendedGroupBlueprints(): PageBlueprint[] {
  return [
    {
      slugSuffix: 'supply-chain-tech',
      group: '产业链与技术底座',
      navLabel: '上下游议价权拆解',
      wordCount: '13.5k 字',
      sectionTitles: [
        '01. 核心上游供应商结构与替代弹性',
        '02. 关键技术专利群与软硬一体壁垒',
        '03. 规模采购带来的BOM/履约成本优势',
        '04. 下游渠道掌控力与直营（D2C）占比',
        '05. 存货周转与应付账款占款能力评估',
        '06. 产能排他性协议与供应链安全冗余',
        '07. 技术迭代周期中的研发费用转化率',
        '08. 产业链利润分配主导权十年演变',
      ],
    },
    {
      slugSuffix: 'global-expansion',
      group: '全球化与区域市场',
      navLabel: '跨区域增长版图',
      wordCount: '12.9k 字',
      sectionTitles: [
        '01. 本土大本营市场份额稳固度与现金牛角色',
        '02. 欧美成熟高客单价市场品牌溢价能力',
        '03. 亚太、拉美与中东新兴市场渗透斜率',
        '04. 跨文化本地化运营与合规团队建设',
        '05. 区域定价策略差异与购买力平价适配',
        '06. 跨国税务筹划与外汇风险对冲机制',
        '07. 海外本土龙头反击战经典案例剖析',
        '08. 全球化收入占比提升对估值中枢的影响',
      ],
    },
    {
      slugSuffix: 'primary-filings-index',
      group: '一手财报与溯源档案',
      navLabel: '年报与电话会索引',
      wordCount: '11.0k 字',
      sectionTitles: [
        '01. 历年 SEC 10-K / 20-F / 港交所年报核心章节导读',
        '02. 重要会计政策、收入确认与折旧年限审视',
        '03. 表外承诺、租赁负债与或有事项排查',
        '04. 分部报告口径调整历史与还原对比',
        '05. 近八个季度 Earnings Call 核心问答汇编',
        '06. Investor Day 长期战略蓝图复盘',
        '07. 第三方行业高频交叉验证数据源清单',
        '08. 原站静态深度专著档案映射索引',
      ],
    },
  ];
}

function getBenchmarkBlueprints(): PageBlueprint[] {
  return [
    {
      slugSuffix: 'peer-benchmark',
      group: '对标与风险验证',
      navLabel: '全球同业横向对标',
      wordCount: '14.1k 字',
      sectionTitles: [
        '01. 全球可比公司样本池选取与业务重叠度',
        '02. 市场份额五年迁移趋势与集中度（CR3）',
        '03. 产品力、渠道力与技术栈深度对比',
        '04. 毛利率与经营利润率差异拆解',
        '05. 研发强度与人均产出效率横向排名',
        '06. 自由现金流回报率与股东还原力度对比',
        '07. 估值溢价/折价合理性交叉回归分析',
        '08. 竞争终局推演与龙头胜出确定性结论',
      ],
    },
    {
      slugSuffix: 'bull-bear-qa',
      group: '对标与风险验证',
      navLabel: '多空博弈与买方十问',
      wordCount: '13.2k 字',
      sectionTitles: [
        '01. 核心争议一：存量主业增速拐点与渗透率天花板',
        '02. 核心争议二：新业务投入期利润率承压的持续时间',
        '03. 核心争议三：行业竞争加剧是否会动摇定价权',
        '04. 核心争议四：AI 资本开支回报（ROI）能否闭环',
        '05. 核心争议五：地缘政治、关税与跨国监管冲击量化',
        '06. 管理层近四季度电话会高频追问与回应实录',
        '07. 多头情景（Bull）与空头情景（Bear）概率赋权',
        '08. 买方实证核查结论与预期差总结',
      ],
    },
    {
      slugSuffix: 'risk-stress-test',
      group: '对标与风险验证',
      navLabel: '风险清单与极端压力测试',
      wordCount: '11.9k 字',
      sectionTitles: [
        '01. 反垄断诉讼与平台监管政策潜在冲击测算',
        '02. 宏观消费疲软情景下的收入回撤弹性测试',
        '03. 颠覆性技术路线替代风险与防御窗口期',
        '04. 供应链集中度与单一区域外部扰动预案',
        '05. 汇率波动与海外市场本地化合规挑战',
        '06. 核心人才流失或组织官僚化早期预警信号',
        '07. 极端悲观情景下净现金与自由现金流底线估值',
        '08. 风险缓释机制与动态仓位风控建议',
      ],
    },
  ];
}

function buildSectionFromTitle(
  company: Company,
  dimName: string,
  navLabel: string,
  secTitle: string,
  index: number,
): ArticleSection {
  const id = `sec-0${index + 1}`;
  const paragraphs = [
    `围绕 ${company.name} (${company.ticker}) 在「${dimName} · ${navLabel}」中的“${secTitle.slice(4)}”议题，我们结合公开财报、行业高频跟踪数据及上下游产业链验证进行结构化拆解。${company.overview}`,
    `从长期演进趋势观察，${company.name} 依托「${company.tagline}」的鲜明战略卡位，在该环节展现出显著优于行业平均水平的抗周期韧性与规模杠杆。即便在外部宏观或竞争扰动阶段，核心经营指标依然维持在健康阈值之内。`,
  ];

  const section: ArticleSection = {
    id,
    title: secTitle,
    paragraphs,
  };

  if (index % 3 === 0) {
    section.bullets = [
      {
        lead: '结构性竞争优势：',
        text: `在「${company.sector}」关键节点建立高转换成本与品牌信任，持续巩固存量基本盘。`,
      },
      {
        lead: '经营效率与规模效应：',
        text: '随着业务体量扩张，研发、基础设施与履约管理成本被高效摊薄，推动利润率中枢稳步上移。',
      },
      {
        lead: '长期跟踪验证锚点：',
        text: '在后续季度财报中重点核验核心增速、高毛利分部占比与自由现金流转化率的匹配度。',
      },
    ];
  }

  if (index === 3 || index === 6) {
    section.table = {
      headers: ['观测维度', `${company.name} 当前表现`, '对标基准水平', '阶段评估结论'],
      rows: company.highlights.map((h) => [
        h.label,
        h.value,
        h.delta ?? '行业中枢之上',
        '核心指标稳健兑现',
      ]),
    };
  }

  return section;
}

function buildArticleFromBlueprint(
  company: Company,
  dimensionId: DimensionId,
  bp: PageBlueprint,
): ResearchArticle {
  const dim = getDimensionById(dimensionId);
  return {
    slug: `${company.ticker.toLowerCase()}-${dimensionId}-${bp.slugSuffix}`,
    group: bp.group,
    navLabel: bp.navLabel,
    ticker: company.ticker,
    dimensionId,
    title: `${company.name} (${company.ticker}) — ${bp.navLabel}`,
    subtitle: `「${dim.name}」模块 · ${bp.group}专题：共 8 节完整拆解，可通过右侧「本页目录 · CONTENTS」快速定位或跟随阅读进度自动高亮。`,
    updatedAt: company.updatedAt,
    wordCount: bp.wordCount,
    sourceNote: `数据溯源：${company.enName} 公开年报 (10-K/20-F)、季报电话会纪要及「王安安 · 数据中心」五维投研档案。`,
    isNew: bp.isNew,
    kpis: company.highlights.map((h) => ({
      label: h.label,
      value: h.value,
      note: h.delta,
    })),
    sections: bp.sectionTitles.map((secTitle, idx) =>
      buildSectionFromTitle(company, dim.name, bp.navLabel, secTitle, idx),
    ),
  };
}

export function getArticlesFor(ticker: string, dimensionId: DimensionId): ResearchArticle[] {
  const company = getCompanyByTicker(ticker);
  const blueprints: PageBlueprint[] = [
    ...getOverviewBlueprints(),
    ...DIMENSION_DEEP_DIVE_PAGES[dimensionId],
    ...getBenchmarkBlueprints(),
    ...getExtendedGroupBlueprints(),
  ];
  return blueprints.map((bp) => buildArticleFromBlueprint(company, dimensionId, bp));
}

export function getArticleGroupsFor(ticker: string, dimensionId: DimensionId): ArticleNavGroup[] {
  const articles = getArticlesFor(ticker, dimensionId);
  const groupOrder = [
    '研究导读',
    '核心专题深拆',
    '对标与风险验证',
    '产业链与技术底座',
    '全球化与区域市场',
    '一手财报与溯源档案',
  ];
  return groupOrder.map((groupTitle) => ({
    groupTitle,
    items: articles.filter((a) => a.group === groupTitle),
  }));
}

export function getArticleBySlug(
  ticker: string,
  dimensionId: DimensionId,
  slug?: string,
): ResearchArticle {
  const list = getArticlesFor(ticker, dimensionId);
  if (!slug) return list[0];
  return list.find((a) => a.slug === slug) ?? list[0];
}

export function getAllSearchableArticles(): ResearchArticle[] {
  const dims: DimensionId[] = [
    'products-services',
    'executives-board',
    'business-model',
    'corporate-culture',
    'financial-analysis',
  ];
  const featuredTickers = ['AAPL', 'PDD', 'MEITUAN', 'NVDA', 'TTWO', 'GOOGL', 'MSFT', 'TSLA'];
  const results: ResearchArticle[] = [];
  for (const t of featuredTickers) {
    for (const d of dims) {
      results.push(...getArticlesFor(t, d).slice(0, 4));
    }
  }
  return results;
}
