import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { DIMENSIONS, type DimensionId } from '../data/dimensions';
import { useLanguage } from '../i18n/LanguageContext';

interface ShowcaseResearchProfile {
  ticker: string;
  name: string;
  enName: string;
  version: string;
  moatLabel: string;
  thesis: string;
  roic: string;
  fcf: string;
  grossMargin: string;
  compositeScore: string;
  radarScores: [number, number, number, number, number]; // 产品, 高管, 模式, 文化, 财报 (out of 10)
  sparkline: number[]; // 6 points normalized 0..100
  sparkLabels: [string, string];
  segments: { label: string; share: number; metric: string }[];
  dcf: {
    bear: string;
    base: string;
    bull: string;
    markerPct: number; // current valuation position 0..100 (lower = wider margin of safety)
    assumptions: string;
  };
}

const RESEARCH_PROFILES: ShowcaseResearchProfile[] = [
  {
    ticker: 'AAPL',
    name: '苹果',
    enName: 'Apple Inc.',
    version: '基础分析',
    moatLabel: '极宽护城河 · Wide Moat',
    thesis: '22 亿活跃硬件终端闭环 + 76.2% 毛利服务引擎 + 千亿级注销式回购复利模型',
    roic: '56.4%',
    fcf: '$108.8B',
    grossMargin: '46.9%',
    compositeScore: '9.6',
    radarScores: [9.8, 9.5, 9.8, 9.4, 9.6],
    sparkline: [52, 61, 68, 79, 88, 96],
    sparkLabels: ['FY21 $93B', 'FY26E $115B'],
    segments: [
      { label: '高端硬件生态 (iPhone/Mac)', share: 74, metric: 'GM 39.3%' },
      { label: '软件与订阅服务 (Services)', share: 26, metric: 'GM 76.2%' },
    ],
    dcf: {
      bear: '$195',
      base: '$248',
      bull: '$285',
      markerPct: 54,
      assumptions: 'WACC 8.4% · 永续增长 3.0% · FCF 转化率 >100%',
    },
  },
  {
    ticker: 'NVDA',
    name: '英伟达',
    enName: 'NVIDIA Corp.',
    version: '基础分析',
    moatLabel: '生态级垄断 · CUDA Moat',
    thesis: 'Blackwell/Rubin 全栈计算架构 + NVLink 高速互联 + 500 万开发者 CUDA 壁垒',
    roic: '72.8%',
    fcf: '$64.2B',
    grossMargin: '75.0%',
    compositeScore: '9.5',
    radarScores: [9.9, 9.7, 9.5, 9.2, 9.4],
    sparkline: [18, 26, 48, 74, 90, 99],
    sparkLabels: ['FY22 $8B', 'FY26E $72B'],
    segments: [
      { label: 'AI 数据中心与网络系统', share: 88, metric: 'GM 76%+' },
      { label: '游戏、工作站与智驾芯片', share: 12, metric: '稳健现金牛' },
    ],
    dcf: {
      bear: '$112',
      base: '$156',
      bull: '$192',
      markerPct: 48,
      assumptions: 'WACC 9.5% · 主权 AI 与云厂商 CapEx 持续验证',
    },
  },
  {
    ticker: 'BRK',
    name: '伯克希尔',
    enName: 'Berkshire Hathaway',
    version: '基础分析',
    moatLabel: '终极复利机器 · Float & Capital',
    thesis: '$174B 低成本保险浮存金 + BNSF 铁路与能源实业底座 + 巴菲特纪律化资本配置体系',
    roic: '18.6%',
    fcf: '$49.2B',
    grossMargin: '浮存金负成本',
    compositeScore: '9.7',
    radarScores: [9.3, 9.9, 9.8, 9.9, 9.7],
    sparkline: [44, 53, 62, 74, 86, 97],
    sparkLabels: ['FY21 经营利润 $27.5B', 'FY26E $48.5B'],
    segments: [
      { label: '保险承保与浮存金配置 (GEICO/再保)', share: 58, metric: '长久期零息燃料' },
      { label: '铁路、公用事业与制造业集群', share: 42, metric: '抗通胀现金流' },
    ],
    dcf: {
      bear: '$435',
      base: '$512',
      bull: '$575',
      markerPct: 46,
      assumptions: 'SOTP 分部加总估值 (BRK.B) · 巨额短期国债储备构筑极厚安全垫',
    },
  },
  {
    ticker: 'AMZN',
    name: '亚马逊',
    enName: 'Amazon.com, Inc.',
    version: '基础分析',
    moatLabel: '双轮规模壁垒 · AWS + Prime',
    thesis: '北美区域化履约网络降本 + AWS 云与 AI 基础设施龙头 + 550 亿美元高毛利广告引擎',
    roic: '24.8%',
    fcf: '$62.4B',
    grossMargin: '49.2%',
    compositeScore: '9.5',
    radarScores: [9.7, 9.4, 9.8, 9.6, 9.2],
    sparkline: [24, 34, 49, 68, 84, 96],
    sparkLabels: ['FY22 OPM 2.4%', 'FY26E OPM 11.5%'],
    segments: [
      { label: 'AWS 云计算与 AI 算力基础设施', share: 62, metric: 'OPM 37%+ 利润柱' },
      { label: 'Prime 履约生态与站内零售广告', share: 38, metric: '广告高毛利放量' },
    ],
    dcf: {
      bear: '$188',
      base: '$245',
      bull: '$290',
      markerPct: 44,
      assumptions: 'WACC 8.8% · 履约效率拐点叠加 AWS 生成式 AI 驱动自由现金流跃升',
    },
  },
];

const SUPERINVESTORS = [
  {
    fund: '伯克希尔 · Berkshire',
    enFund: 'Berkshire Hathaway',
    manager: '巴菲特',
    enManager: 'Warren Buffett',
    overlap: 'AAPL · KO · AXP · OXY',
    horizon: '8Y+ 重仓',
    enHorizon: '8Y+ Core',
  },
  {
    fund: 'H&H International',
    enFund: 'H&H International',
    manager: '段永平',
    enManager: 'Duan Yongping',
    overlap: 'AAPL · BRK · GOOGL · NVDA',
    horizon: '长期集中',
    enHorizon: 'Concentrated',
  },
  {
    fund: 'Himalaya Capital',
    enFund: 'Himalaya Capital',
    manager: '李录',
    enManager: 'Li Lu',
    overlap: 'BRK · GOOGL · BAC',
    horizon: '深度价值',
    enHorizon: 'Deep Value',
  },
];

const PROFILE_EN_MAP: Record<
  string,
  {
    shortEnName: string;
    moatLabel: string;
    thesis: string;
    grossMargin?: string;
    sparkLabels?: [string, string];
    segments: { label: string; metric: string }[];
    assumptions: string;
  }
> = {
  AAPL: {
    shortEnName: 'Apple',
    moatLabel: 'Wide Moat · Ecosystem',
    thesis: '2.2B+ active devices + 76.2% margin Services engine + $100B+ annual share buybacks',
    segments: [
      { label: 'Hardware Ecosystem (iPhone/Mac)', metric: 'GM 39.3%' },
      { label: 'Software & Services', metric: 'GM 76.2%' },
    ],
    assumptions: 'WACC 8.4% · Terminal Growth 3.0% · FCF Conversion >100%',
  },
  NVDA: {
    shortEnName: 'NVIDIA',
    moatLabel: 'Ecosystem Monopoly · CUDA',
    thesis: 'Blackwell/Rubin full-stack systems + NVLink interconnect + 5M+ CUDA developers',
    segments: [
      { label: 'AI Data Center & Networking', metric: 'GM 76%+' },
      { label: 'Gaming, ProViz & Auto', metric: 'Cash Cow' },
    ],
    assumptions: 'WACC 9.5% · Sustained Sovereign AI & Hyperscaler CapEx',
  },
  BRK: {
    shortEnName: 'Berkshire',
    moatLabel: 'Ultimate Compounder · Float',
    thesis: '$174B negative-cost insurance float + BNSF rail & energy assets + Buffett capital discipline',
    grossMargin: 'Negative Cost',
    sparkLabels: ['FY21 OpInc $27.5B', 'FY26E $48.5B'],
    segments: [
      { label: 'Insurance & Float (GEICO/Re)', metric: 'Zero-Cost Fuel' },
      { label: 'Rail, Utilities & Industrials', metric: 'Inflation Hedge' },
    ],
    assumptions: 'SOTP Valuation (BRK.B) · Massive T-Bill Cash Cushion',
  },
  AMZN: {
    shortEnName: 'Amazon',
    moatLabel: 'Dual Scale Moat · AWS + Prime',
    thesis: 'Regionalized fulfillment efficiency + AWS cloud/AI leader + $55B high-margin retail ads',
    segments: [
      { label: 'AWS Cloud & AI Infrastructure', metric: 'OPM 37%+' },
      { label: 'Prime Logistics & Retail Ads', metric: 'High-GM Ads' },
    ],
    assumptions: 'WACC 8.8% · Fulfillment Margin Inflection + AWS GenAI FCF Surge',
  },
};

const DIMENSION_PALETTES: Record<
  DimensionId,
  { bg: string; color: string; border: string; darkBg: string; darkColor: string }
> = {
  'products-services': {
    bg: '#EBF5FF',
    color: '#0066CC',
    border: '#B8DCFF',
    darkBg: 'rgba(0, 127, 255, 0.18)',
    darkColor: '#66B2FF',
  },
  'executives-board': {
    bg: '#FEF9C3',
    color: '#854D0E',
    border: '#FDE047',
    darkBg: 'rgba(234, 179, 8, 0.18)',
    darkColor: '#FDE047',
  },
  'business-model': {
    bg: '#DCFCE7',
    color: '#166534',
    border: '#86EFAC',
    darkBg: 'rgba(34, 197, 94, 0.18)',
    darkColor: '#86EFAC',
  },
  'corporate-culture': {
    bg: '#FFE4E6',
    color: '#9F1239',
    border: '#FDA4AF',
    darkBg: 'rgba(244, 63, 94, 0.18)',
    darkColor: '#FDA4AF',
  },
  'financial-analysis': {
    bg: '#EEF2FF',
    color: '#3730A3',
    border: '#C7D2FE',
    darkBg: 'rgba(99, 102, 241, 0.2)',
    darkColor: '#A5B4FC',
  },
};

function MoatPentagonSvg({
  scores,
  isDark,
  isEn,
}: {
  scores: [number, number, number, number, number];
  isDark: boolean;
  isEn: boolean;
}) {
  const cx = 72;
  const cy = 68;
  const maxR = 46;
  const labels = isEn
    ? ['Moat', 'Prod', 'Exec', 'Cult', 'Fin']
    : ['模式', '产品', '高管', '文化', '财报'];

  const pointAt = (idx: number, radius: number) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)] as const;
  };

  const ringPolygon = (scale: number) =>
    [0, 1, 2, 3, 4]
      .map((i) => pointAt(i, maxR * scale).join(','))
      .join(' ');

  const valuePoints = scores
    .map((s, i) => pointAt(i, (Math.min(10, Math.max(5, s)) / 10) * maxR).join(','))
    .join(' ');

  const gridStroke = isDark ? 'rgba(194,224,255,0.18)' : '#DCE5F0';
  const labelFill = isDark ? '#9DA8B7' : '#526071';

  return (
    <svg width="144" height="134" viewBox="0 0 144 134" aria-label="五维商业护城河雷达图">
      {[0.35, 0.68, 1].map((scale) => (
        <polygon
          key={scale}
          points={ringPolygon(scale)}
          fill="none"
          stroke={gridStroke}
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => {
        const [x, y] = pointAt(i, maxR);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={gridStroke} strokeWidth="1" />;
      })}
      <polygon
        points={valuePoints}
        fill="rgba(0, 127, 255, 0.22)"
        stroke="#007FFF"
        strokeWidth="2"
        style={{ transition: 'all 420ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      {scores.map((s, i) => {
        const [px, py] = pointAt(i, (s / 10) * maxR);
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r="3"
            fill="#007FFF"
            style={{ transition: 'cx 420ms cubic-bezier(0.22, 1, 0.36, 1), cy 420ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
        );
      })}
      {labels.map((lbl, i) => {
        const [lx, ly] = pointAt(i, maxR + 14);
        return (
          <text
            key={lbl}
            x={lx}
            y={ly + 3.5}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={labelFill}
          >
            {lbl}
          </text>
        );
      })}
    </svg>
  );
}

function SparklineCurveSvg({ values }: { values: number[] }) {
  const w = 260;
  const h = 44;
  const padX = 6;
  const padY = 6;
  const stepX = (w - padX * 2) / (values.length - 1);

  const coords = values.map((v, i) => {
    const x = padX + i * stepX;
    const y = h - padY - (v / 100) * (h - padY * 2);
    return [x, y] as const;
  });

  const polyline = coords.map(([x, y]) => `${x},${y}`).join(' ');
  const area = `${padX},${h} ${polyline} ${w - padX},${h}`;

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="fcfSparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#fcfSparkGrad)" className="mui-spark-area" />
      <polyline
        points={polyline}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mui-spark-line"
      />
      {coords.map(([x, y], i) =>
        i === coords.length - 1 ? (
          <g key={i}>
            <circle cx={x} cy={y} r="4.2" fill="rgba(255,255,255,0.55)" className="mui-pulse-dot" />
            <circle cx={x} cy={y} r="3.8" fill="#FFFFFF" />
          </g>
        ) : null,
      )}
    </svg>
  );
}

export function HeroShowcase() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { isEn } = useLanguage();

  const [selectedTicker, setSelectedTicker] = useState<string>('AAPL');
  const [selectedDim, setSelectedDim] = useState<DimensionId>('business-model');

  const activeProfile =
    RESEARCH_PROFILES.find((p) => p.ticker === selectedTicker) ?? RESEARCH_PROFILES[0];
  const activeEn = PROFILE_EN_MAP[activeProfile.ticker];

  const cardSurface = {
    borderRadius: '13px',
    border: '1px solid',
    borderColor: isDark ? 'rgba(194,224,255,0.14)' : '#E5EAF2',
    bgcolor: isDark ? '#141A1F' : '#FFFFFF',
    boxShadow: isDark
      ? '0 4px 18px rgba(0,0,0,0.35)'
      : '0 2px 10px rgba(15, 23, 42, 0.035)',
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Top Interactive Core Coverage Ticker Selector Bar */}
      <Paper
        elevation={0}
        sx={{
          ...cardSurface,
          p: 0.5,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0.5,
        }}
      >
        {RESEARCH_PROFILES.map((prof) => {
          const active = prof.ticker === activeProfile.ticker;
          return (
            <ButtonBase
              key={prof.ticker}
              onClick={() => setSelectedTicker(prof.ticker)}
              sx={{
                py: 0.85,
                px: 1,
                borderRadius: '9px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.65,
                bgcolor: active
                  ? isDark
                    ? 'rgba(0, 127, 255, 0.2)'
                    : '#EBF5FF'
                  : 'transparent',
                color: active ? 'primary.main' : 'text.secondary',
                transition: 'all 140ms ease',
                '&:hover': {
                  bgcolor: active
                    ? isDark
                      ? 'rgba(0, 127, 255, 0.24)'
                      : '#E1F0FF'
                    : isDark
                      ? 'rgba(255,255,255,0.04)'
                      : '#F6F8FA',
                },
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                }}
              >
                {prof.ticker}
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontSize: '0.75rem',
                  fontWeight: active ? 700 : 600,
                  display: { xs: 'none', lg: 'inline' },
                }}
              >
                {isEn ? (PROFILE_EN_MAP[prof.ticker]?.shortEnName ?? prof.enName) : prof.name}
              </Typography>
            </ButtonBase>
          );
        })}
      </Paper>

      {/* Main 2-Column Institutional Research Bento */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'minmax(0, 1.05fr) minmax(0, 0.95fr)' },
          gap: 2,
          alignItems: 'start',
        }}
      >
        {/* ================= LEFT INVESTMENT COLUMN ================= */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.85, minWidth: 0 }}>
          {/* 1. Flagship Conviction Monograph & FCF Compounding Card */}
          <Paper
            elevation={0}
            onClick={() => navigate(`/docs/${selectedDim}/${activeProfile.ticker}`)}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              p: 2.5,
              borderRadius: '14px',
              cursor: 'pointer',
              color: '#FFFFFF',
              background: 'linear-gradient(145deg, #007FFF 0%, #0059B2 65%, #003E80 100%)',
              boxShadow: '0 12px 28px rgba(0, 95, 190, 0.24)',
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease',
              '&::after': {
                content: '""',
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.12) 48%, transparent 72%)',
                transform: 'translateX(-110%)',
                transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: 'none',
              },
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: '0 18px 36px rgba(0, 95, 190, 0.32)',
                '&::after': {
                  transform: 'translateX(110%)',
                },
                '& .hero-deep-arrow': {
                  transform: 'translateX(3px)',
                },
              },
              '&:active': {
                transform: 'translateY(-1px) scale(0.995)',
              },
            }}
          >
            <Box key={activeProfile.ticker} className="mui-panel-swap">
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6 }}>
                <ShieldOutlinedIcon sx={{ fontSize: 15, opacity: 0.92 }} />
                <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.02em' }}>
                  {isEn ? (activeEn?.moatLabel ?? activeProfile.moatLabel) : activeProfile.moatLabel}
                </Typography>
              </Box>
              <Box
                component="span"
                sx={{
                  px: 0.85,
                  py: 0.2,
                  borderRadius: '6px',
                  bgcolor: 'rgba(255,255,255,0.18)',
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                }}
              >
                {isEn && activeProfile.version === '基础分析' ? 'Basic Analysis' : activeProfile.version}
              </Box>
            </Box>

            <Typography sx={{ fontWeight: 800, fontSize: '1.12rem', letterSpacing: '-0.01em', mb: 0.5 }}>
              {isEn ? `${activeProfile.enName} (${activeProfile.ticker})` : `${activeProfile.name} · ${activeProfile.enName}`}
            </Typography>
            <Typography sx={{ fontSize: '0.78rem', opacity: 0.9, lineHeight: 1.55, mb: 2 }}>
              {isEn ? (activeEn?.thesis ?? activeProfile.thesis) : activeProfile.thesis}
            </Typography>

            {/* 3 Core Institutional Metrics */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 1,
                p: 1.15,
                mb: 1.75,
                borderRadius: '10px',
                bgcolor: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
              }}
            >
              <Box>
                <Typography sx={{ fontSize: '0.64rem', opacity: 0.78 }}>
                  {isEn ? 'ROIC' : 'ROIC 资本回报'}
                </Typography>
                <Typography sx={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 800, fontSize: '0.9rem' }}>
                  {activeProfile.roic}
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.64rem', opacity: 0.78 }}>
                  {isEn ? 'Free Cash Flow' : '自由现金流 FCF'}
                </Typography>
                <Typography sx={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 800, fontSize: '0.9rem' }}>
                  {activeProfile.fcf}
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.64rem', opacity: 0.78 }}>
                  {isEn ? 'Gross Margin' : '综合毛利率'}
                </Typography>
                <Typography sx={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 800, fontSize: '0.9rem' }}>
                  {isEn && activeEn?.grossMargin ? activeEn.grossMargin : activeProfile.grossMargin}
                </Typography>
              </Box>
            </Box>

            {/* 5-Year FCF Compounding Trajectory Curve */}
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.35 }}>
                <Typography sx={{ fontSize: '0.66rem', opacity: 0.85, fontWeight: 600 }}>
                  {isEn ? '5-Year FCF & Scale Compounding' : '五年现金流与规模复利轨迹'}
                </Typography>
                <Typography
                  className="hero-deep-arrow"
                  sx={{
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {isEn ? 'Deep Dive →' : '深度阅读 →'}
                </Typography>
              </Box>
              <SparklineCurveSvg key={activeProfile.ticker} values={activeProfile.sparkline} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', opacity: 0.78, mt: 0.2 }}>
                <Typography sx={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.62rem' }}>
                  {isEn && activeEn?.sparkLabels ? activeEn.sparkLabels[0] : activeProfile.sparkLabels[0]}
                </Typography>
                <Typography sx={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.62rem' }}>
                  {isEn && activeEn?.sparkLabels ? activeEn.sparkLabels[1] : activeProfile.sparkLabels[1]}
                </Typography>
              </Box>
            </Box>
            </Box>
          </Paper>

          {/* 2. 5-Dimension Moat Score Selector Pills (5-column even grid — zero clipping at any width!) */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: 0.6,
            }}
          >
            {(isEn
              ? (['Moat', 'Prod', 'Exec', 'Cult', 'Fin'] as const)
              : (['模式', '产品', '高管', '文化', '财报'] as const)
            ).map((shortLabel, idx) => {
              const dim = DIMENSIONS[idx];
              const pal = DIMENSION_PALETTES[dim.id];
              const active = selectedDim === dim.id;
              return (
                <ButtonBase
                  key={dim.id}
                  onClick={() => setSelectedDim(dim.id)}
                  sx={{
                    py: 0.5,
                    px: 0.4,
                    borderRadius: '999px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    bgcolor: isDark ? pal.darkBg : pal.bg,
                    color: isDark ? pal.darkColor : pal.color,
                    border: '1px solid',
                    borderColor: active
                      ? isDark
                        ? '#66B2FF'
                        : '#007FFF'
                      : isDark
                        ? 'rgba(255,255,255,0.1)'
                        : pal.border,
                  }}
                >
                  {shortLabel} {activeProfile.radarScores[idx].toFixed(1)}
                </ButtonBase>
              );
            })}
          </Box>

          {/* 3. Five-Dimension Moat Pentagon Radar & Revenue Quality Card */}
          <Paper elevation={0} sx={{ ...cardSurface, p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <VerifiedOutlinedIcon sx={{ fontSize: 17, color: 'primary.main' }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.84rem' }}>
                  {isEn ? '5D Business Moat Radar' : '五维商业护城河雷达'}
                </Typography>
              </Box>
              <Chip
                label={isEn ? `Score ${activeProfile.compositeScore} / 10` : `综合评分 ${activeProfile.compositeScore} / 10`}
                size="small"
                sx={{
                  height: 21,
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  bgcolor: isDark ? 'rgba(4,120,87,0.22)' : '#ECFDF5',
                  color: isDark ? '#6EE7B7' : '#047857',
                }}
              />
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '144px minmax(0, 1fr)',
                gap: 1.25,
                alignItems: 'center',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <MoatPentagonSvg scores={activeProfile.radarScores} isDark={isDark} isEn={isEn} />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.35, minWidth: 0 }}>
                {activeProfile.segments.map((seg, segIdx) => {
                  const enSeg = activeEn?.segments[segIdx];
                  return (
                  <Box key={seg.label}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.4, gap: 0.5 }}>
                      <Typography noWrap sx={{ fontSize: '0.72rem', fontWeight: 700 }}>
                        {isEn && enSeg ? enSeg.label : seg.label}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: '"IBM Plex Mono", monospace',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: 'primary.main',
                          flexShrink: 0,
                        }}
                      >
                        {isEn && enSeg ? enSeg.metric : seg.metric}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        height: 6,
                        borderRadius: 99,
                        bgcolor: isDark ? 'rgba(255,255,255,0.08)' : '#EDF2F7',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          width: `${seg.share}%`,
                          height: '100%',
                          borderRadius: 99,
                          bgcolor: '#007FFF',
                          transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                    </Box>
                  </Box>
                  );
                })}

                <ButtonBase
                  onClick={() => navigate(`/docs/${selectedDim}/${activeProfile.ticker}`)}
                  sx={{
                    mt: 0.25,
                    justifyContent: 'flex-start',
                    gap: 0.5,
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: 'primary.main',
                  }}
                >
                  <span>
                    {isEn
                      ? `Open ${DIMENSIONS.find((d) => d.id === selectedDim)?.enName}`
                      : `查看「${DIMENSIONS.find((d) => d.id === selectedDim)?.name}」专著`}
                  </span>
                  <ArrowForwardRoundedIcon sx={{ fontSize: 14 }} />
                </ButtonBase>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* ================= RIGHT INVESTMENT COLUMN (Hidden on xs phones so mobile shows a clean, concise portion of the showcase!) ================= */}
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            flexDirection: 'column',
            gap: 1.85,
            minWidth: 0,
          }}
        >
          {/* 1. DCF Intrinsic Value & Margin of Safety Spectrum Card */}
          <Paper
            elevation={0}
            onClick={() => navigate(`/docs/financial-analysis/${activeProfile.ticker}`)}
            sx={{
              ...cardSurface,
              p: 2,
              cursor: 'pointer',
              '&:hover': { borderColor: 'primary.main' },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <ShowChartRoundedIcon sx={{ fontSize: 17, color: 'primary.main' }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.84rem' }}>
                  {isEn ? 'DCF Intrinsic Value & Margin of Safety' : 'DCF 内在价值与安全边际'}
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'primary.main',
                }}
              >
                {activeProfile.ticker}
              </Typography>
            </Box>

            {/* Bear / Base / Bull Values */}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, mb: 1.5 }}>
              <Box sx={{ p: 1, borderRadius: '8px', bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#F8FAFC' }}>
                <Typography sx={{ fontSize: '0.64rem', color: 'text.secondary' }}>
                  {isEn ? 'Bear Case' : '悲观保守'}
                </Typography>
                <Typography sx={{ fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700, fontSize: '0.82rem' }}>
                  {activeProfile.dcf.bear}
                </Typography>
              </Box>
              <Box
                sx={{
                  p: 1,
                  borderRadius: '8px',
                  bgcolor: isDark ? 'rgba(0,127,255,0.14)' : '#F0F7FF',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(102,178,255,0.3)' : '#B8DCFF',
                }}
              >
                <Typography sx={{ fontSize: '0.64rem', color: 'primary.main', fontWeight: 700 }}>
                  {isEn ? 'Base Intrinsic' : '基准内在价值'}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontWeight: 800,
                    fontSize: '0.86rem',
                    color: 'primary.main',
                  }}
                >
                  {activeProfile.dcf.base}
                </Typography>
              </Box>
              <Box sx={{ p: 1, borderRadius: '8px', bgcolor: isDark ? 'rgba(4,120,87,0.14)' : '#ECFDF5' }}>
                <Typography sx={{ fontSize: '0.64rem', color: isDark ? '#6EE7B7' : '#047857', fontWeight: 700 }}>
                  {isEn ? 'Bull Case' : '乐观情景'}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    color: isDark ? '#6EE7B7' : '#047857',
                  }}
                >
                  {activeProfile.dcf.bull}
                </Typography>
              </Box>
            </Box>

            {/* Valuation Spectrum Gauge */}
            <Box sx={{ position: 'relative', pt: 0.5, pb: 1 }}>
              <Box
                sx={{
                  height: 8,
                  borderRadius: 99,
                  background: 'linear-gradient(90deg, #94A3B8 0%, #007FFF 52%, #10B981 100%)',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  left: `${activeProfile.dcf.markerPct}%`,
                  top: 1,
                  transform: 'translateX(-50%)',
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  bgcolor: '#FFFFFF',
                  border: '3px solid #007FFF',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.22)',
                  transition: 'left 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </Box>

            <Typography variant="caption" sx={{ display: 'block', fontSize: '0.68rem', color: 'text.secondary' }}>
              {isEn ? (activeEn?.assumptions ?? activeProfile.dcf.assumptions) : activeProfile.dcf.assumptions}
            </Typography>
          </Paper>

          {/* 2. 13F Superinvestor Institutional Holdings Consensus Card */}
          <Paper
            elevation={0}
            onClick={() => navigate('/companies?filter=13f')}
            sx={{
              ...cardSurface,
              p: 2,
              cursor: 'pointer',
              '&:hover': { borderColor: 'primary.main' },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <WorkspacePremiumOutlinedIcon sx={{ fontSize: 18, color: '#D97706' }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.84rem' }}>
                  {isEn ? '13F Superinvestor Overlap' : '13F 传奇买方持仓交集'}
                </Typography>
              </Box>
              <Chip
                label="SEC 13F-HR"
                size="small"
                sx={{
                  height: 19,
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: '0.62rem',
                  fontWeight: 700,
                  bgcolor: isDark ? 'rgba(217,119,6,0.2)' : '#FEF3C7',
                  color: isDark ? '#FBBF24' : '#B45309',
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {SUPERINVESTORS.map((inv, idx) => (
                <Box
                  key={inv.fund}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    pb: idx < SUPERINVESTORS.length - 1 ? 1 : 0,
                    borderBottom: idx < SUPERINVESTORS.length - 1 ? '1px dashed' : 'none',
                    borderColor: 'divider',
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography noWrap sx={{ fontSize: '0.78rem', fontWeight: 700 }}>
                      {isEn ? inv.enManager : inv.manager} ·{' '}
                      <Box component="span" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                        {isEn ? inv.enFund : inv.fund}
                      </Box>
                    </Typography>
                    <Typography
                      noWrap
                      sx={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontSize: '0.68rem',
                        color: 'primary.main',
                        fontWeight: 700,
                      }}
                    >
                      {inv.overlap}
                    </Typography>
                  </Box>
                  <Chip
                    label={isEn ? inv.enHorizon : inv.horizon}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.64rem',
                      fontWeight: 700,
                      bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F3F6F9',
                      flexShrink: 0,
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Paper>

          {/* 3. Earnings & Release Version Matrix Card */}
          <Paper elevation={0} sx={{ ...cardSurface, overflow: 'hidden' }}>
            <Box
              sx={{
                px: 2,
                py: 1.1,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid',
                borderColor: 'divider',
                bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#FAFBFC',
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary' }}>
                {isEn ? 'Core Coverage Release Snapshots' : '核心标的财报与发版快照'}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                {isEn ? 'ROIC / Release' : 'ROIC / 版本号'}
              </Typography>
            </Box>

            {RESEARCH_PROFILES.map((row, idx) => {
              const isSelected = row.ticker === activeProfile.ticker;
              return (
                <Box
                  key={row.ticker}
                  onClick={() => {
                    setSelectedTicker(row.ticker);
                  }}
                  onDoubleClick={() => navigate(`/docs/${selectedDim}/${row.ticker}`)}
                  sx={{
                    px: 2,
                    py: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    bgcolor: isSelected
                      ? isDark
                        ? 'rgba(0,127,255,0.12)'
                        : '#F0F7FF'
                      : 'transparent',
                    borderBottom: idx < RESEARCH_PROFILES.length - 1 ? '1px solid' : 'none',
                    borderColor: 'divider',
                    '&:hover': {
                      bgcolor: isDark ? 'rgba(0,127,255,0.16)' : '#EBF5FF',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        bgcolor: isSelected ? '#007FFF' : '#10B981',
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: isSelected ? 'primary.main' : 'text.primary',
                      }}
                    >
                      {row.ticker}
                    </Typography>
                    <Typography noWrap sx={{ fontSize: '0.76rem', color: 'text.secondary' }}>
                      {isEn ? (PROFILE_EN_MAP[row.ticker]?.shortEnName ?? row.enName) : row.name}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
                    <Typography
                      sx={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: isDark ? '#4ADE80' : '#15803D',
                      }}
                    >
                      {row.roic}
                    </Typography>
                    <Typography
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/docs/${selectedDim}/${row.ticker}`);
                      }}
                      sx={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontSize: '0.68rem',
                        px: 0.65,
                        py: 0.15,
                        borderRadius: '5px',
                        bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9',
                        color: 'text.secondary',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {isEn && row.version === '基础分析' ? 'Basic Analysis' : row.version}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
