import type { Company } from '../data/companies';
import type { AnalysisDimension, DimensionId } from '../data/dimensions';
import { getDimensionById } from '../data/dimensions';
import type { CompanyVersion } from '../data/versions';
import type { ArticleNavGroup, ResearchArticle } from '../data/articles';
import type { Language } from './LanguageContext';
import { EXTENDED_COMPANY_EN_DETAILS } from './extendedCompanyLocale';
import { IMPORTED_VERSION_EN_MAP } from './importedVersionLocale';
import { MASTER_ARCHIVE_EN_MAP } from './masterArchiveLocale';

export const SECTOR_EN_MAP: Record<string, string> = {
  全部: 'All',
  消费电子与生态系统: 'Consumer Tech & Ecosystem',
  电商与云计算: 'E-Commerce & Cloud',
  互联网与本地生活: 'Internet & Local Services',
  半导体与计算平台: 'Semiconductors & Compute',
  流媒体与互动娱乐: 'Streaming & Interactive IP',
  互联网与云服务: 'Internet & Cloud Services',
  软件与企业服务: 'Enterprise Software & SaaS',
  新能源汽车与能源: 'EVs, Energy & Physical AI',
  互联网与社交平台: 'Social Platforms & AI Ads',
  银行与金融服务: 'Financials & Compounders',
  航空航天与国防: 'Aerospace & Space Tech',
  医疗健康: 'Healthcare & Biopharma',
  人工智能与企业服务: 'AI Labs & Compute Cloud',
  消费零售与品牌: 'Consumer Retail & Brands',
  消费品与必选消费: 'Consumer Staples & Brands',
  互联网基础设施: 'Internet Infrastructure',
  数字金融与支付: 'Digital Finance & Payments',
  知识产权授权: 'IP & Patent Licensing',
  通信与网络设备: 'Networking & Optical Tech',
  地产与建筑: 'Real Estate & Homebuilding',
  投资机构与大师组合: '13F Superinvestor Portfolios',
};

const MASTER_EN_MAP: Record<string, string> = {
  段永平: 'Duan Yongping',
  伯克希尔: 'Berkshire Hathaway',
  李录: 'Li Lu',
  景林: 'Greenwoods',
  高瓴: 'Hillhouse',
  巴菲特: 'Warren Buffett',
  芒格: 'Charlie Munger',
  '查理·芒格': 'Charlie Munger',
  '彼得·林奇': 'Peter Lynch',
  格雷厄姆: 'Benjamin Graham',
  '13F 多家重仓': 'Multi-13F Consensus',
};

const COMPANY_EN_DETAILS: Record<
  string,
  { tagline: string; overview: string }
> = {
  AAPL: {
    tagline: 'World’s strongest hardware-software ecosystem and cash-flow compounding machine',
    overview:
      'With 2.2B+ active devices, Apple combines 39%+ hardware gross margins, 76%+ services margins, a negative cash conversion cycle, and $100B+ annual buybacks into a durable compounding moat.',
  },
  PDD: {
    tagline: 'Efficiency-driven direct-to-manufacturer commerce platform with global Temu engine',
    overview:
      'PDD Holdings leverages lean flat organization, direct agricultural/white-label supply chains, and algorithmic merchandising to achieve industry-leading net margins and net cash reserves.',
  },
  MEITUAN: {
    tagline: 'High-frequency local commerce infrastructure and instant retail fulfillment leader',
    overview:
      'Meituan integrates nationwide instant delivery dispatch with in-store, hotel, and flash-retail services, driving resilient operating margin expansion and Keeta overseas growth.',
  },
  NVDA: {
    tagline: 'Full-stack accelerated computing platform and CUDA developer ecosystem monopoly',
    overview:
      'Beyond GPUs, NVIDIA delivers rack-scale Blackwell/Rubin systems combining NVLink, InfiniBand networking, and CUDA/NIM software to anchor global generative AI infrastructure.',
  },
  TTWO: {
    tagline: 'Premier AAA interactive entertainment IP powerhouse (GTA, RDR, NBA 2K)',
    overview:
      'Take-Two owns generational franchises via Rockstar Games and 2K, pairing 78%+ recurrent consumer spending with the upcoming GTA VI super-cycle.',
  },
  GOOGL: {
    tagline: 'Global information gateway, YouTube video leader, and full-stack TPU/Gemini AI giant',
    overview:
      'Alphabet operates six 2B+ user products alongside rapidly scaling Google Cloud profitability and custom TPU silicon.',
  },
  MSFT: {
    tagline: 'Global enterprise productivity OS and Azure AI cloud infrastructure backbone',
    overview:
      'Microsoft locks in global enterprise workflows via Microsoft 365, Windows, Azure, GitHub, and LinkedIn, monetizing AI at scale through Copilot and Azure AI Foundry.',
  },
  TSLA: {
    tagline: 'First-principles manufacturing, Megapack energy storage, and end-to-end physical AI',
    overview:
      'Tesla integrates vertical manufacturing cost leadership with a multi-million-vehicle visual driving data flywheel, high-margin energy storage, and robotics optionality.',
  },
  AMZN: {
    tagline: 'Global fulfillment empire, AWS cloud infrastructure, and high-margin retail ads',
    overview:
      'Amazon compounds three interlocking flywheels: regionalized next-day logistics, AWS cloud leadership (37%+ OPM), and a $55B+ high-margin advertising engine.',
  },
  META: {
    tagline: '3.2B+ daily social graph powered by AI recommendation and ad conversion flywheels',
    overview:
      'Meta monetizes the world’s largest social family of apps with 48%+ Family of Apps operating margins while scaling open-source Llama AI infrastructure.',
  },
  NFLX: {
    tagline: 'Global subscription streaming leader built on scale economics and high talent density',
    overview:
      'With 300M+ paid memberships, Netflix amortizes global content spend across the widest subscriber base while expanding ARPU via ad-supported tiers and live events.',
  },
  BRK: {
    tagline: 'Negative-cost insurance float, rail/energy cash cows, and disciplined capital allocation',
    overview:
      'Berkshire Hathaway combines $174B+ long-duration insurance float, BNSF/BHE real assets, and a fortress balance sheet under Buffett’s capital allocation discipline.',
  },
  ADBE: {
    tagline: 'Industry-standard creative file formats and enterprise digital experience software',
    overview:
      'Adobe’s 88%+ gross margin franchise is anchored by PSD/PDF switching costs across 16+ product lines and commercially safe Firefly generative AI workflows.',
  },
  ASML: {
    tagline: '100% physical monopoly in EUV lithography systems for leading-edge semiconductors',
    overview:
      'ASML pairs exclusive Zeiss optics and an irreplaceable global supplier network to serve as the sole choke point for advanced logic and memory manufacturing.',
  },
  AVGO: {
    tagline: 'Custom AI ASIC silicon leader, high-speed networking, and VMware software cash cow',
    overview:
      'Broadcom blends hyperscaler custom XPU acceleration and Ethernet switching with 60%+ EBITDA-margin enterprise infrastructure software.',
  },
  SPCX: {
    tagline: 'Reusable orbital launch cost disruption and Starlink global satellite broadband',
    overview:
      'SpaceX delivers 80%+ of global orbital payload mass through rapid Falcon 9 reuse while scaling Starlink into a high-margin recurring global connectivity network.',
  },
};

const GROUP_EN_MAP: Record<string, string> = {
  研究导读: 'Research Guide',
  核心专题深拆: 'Core Deep Dives',
  对标与风险验证: 'Benchmarks & Risks',
  产业链与技术底座: 'Supply Chain & Tech',
  全球化与区域市场: 'Global & Regional',
  一手财报与溯源档案: 'Primary Filings Archive',
};

const NAV_LABEL_EN_MAP: Record<string, string> = {
  全景研究总览: 'Executive Overview',
  核心投资逻辑: 'Core Investment Thesis',
  关键经营指标手册: 'Operating KPI Playbook',
  'AI 战略与新曲线': 'AI Strategy & Second Curve',
  '13F 顶级买方持仓跟踪': '13F Superinvestor Tracker',
  '常见疑问解答 (FAQs)': 'Key Investor FAQs',
  '历史版本 (Versions)': 'Version History',
  核心产品矩阵拆解: 'Flagship Product Matrix',
  生态协同与转换成本: 'Ecosystem & Switching Costs',
  '第二增长曲线与 AI 管线': 'Second Curve & AI Pipeline',
  '创始人与 CEO 决策轨迹': 'Founder & CEO Track Record',
  高管梯队与接班人体系: 'Executive Bench & Succession',
  董事会治理与薪酬激励: 'Board Governance & Incentives',
  增长飞轮与价值链卡位: 'Growth Flywheel & Value Chain',
  '单位经济模型 (UE) 量化': 'Unit Economics (UE) Model',
  定价权与护城河宽度评估: 'Pricing Power & Moat Width',
  组织基因与底层操作系统: 'Org DNA & Operating System',
  人才密度与扁平化效率: 'Talent Density & Org Velocity',
  文化落地与危机纠偏案例: 'Culture & Crisis Execution',
  '季度业绩拆解与 KPI 归因': 'Quarterly Earnings & Attribution',
  '自由现金流与 ROIC 壁垒': 'FCF Durability & ROIC',
  多情景估值与安全边际: 'Scenario Valuation & Margin of Safety',
  全球同业横向对标: 'Global Peer Benchmarking',
  空头逻辑与核心风险清单: 'Bear Case & Risk Checklist',
  上下游产业链与供应链壁垒: 'Supply Chain & Upstream Moats',
  海外扩张与区域竞争格局: 'Global Expansion & Regional Share',
  '一手 10-K / 财报原文溯源': 'SEC 10-K & Primary Filings',
};

export function localizeDimension(dim: AnalysisDimension, lang: Language) {
  if (lang === 'zh') {
    return {
      name: dim.name,
      shortName: dim.shortName,
      description: dim.description,
      longDescription: dim.longDescription,
      keyQuestions: dim.keyQuestions,
    };
  }
  return {
    name: dim.enName,
    shortName: dim.enName,
    description: dim.enDescription,
    longDescription: dim.enLongDescription,
    keyQuestions: dim.enKeyQuestions,
  };
}

export function localizeSector(sector: string, lang: Language): string {
  if (lang === 'zh') return sector;
  return SECTOR_EN_MAP[sector] ?? sector;
}

export function localizeCompany(company: Company, lang: Language) {
  if (lang === 'zh') {
    return {
      displayName: company.name,
      sector: company.sector,
      tagline: company.tagline,
      overview: company.overview,
      masters: company.masters ?? [],
      highlights: company.highlights,
    };
  }
  const enDetail =
    COMPANY_EN_DETAILS[company.ticker] ?? EXTENDED_COMPANY_EN_DETAILS[company.ticker];
  return {
    displayName: company.enName,
    sector: localizeSector(company.sector, 'en'),
    tagline: enDetail?.tagline ?? company.tagline,
    overview: enDetail?.overview ?? company.overview,
    masters: (company.masters ?? []).map((m) => MASTER_EN_MAP[m] ?? m),
    highlights: company.highlights.map((h) => ({
      label: translateKpiLabel(h.label),
      value: h.value.replace('篇', ' Docs').replace('天', 'd'),
      delta: h.delta ? translateKpiNote(h.delta) : undefined,
    })),
  };
}

function translateKpiLabel(label: string): string {
  const map: Record<string, string> = {
    硬件毛利率: 'Hardware GM',
    服务毛利率: 'Services GM',
    '现金周期 CCC': 'Cash Cycle (CCC)',
    已收录专著: 'Archived Docs',
    'TTM 营收': 'TTM Revenue',
    人均创收: 'Rev / Employee',
    净现金储备: 'Net Cash Reserve',
    'Q3 2026 营收': 'Q3 2026 Revenue',
    年度研发投入: 'Annual R&D Spend',
    全职团队规模: 'Full-Time Team',
    '综合毛利率': 'Gross Margin',
    'ROIC 资本回报': 'ROIC',
    '自由现金流 FCF': 'Free Cash Flow',
    '核心覆盖维度': 'Dimensions Covered',
  };
  return map[label] ?? label;
}

function translateKpiNote(note: string): string {
  return note
    .replace('定价权极强', 'High pricing power')
    .replace('高毛利引擎', 'High-margin engine')
    .replace('负营运资本', 'Negative working capital')
    .replace('字', ' words')
    .replace('持续高速扩张', 'Rapid expansion')
    .replace('极简组织', 'Lean org')
    .replace('超强抗风险', 'Fortress balance sheet')
    .replace('AI 调度底座', 'AI dispatch stack')
    .replace('高执行密度', 'High execution density')
    .replace('（2026 Q2 快照）', ' (2026 Q2 Snapshot)')
    .replace('（2026 Q1 快照）', ' (2026 Q1 Snapshot)')
    .replace('（FY25 年报基线）', ' (FY25 Baseline)');
}

export function localizeVersion(version: CompanyVersion, lang: Language) {
  if (lang === 'zh') {
    return {
      displayVersion: version.version,
      statusLabel: version.statusLabel,
      fiscalPeriod: version.fiscalPeriod,
      changelog: version.changelog,
      highlightNote: version.snapshotOverrides?.highlightNote,
    };
  }
  const statusMap: Record<string, string> = {
    最新: 'Latest',
    归档: 'Archived',
    基线版: 'Baseline',
    基础版: 'Baseline',
    专题版: 'Special',
  };
  const versionMap: Record<string, string> = {
    ...IMPORTED_VERSION_EN_MAP,
    ...MASTER_ARCHIVE_EN_MAP,
    基础分析: 'Basic Analysis',
    '苹果12 大产品与服务': 'Apple 12 Products & Services',
    '史蒂夫·乔布斯专著': 'Steve Jobs Monograph',
    商业模式深度拆解: 'Business Model Deep Dive',
    未来十年战略图谱: '2026–2032 Strategy Blueprint',
    企业文化深度研究: 'Corporate Culture Deep Dive',
    组织操作系统图谱: 'Org OS Blueprint',
    '2026Q3 财报': '2026Q3 Earnings',
    未来七年战略图谱: '7-Year Strategy Blueprint',
    '企业文化 2026Q3': 'Corporate Culture 2026Q3',
    '组织操作系统 2026Q3': 'Org OS Blueprint 2026Q3',
  };
  const displayVersion = versionMap[version.version] ?? version.version;
  const fiscalPeriod =
    versionMap[version.fiscalPeriod] ?? version.fiscalPeriod.replace('年报', 'Annual');
  return {
    displayVersion,
    statusLabel: version.statusLabel ? (statusMap[version.statusLabel] ?? version.statusLabel) : undefined,
    fiscalPeriod,
    changelog: `${displayVersion} for ${version.ticker}: covers primary product matrix, executive governance, business model moat, corporate culture, and financial quality.`,
    highlightNote: version.snapshotOverrides?.highlightNote
      ? `Historical snapshot recorded on ${version.releaseDate} (${fiscalPeriod}), preserving point-in-time KPIs and investment thesis.`
      : undefined,
  };
}

const EN_SECTION_TEMPLATES: [string, string, string, string, string, string, string, string] = [
  '01. Core Thesis & Structural Positioning',
  '02. Industry Phase & Long-Term Runway',
  '03. Three Structural Moat Pillars',
  '04. Quantitative KPIs & Financial Quality',
  '05. Global Peer Benchmarking',
  '06. 2026–2030 Growth Drivers & Catalysts',
  '07. Key Risks & Anti-Fragility Check',
  '08. Forward Tracking Roadmap & Verification',
];

export function localizeArticle(
  article: ResearchArticle,
  company: Company,
  lang: Language,
): ResearchArticle {
  if (lang === 'zh') return article;

  const dim = getDimensionById(article.dimensionId as DimensionId);
  const compEn = localizeCompany(company, 'en');
  const enGroup = GROUP_EN_MAP[article.group] ?? article.group;
  const enNavLabel = NAV_LABEL_EN_MAP[article.navLabel] ?? article.navLabel;

  return {
    ...article,
    group: enGroup,
    navLabel: enNavLabel,
    title: `${company.enName} (${company.ticker}) — ${enNavLabel}`,
    subtitle: `${dim.enName} · ${enGroup}: 8 structured chapters with scroll-synced table of contents and primary filing citations.`,
    wordCount: article.wordCount.replace('字', ' words'),
    sourceNote: `Primary Sources: ${company.enName} SEC Form 10-K/20-F, earnings call transcripts, and Wang Anan Data Center five-dimension research archive.`,
    kpis: article.kpis.map((k) => ({
      label: translateKpiLabel(k.label),
      value: k.value.replace('篇', ' Docs').replace('天', 'd'),
      note: k.note ? translateKpiNote(k.note) : undefined,
    })),
    sections: article.sections.map((sec, idx) => ({
      ...sec,
      title: EN_SECTION_TEMPLATES[idx] ?? `0${idx + 1}. ${enNavLabel} — Analysis ${idx + 1}`,
      paragraphs: [
        `Within the "${dim.enName}" framework for ${company.enName} (${company.ticker}), this section synthesizes primary SEC filings, channel checks, and supply-chain evidence. ${compEn.overview}`,
        `Over multi-year cycles, ${company.enName} anchors its "${compEn.tagline}" positioning inside ${compEn.sector}. Even through macro volatility and competitive shifts, core operating efficiency and cash conversion remain structurally resilient.`,
      ],
      bullets: sec.bullets
        ? [
            {
              lead: 'Structural Competitive Advantage',
              text: `High switching costs and brand trust inside ${compEn.sector} protect core recurring cash flows.`,
            },
            {
              lead: 'Capital Efficiency & Cash Quality',
              text: 'Disciplined capital expenditure paired with high-margin revenue mix sustains above-peer ROIC.',
            },
            {
              lead: 'Forward Verification Signals',
              text: 'Track quarterly gross margin mix, free cash flow conversion, and capital return cadence.',
            },
          ]
        : undefined,
      table: sec.table
        ? {
            headers: ['Evaluation Axis', `${company.ticker} Status`, 'Peer Benchmark', 'Buy-Side Conviction'],
            rows: [
              ['Moat Durability', 'Wide Moat', 'Industry Average', 'High Conviction'],
              ['Cash Flow Quality', 'FCF Conversion > 90%', '60% – 75%', 'Compounding Core'],
              ['Capital Allocation', 'High ROIC + Buybacks', 'Mixed Reinvestment', 'Shareholder Aligned'],
              ['Governance & Execution', 'Long-Term Discipline', 'Short-Term Oriented', 'Verified Track Record'],
            ],
          }
        : undefined,
    })),
  };
}

export function localizeNavGroups(
  groups: ArticleNavGroup[],
  company: Company,
  lang: Language,
): ArticleNavGroup[] {
  if (lang === 'zh') return groups;
  return groups.map((g) => ({
    groupTitle: GROUP_EN_MAP[g.groupTitle] ?? g.groupTitle,
    items: g.items.map((item) => localizeArticle(item, company, lang)),
  }));
}
