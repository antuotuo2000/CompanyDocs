import { COMPANIES } from './companies';
import type { DimensionId } from './dimensions';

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

const ALL_DIMS: DimensionId[] = [
  'products-services',
  'executives-board',
  'business-model',
  'corporate-culture',
  'financial-analysis',
];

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
      version: '基础分析',
      ticker: 'AAPL',
      releaseDate: '2026-11-09',
      fiscalPeriod: '基础分析',
      isLatest: false,
      statusLabel: '基础版',
      changelog:
        '完成苹果五维基础分析档案：覆盖核心软硬件产品矩阵、服务业务 76.2% 毛利率拆解、管理层资本配置纪律与长期复利护城河评估。',
      updatedDimensions: ALL_DIMS,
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
      updatedDimensions: ALL_DIMS,
    },
  ],
  MEITUAN: [
    {
      version: '基础分析',
      ticker: 'MEITUAN',
      releaseDate: '2026-11-26',
      fiscalPeriod: '基础分析',
      isLatest: true,
      statusLabel: '最新',
      changelog:
        '完成美团五维基础分析档案：覆盖即时配送履约网络、核心本地商业利润率结构、组织研发密度与海外 Keeta 拓展追踪。',
      updatedDimensions: ALL_DIMS,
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
      updatedDimensions: ALL_DIMS,
    },
  ];
}

export function getVersionsForCompany(ticker?: string): CompanyVersion[] {
  const upper = (ticker ?? 'AAPL').toUpperCase();
  if (CURATED_VERSIONS[upper]) {
    return CURATED_VERSIONS[upper];
  }
  const company = COMPANIES.find((c) => c.ticker === upper) ?? COMPANIES[0];
  return buildDefaultVersionsFor(company.ticker, company.updatedAt);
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
  return normalizeDimensionVersions(scoped.length > 0 ? scoped : all);
}

export function resolveCompanyVersion(
  ticker?: string,
  versionParam?: string | null,
  dimensionId?: DimensionId,
): CompanyVersion {
  const list = dimensionId
    ? getVersionsForCompanyDimension(ticker, dimensionId)
    : getVersionsForCompany(ticker);
  if (!versionParam) return list[0];
  return list.find((v) => v.version === versionParam) ?? list[0];
}
