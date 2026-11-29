import { COMPANIES } from './companies';
import type { DimensionId } from './dimensions';

export interface CompanyVersion {
  version: string; // e.g. "v20261109Q3"
  ticker: string;
  releaseDate: string; // e.g. "2026-11-09"
  fiscalPeriod: string; // e.g. "2026 Q3"
  isLatest?: boolean;
  statusLabel?: string; // e.g. "最新" | "归档"
  changelog: string;
  updatedDimensions: DimensionId[];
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
      version: 'v20261109Q3',
      ticker: 'AAPL',
      releaseDate: '2026-11-09',
      fiscalPeriod: '2026 Q3',
      isLatest: true,
      statusLabel: '最新',
      changelog:
        '同步最新季报数据：更新服务业务 76.2% 毛利率拆解、Apple Intelligence 端云架构换机弹性及千亿级回购追踪。',
      updatedDimensions: ALL_DIMS,
    },
    {
      version: 'v20260804Q2',
      ticker: 'AAPL',
      releaseDate: '2026-08-04',
      fiscalPeriod: '2026 Q2',
      statusLabel: '归档',
      changelog:
        '跟踪大中华区活跃设备基数企稳信号，补充 WWDC 隐私云计算（Private Cloud Compute）技术壁垒分析。',
      updatedDimensions: ['products-services', 'business-model', 'financial-analysis'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q2 快照）',
        highlightNote: '本快照记录于 2026 Q2 财报发布后，重点评估端侧 AI 发布初期的产品定位与大中华区渠道库存表现。',
      },
    },
    {
      version: 'v20260505Q1',
      ticker: 'AAPL',
      releaseDate: '2026-05-05',
      fiscalPeriod: '2026 Q1',
      statusLabel: '归档',
      changelog:
        '新增 1100 亿美元股票回购授权的 EPS 增厚敏感性测算，修订可穿戴业务阶段性增速假设。',
      updatedDimensions: ['executives-board', 'business-model', 'financial-analysis'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q1 快照）',
        highlightNote: '本快照聚焦库克团队资本配置纪律与大规模注销式回购对长期每股自由现金流的推动。',
      },
    },
    {
      version: 'v20260203FY25',
      ticker: 'AAPL',
      releaseDate: '2026-02-03',
      fiscalPeriod: 'FY2025 年报',
      statusLabel: '基线版',
      changelog:
        '基于 Form 10-K 建立苹果五维基础档案：涵盖 12 大硬件产品矩阵、职能型高管架构与苹果大学文化体系。',
      updatedDimensions: ALL_DIMS,
      snapshotOverrides: {
        kpiSuffix: '（FY25 年报基线）',
        highlightNote: '五维投研体系首个完整基线版本，确立软硬件闭环生态与负现金转换周期分析框架。',
      },
    },
  ],
  PDD: [
    {
      version: 'v20261127Q3',
      ticker: 'PDD',
      releaseDate: '2026-11-27',
      fiscalPeriod: '2026 Q3',
      isLatest: true,
      statusLabel: '最新',
      changelog:
        '更新 Q3 2026 财报深拆：TTM 营收达 ¥450.8B，评估“百亿减免”商家生态投入对短期利润率与长期壁垒的影响。',
      updatedDimensions: ALL_DIMS,
    },
    {
      version: 'v20260826Q2',
      ticker: 'PDD',
      releaseDate: '2026-08-26',
      fiscalPeriod: '2026 Q2',
      statusLabel: '归档',
      changelog:
        '解析管理层电话会关于长期投入与暂不分红回购的表态，更新 Temu 半托管模式欧美本土仓渗透进度。',
      updatedDimensions: ['products-services', 'business-model', 'financial-analysis'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q2 快照）',
        highlightNote: '本版本记录于 2026 Q2 财报季，重点跟踪市场预期重置后的净现金安全边际。',
      },
    },
    {
      version: 'v20260522Q1',
      ticker: 'PDD',
      releaseDate: '2026-05-22',
      fiscalPeriod: '2026 Q1',
      statusLabel: '归档',
      changelog:
        '量化拆解“全站推广”广告工具对国内主站货币化率（Take Rate）的拉动及极简扁平组织人效优势。',
      updatedDimensions: ['business-model', 'corporate-culture', 'financial-analysis'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q1 快照）',
        highlightNote: '本版本深度验证了交易服务与在线营销双引擎在 Q1 的利润爆发弹性。',
      },
    },
  ],
  MEITUAN: [
    {
      version: 'v20261126Q3',
      ticker: 'MEITUAN',
      releaseDate: '2026-11-26',
      fiscalPeriod: '2026 Q3',
      isLatest: true,
      statusLabel: '最新',
      changelog:
        '同步 Q3 2026 业绩（营收 ¥115.56B，+21.6% YoY）：核心本地商业 OPM 显著修复，Keeta 利雅得开城数据纳入模型。',
      updatedDimensions: ALL_DIMS,
    },
    {
      version: 'v20260828Q2',
      ticker: 'MEITUAN',
      releaseDate: '2026-08-28',
      fiscalPeriod: '2026 Q2',
      statusLabel: '归档',
      changelog:
        '验证“神会员”全面打通外卖与到店酒旅后的跨品类核销率提升，跟踪美团优选减亏幅度超预期进展。',
      updatedDimensions: ['products-services', 'business-model', 'financial-analysis'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q2 快照）',
        highlightNote: '本版本聚焦本地生活竞争趋稳后的利润率拐点确认与股票回购执行节奏。',
      },
    },
    {
      version: 'v20260606Q1',
      ticker: 'MEITUAN',
      releaseDate: '2026-06-06',
      fiscalPeriod: '2026 Q1',
      statusLabel: '归档',
      changelog:
        '新增王莆中统管“核心本地商业”组织架构调整专题，梳理 114.7K 员工研发与骑手调度算法底座。',
      updatedDimensions: ['executives-board', 'corporate-culture'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q1 快照）',
        highlightNote: '本版本重点记录到家与到店事业群合并初期的组织协同改革。',
      },
    },
  ],
};

function buildDefaultVersionsFor(ticker: string, latestDate: string): CompanyVersion[] {
  const compact = latestDate.replace(/-/g, '');
  const latestVer = `v${compact}Q3`;
  return [
    {
      version: latestVer,
      ticker,
      releaseDate: latestDate,
      fiscalPeriod: '2026 Q3',
      isLatest: true,
      statusLabel: '最新',
      changelog: '同步 2026 Q3 最新财报与经营数据，更新五大分析维度核心结论与估值跟踪指标。',
      updatedDimensions: ALL_DIMS,
    },
    {
      version: 'v20260815Q2',
      ticker,
      releaseDate: '2026-08-15',
      fiscalPeriod: '2026 Q2',
      statusLabel: '归档',
      changelog: '更新 2026 Q2 中报业绩拆解、业务分部利润率变化与竞争格局跟踪。',
      updatedDimensions: ['products-services', 'business-model', 'financial-analysis'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q2 快照）',
        highlightNote: '本历史快照对应 2026 年中报发布周期的阶段性评估记录。',
      },
    },
    {
      version: 'v20260512Q1',
      ticker,
      releaseDate: '2026-05-12',
      fiscalPeriod: '2026 Q1',
      statusLabel: '归档',
      changelog: '完成一季报经营数据校准，补充高管资本配置记录与组织文化案例。',
      updatedDimensions: ['executives-board', 'corporate-culture', 'financial-analysis'],
      snapshotOverrides: {
        kpiSuffix: '（2026 Q1 快照）',
        highlightNote: '本历史快照对应 2026 年一季报周期的阶段性评估记录。',
      },
    },
    {
      version: 'v20260218FY25',
      ticker,
      releaseDate: '2026-02-18',
      fiscalPeriod: 'FY2025 年报',
      statusLabel: '基线版',
      changelog: '基于年度报告（10-K / 年报）建立五维标准化投研初始基线档案。',
      updatedDimensions: ALL_DIMS,
      snapshotOverrides: {
        kpiSuffix: '（FY25 基线快照）',
        highlightNote: '该公司在五维投研知识库中的首个年度完整基线版本。',
      },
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

export function resolveCompanyVersion(ticker?: string, versionParam?: string | null): CompanyVersion {
  const list = getVersionsForCompany(ticker);
  if (!versionParam) return list[0];
  return list.find((v) => v.version === versionParam) ?? list[0];
}
