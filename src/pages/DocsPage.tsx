import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import { STUDIO_ENABLED } from '../config';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { DocsContextSelectors, SiteHeader } from '../components/SiteHeader';
import { DocsSidebar } from '../components/DocsSidebar';
import { AppleAllMenusSidebar } from '../components/AppleAllMenusSidebar';
import { ArticleContent } from '../components/ArticleContent';
import { ReadingProgressBar } from '../components/MotionReveal';
import { getCompanyByTicker } from '../data/companies';
import { DIMENSIONS, getDimensionById } from '../data/dimensions';
import {
  getLiveArticleBySlug,
  getLiveVersionsForCompanyDimension,
  resolveLiveCompanyVersion,
  useCmsSnapshot,
} from '../data/cmsStore';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArticle, localizeCompany, localizeVersion } from '../i18n/dataLocale';

interface DocsPageProps {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
}

interface EmbeddedReportSection {
  id: string;
  titleZh: string;
  titleEn: string;
}

const DEFAULT_APPLE_TOC: EmbeddedReportSection[] = [
  { id: 'sec-00', titleZh: '00. 执行摘要与超级周期指标', titleEn: '00. Executive Summary & Cycle KPIs' },
  { id: 'sec-01', titleZh: '01. 五级产品阶梯与2nm自研芯片栈', titleEn: '01. 5-Tier Matrix & 2nm Silicon Stack' },
  { id: 'sec-02', titleZh: '02. 四大统治支柱与五维雷达', titleEn: '02. 4 Dominance Pillars & Moat Radar' },
  { id: 'sec-03', titleZh: '03. 全球高端旗舰手机横向对比', titleEn: '03. Global Flagship Smartphone Matrix' },
  { id: 'sec-04', titleZh: '04. 单机BOM经济学与生态复利模拟', titleEn: '04. Unit Economics & Ecosystem Sim' },
  { id: 'sec-05', titleZh: '05. iPhone代际演进与2026四大战役', titleEn: '05. Evolution Timeline & 2026 Battles' },
  { id: 'sec-06', titleZh: '06. 超级换机护城河核查清单', titleEn: '06. iPhone Supercycle Moat Checklist' },
  { id: 'sec-07', titleZh: '07. SEC财报与官方信源核验索引', titleEn: '07. SEC Filings & Primary Sources' },
];

export function DocsPage({ mode, onToggleMode }: DocsPageProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { dimensionId, ticker, articleSlug } = useParams();
  const [searchParams] = useSearchParams();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopSidebarsOpen, setDesktopSidebarsOpen] = useState(true);
  const cmsSnap = useCmsSnapshot();
  void cmsSnap;

  const activeDim = getDimensionById(dimensionId);
  const activeCompany = getCompanyByTicker(ticker);
  const { lang, isEn } = useLanguage();
  const rawArticle = getLiveArticleBySlug(activeCompany.ticker, activeDim.id, articleSlug);
  const activeArticle = localizeArticle(rawArticle, activeCompany, lang);
  const activeVersion = resolveLiveCompanyVersion(
    activeCompany.ticker,
    searchParams.get('v'),
    activeDim.id,
  );
  const locCompany = localizeCompany(activeCompany, lang);
  const locVersion = activeVersion ? localizeVersion(activeVersion, lang) : null;

  const customReportSrc =
    activeVersion?.customHtmlReport && activeVersion.customHtmlReport.dimensionId === activeDim.id
      ? activeVersion.customHtmlReport.src
      : null;

  const isBasicBusinessModel =
    Boolean(activeVersion) && !customReportSrc && activeDim.id === 'business-model';
  const availableDims = DIMENSIONS.filter(
    (d) => getLiveVersionsForCompanyDimension(activeCompany.ticker, d.id).length > 0,
  );

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const lastReportSrcRef = useRef<string | null>(null);
  const initialIframeParamsRef = useRef<{ mode: 'light' | 'dark'; lang: 'zh' | 'en' }>({
    mode,
    lang,
  });
  if (customReportSrc !== lastReportSrcRef.current) {
    lastReportSrcRef.current = customReportSrc;
    initialIframeParamsRef.current = { mode, lang };
  }
  const latestSyncRef = useRef<{ mode: 'light' | 'dark'; lang: 'zh' | 'en' }>({ mode, lang });
  latestSyncRef.current = { mode, lang };

  const getInitialReportHeight = () =>
    Math.max(820, typeof window !== 'undefined' ? window.innerHeight - 60 : 900);

  const [reportActiveSec, setReportActiveSec] = useState<string>('sec-00');
  const [reportSections, setReportSections] = useState<EmbeddedReportSection[]>(
    customReportSrc?.includes('apple-12-products') ? DEFAULT_APPLE_TOC : [],
  );
  const [reportHeight, setReportHeight] = useState<number>(getInitialReportHeight);
  const [reportSectionOffsets, setReportSectionOffsets] = useState<Array<{ id: string; top: number }>>([]);

  useEffect(() => {
    if (!customReportSrc) return;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setReportSections(customReportSrc.includes('apple-12-products') ? DEFAULT_APPLE_TOC : []);
    setReportSectionOffsets([]);
    setReportActiveSec(customReportSrc.includes('apple-12-products') ? 'sec-00' : '');
    setReportHeight(getInitialReportHeight());
  }, [customReportSrc]);

  useEffect(() => {
    if (!customReportSrc) return;
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'gptdocs-sync', theme: mode, lang },
      '*',
    );
  }, [customReportSrc, mode, lang]);

  useEffect(() => {
    if (!customReportSrc) return;
    const handleMessage = (ev: MessageEvent) => {
      const d = ev.data;
      if (!d || !d.type) return;
      if (d.type === 'gptdocs-report-ready') {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: 'gptdocs-sync',
            theme: latestSyncRef.current.mode,
            lang: latestSyncRef.current.lang,
          },
          '*',
        );
      } else if (d.type === 'gptdocs-report-state') {
        if (typeof d.activeSectionId === 'string') setReportActiveSec(d.activeSectionId);
        if (Array.isArray(d.sections) && d.sections.length > 0) {
          setReportSections(d.sections as EmbeddedReportSection[]);
        }
        if (typeof d.height === 'number' && d.height > 200) {
          setReportHeight(d.height);
        }
        if (Array.isArray(d.sectionOffsets)) {
          setReportSectionOffsets(d.sectionOffsets as Array<{ id: string; top: number }>);
        }
      } else if (d.type === 'gptdocs-report-height') {
        if (typeof d.height === 'number' && d.height > 200) {
          setReportHeight(d.height);
        }
        if (Array.isArray(d.sectionOffsets)) {
          setReportSectionOffsets(d.sectionOffsets as Array<{ id: string; top: number }>);
        }
      } else if (d.type === 'gptdocs-scroll-to-y' && typeof d.y === 'number') {
        const iframeEl = iframeRef.current;
        const iframeTop = iframeEl ? iframeEl.getBoundingClientRect().top + window.scrollY : 60;
        const targetTop = d.y <= 0 ? 0 : Math.max(0, iframeTop + d.y - 76);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [customReportSrc]);

  // Outer window Scroll-Spy for the auto-sized embedded report
  useEffect(() => {
    if (!customReportSrc || !reportSectionOffsets.length) return;
    const handleOuterScroll = () => {
      const iframeEl = iframeRef.current;
      if (!iframeEl) return;
      const iframeTop = iframeEl.getBoundingClientRect().top + window.scrollY;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setReportActiveSec(reportSectionOffsets[reportSectionOffsets.length - 1].id);
        return;
      }
      const scrollMarker = window.scrollY + 136 - iframeTop;
      let current = reportSectionOffsets[0].id;
      for (const sec of reportSectionOffsets) {
        if (sec.top <= scrollMarker) {
          current = sec.id;
        }
      }
      setReportActiveSec(current);
    };
    window.addEventListener('scroll', handleOuterScroll, { passive: true });
    handleOuterScroll();
    return () => window.removeEventListener('scroll', handleOuterScroll);
  }, [customReportSrc, reportSectionOffsets]);

  const handleScrollToSection = (sectionId: string) => {
    if (customReportSrc) {
      setReportActiveSec(sectionId);
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'gptdocs-scroll-to', sectionId },
        '*',
      );
      return;
    }
    setActiveSectionId(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const [activeSectionId, setActiveSectionId] = useState<string>(
    activeArticle.sections[0]?.id ?? '',
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveSectionId(activeArticle.sections[0]?.id ?? '');
  }, [activeDim.id, activeCompany.ticker, activeArticle.slug]);

  // Right-side CONTENTS Scroll-Spy: tracks the single-page article scroll position
  useEffect(() => {
    const sections = activeArticle.sections;
    if (!sections.length) return;

    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSectionId(sections[sections.length - 1].id);
        return;
      }

      const offset = 136;
      let current = sections[0].id;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = sec.id;
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeArticle]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <SiteHeader
        variant="docs"
        mode={mode}
        onToggleMode={onToggleMode}
        activeDimensionId={activeDim.id}
        activeCompany={activeCompany}
        activeArticleSlug={activeArticle.slug}
        activeVersion={activeVersion}
        onToggleMobileDrawer={() => setMobileOpen((prev) => !prev)}
        desktopSidebarsOpen={desktopSidebarsOpen}
        onToggleDesktopSidebars={() => setDesktopSidebarsOpen((prev) => !prev)}
      />
      <ReadingProgressBar />

      {/* Mobile Left Drawer: Logo + [分析维度 ▾] + [AAPL ▾] (Version menu is outside on the top navbar) */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          style: { backgroundColor: isDark ? '#0F1214' : '#FFFFFF' },
          sx: {
            width: { xs: 324, sm: 332 },
            maxWidth: '86vw',
            bgcolor: isDark ? '#0F1214' : '#FFFFFF',
            borderRight: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <Box
          sx={{
            height: 56,
            px: 1.5,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 0.65,
            borderBottom: '1px solid',
            borderColor: 'divider',
            overflowX: 'auto',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          <Box
            component={RouterLink}
            to="/"
            onClick={() => setMobileOpen(false)}
            sx={{ display: 'inline-flex', alignItems: 'center', mr: 0.25, flexShrink: 0 }}
            aria-label="返回首页"
          >
            <BrandMark size={25} />
          </Box>
          <DocsContextSelectors
            activeDimensionId={activeDim.id}
            activeCompany={activeCompany}
            activeArticleSlug={activeArticle.slug}
            activeVersion={activeVersion}
            compact
            hideVersion
          />
        </Box>

        {/* Scrollable Multi-Page Tree inside Drawer */}
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {isBasicBusinessModel && activeVersion ? (
            <DocsSidebar
              activeCompany={activeCompany}
              activeDimensionId={activeDim.id}
              activeArticle={activeArticle}
              activeVersion={activeVersion}
              onNavigate={() => setMobileOpen(false)}
            />
          ) : (
            <AppleAllMenusSidebar
              activeCompany={activeCompany}
              activeDimensionId={activeDim.id}
              activeVersion={activeVersion}
              onNavigate={() => setMobileOpen(false)}
            />
          )}
        </Box>
      </Drawer>

      {/* Desktop & iPad Landscape 3-Column Shell */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
        {/* Left Sidebar */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            width: desktopSidebarsOpen ? { md: 244, lg: 264 } : 0,
            opacity: desktopSidebarsOpen ? 1 : 0,
            pointerEvents: desktopSidebarsOpen ? 'auto' : 'none',
            flexShrink: 0,
            position: 'sticky',
            top: 60,
            height: 'calc(100vh - 60px)',
            overflowY: desktopSidebarsOpen ? 'auto' : 'hidden',
            overflowX: 'hidden',
            borderRight: desktopSidebarsOpen ? '1px solid' : '0px solid transparent',
            borderColor: 'divider',
            transition:
              'width 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease, border-color 180ms ease',
          }}
        >
          {isBasicBusinessModel && activeVersion ? (
            <DocsSidebar
              activeCompany={activeCompany}
              activeDimensionId={activeDim.id}
              activeArticle={activeArticle}
              activeVersion={activeVersion}
            />
          ) : (
            <AppleAllMenusSidebar
              activeCompany={activeCompany}
              activeDimensionId={activeDim.id}
              activeVersion={activeVersion}
            />
          )}
        </Box>

        {/* Center Content (Embedded Report, Business-Model Basic Analysis, or Empty Dimension State) */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {customReportSrc ? (
            <Box
              key={customReportSrc}
              className="mui-panel-swap"
              component="main"
              sx={{
                width: '100%',
                bgcolor: 'background.default',
              }}
            >
              <Box
                key={customReportSrc}
                component="iframe"
                ref={iframeRef}
                title={locVersion?.displayVersion ?? activeDim.name}
                scrolling="no"
                src={`${customReportSrc}?theme=${initialIframeParamsRef.current.mode}&lang=${initialIframeParamsRef.current.lang}`}
                onLoad={() => {
                  iframeRef.current?.contentWindow?.postMessage(
                    { type: 'gptdocs-sync', theme: mode, lang },
                    '*',
                  );
                }}
                sx={{
                  width: '100%',
                  height: `${reportHeight}px`,
                  border: 'none',
                  display: 'block',
                  overflow: 'hidden',
                }}
              />
            </Box>
          ) : isBasicBusinessModel && activeVersion ? (
            <ArticleContent
              company={activeCompany}
              dimensionId={activeDim.id}
              article={activeArticle}
              activeVersion={activeVersion}
            />
          ) : (
            <Box
              component="main"
              className="mui-panel-swap"
              sx={{ maxWidth: 760, mx: 'auto', px: { xs: 2.25, sm: 4 }, py: { xs: 6, md: 9 } }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4 },
                  borderRadius: '14px',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.08em' }}
                >
                  {activeCompany.ticker} · {isEn ? activeDim.enName : activeDim.name}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, mt: 0.75, mb: 1.25 }}>
                  {isEn
                    ? `No dedicated ${activeDim.enName} reports for ${locCompany.displayName} yet`
                    : `${locCompany.displayName} 暂未收录「${activeDim.name}」专题研报`}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 3 }}>
                  {isEn
                    ? 'Basic Analysis is exclusively hosted under Business Model. Choose one of this company’s available dimensions below to continue reading.'
                    : '基础分析仅保留在「商业模式」菜单下。您可以点击下方该标的已收录的维度专题继续深度阅读：'}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {availableDims.map((dim) => (
                    <Button
                      key={dim.id}
                      variant={dim.id === 'business-model' ? 'contained' : 'outlined'}
                      size="small"
                      onClick={() => navigate(`/docs/${dim.id}/${activeCompany.ticker}`)}
                      sx={{ borderRadius: '9px', fontWeight: 700 }}
                    >
                      {isEn ? dim.enName : dim.name}
                    </Button>
                  ))}
                </Box>
              </Paper>
            </Box>
          )}
        </Box>

        {/* Right Sidebar: Single-Page Article Table of Contents (Scroll-Spy synced) */}
        <Box
          component="aside"
          sx={{
            display: { xs: 'none', lg: 'block' },
            width: desktopSidebarsOpen ? 264 : 0,
            opacity: desktopSidebarsOpen ? 1 : 0,
            pointerEvents: desktopSidebarsOpen ? 'auto' : 'none',
            flexShrink: 0,
            position: 'sticky',
            top: 60,
            maxHeight: 'calc(100vh - 60px)',
            overflowY: desktopSidebarsOpen ? 'auto' : 'hidden',
            overflowX: 'hidden',
            py: desktopSidebarsOpen ? 3 : 0,
            pl: desktopSidebarsOpen ? 2 : 0,
            pr: desktopSidebarsOpen ? 2.5 : 0,
            transition:
              'width 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease, padding 220ms ease',
          }}
        >
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              fontSize: '0.7rem',
              fontWeight: 800,
              letterSpacing: '0.09em',
              color: 'text.secondary',
              mb: 1.25,
            }}
          >
            {isEn ? 'ON THIS PAGE · CONTENTS' : '本页目录 · CONTENTS'}
          </Typography>

          <Box
            sx={{
              borderLeft: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              flexDirection: 'column',
              gap: 0.35,
              mb: 3.5,
            }}
          >
            {(customReportSrc
              ? reportSections.map((sec) => ({
                  id: sec.id,
                  title: isEn ? sec.titleEn : sec.titleZh,
                }))
              : isBasicBusinessModel
                ? activeArticle.sections.map((sec) => ({
                    id: sec.id,
                    title: sec.title,
                  }))
                : []
            ).map((sec) => {
              const isCurrent = (customReportSrc ? reportActiveSec : activeSectionId) === sec.id;
              return (
                <Typography
                  key={sec.id}
                  component="div"
                  role="button"
                  tabIndex={0}
                  title={sec.title}
                  onClick={() => handleScrollToSection(sec.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleScrollToSection(sec.id);
                    }
                  }}
                  sx={{
                    cursor: 'pointer',
                    fontSize: '0.79rem',
                    lineHeight: 1.45,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    textDecoration: 'none',
                    fontWeight: isCurrent ? 700 : 500,
                    color: isCurrent ? 'primary.main' : 'text.secondary',
                    pl: 1.5,
                    pr: 1,
                    py: 0.55,
                    ml: '-1px',
                    borderLeft: '2px solid',
                    borderColor: isCurrent ? 'primary.main' : 'transparent',
                    bgcolor: isCurrent
                      ? isDark
                        ? 'rgba(0,127,255,0.12)'
                        : '#F0F7FF'
                      : 'transparent',
                    borderTopRightRadius: '6px',
                    borderBottomRightRadius: '6px',
                    transition: 'all 130ms ease',
                    '&:hover': {
                      color: 'primary.main',
                      bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#F6F8FA',
                    },
                  }}
                >
                  {sec.title}
                </Typography>
              );
            })}
          </Box>

          {/* Company & Version Quick Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: '12px',
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#FAFBFC',
            }}
          >
            <Typography
              sx={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontWeight: 800,
                fontSize: '0.88rem',
                color: 'primary.main',
              }}
            >
              {activeCompany.ticker} · {locCompany.displayName}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontFamily: '"IBM Plex Mono", monospace',
                color: 'text.secondary',
                display: 'block',
                mt: 0.35,
              }}
            >
              {isEn ? 'Version: ' : '版本：'}
              {locVersion?.displayVersion ?? (isEn ? 'No reports yet' : '暂无专题研报')}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.25, mb: 1.25 }}>
              {locCompany.sector} · {isEn ? 'Rating' : '评级'} {activeCompany.rating}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
              {STUDIO_ENABLED && (
                <Typography
                  component={RouterLink}
                  to={`/studio/${activeDim.id}/${activeCompany.ticker}/${activeArticle.slug}`}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'primary.main',
                    textDecoration: 'none',
                  }}
                >
                  <EditNoteRoundedIcon sx={{ fontSize: 15 }} />
                  <span>{isEn ? 'Edit in Studio' : '在后台编辑本篇 (Studio)'}</span>
                </Typography>
              )}
              <Typography
                component={RouterLink}
                to={`/versions/${activeCompany.ticker}`}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'primary.main',
                  textDecoration: 'none',
                }}
              >
                <HistoryRoundedIcon sx={{ fontSize: 14 }} />
                <span>{isEn ? 'Version timeline' : '查看该公司版本时间线'}</span>
              </Typography>
              <Typography
                component="a"
                href="https://antuotuo2000.github.io/GPTDOCS/"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'text.secondary',
                  textDecoration: 'none',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <span>{isEn ? 'Legacy static archive' : '访问原版静态专著库'}</span>
                <OpenInNewRoundedIcon sx={{ fontSize: 13 }} />
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
