import type { DimensionId } from './dimensions';
import { EXTENDED_COMPANIES } from './extendedCompanies';

export interface CompanyMetric {
  label: string;
  value: string;
  delta?: string;
}

export interface Company {
  ticker: string;
  name: string;
  enName: string;
  exchange: string;
  sector: string;
  rating: 'CORE' | 'FOCUS' | 'WATCH';
  is13FOverlap?: boolean;
  masters?: string[];
  reportCount: number;
  wordCountK: number;
  updatedAt: string;
  tagline: string;
  overview: string;
  highlights: CompanyMetric[];
  coveredDimensions: DimensionId[];
  featured?: boolean;
}

export const ALL_DIMENSIONS: DimensionId[] = [
  'products-services',
  'executives-board',
  'business-model',
  'corporate-culture',
  'financial-analysis',
];

export const COMPANIES: Company[] = [
  {
    ticker: 'AAPL',
    name: '苹果',
    enName: 'Apple Inc.',
    exchange: 'NASDAQ',
    sector: '消费电子与生态系统',
    rating: 'CORE',
    is13FOverlap: true,
    masters: ['段永平', '伯克希尔'],
    reportCount: 14,
    wordCountK: 125.5,
    updatedAt: '2026-11-24',
    tagline: '全球最强软硬件一体化消费生态与现金流印钞机',
    overview:
      '苹果以超过 22 亿台活跃设备构筑了消费科技领域最深的生态护城河，硬件端实现 39%+ 毛利率，服务业务以 74%+ 毛利率持续抬升整体盈利质量，并配合负现金转换周期与持续千亿美元级股票回购形成罕见的复利结构。',
    highlights: [
      { label: '硬件毛利率', value: '39.3%', delta: '定价权极强' },
      { label: '服务毛利率', value: '76.2%', delta: '高毛利引擎' },
      { label: '现金周期 CCC', value: '-58 天', delta: '负营运资本' },
      { label: '已收录专著', value: '14 篇', delta: '125.5k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'PDD',
    name: '拼多多',
    enName: 'PDD Holdings',
    exchange: 'NASDAQ',
    sector: '电商与云计算',
    rating: 'CORE',
    is13FOverlap: true,
    masters: ['段永平', '景林', '高瓴'],
    reportCount: 11,
    wordCountK: 86.4,
    updatedAt: '2026-11-27',
    tagline: '极致效率驱动的供应链直连平台与全球化 Temu 引擎',
    overview:
      '拼多多通过极简 SKU 推荐机制、农业与白牌供应链直连以及高人效扁平化组织，实现了全球电商罕见的净利率与现金积累能力；海外 Temu 则在全托管与半托管模式迭代中重塑跨境零售效率。',
    highlights: [
      { label: 'TTM 营收', value: '¥450.8B', delta: '持续高速扩张' },
      { label: '人均创收', value: '行业领先', delta: '极简组织' },
      { label: '净现金储备', value: '堡垒级', delta: '超强抗风险' },
      { label: '已收录专著', value: '11 篇', delta: '86.4k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'MEITUAN',
    name: '美团',
    enName: 'Meituan',
    exchange: '03690.HK',
    sector: '互联网与本地生活',
    rating: 'CORE',
    reportCount: 11,
    wordCountK: 79.2,
    updatedAt: '2026-11-26',
    tagline: '高频履约网络构筑的本地生活基础设施与即时零售龙头',
    overview:
      '美团以覆盖全国的即时配送调度网络与超 11 万名全职员工的高密度研发体系，打通到家、到店酒旅与闪购即时零售，在 Q3 2026 展现强劲的核心本地商业经营利润率修复与海外 Keeta 增长弹性。',
    highlights: [
      { label: 'Q3 2026 营收', value: '¥115.6B', delta: '+21.6% YoY' },
      { label: '年度研发投入', value: '¥26.0B', delta: 'AI 调度底座' },
      { label: '全职团队规模', value: '114.7K', delta: '高执行密度' },
      { label: '已收录专著', value: '11 篇', delta: '79.2k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'NVDA',
    name: '英伟达',
    enName: 'NVIDIA Corp.',
    exchange: 'NASDAQ',
    sector: '半导体与计算平台',
    rating: 'CORE',
    reportCount: 8,
    wordCountK: 68.5,
    updatedAt: '2026-11-22',
    tagline: 'AI 算力时代的全栈加速计算平台与 CUDA 生态垄断者',
    overview:
      '英伟达早已超越单一 GPU 芯片厂商，凭借芯片架构（Blackwell/Rubin）+ NVLink 互联 + InfiniBand 网络 + CUDA/NIM 软件栈的整机系统级交付，占据全球生成式 AI 基础设施核心价值链。',
    highlights: [
      { label: '数据中心占比', value: '88%+', delta: 'AI 基础设施核心' },
      { label: '综合毛利率', value: '75.0%', delta: '全栈系统溢价' },
      { label: '软件壁垒', value: 'CUDA', delta: '500万+ 开发者' },
      { label: '已收录专著', value: '8 篇', delta: '68.5k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'TTWO',
    name: 'Take-Two',
    enName: 'Take-Two Interactive',
    exchange: 'NASDAQ',
    sector: '流媒体与互动娱乐',
    rating: 'CORE',
    reportCount: 15,
    wordCountK: 141.6,
    updatedAt: '2026-11-25',
    tagline: 'GTA / RDR / NBA 2K 殿堂级游戏 IP 帝国与 D2C 变现龙头',
    overview:
      'Take-Two 坐拥 Rockstar Games（GTA、荒野大镖客）、2K（NBA 2K、文明、无主之地）与 Zynga 移动矩阵，凭借稀缺的十年一剑顶级 3A IP 打造超长生命周期经常性玩家消费（RCS）。',
    highlights: [
      { label: '核心王牌 IP', value: 'GTA VI', delta: '全球娱乐核弹' },
      { label: '经常性消费', value: '78%+', delta: '长尾现金流' },
      { label: 'IP 专题拆解', value: '14 篇', delta: '全矩阵覆盖' },
      { label: '已收录专著', value: '15 篇', delta: '141.6k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'GOOGL',
    name: '谷歌',
    enName: 'Alphabet Inc.',
    exchange: 'NASDAQ',
    sector: '互联网与云服务',
    rating: 'CORE',
    is13FOverlap: true,
    masters: ['段永平', '李录'],
    reportCount: 6,
    wordCountK: 54.8,
    updatedAt: '2026-11-20',
    tagline: '全球信息入口、YouTube 视频霸主与全栈自研 AI 巨头',
    overview:
      'Alphabet 拥有搜索、YouTube、Android、Chrome、Cloud 与自研 TPU + Gemini 全栈 AI 能力，在 AI Overviews 重塑搜索体验的同时，Google Cloud 利润率持续释放。',
    highlights: [
      { label: '核心产品矩阵', value: '6 大', delta: '十亿级用户产品' },
      { label: 'AI 算力底座', value: 'TPU + Gemini', delta: '端到端自研' },
      { label: '云业务趋势', value: '加速盈利', delta: '企业级渗透' },
      { label: '已收录专著', value: '6 篇', delta: '54.8k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'MSFT',
    name: '微软',
    enName: 'Microsoft Corp.',
    exchange: 'NASDAQ',
    sector: '软件与企业服务',
    rating: 'CORE',
    reportCount: 5,
    wordCountK: 42.5,
    updatedAt: '2026-11-19',
    tagline: '全球企业级生产力操作系统与 Azure AI 云平台底座',
    overview:
      '微软以 Microsoft 365、Windows、Azure、GitHub 与 LinkedIn 构建了不可替代的企业数字化基础设施，正通过 Copilot 与 Azure AI Foundry 将 AI 能力规模化变现。',
    highlights: [
      { label: '企业软件粘性', value: '极高', delta: '全球 500 强标配' },
      { label: '经营利润率', value: '44%+', delta: '规模效应卓越' },
      { label: '信用评级', value: 'AAA', delta: '极致资产质量' },
      { label: '已收录专著', value: '5 篇', delta: '42.5k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'TSLA',
    name: '特斯拉',
    enName: 'Tesla, Inc.',
    exchange: 'NASDAQ',
    sector: '新能源汽车与能源',
    rating: 'FOCUS',
    reportCount: 5,
    wordCountK: 40.7,
    updatedAt: '2026-11-18',
    tagline: '物理世界 AI、电动车第一性原理制造与储能网络先行者',
    overview:
      '特斯拉正从纯电动车制造商演进为集 FSD 端到端自动驾驶、Cybercab 无人出行、Megapack 电网储能与 Optimus 人形机器人于一体的物理 AI 平台企业。',
    highlights: [
      { label: '能源业务增速', value: '高速扩张', delta: 'Megapack 放量' },
      { label: '智驾底座', value: 'FSD 端到端', delta: '纯视觉数据飞轮' },
      { label: '制造哲学', value: '第一性原理', delta: '一体化压铸' },
      { label: '已收录专著', value: '5 篇', delta: '40.7k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'AMZN',
    name: '亚马逊',
    enName: 'Amazon.com, Inc.',
    exchange: 'NASDAQ',
    sector: '电商与云计算',
    rating: 'CORE',
    reportCount: 6,
    wordCountK: 49.9,
    updatedAt: '2026-11-21',
    tagline: '全球履约物流帝国、AWS 云基础设施与高毛利零售广告三引擎',
    overview:
      '亚马逊通过数十年重资产投入建成不可复制的次日/当日达履约网络，并借由 Prime 会员锁客、AWS 云计算与站内零售广告实现利润率结构性跃升。',
    highlights: [
      { label: '核心利润引擎', value: 'AWS + 广告', delta: '高毛利双轮' },
      { label: '会员生态', value: '2亿+ Prime', delta: '高频复购锁客' },
      { label: '文化支柱', value: '16 条准则', delta: 'Day 1 基因' },
      { label: '已收录专著', value: '6 篇', delta: '49.9k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'META',
    name: 'Meta',
    enName: 'Meta Platforms',
    exchange: 'NASDAQ',
    sector: '互联网与社交平台',
    rating: 'FOCUS',
    reportCount: 6,
    wordCountK: 49.1,
    updatedAt: '2026-11-17',
    tagline: '覆盖全球超 32 亿日活用户的社交图谱与开源 AI 广告引擎',
    overview:
      'Meta 凭借 Facebook、Instagram、WhatsApp 形成的全球最大社交网络，结合开源大模型 Llama 与 AI 推荐算法大幅提升用户时长与广告转化 ROI。',
    highlights: [
      { label: 'Family DAP', value: '32.9亿+', delta: '全球社交垄断' },
      { label: '开源 AI 模型', value: 'Llama', delta: '生态标准制定' },
      { label: '核心应用利润率', value: '48%+', delta: '超强现金创造' },
      { label: '已收录专著', value: '6 篇', delta: '49.1k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'NFLX',
    name: '奈飞',
    enName: 'Netflix, Inc.',
    exchange: 'NASDAQ',
    sector: '流媒体与互动娱乐',
    rating: 'FOCUS',
    reportCount: 6,
    wordCountK: 42.2,
    updatedAt: '2026-11-16',
    tagline: '全球订阅制流媒体霸主与“自由与责任”高人才密度文化范本',
    overview:
      '奈飞在流媒体大战中率先实现规模盈利与强劲自由现金流，并通过打击账号共享、广告分层套餐与全球本土化内容工业化生产，确立难以撼动的订阅规模优势。',
    highlights: [
      { label: '全球付费会员', value: '3亿+', delta: '规模断层领先' },
      { label: '商业模式', value: '订阅 + 广告', delta: 'ARPU 稳步抬升' },
      { label: '组织文化', value: '自由与责任', delta: '极高人才密度' },
      { label: '已收录专著', value: '6 篇', delta: '42.2k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'BRK',
    name: '伯克希尔',
    enName: 'Berkshire Hathaway',
    exchange: 'NYSE',
    sector: '银行与金融服务',
    rating: 'CORE',
    is13FOverlap: true,
    masters: ['巴菲特', '查理·芒格', '段永平'],
    reportCount: 5,
    wordCountK: 36.8,
    updatedAt: '2026-11-15',
    tagline: '保险浮存金 + 实体铁路能源 + 顶级股权配置的终极复利机器',
    overview:
      '伯克希尔·哈撒韦以低成本甚至负成本的保险浮存金为燃料，结合高度去中心化的信任文化与纪律严明的资本配置，缔造了长达六十年的长期复利传奇。',
    highlights: [
      { label: '保险浮存金', value: '$170B+', delta: '低成本长久期资金' },
      { label: '管理结构', value: '高度分权', delta: '总部不足 30 人' },
      { label: '现金储备', value: '历史峰值', delta: '极致安全边际' },
      { label: '已收录专著', value: '5 篇', delta: '36.8k 字' },
    ],
    coveredDimensions: [...ALL_DIMENSIONS],
    featured: true,
  },
  {
    ticker: 'ADBE',
    name: 'Adobe',
    enName: 'Adobe Inc.',
    exchange: 'NASDAQ',
    sector: '软件与企业服务',
    rating: 'FOCUS',
    reportCount: 5,
    wordCountK: 87.0,
    updatedAt: '2026-11-14',
    tagline: '全球数字创意工作流标准制定者与 16 大核心软件生态',
    overview:
      'Adobe 以 Creative Cloud、Document Cloud 与 Experience Cloud 垄断专业创意与文档工作流，正通过商用合规生成式 AI 模型 Firefly 重塑创作者生产力。',
    highlights: [
      { label: '单篇峰值深度', value: '87.0k 字', delta: '16 产品线深拆' },
      { label: '综合毛利率', value: '88%+', delta: '顶级 SaaS 质量' },
      { label: 'AI 护城河', value: 'Firefly', delta: '版权合规优势' },
      { label: '已收录专著', value: '5 篇', delta: '87.0k 字' },
    ],
    coveredDimensions: ['products-services', 'business-model', 'financial-analysis'],
  },
  {
    ticker: 'ASML',
    name: '阿斯麦',
    enName: 'ASML Holding',
    exchange: 'NASDAQ',
    sector: '半导体与计算平台',
    rating: 'FOCUS',
    reportCount: 6,
    wordCountK: 28.6,
    updatedAt: '2026-11-12',
    tagline: '人类精密工业皇冠明珠：全球唯一 EUV 光刻机垄断供应商',
    overview:
      'ASML 在先进制程 EUV 及 High-NA EUV 光刻领域拥有 100% 市场份额，依托蔡司光学与全球顶级供应链协作网络，成为摩尔定律延续的绝对咽喉。',
    highlights: [
      { label: 'EUV 市占率', value: '100%', delta: '物理级绝对垄断' },
      { label: '装机服务收入', value: '高粘性', delta: '全生命周期绑定' },
      { label: '技术代差', value: 'High-NA', delta: '领先一代以上' },
      { label: '已收录专著', value: '6 篇', delta: '28.6k 字' },
    ],
    coveredDimensions: ['products-services', 'executives-board', 'business-model', 'corporate-culture'],
  },
  {
    ticker: 'AVGO',
    name: '博通',
    enName: 'Broadcom Inc.',
    exchange: 'NASDAQ',
    sector: '半导体与计算平台',
    rating: 'CORE',
    is13FOverlap: true,
    masters: ['13F 多家重仓'],
    reportCount: 5,
    wordCountK: 23.8,
    updatedAt: '2026-11-11',
    tagline: '定制 AI 芯片 ASIC 霸主与 VMware 高现金流基础软件帝国',
    overview:
      '陈福阳领导下的博通以极致的并购整合与利润率纪律闻名，形成“AI 定制 ASIC + 高速网络交换芯片 + 企业级基础软件”的高自由现金流双轮驱动格局。',
    highlights: [
      { label: '定制 AI 芯片', value: 'ASIC 龙头', delta: '深度绑定云巨头' },
      { label: 'EBITDA 利润率', value: '60%+', delta: '顶级运营纪律' },
      { label: '13F 共识', value: '机构重仓', delta: '现金流复利标的' },
      { label: '已收录专著', value: '5 篇', delta: '23.8k 字' },
    ],
    coveredDimensions: ['products-services', 'business-model', 'corporate-culture', 'financial-analysis'],
  },
  {
    ticker: 'SPCX',
    name: 'SpaceX',
    enName: 'Space Exploration Technologies',
    exchange: 'PRIVATE',
    sector: '航空航天与国防',
    rating: 'FOCUS',
    reportCount: 6,
    wordCountK: 51.3,
    updatedAt: '2026-11-10',
    tagline: '可回收火箭绝对垄断者与 Starlink 全球低轨卫星通信霸主',
    overview:
      'SpaceX 以 Falcon 9 彻底重写全球航天发射成本曲线，依托 Starlink 现金牛反哺 Starship 完全可重复使用重型运载火箭，开创商业航天全新时代。',
    highlights: [
      { label: '全球发射占比', value: '80%+', delta: '入轨载荷垄断' },
      { label: 'Starlink 订阅', value: '高速增长', delta: '全球通信基础设施' },
      { label: '下代系统', value: 'Starship', delta: '量级降本引擎' },
      { label: '已收录专著', value: '6 篇', delta: '51.3k 字' },
    ],
    coveredDimensions: ['products-services', 'executives-board', 'business-model', 'corporate-culture'],
  },
  ...EXTENDED_COMPANIES,
];

export const SECTORS = Array.from(new Set(COMPANIES.map((c) => c.sector)));

export function getCompanyByTicker(ticker?: string): Company {
  const upper = ticker?.toUpperCase();
  return COMPANIES.find((c) => c.ticker === upper) ?? COMPANIES[0];
}
