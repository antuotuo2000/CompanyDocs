import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { SiteHeader } from '../components/SiteHeader';
import { HeroShowcase } from '../components/HeroShowcase';
import { CompanyBrandWall } from '../components/CompanyBrandWall';
import { CoreCoverageShowcase } from '../components/CoreCoverageShowcase';
import { MotionReveal } from '../components/MotionReveal';
import { BrandMark, DimensionIcon } from '../components/BrandMark';
import { DIMENSIONS } from '../data/dimensions';
import { STUDIO_ENABLED } from '../config';
import { useLanguage } from '../i18n/LanguageContext';

const prefetchDocsRoute = () => {
  void import('./DocsPage');
};

const prefetchCompaniesRoute = () => {
  void import('./CompaniesPage');
};

const FOOTER_FEATURED_COMPANIES = [
  { ticker: 'AAPL', name: '苹果', enName: 'Apple' },
  { ticker: 'BRK', name: '伯克希尔·哈撒韦', enName: 'Berkshire Hathaway' },
  { ticker: 'AMZN', name: '亚马逊', enName: 'Amazon' },
  { ticker: 'NVDA', name: '英伟达', enName: 'NVIDIA' },
  { ticker: 'GOOGL', name: '谷歌', enName: 'Alphabet' },
] as const;

interface HomePageProps {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
}

const SITE_PILLARS = [
  {
    icon: <FactCheckOutlinedIcon sx={{ color: '#007FFF', fontSize: 24 }} />,
    title: '一手权威披露溯源',
    enTitle: 'Primary Filing Traceability',
    desc: '所有研究基于 SEC Form 10-K/20-F、港交所财报原文、管理层电话会纪要与官方产品白皮书，拒绝二手情绪噪音。',
    enDesc: 'Every dossier is grounded in SEC 10-K/20-F filings, HKEX reports, earnings transcripts, and official product disclosures — zero rumor noise.',
  },
  {
    icon: <LayersOutlinedIcon sx={{ color: '#007FFF', fontSize: 24 }} />,
    title: '五维统一研究坐标系',
    enTitle: 'Unified Five-Dimension System',
    desc: '将每家公司拆解为「产品与服务、高管与董事、商业模式、企业文化、财报分析」五大模块，支持跨公司横向对标。',
    enDesc: 'Standardizes every company across Products, Leadership, Business Model, Culture, and Financials for true apples-to-apples benchmarking.',
  },
  {
    icon: <TrendingUpRoundedIcon sx={{ color: '#007FFF', fontSize: 24 }} />,
    title: '买方长期复利视角',
    enTitle: 'Buy-Side Compounder Lens',
    desc: '结合 13F 顶级买方机构持仓交集（段永平、李录、伯克希尔等），聚焦具备宽护城河与高 ROIC 的长期复利标的。',
    enDesc: 'Cross-references 13F superinvestor holdings (Berkshire, H&H, Himalaya) to focus on wide-moat, high-ROIC long-term compounders.',
  },
  {
    icon: <MenuBookOutlinedIcon sx={{ color: '#007FFF', fontSize: 24 }} />,
    title: STUDIO_ENABLED ? '可编辑沉淀的活体知识库' : '持续迭代的活体知识库',
    enTitle: STUDIO_ENABLED ? 'Editable Living Knowledge Base' : 'Living Fiscal Research Archive',
    desc: STUDIO_ENABLED
      ? '内置结构化内容后台 Studio、按公司独立版本管理与 ⌘K 全文层级检索。'
      : '持续沉淀各公司基础分析档案与版本记录，并支持 ⌘K 全文层级检索。',
    enDesc: STUDIO_ENABLED
      ? 'Includes structured Studio CMS, per-company version management, and ⌘K hierarchical full-text search.'
      : 'Maintains structured company baseline dossiers with version history and ⌘K hierarchical search.',
  },
];

const sixthCard = STUDIO_ENABLED
  ? {
      to: '/studio',
      overline: 'CONTENT STUDIO CMS',
      title: '投研文章编辑与发版工作台',
      enTitle: 'Research Authoring & Release Studio',
      desc: '支持可视化编辑各公司五大维度的详情页章节、核心 KPI 与数据对比表格，并按财报季一键发布新版本快照（如 v20261129Q4）。',
      enDesc: 'Visually edit chapters, KPIs, and comparison tables across all five dimensions and publish new fiscal snapshots in one click.',
      cta: '打开后台文章工作台',
      enCta: 'Open Content Studio',
    }
  : {
      to: '/companies',
      overline: 'COMPANY DIRECTORY',
      title: '全量公司标的目录',
      enTitle: 'All Covered Companies',
      desc: '按行业与五维覆盖度浏览全部已收录的上市公司，一键进入任意公司的深度研究档案与历史发版记录。',
      enDesc: 'Browse all covered public companies by sector and moat rating, and jump straight into any dossier or version timeline.',
      cta: '浏览全部公司',
      enCta: 'Browse All Companies',
    };

export function HomePage({ mode, onToggleMode }: HomePageProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { isEn } = useLanguage();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <SiteHeader variant="home" mode={mode} onToggleMode={onToggleMode} />

      {/* HERO SECTION:
          - Mobile (< md): Centered headline + centered copy + 100% full-width blue CTA button, Bento hidden
          - Desktop (md+): 2-column split where Right Column anchors its own ::before backdrop (left: 0, width: 100vw)
            so every card stays strictly inside the shaded panel with generous padding on ALL screen widths! */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <Container
          maxWidth="lg"
          sx={{
            px: { xs: 2, sm: 3 },
            pt: { xs: 5.5, sm: 7, md: 0 },
            pb: { xs: 2, md: 0 },
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'minmax(0, 4.5fr) minmax(0, 7.5fr)',
              },
              gap: { xs: 4, md: 5, lg: 6 },
              alignItems: 'center',
            }}
          >
            {/* Left Intro Copy */}
            <Box
              sx={{
                py: { xs: 0, md: 10 },
                minWidth: 0,
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              <Typography
                variant="h1"
                className="mui-hero-enter"
                sx={{
                  fontSize: { xs: '2.45rem', sm: '3rem', md: '3.25rem' },
                  lineHeight: 1.14,
                  letterSpacing: '-0.025em',
                  mb: 2.5,
                }}
              >
                <Box component="span" sx={{ color: '#007FFF', display: 'block' }}>
                  {isEn ? 'With Wang Anan' : '王安安带你'}
                </Box>
                <Box component="span" sx={{ color: 'text.primary', display: 'block' }}>
                  {isEn ? 'See Business Moats' : '洞察商业本质'}
                </Box>
                <Box component="span" sx={{ color: 'text.primary', display: 'block' }}>
                  {isEn ? 'Decode Company Culture' : '深度调研企业文化'}
                </Box>
              </Typography>

              <Typography
                variant="body1"
                className="mui-hero-enter"
                sx={{
                  animationDelay: '90ms',
                  color: 'text.secondary',
                  fontSize: { xs: '0.98rem', md: '1.02rem' },
                  lineHeight: 1.72,
                  mb: 3.75,
                  maxWidth: 460,
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                {isEn
                  ? 'Wang Anan Data Center delivers a five-dimension framework across Products, Leadership, Business Model, Culture, and Financials to decode long-term compounders.'
                  : '王安安 · 数据中心为您提供结构化的上市公司研究体系。从产品与服务、高管与董事、商业模式、企业文化到财报分析，全景还原优质企业的长期复利密码。'}
              </Typography>

              <Button
                variant="contained"
                className="mui-hero-enter"
                endIcon={<KeyboardArrowRightRoundedIcon className="mui-arrow-glide" />}
                onClick={() => navigate('/docs/business-model/AAPL')}
                onMouseEnter={prefetchDocsRoute}
                onFocus={prefetchDocsRoute}
                sx={{
                  animationDelay: '170ms',
                  width: { xs: '100%', sm: 'auto' },
                  maxWidth: { xs: 440, sm: 'none' },
                  minHeight: { xs: 44, sm: 40 },
                  transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, background-color 180ms ease',
                  '&:hover': {
                    transform: 'translateY(-1px)',
                    boxShadow: '0 8px 22px rgba(0, 127, 255, 0.28)',
                    '& .mui-arrow-glide': {
                      transform: 'translateX(4px)',
                    },
                  },
                  '&:active': {
                    transform: 'scale(0.985)',
                  },
                }}
              >
                {isEn ? 'Explore Research Docs' : '探索公司深度文档'}
              </Button>
            </Box>

            {/* Right Institutional Investment Research Bento (Desktop md+ stays beside Hero copy) */}
            <Box
              sx={{
                display: { xs: 'none', md: 'block' },
                position: 'relative',
                minWidth: 0,
                pl: { md: 3, lg: 3.75 },
                pr: { md: 0 },
                py: { md: 3.5, lg: 4 },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: '100vw',
                  borderRadius: '0 0 0 24px',
                  background: isDark
                    ? 'linear-gradient(180deg, rgba(20,26,31,0.88) 0%, rgba(15,18,20,0.96) 100%)'
                    : 'linear-gradient(180deg, #F4F7FA 0%, #EAF1F8 100%)',
                  pointerEvents: 'none',
                  zIndex: 0,
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: 40,
                  left: 24,
                  width: 340,
                  height: 340,
                  borderRadius: '50%',
                  background: isDark
                    ? 'radial-gradient(circle, rgba(0, 127, 255, 0.14) 0%, rgba(0, 127, 255, 0) 70%)'
                    : 'radial-gradient(circle, rgba(0, 127, 255, 0.11) 0%, rgba(0, 127, 255, 0) 70%)',
                  pointerEvents: 'none',
                  zIndex: 0,
                  animation: 'muiAuraDrift 9s ease-in-out infinite',
                },
              }}
            >
              <Box className="mui-hero-enter" sx={{ position: 'relative', zIndex: 1, animationDelay: '110ms' }}>
                <HeroShowcase />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* COVERED BRAND LOGOS (2×3 on Mobile right under Hero CTA, 6×1 on Desktop) */}
      <CompanyBrandWall isDark={isDark} />

      {/* Mobile (< md) HeroShowcase placed BELOW CompanyBrandWall */}
      <Box sx={{ display: { xs: 'block', md: 'none' }, pb: 5 }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              p: { xs: 2, sm: 2.75 },
              borderRadius: '18px',
              background: isDark
                ? 'linear-gradient(180deg, rgba(20,26,31,0.88) 0%, rgba(15,18,20,0.96) 100%)'
                : 'linear-gradient(180deg, #F4F7FA 0%, #EAF1F8 100%)',
            }}
          >
            <HeroShowcase />
          </Box>
        </Container>
      </Box>

      <Divider />

      {/* SECTION 1: MUI-STYLE INTERACTIVE SPLIT CORE COVERAGE SHOWCASE */}
      <CoreCoverageShowcase />

      <Divider />

      {/* SECTION 2: ABOUT THIS WEBSITE */}
      <Box
        id="about-site"
        sx={{
          bgcolor: isDark ? 'rgba(20, 26, 31, 0.55)' : '#F8FAFC',
          py: { xs: 7, md: 10 },
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
              gap: { xs: 4, md: 7 },
              alignItems: 'start',
            }}
          >
            <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              <Typography
                variant="overline"
                sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.08em' }}
              >
                ABOUT GPTDOCS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.85rem', md: '2.25rem' }, mt: 0.75, mb: 2 }}>
                {isEn ? 'Why Wang Anan Data Center?' : '为什么建立「王安安 · 数据中心」？'}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.8,
                  mb: 3,
                  maxWidth: { xs: 560, md: 'none' },
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                {isEn
                  ? 'Public markets are filled with short-term noise. Long-term investment edge comes from deep, structured understanding of products, leadership, moats, culture, and financial quality.'
                  : '公开市场充斥着碎片化的短线资讯与情绪博弈，而真正决定长期投资胜率的，是对一家公司产品竞争力、管理层品格、商业模式护城河、组织文化与财务质量的系统理解。'}
              </Typography>

              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5 }}>
                {[
                  { num: isEn ? '5 Pillars' : '5 大维度', sub: isEn ? 'Unified framework' : '统一研究骨架' },
                  { num: isEn ? '82 Firms' : '82 标的', sub: isEn ? 'Full archive scope' : '原站全量体系' },
                  { num: isEn ? '1.75M+' : '175万字', sub: isEn ? 'Deep corpus words' : '深度语料沉淀' },
                ].map((stat) => (
                  <Paper
                    key={stat.num}
                    elevation={0}
                    sx={{
                      p: 1.75,
                      borderRadius: '10px',
                      border: '1px solid',
                      borderColor: 'divider',
                      bgcolor: 'background.paper',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      textAlign: { xs: 'center', md: 'left' },
                    }}
                  >
                    <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 800, fontSize: '1.12rem' }}>
                      {stat.num}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {stat.sub}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2.25,
              }}
            >
              {SITE_PILLARS.map((item, pIdx) => (
                <MotionReveal key={item.title} delay={pIdx * 70} sx={{ display: 'flex' }}>
                  <Paper
                    elevation={0}
                    sx={{
                      width: '100%',
                      p: 3,
                      borderRadius: '12px',
                      border: '1px solid',
                      borderColor: 'divider',
                      bgcolor: 'background.paper',
                      transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, box-shadow 220ms ease',
                      '&:hover': {
                        transform: 'translateY(-3px)',
                        borderColor: isDark ? 'rgba(102,178,255,0.4)' : '#99CCF3',
                        boxShadow: isDark
                          ? '0 10px 26px rgba(0, 127, 255, 0.14)'
                          : '0 10px 26px rgba(0, 127, 255, 0.08)',
                        '& .pillar-icon-box': {
                          transform: 'scale(1.08)',
                        },
                      },
                    }}
                  >
                    <Box
                      className="pillar-icon-box"
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '10px',
                        bgcolor: isDark ? 'rgba(0,127,255,0.14)' : '#F0F7FF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                      {isEn ? item.enTitle : item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      {isEn ? item.enDesc : item.desc}
                    </Typography>
                  </Paper>
                </MotionReveal>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* SECTION 3: 5 ANALYSIS DIMENSIONS */}
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 7, md: 10 } }}>
        <Box
          sx={{
            maxWidth: 680,
            mb: 5,
            mx: { xs: 'auto', md: 0 },
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.08em' }}
          >
            FIVE-DIMENSION ARCHITECTURE
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' }, mt: 0.75, mb: 1.5 }}>
            {isEn ? 'Five-Dimension Research Architecture' : '五大标准化公司分析维度'}
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
            {isEn
              ? 'Open any dimension from the top menu or cards below to inspect companies under one unified framework and switch tickers or fiscal versions seamlessly.'
              : '点击顶栏「分析维度」菜单或下方任意维度卡片，即可按统一坐标系切入任意一家公司的深度研究，并在顶栏一键切换公司与历史发版快照。'}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' },
            gap: 2.5,
          }}
        >
          {DIMENSIONS.map((dim, idx) => (
            <MotionReveal key={dim.id} delay={idx * 65} sx={{ display: 'flex' }}>
              <Paper
                elevation={0}
                onClick={() => navigate(`/docs/${dim.id}/AAPL`)}
                onMouseEnter={prefetchDocsRoute}
                sx={{
                  width: '100%',
                  p: 3,
                  borderRadius: '14px',
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, box-shadow 220ms ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                    boxShadow: isDark
                      ? '0 14px 32px rgba(0, 127, 255, 0.18)'
                      : '0 14px 32px rgba(0, 127, 255, 0.11)',
                    transform: 'translateY(-3px)',
                    '& .dim-icon-box': {
                      transform: 'scale(1.08)',
                    },
                    '& .mui-arrow-glide': {
                      transform: 'translateX(4px)',
                    },
                  },
                  '&:active': {
                    transform: 'translateY(-1px) scale(0.994)',
                  },
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box
                      className="dim-icon-box"
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '10px',
                        bgcolor: isDark ? 'rgba(0,127,255,0.14)' : dim.softBg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <DimensionIcon iconKey={dim.iconKey} fontSize="medium" color={dim.accentColor} />
                    </Box>
                    <Chip
                      label={`0${idx + 1} · ${dim.enName}`}
                      size="small"
                      sx={{
                        fontSize: '0.7rem',
                        fontFamily: '"IBM Plex Mono", monospace',
                        bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F3F6F9',
                      }}
                    />
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {isEn ? dim.enName : dim.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 2 }}>
                    {isEn ? dim.enLongDescription : dim.longDescription}
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, mb: 2.5 }}>
                    {(isEn ? dim.enKeyQuestions : dim.keyQuestions).map((q) => (
                      <Box key={q} sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.75 }}>
                        <CheckCircleOutlineRoundedIcon
                          sx={{ fontSize: 15, color: 'primary.main', mt: 0.35, flexShrink: 0 }}
                        />
                        <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                          {q}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                <Box
                  sx={{
                    pt: 1.5,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: 'primary.main',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                  }}
                >
                  <span>{isEn ? `Explore ${dim.enName}` : `进入「${dim.name}」专栏`}</span>
                  <ArrowForwardRoundedIcon className="mui-arrow-glide" sx={{ fontSize: 16 }} />
                </Box>
              </Paper>
            </MotionReveal>
          ))}

          {/* 6th Card: Studio CMS (internal build) / Company Directory (public build) */}
          <MotionReveal delay={325} sx={{ display: 'flex' }}>
          <Paper
            elevation={0}
            onClick={() => navigate(sixthCard.to)}
            onMouseEnter={sixthCard.to === '/companies' ? prefetchCompaniesRoute : undefined}
            sx={{
              width: '100%',
              p: 3,
              borderRadius: '14px',
              cursor: 'pointer',
              border: '1px dashed',
              borderColor: isDark ? 'rgba(102,178,255,0.35)' : '#99CCF3',
              bgcolor: isDark ? 'rgba(0, 127, 255, 0.06)' : '#F0F7FF',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, box-shadow 220ms ease',
              '&:hover': {
                borderColor: 'primary.main',
                transform: 'translateY(-3px)',
                boxShadow: isDark
                  ? '0 14px 32px rgba(0, 127, 255, 0.16)'
                  : '0 14px 32px rgba(0, 127, 255, 0.10)',
                '& .mui-arrow-glide': {
                  transform: 'translateX(4px)',
                },
              },
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.25 }}>
                {STUDIO_ENABLED ? (
                  <EditNoteRoundedIcon sx={{ color: 'primary.main', fontSize: 24 }} />
                ) : (
                  <LayersOutlinedIcon sx={{ color: 'primary.main', fontSize: 22 }} />
                )}
                <Typography
                  variant="overline"
                  sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.08em' }}
                >
                  {sixthCard.overline}
                </Typography>
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.25 }}>
                {isEn ? sixthCard.enTitle : sixthCard.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                {isEn ? sixthCard.enDesc : sixthCard.desc}
              </Typography>
            </Box>
            <Box
              sx={{
                mt: 3,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                color: 'primary.main',
                fontWeight: 700,
                fontSize: '0.88rem',
              }}
            >
              <span>{isEn ? sixthCard.enCta : sixthCard.cta}</span>
              <ArrowForwardRoundedIcon className="mui-arrow-glide" sx={{ fontSize: 17 }} />
            </Box>
          </Paper>
          </MotionReveal>
        </Box>
      </Container>

      {/* CLEAN FOOTER */}
      <Box
        component="footer"
        sx={{
          borderTop: '1px solid',
          borderColor: 'divider',
          py: 5,
          bgcolor: isDark ? '#0B0E11' : '#FAFBFC',
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: '2fr 1fr 1fr 1fr' },
              gap: 4,
              mb: 4,
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <BrandMark size={26} />
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  {isEn ? 'Wang Anan Data Center' : '王安安 · 数据中心'}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, maxWidth: 320 }}>
                {isEn
                  ? 'A structured global equity research knowledge base for long-term value investors, documenting enduring business moats across five standardized dimensions.'
                  : '面向长期价值投资者的全球企业研究知识库，基于五大标准化维度持续记录优秀商业帝国的演进。'}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.25 }}>
                {isEn ? 'Five Dimensions' : '五大分析维度'}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                {DIMENSIONS.map((d) => (
                  <Typography
                    key={d.id}
                    component={RouterLink}
                    to={`/docs/${d.id}/AAPL`}
                    variant="body2"
                    sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                  >
                    {isEn ? d.enName : d.name}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.25 }}>
                {isEn ? 'Featured Companies' : '精选公司'}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                {FOOTER_FEATURED_COMPANIES.map((c) => (
                  <Typography
                    key={c.ticker}
                    component={RouterLink}
                    to={`/docs/business-model/${c.ticker}`}
                    onMouseEnter={prefetchDocsRoute}
                    variant="body2"
                    sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                  >
                    {c.ticker} · {isEn ? c.enName : c.name}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.25 }}>
                {STUDIO_ENABLED
                  ? isEn
                    ? 'Resources & Studio'
                    : '资源与后台'
                  : isEn
                    ? 'Resources'
                    : '资源'}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                {STUDIO_ENABLED && (
                  <Typography
                    component={RouterLink}
                    to="/studio"
                    variant="body2"
                    sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                  >
                    {isEn ? 'Content Studio CMS' : '内容编辑后台 Studio'}
                  </Typography>
                )}
                <Typography
                  component={RouterLink}
                  to="/companies"
                  variant="body2"
                  sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                >
                  {isEn ? 'All Companies' : '全部标的目录'}
                </Typography>
                <Typography
                  component="a"
                  href="https://antuotuo2000.github.io/GPTDOCS/"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="body2"
                  sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                >
                  {isEn ? 'Legacy GPTDOCS Site' : '原版 GPTDOCS 站点'}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ mb: 2.5 }} />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {isEn
              ? '© 2026 Wang Anan Data Center (GPTDOCS) · For equity research and public filing organization only; not investment advice.'
              : '© 2026 王安安 · 数据中心（GPTDOCS 重构版）· 仅供投研学习与公开信息整理，不构成任何投资建议。'}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
