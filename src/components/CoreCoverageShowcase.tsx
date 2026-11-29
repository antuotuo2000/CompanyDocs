import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import MemoryRoundedIcon from '@mui/icons-material/MemoryRounded';
import MovieFilterRoundedIcon from '@mui/icons-material/MovieFilterRounded';
import PrecisionManufacturingRoundedIcon from '@mui/icons-material/PrecisionManufacturingRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

interface CoverageRow {
  ticker: string;
  name: string;
  enName: string;
  moatType: string;
  roicDisplay: string;
  roicFillPct: number;
  fillTone: 'green' | 'amber' | 'rose';
  statusLabel: '核心重仓' | '重点跟踪' | '深度覆盖';
  statusTone: 'green' | 'blue' | 'amber';
  version: string;
  fcfSummary: string;
  valuationAnchor: string;
  coreThesis: string;
}

interface CoverageCategory {
  id: string;
  title: string;
  description: string;
  tableHeading: string;
  icon: React.ReactNode;
  rows: CoverageRow[];
}

const COVERAGE_CATEGORIES: CoverageCategory[] = [
  {
    id: 'tech-ecosystem',
    title: '消费科技与全栈计算生态',
    description: '覆盖智能终端闭环、企业生产力系统与 AI 加速计算基础设施垄断者。',
    tableHeading: '科技生态核心标的财务与护城河矩阵 · 2026 Q3',
    icon: <MemoryRoundedIcon sx={{ fontSize: 24, color: '#0073E6' }} />,
    rows: [
      {
        ticker: 'AAPL',
        name: '苹果',
        enName: 'Apple Inc.',
        moatType: '生态转换成本',
        roicDisplay: '56.40 %',
        roicFillPct: 82,
        fillTone: 'green',
        statusLabel: '核心重仓',
        statusTone: 'green',
        version: 'v20261109Q3',
        fcfSummary: 'FCF $108.8B · 服务 GM 76.2%',
        valuationAnchor: 'Base $248 · WACC 8.4%',
        coreThesis: '22亿活跃设备闭环生态 + 负营运资本 + 持续千亿级注销回购',
      },
      {
        ticker: 'NVDA',
        name: '英伟达',
        enName: 'NVIDIA Corp.',
        moatType: 'CUDA 生态垄断',
        roicDisplay: '72.80 %',
        roicFillPct: 95,
        fillTone: 'green',
        statusLabel: '核心重仓',
        statusTone: 'green',
        version: 'v20261122Q3',
        fcfSummary: 'FCF $64.2B · 综合 GM 75.0%',
        valuationAnchor: 'Base $156 · WACC 9.5%',
        coreThesis: 'Blackwell/Rubin 机柜级交付 + NVLink 互联 + 500万开发者锁定',
      },
      {
        ticker: 'MSFT',
        name: '微软',
        enName: 'Microsoft Corp.',
        moatType: '企业工作流绑定',
        roicDisplay: '34.20 %',
        roicFillPct: 68,
        fillTone: 'amber',
        statusLabel: '核心重仓',
        statusTone: 'green',
        version: 'v20261119Q3',
        fcfSummary: 'OPM 44%+ · AAA 资产评级',
        valuationAnchor: 'Base $485 · WACC 8.2%',
        coreThesis: 'M365 商业生产力底座 + Azure AI 云商业化规模变现',
      },
      {
        ticker: 'GOOGL',
        name: '谷歌',
        enName: 'Alphabet Inc.',
        moatType: '网络与数据飞轮',
        roicDisplay: '31.60 %',
        roicFillPct: 64,
        fillTone: 'amber',
        statusLabel: '重点跟踪',
        statusTone: 'blue',
        version: 'v20261120Q3',
        fcfSummary: '6款20亿级用户产品 + 云释放利润',
        valuationAnchor: 'Base $215 · WACC 8.6%',
        coreThesis: '全球信息分发入口 + YouTube 视频霸主 + 自研 TPU/Gemini 全栈',
      },
    ],
  },
  {
    id: 'compounders-retail',
    title: '长期复利帝国与全球零售',
    description: '深度追踪保险浮存金资本配置机器、全球重资产履约物流与社交网络巨头。',
    tableHeading: '复利帝国与平台巨头财务质量矩阵 · 2026 Q3',
    icon: <AccountBalanceRoundedIcon sx={{ fontSize: 24, color: '#0059B2' }} />,
    rows: [
      {
        ticker: 'BRK',
        name: '伯克希尔',
        enName: 'Berkshire Hathaway',
        moatType: '低成本浮存金',
        roicDisplay: '18.60 %',
        roicFillPct: 58,
        fillTone: 'green',
        statusLabel: '核心重仓',
        statusTone: 'green',
        version: 'v20261115Q3',
        fcfSummary: '浮存金 $174B · 经营利润 $47.4B',
        valuationAnchor: 'SOTP $512 (BRK.B)',
        coreThesis: '负成本长久期保险浮存金 + 铁路能源现金牛 + 巴菲特资本配置纪律',
      },
      {
        ticker: 'AMZN',
        name: '亚马逊',
        enName: 'Amazon.com, Inc.',
        moatType: '规模与网络双壁垒',
        roicDisplay: '24.80 %',
        roicFillPct: 66,
        fillTone: 'amber',
        statusLabel: '核心重仓',
        statusTone: 'green',
        version: 'v20261121Q3',
        fcfSummary: 'FCF $62.4B · AWS OPM 37%+',
        valuationAnchor: 'Base $245 · WACC 8.8%',
        coreThesis: '区域化次日达履约壁垒 + AWS 云基础设施 + 550亿美元高毛利广告',
      },
      {
        ticker: 'META',
        name: 'Meta',
        enName: 'Meta Platforms',
        moatType: '32亿社交图谱',
        roicDisplay: '38.50 %',
        roicFillPct: 78,
        fillTone: 'green',
        statusLabel: '重点跟踪',
        statusTone: 'blue',
        version: 'v20261117Q3',
        fcfSummary: 'DAP 32.9亿+ · 应用 OPM 48%+',
        valuationAnchor: 'Base $640 · WACC 9.0%',
        coreThesis: '全球最大社交关系网络 + AI 推荐算法拉升广告转化 ROI + Llama 生态',
      },
      {
        ticker: 'AVGO',
        name: '博通',
        enName: 'Broadcom Inc.',
        moatType: 'ASIC 定制 + 软件',
        roicDisplay: '29.40 %',
        roicFillPct: 62,
        fillTone: 'amber',
        statusLabel: '核心重仓',
        statusTone: 'green',
        version: 'v20261111Q3',
        fcfSummary: 'EBITDA 利润率 60%+ · 13F 共识',
        valuationAnchor: 'Base $210 · WACC 8.9%',
        coreThesis: '云巨头定制 AI XPU 龙头 + 高速交换芯片 + VMware 企业软件现金牛',
      },
    ],
  },
  {
    id: 'entertainment-ip',
    title: '流媒体与殿堂级数字内容 IP',
    description: '拆解订阅制全球内容分发网络、十年一剑顶级游戏 IP 与创意工作流标准。',
    tableHeading: '内容娱乐与创意软件护城河矩阵 · 2026 Q3',
    icon: <MovieFilterRoundedIcon sx={{ fontSize: 24, color: '#3399FF' }} />,
    rows: [
      {
        ticker: 'NFLX',
        name: '奈飞',
        enName: 'Netflix, Inc.',
        moatType: '全球订阅规模效应',
        roicDisplay: '28.90 %',
        roicFillPct: 72,
        fillTone: 'green',
        statusLabel: '重点跟踪',
        statusTone: 'blue',
        version: 'v20261116Q3',
        fcfSummary: '付费会员 3亿+ · 广告分层提 ARPU',
        valuationAnchor: 'Base $860 · WACC 8.7%',
        coreThesis: '流媒体绝对规模领先摊薄单用户内容成本 + 自由与责任高人才密度文化',
      },
      {
        ticker: 'TTWO',
        name: 'Take-Two',
        enName: 'Take-Two Interactive',
        moatType: '稀缺殿堂级 3A IP',
        roicDisplay: '19.50 %',
        roicFillPct: 46,
        fillTone: 'rose',
        statusLabel: '核心重仓',
        statusTone: 'green',
        version: 'v20261125Q3',
        fcfSummary: '经常性消费 78%+ · 14大 IP 拆解',
        valuationAnchor: 'GTA VI 超级周期拐点',
        coreThesis: 'Rockstar (GTA / RDR) + 2K 体育策略长青矩阵构筑不可复制文化资产',
      },
      {
        ticker: 'ADBE',
        name: 'Adobe',
        enName: 'Adobe Inc.',
        moatType: '行业文件格式标准',
        roicDisplay: '41.20 %',
        roicFillPct: 84,
        fillTone: 'green',
        statusLabel: '深度覆盖',
        statusTone: 'amber',
        version: 'v20261114Q3',
        fcfSummary: '综合毛利率 88%+ · 16大产品线',
        valuationAnchor: 'Base $560 · WACC 8.8%',
        coreThesis: 'PSD/PDF 行业标准高转换成本 + 商用版权合规生成式模型 Firefly',
      },
    ],
  },
  {
    id: 'hardtech-frontier',
    title: '尖端硬科技与前沿物理壁垒',
    description: '聚焦 EUV 光刻物理极限垄断、端到端物理世界 AI 与可回收商业航天龙头。',
    tableHeading: '尖端硬科技与物理垄断标的矩阵 · 2026 Q3',
    icon: <PrecisionManufacturingRoundedIcon sx={{ fontSize: 24, color: '#0073E6' }} />,
    rows: [
      {
        ticker: 'ASML',
        name: '阿斯麦',
        enName: 'ASML Holding',
        moatType: 'EUV 100% 物理垄断',
        roicDisplay: '46.80 %',
        roicFillPct: 88,
        fillTone: 'green',
        statusLabel: '重点跟踪',
        statusTone: 'blue',
        version: 'v20261112Q3',
        fcfSummary: 'EUV 市占率 100% · High-NA 放量',
        valuationAnchor: '先进制程唯一咽喉',
        coreThesis: '蔡司精密光学独家绑定 + 全球顶级供应链网络 + 装机全周期服务粘性',
      },
      {
        ticker: 'TSLA',
        name: '特斯拉',
        enName: 'Tesla, Inc.',
        moatType: '第一性原理 + 数据',
        roicDisplay: '16.40 %',
        roicFillPct: 42,
        fillTone: 'rose',
        statusLabel: '重点跟踪',
        statusTone: 'blue',
        version: 'v20261118Q3',
        fcfSummary: 'Megapack 储能高增 + FSD 端到端',
        valuationAnchor: '物理世界 AI 平台期权',
        coreThesis: '极致一体化制造降本 + 全球百万车队真实路况视觉飞轮 + 储能与机器人',
      },
      {
        ticker: 'SPCX',
        name: 'SpaceX',
        enName: 'Space Exploration Tech',
        moatType: '可回收运载成本代差',
        roicDisplay: '80.00 %',
        roicFillPct: 92,
        fillTone: 'green',
        statusLabel: '深度覆盖',
        statusTone: 'amber',
        version: 'v20261110Q3',
        fcfSummary: '全球入轨载荷 >80% · Starlink 现金牛',
        valuationAnchor: '非上市独角兽标杆',
        coreThesis: 'Falcon 9 高频复用改写航天经济学 + Starlink 全球低轨通信网络闭环',
      },
    ],
  },
];

export function CoreCoverageShowcase() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { isEn } = useLanguage();

  const [activeCatId, setActiveCatId] = useState<string>(COVERAGE_CATEGORIES[0].id);
  const [selectedTicker, setSelectedTicker] = useState<string>('AAPL');

  const activeCategory =
    COVERAGE_CATEGORIES.find((c) => c.id === activeCatId) ?? COVERAGE_CATEGORIES[0];

  const activeRow =
    activeCategory.rows.find((r) => r.ticker === selectedTicker) ?? activeCategory.rows[0];

  const handleSelectCategory = (cat: CoverageCategory) => {
    setActiveCatId(cat.id);
    setSelectedTicker(cat.rows[0].ticker);
  };

  const getProgressBarColor = (tone: CoverageRow['fillTone']) => {
    if (tone === 'green') return '#6EE7B7';
    if (tone === 'amber') return '#FCD34D';
    return '#FDA4AF';
  };

  const getStatusPillSx = (tone: CoverageRow['statusTone']) => {
    if (tone === 'green') {
      return {
        color: '#15803D',
        bgcolor: '#ECFDF5',
        borderColor: '#86EFAC',
      };
    }
    if (tone === 'blue') {
      return {
        color: '#0066CC',
        bgcolor: '#EBF5FF',
        borderColor: '#99CCF3',
      };
    }
    return {
      color: '#B45309',
      bgcolor: '#FFFBEB',
      borderColor: '#FDE68A',
    };
  };

  const STATUS_EN: Record<CoverageRow['statusLabel'], string> = {
    核心重仓: 'Core Holding',
    重点跟踪: 'Focus Track',
    深度覆盖: 'Deep Coverage',
  };

  const CAT_EN: Record<string, { title: string; description: string; tableHeading: string }> = {
    'tech-ecosystem': {
      title: 'Consumer Tech & Full-Stack Compute',
      description: 'Hardware-software ecosystems, enterprise productivity platforms, and AI compute monopolies.',
      tableHeading: 'Tech Ecosystem Financial Quality & Moat Matrix · 2026 Q3',
    },
    'compounders-retail': {
      title: 'Long-Term Compounders & Global Retail',
      description: 'Insurance-float capital allocators, global fulfillment networks, and social ad platforms.',
      tableHeading: 'Compounders & Platform Giants Financial Matrix · 2026 Q3',
    },
    'entertainment-ip': {
      title: 'Streaming & Generational Digital IP',
      description: 'Global subscription content networks, iconic AAA gaming franchises, and creative standards.',
      tableHeading: 'Media, Gaming IP & Creative Software Matrix · 2026 Q3',
    },
    'hardtech-frontier': {
      title: 'Frontier Hard Tech & Physical Moats',
      description: 'EUV lithography monopolies, end-to-end physical AI, and reusable orbital launch leaders.',
      tableHeading: 'Frontier Hard Tech & Physical Monopoly Matrix · 2026 Q3',
    },
  };

  const MOAT_EN: Record<string, string> = {
    生态转换成本: 'Ecosystem Switching Cost',
    'CUDA 生态垄断': 'CUDA Ecosystem Lock-In',
    企业工作流绑定: 'Enterprise Workflow Lock-In',
    网络与数据飞轮: 'Search & Data Flywheel',
    低成本浮存金: 'Negative-Cost Float',
    规模与网络双壁垒: 'Scale + Logistics Moat',
    '32亿社交图谱': '3.2B Social Graph',
    'ASIC 定制 + 软件': 'Custom ASIC + Software',
    全球订阅规模效应: 'Global Subscription Scale',
    '稀缺殿堂级 3A IP': 'Generational AAA IP',
    行业文件格式标准: 'Industry File Standards',
    'EUV 100% 物理垄断': '100% EUV Monopoly',
    '第一性原理 + 数据': 'First-Principles + Data',
    可回收运载成本代差: 'Reusable Launch Cost Gap',
  };

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 7, md: 10 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 7fr)' },
          gap: { xs: 4.5, md: 6 },
          alignItems: 'center',
        }}
      >
        {/* ================= LEFT COLUMN: Heading + 4 Interactive Category Cards ================= */}
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Typography
            sx={{
              fontSize: '0.875rem',
              fontWeight: 700,
              color: '#0073E6',
              mb: 1,
            }}
          >
            {isEn ? 'Core Coverage' : 'Core Coverage · 核心代表标的'}
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.9rem', sm: '2.25rem', md: '2.45rem' },
              lineHeight: 1.18,
              letterSpacing: '-0.02em',
              mb: 1.5,
            }}
          >
            <Box component="span" sx={{ color: 'text.primary', display: 'block' }}>
              {isEn ? 'Every global leader you track' : '你需要研究的全球龙头'}
            </Box>
            <Box component="span" sx={{ color: '#0073E6', display: 'block' }}>
              {isEn ? 'mapped in five dimensions' : '均已建立五维标准档案'}
            </Box>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: '0.96rem',
              lineHeight: 1.7,
              mb: 3.5,
            }}
          >
            {isEn
              ? 'Switch between four core sector cohorts on the left to inspect ROIC capital efficiency and structured buy-side dossiers on the right.'
              : '告别零散碎片资讯，在左侧切换四大核心商业阵营，右侧实时检视代表企业的 ROIC 回报水平与结构化买方投研摘要。'}
          </Typography>
          </Box>

          {/* 4 Vertical MUI-Style Interactive Selection Cards */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {COVERAGE_CATEGORIES.map((cat) => {
              const selected = cat.id === activeCategory.id;
              return (
                <Box
                  key={cat.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectCategory(cat)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectCategory(cat);
                    }
                  }}
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2,
                    p: 2,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: selected
                      ? isDark
                        ? '#3399FF'
                        : '#66B2FF'
                      : 'divider',
                    bgcolor: selected
                      ? isDark
                        ? 'rgba(0, 115, 230, 0.14)'
                        : '#F0F7FF'
                      : isDark
                        ? 'rgba(255, 255, 255, 0.015)'
                        : '#FFFFFF',
                    transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, background-color 180ms ease, box-shadow 200ms ease',
                    boxShadow: selected
                      ? isDark
                        ? '0 6px 20px rgba(0, 127, 255, 0.14)'
                        : '0 6px 18px rgba(0, 127, 255, 0.08)'
                      : 'none',
                    '&:hover': {
                      transform: 'translateX(3px)',
                      borderColor: selected
                        ? isDark
                          ? '#3399FF'
                          : '#3399FF'
                        : isDark
                          ? 'rgba(102, 178, 255, 0.35)'
                          : '#B8DCFF',
                      bgcolor: selected
                        ? isDark
                          ? 'rgba(0, 115, 230, 0.18)'
                          : '#EBF5FF'
                        : isDark
                          ? 'rgba(255,255,255,0.04)'
                          : '#F6F8FA',
                      '& .cov-cat-icon': {
                        transform: 'scale(1.07)',
                      },
                    },
                  }}
                >
                  <Box
                    className="cov-cat-icon"
                    sx={{
                      mt: 0.25,
                      width: 36,
                      height: 36,
                      borderRadius: '9px',
                      bgcolor: selected
                        ? isDark
                          ? 'rgba(0,127,255,0.22)'
                          : '#FFFFFF'
                        : isDark
                          ? 'rgba(255,255,255,0.05)'
                          : '#F0F7FF',
                      border: '1px solid',
                      borderColor: selected
                        ? isDark
                          ? 'rgba(102,178,255,0.35)'
                          : '#C2E0FF'
                        : 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {cat.icon}
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        color: 'text.primary',
                        mb: 0.35,
                      }}
                    >
                      {isEn ? (CAT_EN[cat.id]?.title ?? cat.title) : cat.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '0.82rem',
                        color: 'text.secondary',
                        lineHeight: 1.55,
                      }}
                    >
                      {isEn ? (CAT_EN[cat.id]?.description ?? cat.description) : cat.description}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* ================= RIGHT COLUMN: Split Top-DataGrid + Bottom-Dark-Dossier Card ================= */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: '16px',
            border: '1px solid',
            borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
            overflow: 'hidden',
            boxShadow: isDark
              ? '0 16px 40px rgba(0, 0, 0, 0.45)'
              : '0 12px 32px rgba(15, 23, 42, 0.06)',
          }}
        >
          {/* TOP HALF: Crisp Light Financial DataGrid Preview */}
          <Box
            sx={{
              p: { xs: 1.5, sm: 2.25 },
              bgcolor: isDark ? '#141A1F' : '#F6F8FA',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Paper
              elevation={0}
              sx={{
                borderRadius: '12px',
                border: '1px solid',
                borderColor: isDark ? 'rgba(194,224,255,0.14)' : '#E5EAF2',
                bgcolor: isDark ? '#0F1214' : '#FFFFFF',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
              }}
            >
              <Typography
                sx={{
                  py: 1.35,
                  px: 2,
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                }}
              >
                {isEn
                  ? (CAT_EN[activeCategory.id]?.tableHeading ?? activeCategory.tableHeading)
                  : activeCategory.tableHeading}
              </Typography>

              <Box sx={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                <Box
                  component="table"
                  sx={{
                    width: '100%',
                    minWidth: 480,
                    borderCollapse: 'collapse',
                    fontSize: '0.78rem',
                  }}
                >
                  <Box component="thead">
                    <Box
                      component="tr"
                      sx={{
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        color: 'text.secondary',
                      }}
                    >
                      {(isEn
                        ? ['Ticker', 'Company', 'Core Moat', 'ROIC', 'Status']
                        : ['代码', '公司名称', '核心壁垒', 'ROIC 资本回报', '跟踪状态']
                      ).map((h) => (
                        <Box
                          component="th"
                          key={h}
                          sx={{
                            textAlign: 'left',
                            py: 1.1,
                            px: 1.5,
                            fontWeight: 700,
                            fontSize: '0.74rem',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {h}
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  <Box component="tbody" key={activeCategory.id} className="mui-panel-swap">
                    {activeCategory.rows.map((row, idx) => {
                      const isRowActive = row.ticker === activeRow.ticker;
                      const pillColors = getStatusPillSx(row.statusTone);
                      return (
                        <Box
                          component="tr"
                          key={row.ticker}
                          onClick={() => setSelectedTicker(row.ticker)}
                          sx={{
                            cursor: 'pointer',
                            bgcolor: isRowActive
                              ? isDark
                                ? 'rgba(0, 115, 230, 0.16)'
                                : '#F0F7FF'
                              : 'transparent',
                            borderBottom:
                              idx < activeCategory.rows.length - 1 ? '1px solid' : 'none',
                            borderColor: 'divider',
                            transition: 'background-color 120ms ease',
                            '&:hover': {
                              bgcolor: isDark ? 'rgba(0, 115, 230, 0.12)' : '#F8FBFF',
                            },
                          }}
                        >
                          <Box
                            component="td"
                            sx={{
                              py: 1.15,
                              px: 1.5,
                              fontFamily: '"IBM Plex Mono", monospace',
                              fontWeight: 700,
                              color: isRowActive ? '#0073E6' : 'text.primary',
                            }}
                          >
                            {row.ticker}
                          </Box>
                          <Box component="td" sx={{ py: 1.15, px: 1.5, fontWeight: 600 }}>
                            {isEn ? row.enName : row.name}
                          </Box>
                          <Box component="td" sx={{ py: 1.15, px: 1.5, color: 'text.secondary' }}>
                            {isEn ? (MOAT_EN[row.moatType] ?? row.moatType) : row.moatType}
                          </Box>

                          {/* Colored Progress-Bar Cell (Exact match to MUI DataGrid "Filled" column!) */}
                          <Box component="td" sx={{ py: 1.15, px: 1.5, width: 126 }}>
                            <Box
                              sx={{
                                position: 'relative',
                                height: 22,
                                borderRadius: '4px',
                                border: '1px solid',
                                borderColor: isDark ? 'rgba(255,255,255,0.12)' : '#E2E8F0',
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                px: 0.85,
                              }}
                            >
                              <Box
                                sx={{
                                  position: 'absolute',
                                  left: 0,
                                  top: 0,
                                  bottom: 0,
                                  width: `${row.roicFillPct}%`,
                                  bgcolor: getProgressBarColor(row.fillTone),
                                  opacity: isDark ? 0.32 : 0.65,
                                  transition: 'width 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                                }}
                              />
                              <Typography
                                component="span"
                                sx={{
                                  position: 'relative',
                                  zIndex: 1,
                                  fontFamily: '"IBM Plex Mono", monospace',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  color: 'text.primary',
                                }}
                              >
                                {row.roicDisplay}
                              </Typography>
                            </Box>
                          </Box>

                          {/* Outlined Rounded Status Pill (Exact match to Open / Partial / Filled!) */}
                          <Box component="td" sx={{ py: 1.15, px: 1.5 }}>
                            <Box
                              component="span"
                              sx={{
                                display: 'inline-block',
                                px: 1.1,
                                py: 0.2,
                                borderRadius: '999px',
                                fontSize: '0.68rem',
                                fontWeight: 700,
                                border: '1px solid',
                                ...pillColors,
                              }}
                            >
                              {isEn ? STATUS_EN[row.statusLabel] : row.statusLabel}
                            </Box>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>

          {/* BOTTOM HALF: Jet-Black Structured Research Dossier + Dual Action Buttons */}
          <Box
            sx={{
              bgcolor: '#0F1214',
              color: '#E2E8F0',
              p: { xs: 2.25, sm: 3 },
            }}
          >
            <Box
              key={activeRow.ticker}
              className="mui-panel-swap"
              component="pre"
              sx={{
                m: 0,
                mb: 2.5,
                fontFamily: '"IBM Plex Mono", "PingFang SC", monospace',
                fontSize: { xs: '0.74rem', sm: '0.8rem' },
                lineHeight: 1.72,
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              <Box component="span" sx={{ color: '#64748B' }}>
                {isEn
                  ? `// Buy-Side Research Dossier · Basic Analysis\n`
                  : `// 买方投研核心摘要快照 · 基础分析\n`}
              </Box>
              <Box component="span" sx={{ color: '#66B2FF' }}>{`<ResearchDossier\n`}</Box>
              {`  `}
              <Box component="span" sx={{ color: '#93C5FD' }}>ticker</Box>
              {`=`}
              <Box component="span" sx={{ color: '#86EFAC' }}>{`"${activeRow.ticker} · ${activeRow.enName}"\n`}</Box>
              {`  `}
              <Box component="span" sx={{ color: '#93C5FD' }}>financialQuality</Box>
              {`=`}
              <Box component="span" sx={{ color: '#FDE047' }}>{`"ROIC ${activeRow.roicDisplay} | ${activeRow.fcfSummary}"\n`}</Box>
              {`  `}
              <Box component="span" sx={{ color: '#93C5FD' }}>valuationAnchor</Box>
              {`=`}
              <Box component="span" sx={{ color: '#F9A8D4' }}>{`"${activeRow.valuationAnchor}"\n`}</Box>
              {`  `}
              <Box component="span" sx={{ color: '#93C5FD' }}>coreMoatThesis</Box>
              {`=`}
              <Box component="span" sx={{ color: '#86EFAC' }}>{`"${activeRow.coreThesis}"\n`}</Box>
              {`  `}
              <Box component="span" sx={{ color: '#93C5FD' }}>dimensions</Box>
              {`={[`}
              <Box component="span" sx={{ color: '#CBD5E1' }}>
                {isEn
                  ? `'Products', 'Executives', 'Business Model', 'Culture', 'Financials'`
                  : `'产品与服务', '高管与董事', '商业模式', '企业文化', '财报分析'`}
              </Box>
              {`]}\n`}
              <Box component="span" sx={{ color: '#66B2FF' }}>{`/>`}</Box>
            </Box>

            {/* Bottom Dual Action Buttons (1:1 MUI Blue Primary + Dark Outlined Secondary) */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Button
                variant="contained"
                endIcon={<KeyboardArrowRightRoundedIcon />}
                onClick={() => navigate(`/docs/business-model/${activeRow.ticker}`)}
              >
                {isEn
                  ? `Open ${activeRow.ticker} Dossier`
                  : `进入 ${activeRow.name} (${activeRow.ticker}) 专著`}
              </Button>

              <Button
                variant="outlined"
                onClick={() => navigate('/companies')}
                sx={{
                  color: '#F3F6F9',
                  borderColor: 'rgba(194, 224, 255, 0.24)',
                  bgcolor: 'rgba(255, 255, 255, 0.04)',
                  boxShadow: 'none',
                  '&:hover': {
                    borderColor: '#66B2FF',
                    bgcolor: 'rgba(0, 127, 255, 0.14)',
                  },
                }}
              >
                {isEn ? 'Browse All Companies' : '查看全部公司目录'}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
