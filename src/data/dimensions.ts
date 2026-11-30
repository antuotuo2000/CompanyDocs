import { STUDIO_ENABLED } from '../config';

export type DimensionId =
  | 'business-model'
  | 'products-services'
  | 'executives-board'
  | 'corporate-culture'
  | 'financial-analysis';

export interface AnalysisDimension {
  id: DimensionId;
  name: string;
  enName: string;
  shortName: string;
  description: string;
  enDescription: string;
  longDescription: string;
  enLongDescription: string;
  accentColor: string;
  softBg: string;
  keyQuestions: string[];
  enKeyQuestions: string[];
  reportCount: number;
  iconKey: 'products' | 'executives' | 'business' | 'culture' | 'financial';
}

export interface ExtendedModule {
  id: string;
  name: string;
  enName: string;
  description: string;
  enDescription: string;
  to: string;
  external?: boolean;
  iconKey: 'companies' | 'masters' | 'matrix' | 'archive';
}

export const DIMENSIONS: AnalysisDimension[] = [
  {
    id: 'business-model',
    name: '商业模式',
    enName: 'Business Model',
    shortName: '商业模式',
    description: '增长飞轮、单位经济模型与竞争壁垒推演。',
    enDescription: 'Growth flywheels, unit economics, value-chain positioning, and competitive moats.',
    longDescription:
      '解构企业赚钱的底层机器：从价值链卡位、双边网络效应、规模经济到现金转换周期，量化商业护城河的宽度与深度。',
    enLongDescription:
      'Deconstructing the underlying profit engine: value-chain power, network effects, economies of scale, and cash conversion cycles to quantify moat width and durability.',
    accentColor: '#047857',
    softBg: '#ECFDF5',
    keyQuestions: [
      '商业飞轮的启动引擎与正向增强回路是什么？',
      '毛利率、履约成本与获客效率的长期趋势如何？',
      '面对跨界竞争与技术范式转移，护城河是否稳固？',
    ],
    enKeyQuestions: [
      'What drives the flywheel and its self-reinforcing feedback loops?',
      'What are the long-term trends in gross margin, fulfillment cost, and CAC?',
      'How durable is the moat against cross-industry rivals and tech shifts?',
    ],
    reportCount: 64,
    iconKey: 'business',
  },
  {
    id: 'products-services',
    name: '产品与服务',
    enName: 'Products & Services',
    shortName: '产品与服务',
    description: '全产品矩阵、核心护城河与软硬件生态拆解。',
    enDescription: 'Full product portfolio, pricing power, and hardware-software ecosystem teardown.',
    longDescription:
      '系统盘点企业的核心产品线、服务体系、技术栈与定价权，评估客户粘性、生态协同与新品类扩张空间。',
    enLongDescription:
      'Systematic inventory of core product lines, service architecture, technology stack, and pricing power to evaluate customer stickiness, ecosystem lock-in, and new category runway.',
    accentColor: '#007FFF',
    softBg: '#F0F7FF',
    keyQuestions: [
      '核心产品矩阵如何协同构建高转换成本？',
      '客户真实痛点、付费意愿与生命周期价值如何？',
      '未来 3–5 年最具确定性的第二增长曲线是什么？',
    ],
    enKeyQuestions: [
      'How do flagship products interlock to build high switching costs?',
      'What are core customer pain points, willingness to pay, and LTV?',
      'What is the highest-conviction second growth curve over the next 3–5 years?',
    ],
    reportCount: 68,
    iconKey: 'products',
  },
  {
    id: 'executives-board',
    name: '高管与董事',
    enName: 'Executives & Board',
    shortName: '高管与董事',
    description: '创始人基因、核心高管履历与董事会治理结构。',
    enDescription: 'Founder DNA, executive track records, capital allocation, and board governance.',
    longDescription:
      '追踪创始人与关键决策者的历史决策轨迹、资本配置能力、股权激励结构与接班人梯队，判断组织掌舵人的长期信用。',
    enLongDescription:
      'Tracking founder and executive decision history, capital allocation discipline, equity incentive alignment, and succession depth to judge long-term stewardship.',
    accentColor: '#B45309',
    softBg: '#FFFBEB',
    keyQuestions: [
      '创始人及核心高管是否具备长期主义与卓越资本配置能力？',
      '董事会独立性与管理层激励是否与长期股东利益一致？',
      '关键人物变动风险与核心梯队传承机制如何？',
    ],
    enKeyQuestions: [
      'Do founders and executives demonstrate long-termism and strong capital allocation?',
      'Are board independence and compensation incentives aligned with long-term shareholders?',
      'How resilient are succession planning and key-person risk controls?',
    ],
    reportCount: 52,
    iconKey: 'executives',
  },
  {
    id: 'corporate-culture',
    name: '企业文化',
    enName: 'Corporate Culture',
    shortName: '企业文化',
    description: '组织基因、人才密度、激励机制与运营系统。',
    enDescription: 'Organizational DNA, talent density, incentive design, and operating cadence.',
    longDescription:
      '穿透口号与公关叙事，观察真实的组织架构、决策机制、人才密度与容错文化——这是商业模式能否跨周期复制的底层操作系统。',
    enLongDescription:
      'Looking past slogans to examine real org structure, decision velocity, talent density, and error-correction mechanisms — the OS behind repeatable execution.',
    accentColor: '#BE185D',
    softBg: '#FDF2F8',
    keyQuestions: [
      '企业文化是真正落地的运营系统，还是墙上的标语？',
      '组织如何保持高人才密度并抵御大公司病？',
      '面对战略转折点，组织执行力与纠偏速度如何？',
    ],
    enKeyQuestions: [
      'Is corporate culture a real operating system or just wall slogans?',
      'How does the organization preserve talent density and fight bureaucracy?',
      'How fast does execution adapt at strategic inflection points?',
    ],
    reportCount: 54,
    iconKey: 'culture',
  },
  {
    id: 'financial-analysis',
    name: '财报分析',
    enName: 'Financial Analysis',
    shortName: '财报分析',
    description: '季度业绩深拆、自由现金流壁垒与估值测算。',
    enDescription: 'Quarterly earnings teardown, free cash flow durability, ROIC, and valuation ranges.',
    longDescription:
      '基于一手 SEC 10-K/20-F 与港交所财报原文，追踪营收质量、利润率归因、资本开支回报（ROIC）、股东回报与多情景估值区间。',
    enLongDescription:
      'Built directly from SEC 10-K/20-F and HKEX filings to track revenue quality, margin attribution, ROIC, shareholder returns, and scenario-based DCF valuation.',
    accentColor: '#4338CA',
    softBg: '#EEF2FF',
    keyQuestions: [
      '营收增速背后的量价驱动与可持续性如何？',
      '自由现金流转化率、ROIC 与资产负债表安全边际怎样？',
      '回购分红与再投资的资本配置优先级是否最优？',
    ],
    enKeyQuestions: [
      'What are the volume vs. pricing drivers behind revenue growth?',
      'How strong are FCF conversion, ROIC, and balance-sheet margin of safety?',
      'Is capital allocation between buybacks, dividends, and reinvestment optimal?',
    ],
    reportCount: 61,
    iconKey: 'financial',
  },
];

export const EXTENDED_MODULES: ExtendedModule[] = [
  {
    id: 'all-companies',
    name: '全量公司标的库',
    enName: 'All Covered Companies',
    description: '按行业与五维覆盖度检索全部核心上市公司。',
    enDescription: 'Browse and filter all covered public companies by sector and moat rating.',
    to: '/companies',
    iconKey: 'companies',
  },
  {
    id: '13f-masters',
    name: '13F 大师持仓交集',
    enName: '13F Superinvestor Overlap',
    description: '追踪段永平、李录与伯克希尔等买方重仓标的。',
    enDescription: 'Track high-conviction holdings shared by Berkshire, H&H, and Himalaya.',
    to: '/companies?filter=13f',
    iconKey: 'masters',
  },
  STUDIO_ENABLED
    ? {
        id: 'coverage-matrix',
        name: '文章编辑后台 Studio',
        enName: 'Content Studio CMS',
        description: '可视化编辑研究专著章节、KPI 与发布新版本。',
        enDescription: 'Visually edit research chapters, KPIs, and publish fiscal releases.',
        to: '/studio',
        iconKey: 'matrix',
      }
    : {
        id: 'coverage-matrix',
        name: '历史发版记录',
        enName: 'Release Version Archive',
        description: '按公司查看每个财报季的研究版本与更新说明。',
        enDescription: 'Review quarterly research snapshots and changelogs by company.',
        to: '/versions/AAPL',
        iconKey: 'matrix',
      },
  {
    id: 'original-archive',
    name: '原版 GPTDOCS 档案',
    enName: 'Legacy GPTDOCS Archive',
    description: '访问原站 82 家标的与 271 篇静态 HTML 专著。',
    enDescription: 'Open the original archive of 82 companies and 271 static monographs.',
    to: 'https://antuotuo2000.github.io/GPTDOCS/',
    external: true,
    iconKey: 'archive',
  },
];

export function getDimensionById(id?: string): AnalysisDimension {
  return DIMENSIONS.find((d) => d.id === id) ?? DIMENSIONS[0];
}
