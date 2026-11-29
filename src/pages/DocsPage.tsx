import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import { STUDIO_ENABLED } from '../config';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { DocsContextSelectors, SiteHeader } from '../components/SiteHeader';
import { DocsSidebar } from '../components/DocsSidebar';
import { ArticleContent } from '../components/ArticleContent';
import { getCompanyByTicker } from '../data/companies';
import { getDimensionById } from '../data/dimensions';
import {
  getLiveArticleBySlug,
  resolveLiveCompanyVersion,
  useCmsSnapshot,
} from '../data/cmsStore';

interface DocsPageProps {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
}

export function DocsPage({ mode, onToggleMode }: DocsPageProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { dimensionId, ticker, articleSlug } = useParams();
  const [searchParams] = useSearchParams();

  const [mobileOpen, setMobileOpen] = useState(false);
  const cmsSnap = useCmsSnapshot();
  void cmsSnap;

  const activeDim = getDimensionById(dimensionId);
  const activeCompany = getCompanyByTicker(ticker);
  const activeArticle = getLiveArticleBySlug(activeCompany.ticker, activeDim.id, articleSlug);
  const activeVersion = resolveLiveCompanyVersion(activeCompany.ticker, searchParams.get('v'));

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
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <SiteHeader
        variant="docs"
        mode={mode}
        onToggleMode={onToggleMode}
        activeDimensionId={activeDim.id}
        activeCompany={activeCompany}
        activeArticleSlug={activeArticle.slug}
        activeVersion={activeVersion}
        onToggleMobileDrawer={() => setMobileOpen((prev) => !prev)}
      />

      {/* Full-Height Mobile Drawer with Logo + 3 Context Selectors in Drawer Top Bar (matching MUI mobile screenshot) */}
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
        {/* Drawer Top Bar: Logo + [分析维度 ▾] + [AAPL ▾] + [v20261109Q3 ▾] */}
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
          />
        </Box>

        {/* Scrollable Multi-Page Tree inside Drawer */}
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          <DocsSidebar
            activeCompany={activeCompany}
            activeDimensionId={activeDim.id}
            activeArticle={activeArticle}
            activeVersion={activeVersion}
            onNavigate={() => setMobileOpen(false)}
          />
        </Box>
      </Drawer>

      {/* Desktop & iPad Landscape Shell */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
        {/* Left Sidebar: Strictly Multi-Page Navigation (9 grouped detail pages) */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            width: { md: 244, lg: 264 },
            flexShrink: 0,
            position: 'sticky',
            top: 60,
            height: 'calc(100vh - 60px)',
            overflowY: 'auto',
            borderRight: '1px solid',
            borderColor: 'divider',
          }}
        >
          <DocsSidebar
            activeCompany={activeCompany}
            activeDimensionId={activeDim.id}
            activeArticle={activeArticle}
            activeVersion={activeVersion}
          />
        </Box>

        {/* Center Single-Page Article Content */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <ArticleContent
            company={activeCompany}
            dimensionId={activeDim.id}
            article={activeArticle}
            activeVersion={activeVersion}
          />
        </Box>

        {/* Right Sidebar: Single-Page Article Table of Contents (Scroll-Spy synced) */}
        <Box
          component="aside"
          sx={{
            display: { xs: 'none', lg: 'block' },
            width: 262,
            flexShrink: 0,
            position: 'sticky',
            top: 60,
            maxHeight: 'calc(100vh - 60px)',
            overflowY: 'auto',
            py: 4,
            pr: 3,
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
            本页目录 · CONTENTS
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
            {activeArticle.sections.map((sec) => {
              const isCurrent = activeSectionId === sec.id;
              return (
                <Typography
                  key={sec.id}
                  component="div"
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setActiveSectionId(sec.id);
                    document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveSectionId(sec.id);
                      document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  sx={{
                    cursor: 'pointer',
                    fontSize: '0.79rem',
                    lineHeight: 1.45,
                    textDecoration: 'none',
                    fontWeight: isCurrent ? 700 : 500,
                    color: isCurrent ? 'primary.main' : 'text.secondary',
                    pl: 1.5,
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
              {activeCompany.ticker} · {activeCompany.name}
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
              版本：{activeVersion.version} ({activeVersion.fiscalPeriod})
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.25, mb: 1.25 }}>
              {activeCompany.sector} · 评级 {activeCompany.rating}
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
                  <span>在后台编辑本篇 (Studio)</span>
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
                <span>查看该公司版本时间线</span>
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
                <span>访问原版静态专著库</span>
                <OpenInNewRoundedIcon sx={{ fontSize: 13 }} />
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
