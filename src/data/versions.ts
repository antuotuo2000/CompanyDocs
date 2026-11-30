import { COMPANIES } from './companies';
import type { DimensionId } from './dimensions';
import { IMPORTED_CURATED_VERSIONS } from './importedVersions';
import { MASTER_ARCHIVE_VERSIONS } from './masterArchiveVersions';

export interface CompanyVersion {
  version: string; // e.g. "基础分析"
  ticker: string;
  releaseDate: string; // e.g. "2026-11-09"
  fiscalPeriod: string; // e.g. "基础分析"
  isLatest?: boolean;
  statusLabel?: string; // e.g. "最新"
  changelog: string;
  updatedDimensions: DimensionId[];
  customHtmlReport?: {
    dimensionId: DimensionId;
    src: string;
  };
  snapshotOverrides?: {
    kpiSuffix?: string;
    highlightNote?: string;
  };
}

// 基础分析 is kept ONLY under 商业模式 (business-model); all other 4 dimensions show only dedicated reports
const BASIC_ANALYSIS_DIMS: DimensionId[] = ['business-model'];

const CURATED_VERSIONS: Record<string, CompanyVersion[]> = {
  AAPL: [
    {
      version: '苹果12 大产品与服务',
      ticker: 'AAPL',
      releaseDate: '2026-11-29',
      fiscalPeriod: '苹果12 大产品与服务',
      isLatest: true,
      statusLabel: '最新',
      changelog:
        '发布《苹果 12 大产品与服务》全景专题研报中枢：100% 覆盖 iPhone、Mac、iPad、Apple Watch、AirPods、Vision Pro、Apple TV/HomePod、OS/Apple Intelligence、App Store、iCloud、Apple Pay 及内容订阅 12 大板块深度拆解。',
      updatedDimensions: ['products-services'],
      customHtmlReport: {
        dimensionId: 'products-services',
        src: './reports/apple-12-products.html',
      },
    },
    {
      version: '史蒂夫·乔布斯专著',
      ticker: 'AAPL',
      releaseDate: '2026-11-29',
      fiscalPeriod: '史蒂夫·乔布斯专著',
      isLatest: false,
      statusLabel: '最新',
      changelog:
        '发布《史蒂夫·乔布斯 Steve Jobs (1955–2011) 深度商业与产品战略研究报告》：全景复盘 2×2 产品矩阵、Whole Widget 四重护城河、NeXT/Pixar 三幕演进与管理遗产。',
      updatedDimensions: ['executives-board'],
      customHtmlReport: {
        dimensionId: 'executives-board',
        src: './reports/apple-steve-jobs.html',
      },
    },
    {
      version: '商业模式深度拆解',
      ticker: 'AAPL',
      releaseDate: '2026-11-29',
      fiscalPeriod: '商业模式深度拆解',
      isLatest: false,
      statusLabel: '最新',
      changelog:
        '发布《苹果公司 Apple Inc. (AAPL) 商业模式架构深度拆解》：涵盖五阶价值链传导沙盘、服务利润池瀑布流、多设备棘轮单客 LTV、负营运资本与缩股复利推演器。',
      updatedDimensions: ['business-model'],
      customHtmlReport: {
        dimensionId: 'business-model',
        src: './reports/apple-business-model.html',
      },
    },
    {
      version: '未来十年战略图谱',
      ticker: 'AAPL',
      releaseDate: '2026-11-29',
      fiscalPeriod: '未来十年战略图谱',
      isLatest: false,
      statusLabel: '专题版',
      changelog:
        '发布《苹果公司 2026–2032 未来战略与新增长曲线观测站》：推演特努斯新政与三阶时间窗、六大增长引擎深潜、反共识轻资产 AI、C1X/N1 全芯主权与 2030 七万亿市值期权组装器。',
      updatedDimensions: ['business-model'],
      customHtmlReport: {
        dimensionId: 'business-model',
        src: './reports/apple-future-horizon.html',
      },
    },
    {
      version: '企业文化深度研究',
      ticker: 'AAPL',
      releaseDate: '2026-11-29',
      fiscalPeriod: '企业文化深度研究',
      isLatest: false,
      statusLabel: '最新',
      changelog:
        '发布《苹果公司 Apple Inc. (AAPL) 企业文化与组织架构深度研究报告》：系统拆解职能制架构、单一损益表、专家领导专家、DRI 机制、苹果大学及三代接班演进。',
      updatedDimensions: ['corporate-culture'],
      customHtmlReport: {
        dimensionId: 'corporate-culture',
        src: './reports/apple-culture-analysis.html',
      },
    },
    {
      version: '组织操作系统图谱',
      ticker: 'AAPL',
      releaseDate: '2026-11-29',
      fiscalPeriod: '组织操作系统图谱',
      isLatest: false,
      statusLabel: '专题版',
      changelog:
        '发布《苹果企业文化与组织操作系统图谱：单一损益表、专家治企与三代传承》：交互式拆解单一 P&L 拓扑、四大文化基因罗盘、三代治理时间轴与组织熵增模拟器。',
      updatedDimensions: ['corporate-culture'],
      customHtmlReport: {
        dimensionId: 'corporate-culture',
        src: './reports/apple-org-os.html',
      },
    },
    {
      version: '基础分析',
      ticker: 'AAPL',
      releaseDate: '2026-11-09',
      fiscalPeriod: '基础分析',
      isLatest: false,
      statusLabel: '基础版',
      changelog:
        '完成苹果五维基础分析档案：覆盖核心软硬件产品矩阵、服务业务 76.2% 毛利率拆解、管理层资本配置纪律与长期复利护城河评估。',
      updatedDimensions: BASIC_ANALYSIS_DIMS,
    },
  ],
  PDD: [
    {
      version: '基础分析',
      ticker: 'PDD',
      releaseDate: '2026-11-27',
      fiscalPeriod: '基础分析',
      isLatest: true,
      statusLabel: '最新',
      changelog:
        '完成拼多多五维基础分析档案：覆盖主站供应链直连效率、Temu 全球化模型、扁平化组织人效与财务现金储备评估。',
      updatedDimensions: BASIC_ANALYSIS_DIMS,
    },
  ],
  MEITUAN: [
    {
      version: '2026Q3 财报',
      ticker: 'MEITUAN',
      releaseDate: '2026-11-29',
      fiscalPeriod: '2026Q3 财报',
      isLatest: true,
      statusLabel: '最新',
      changelog:
        '发布《美团 2026Q3 财报深度分析与商业观测站》：拆解营收 ¥1,156 亿（+21.6% YoY）、净利润 ¥20.7 亿扭亏为盈、核心本地商业经营利润 ¥57 亿、新业务减亏至 ¥13 亿及 LongCat-2.5 / Keeta 出海进展。',
      updatedDimensions: ['financial-analysis'],
      customHtmlReport: {
        dimensionId: 'financial-analysis',
        src: './reports/meituan-2026q3-financial.html',
      },
    },
    {
      version: '未来七年战略图谱',
      ticker: 'MEITUAN',
      releaseDate: '2026-11-29',
      fiscalPeriod: '未来七年战略图谱',
      isLatest: false,
      statusLabel: '最新',
      changelog:
        '发布《美团 2026–2032 未来战略与新增长曲线观测站》：推演核心本地商业协同、不做“Token 工厂”的闭环 AI、小象超市全渠道、Keeta 出海盈利与 M-Drone 4L 低空物流六大增长引擎。',
      updatedDimensions: ['business-model'],
      customHtmlReport: {
        dimensionId: 'business-model',
        src: './reports/meituan-7yr-strategy.html',
      },
    },
    {
      version: '企业文化 2026Q3',
      ticker: 'MEITUAN',
      releaseDate: '2026-11-29',
      fiscalPeriod: '企业文化 2026Q3',
      isLatest: false,
      statusLabel: '最新',
      changelog:
        '发布《美团企业文化与组织架构深度研究报告（2026Q3）》：围绕核心本地商业大一统、苦练基本功、高频打低频与三代战役演进复盘组织韧性。',
      updatedDimensions: ['corporate-culture'],
      customHtmlReport: {
        dimensionId: 'corporate-culture',
        src: './reports/meituan-culture-2026q3.html',
      },
    },
    {
      version: '组织操作系统 2026Q3',
      ticker: 'MEITUAN',
      releaseDate: '2026-11-29',
      fiscalPeriod: '组织操作系统 2026Q3',
      isLatest: false,
      statusLabel: '专题版',
      changelog:
        '发布《美团企业文化与组织操作系统图谱（2026Q3）》：全景拆解大一统拓扑、四大文化基因罗盘、中国巨头组织基因光谱对比与补贴战抗压模拟器。',
      updatedDimensions: ['corporate-culture'],
      customHtmlReport: {
        dimensionId: 'corporate-culture',
        src: './reports/meituan-org-os-2026q3.html',
      },
    },
    {
      version: '基础分析',
      ticker: 'MEITUAN',
      releaseDate: '2026-11-26',
      fiscalPeriod: '基础分析',
      isLatest: false,
      statusLabel: '基础版',
      changelog:
        '完成美团五维基础分析档案：覆盖即时配送履约网络、核心本地商业利润率结构、组织研发密度与海外 Keeta 拓展追踪。',
      updatedDimensions: BASIC_ANALYSIS_DIMS,
    },
  ],
};

function buildDefaultVersionsFor(ticker: string, latestDate: string): CompanyVersion[] {
  return [
    {
      version: '基础分析',
      ticker,
      releaseDate: latestDate,
      fiscalPeriod: '基础分析',
      isLatest: true,
      statusLabel: '最新',
      changelog: '完成该公司五大标准化维度基础分析档案，涵盖产品服务、高管治理、商业模式、企业文化与财报质量评估。',
      updatedDimensions: BASIC_ANALYSIS_DIMS,
    },
  ];
}

export function getVersionsForCompany(ticker?: string): CompanyVersion[] {
  const upper = (ticker ?? 'AAPL').toUpperCase();
  const curated = CURATED_VERSIONS[upper];
  const imported = [
    ...(IMPORTED_CURATED_VERSIONS[upper] ?? []),
    ...(MASTER_ARCHIVE_VERSIONS[upper] ?? []),
  ];

  if (curated && imported.length > 0) {
    // Keep hand-curated reports first, append imported reports that don't duplicate existing (dimension + version), then keep 基础分析 last
    const baseEntries = curated.filter((v) => !v.customHtmlReport);
    const curatedReports = curated.filter((v) => Boolean(v.customHtmlReport));
    const seen = new Set(
      curatedReports.map((v) => `${v.customHtmlReport?.dimensionId}::${v.version}`),
    );
    const extraImported = imported.filter(
      (v) => !seen.has(`${v.customHtmlReport?.dimensionId}::${v.version}`),
    );
    const merged = [...curatedReports, ...extraImported, ...baseEntries];
    return merged.map((v, idx) => ({
      ...v,
      isLatest: idx === 0,
      statusLabel: idx === 0 ? '最新' : v.statusLabel,
    }));
  }

  if (curated) {
    return curated;
  }

  const company = COMPANIES.find((c) => c.ticker === upper) ?? COMPANIES[0];
  const baseList = buildDefaultVersionsFor(company.ticker, company.updatedAt);

  if (imported.length > 0) {
    const merged = [
      ...imported,
      {
        ...baseList[0],
        isLatest: false,
        statusLabel: '基础版',
      },
    ];
    return merged.map((v, idx) => ({
      ...v,
      isLatest: idx === 0,
      statusLabel: idx === 0 ? '最新' : v.statusLabel,
    }));
  }

  return baseList;
}

export function normalizeDimensionVersions(list: CompanyVersion[]): CompanyVersion[] {
  return list.map((v, idx) => ({
    ...v,
    isLatest: idx === 0,
    statusLabel: idx === 0 ? '最新' : v.statusLabel === '最新' ? '基础版' : v.statusLabel,
  }));
}

export function getVersionsForCompanyDimension(
  ticker?: string,
  dimensionId?: DimensionId,
): CompanyVersion[] {
  const all = getVersionsForCompany(ticker);
  if (!dimensionId) return all;
  const scoped = all.filter((v) => v.updatedDimensions.includes(dimensionId));
  return normalizeDimensionVersions(scoped);
}

export function resolveCompanyVersion(
  ticker?: string,
  versionParam?: string | null,
  dimensionId?: DimensionId,
): CompanyVersion | null {
  const list = dimensionId
    ? getVersionsForCompanyDimension(ticker, dimensionId)
    : getVersionsForCompany(ticker);
  if (list.length === 0) return null;
  if (!versionParam) return list[0];
  return list.find((v) => v.version === versionParam) ?? list[0];
}
