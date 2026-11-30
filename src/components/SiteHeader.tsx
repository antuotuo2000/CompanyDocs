import { lazy, Suspense, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Collapse from '@mui/material/Collapse';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ArrowDropDownRoundedIcon from '@mui/icons-material/ArrowDropDownRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import ExpandLessRoundedIcon from '@mui/icons-material/ExpandLessRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';
import ViewSidebarRoundedIcon from '@mui/icons-material/ViewSidebarRounded';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import type { Company } from '../data/companies';
import { DIMENSIONS, getDimensionById, type DimensionId } from '../data/dimensions';
import type { CompanyVersion } from '../data/versions';
import { STUDIO_ENABLED } from '../config';
import { useLanguage } from '../i18n/LanguageContext';

const DimensionMegaMenu = lazy(() =>
  import('./DimensionMegaMenu').then((m) => ({ default: m.DimensionMegaMenu })),
);
const CompanySwitcherMenu = lazy(() =>
  import('./CompanySwitcherMenu').then((m) => ({ default: m.CompanySwitcherMenu })),
);
const VersionSwitcherMenu = lazy(() =>
  import('./VersionSwitcherMenu').then((m) => ({ default: m.VersionSwitcherMenu })),
);
const SearchDialog = lazy(() =>
  import('./SearchDialog').then((m) => ({ default: m.SearchDialog })),
);

const prefetchSearch = () => {
  void import('./SearchDialog');
};
const prefetchDocs = () => {
  void import('../pages/DocsPage');
};
const prefetchCompanies = () => {
  void import('../pages/CompaniesPage');
};

interface DocsContextSelectorsProps {
  activeDimensionId: DimensionId;
  activeCompany: Company;
  activeArticleSlug?: string;
  activeVersion: CompanyVersion | null;
  compact?: boolean;
  hideVersion?: boolean;
}

export function DocsContextSelectors({
  activeDimensionId,
  activeCompany,
  activeArticleSlug,
  activeVersion,
  compact = false,
  hideVersion = false,
}: DocsContextSelectorsProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [megaAnchor, setMegaAnchor] = useState<HTMLElement | null>(null);
  const activeDim = getDimensionById(activeDimensionId);
  const { isEn } = useLanguage();

  const slashSep = !compact ? (
    <Typography
      component="span"
      aria-hidden="true"
      sx={{
        color: isDark ? 'rgba(194,224,255,0.22)' : '#CBD5E1',
        fontSize: '1.05rem',
        fontWeight: 300,
        lineHeight: 1,
        userSelect: 'none',
        mx: 0.15,
        flexShrink: 0,
      }}
    >
      /
    </Typography>
  ) : null;

  return (
    <>
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: compact ? 0.35 : 0.45,
          minWidth: 0,
        }}
      >
        {slashSep}

        {/* Level 1: Company Switcher (Root Context: [AAPL] 苹果 ▾) */}
        <Suspense fallback={null}>
          <CompanySwitcherMenu
            activeCompany={activeCompany}
            activeDimensionId={activeDim.id}
          />
        </Suspense>

        {slashSep}

        {/* Level 2: Dimension Switcher */}
        <ButtonBase
          onClick={(e) => setMegaAnchor(e.currentTarget)}
          aria-haspopup="menu"
          aria-expanded={Boolean(megaAnchor)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.2,
            px: compact ? 0.85 : 1.05,
            py: 0.5,
            borderRadius: '8px',
            fontSize: compact ? '0.78rem' : '0.84rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            flexShrink: 0,
            color: 'text.primary',
            bgcolor: Boolean(megaAnchor)
              ? isDark
                ? 'rgba(255, 255, 255, 0.08)'
                : '#F3F6F9'
              : 'transparent',
            transition: 'background-color 140ms ease',
            '&:hover': {
              bgcolor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#F3F6F9',
            },
          }}
        >
          <span>{isEn ? activeDim.enName : activeDim.name}</span>
          <ArrowDropDownRoundedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
        </ButtonBase>

        {/* Level 3: Version / Report Pill */}
        {!hideVersion && (
          <>
            {slashSep}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                maxWidth: { md: 190, lg: 250 },
                minWidth: 0,
                borderRadius: '9px',
                border: '1px solid',
                borderColor: isDark ? 'rgba(194,224,255,0.14)' : '#E5EAF2',
                bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#F8FAFC',
              }}
            >
              <Suspense fallback={null}>
                <VersionSwitcherMenu
                  activeCompany={activeCompany}
                  activeDimensionId={activeDim.id}
                  activeArticleSlug={activeArticleSlug}
                  activeVersion={activeVersion}
                />
              </Suspense>
            </Box>
          </>
        )}
      </Box>

      {megaAnchor && (
        <Suspense fallback={null}>
          <DimensionMegaMenu
            anchorEl={megaAnchor}
            open={Boolean(megaAnchor)}
            onClose={() => setMegaAnchor(null)}
            activeDimensionId={activeDim.id}
            activeTicker={activeCompany.ticker}
            versionQuery=""
          />
        </Suspense>
      )}
    </>
  );
}

interface SiteHeaderProps {
  variant: 'home' | 'docs';
  mode: 'light' | 'dark';
  onToggleMode: () => void;
  activeDimensionId?: DimensionId;
  activeCompany?: Company;
  activeArticleSlug?: string;
  activeVersion?: CompanyVersion | null;
  onToggleMobileDrawer?: () => void;
  desktopSidebarsOpen?: boolean;
  onToggleDesktopSidebars?: () => void;
}

export function SiteHeader({
  variant,
  mode,
  onToggleMode,
  activeDimensionId,
  activeCompany,
  activeArticleSlug,
  activeVersion,
  onToggleMobileDrawer,
  desktopSidebarsOpen = true,
  onToggleDesktopSidebars,
}: SiteHeaderProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { isEn, toggleLang } = useLanguage();

  const [megaAnchor, setMegaAnchor] = useState<HTMLElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);

  const openSearch = () => {
    setSearchMounted(true);
    setSearchOpen(true);
  };

  // Homepage mobile top-down dropdown panel state (distinct from Detail page's left drawer!)
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [homeDimAccordionOpen, setHomeDimAccordionOpen] = useState(true);

  const activeDim = getDimensionById(activeDimensionId);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchMounted(true);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const searchTrigger = (
    <ButtonBase
      onClick={openSearch}
      onMouseEnter={prefetchSearch}
      onFocus={prefetchSearch}
      aria-label="搜索公司与研报"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: { xs: 'center', md: 'space-between' },
        gap: 1,
        height: 36,
        px: { xs: 0, md: 1.25 },
        minWidth: { xs: 36, md: 192 },
        borderRadius: '12px',
        border: '1px solid',
        borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
        bgcolor: {
          xs: isDark ? 'transparent' : '#FFFFFF',
          md: isDark ? 'rgba(20, 26, 31, 0.8)' : '#F3F6F9',
        },
        color: 'text.secondary',
        transition: 'all 140ms ease',
        '&:hover': {
          borderColor: isDark ? '#3399FF' : '#B0B8C4',
          bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#EBF0F5',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
        <SearchRoundedIcon sx={{ fontSize: 18, color: 'primary.main' }} />
        <Typography
          component="span"
          sx={{
            fontSize: '0.82rem',
            fontWeight: 500,
            display: { xs: 'none', md: 'inline' },
          }}
        >
          {isEn ? 'Search...' : '搜索...'}
        </Typography>
      </Box>
      <Box
        component="kbd"
        sx={{
          display: { xs: 'none', md: 'inline-flex' },
          alignItems: 'center',
          px: 0.6,
          py: 0.15,
          fontSize: '0.68rem',
          fontWeight: 700,
          fontFamily: '"IBM Plex Mono", monospace',
          borderRadius: '5px',
          border: '1px solid',
          borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
          bgcolor: isDark ? '#0F1214' : '#FFFFFF',
          color: 'text.secondary',
        }}
      >
        ⌘K
      </Box>
    </ButtonBase>
  );

  // ======================== DETAIL PAGE HEADER ========================
  // Mobile (< md): Single row with [≡ Hamburger] + [Logo] + [Version ▾] on the left, [Search][Lang][Theme] on the right;
  //                [分析维度 ▾] + [AAPL ▾] stay inside the Left Drawer as before.
  // Desktop (md+): Single row with [Logo] + [分析维度 ▾] + [AAPL 苹果 ▾] + [版本 ▾] + Right actions.
  if (variant === 'docs') {
    return (
      <>
        <Box
          component="header"
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 1100,
            height: { xs: 56, sm: 60 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: { xs: 1.25, sm: 2, md: 2.5 },
            gap: { xs: 0.65, sm: 1 },
            borderBottom: '1px solid',
            borderColor: 'divider',
            bgcolor: 'transparent',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0.55, sm: 0.85 },
              minWidth: 0,
              flex: 1,
            }}
          >
            {onToggleMobileDrawer && (
              <IconButton
                onClick={onToggleMobileDrawer}
                size="small"
                aria-label="展开文档菜单栏"
                sx={{
                  display: { xs: 'inline-flex', md: 'none' },
                  width: 34,
                  height: 34,
                  flexShrink: 0,
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
                  color: 'primary.main',
                }}
              >
                <MenuRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            )}

            {/* Desktop (md+): Toggle Left & Right Sidebars */}
            {onToggleDesktopSidebars && (
              <Tooltip
                title={
                  desktopSidebarsOpen
                    ? isEn
                      ? 'Hide sidebars'
                      : '收起左右菜单'
                    : isEn
                      ? 'Show sidebars'
                      : '展开左右菜单'
                }
              >
                <IconButton
                  onClick={onToggleDesktopSidebars}
                  size="small"
                  aria-label={desktopSidebarsOpen ? '收起左右菜单' : '展开左右菜单'}
                  aria-pressed={!desktopSidebarsOpen}
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    width: 34,
                    height: 34,
                    flexShrink: 0,
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: !desktopSidebarsOpen
                      ? 'primary.main'
                      : isDark
                        ? 'rgba(194,224,255,0.16)'
                        : '#DAE2ED',
                    bgcolor: !desktopSidebarsOpen
                      ? isDark
                        ? 'rgba(0, 127, 255, 0.16)'
                        : '#EBF5FF'
                      : 'transparent',
                    color: !desktopSidebarsOpen ? 'primary.main' : 'text.secondary',
                    transition: 'all 160ms ease',
                    '&:hover': {
                      borderColor: isDark ? '#3399FF' : '#99CCF3',
                      color: 'primary.main',
                      bgcolor: isDark ? 'rgba(0, 127, 255, 0.12)' : '#F0F7FF',
                    },
                  }}
                >
                  {desktopSidebarsOpen ? (
                    <ViewSidebarOutlinedIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <ViewSidebarRoundedIcon sx={{ fontSize: 18 }} />
                  )}
                </IconButton>
              </Tooltip>
            )}

            {/* Logo Icon ONLY */}
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                mr: { xs: 0, sm: 0.25 },
                flexShrink: 0,
              }}
              aria-label="返回王安安数据中心首页"
            >
              <BrandMark size={26} />
            </Box>

            {/* Mobile (< md): Show ONLY Version Switcher directly on the top navbar */}
            {activeCompany && (
              <Box
                sx={{
                  display: { xs: 'inline-flex', md: 'none' },
                  alignItems: 'center',
                  minWidth: 0,
                  maxWidth: '100%',
                }}
              >
                <Suspense fallback={null}>
                  <VersionSwitcherMenu
                    activeCompany={activeCompany}
                    activeDimensionId={activeDim.id}
                    activeArticleSlug={activeArticleSlug}
                    activeVersion={activeVersion ?? null}
                  />
                </Suspense>
              </Box>
            )}

            {/* Desktop (md+): Vercel / Linear-style Hierarchical Breadcrumb (/ Company / Dimension / Report) */}
            {activeCompany && (
              <Box sx={{ display: { xs: 'none', md: 'inline-flex' }, alignItems: 'center', minWidth: 0 }}>
                <DocsContextSelectors
                  activeDimensionId={activeDim.id}
                  activeCompany={activeCompany}
                  activeArticleSlug={activeArticleSlug}
                  activeVersion={activeVersion ?? null}
                />
              </Box>
            )}
          </Box>

          {/* Right: Search + Language Switcher + Theme */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.65, flexShrink: 0 }}>
            {searchTrigger}

            <Tooltip title={isEn ? '切换为中文 (Chinese)' : 'Switch to English (英文)'}>
              <IconButton
                onClick={toggleLang}
                size="small"
                aria-label={isEn ? '切换为中文' : 'Switch to English'}
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
                  color: 'primary.main',
                }}
              >
                <TranslateRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>

            <Tooltip
              title={
                mode === 'light'
                  ? isEn
                    ? 'Dark mode'
                    : '切换深色模式'
                  : isEn
                    ? 'Light mode'
                    : '切换浅色模式'
              }
            >
              <IconButton
                onClick={onToggleMode}
                size="small"
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
                  color: 'primary.main',
                }}
              >
                {mode === 'light' ? (
                  <DarkModeOutlinedIcon sx={{ fontSize: 18 }} />
                ) : (
                  <LightModeOutlinedIcon sx={{ fontSize: 18 }} />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {searchMounted && (
          <Suspense fallback={null}>
            <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
          </Suspense>
        )}
      </>
    );
  }

  // ======================== HOMEPAGE HEADER (Matches mui.com/ Homepage!) ========================
  // Mobile (< md): Left has [Logo] ONLY; Right has [Search] + [GitHub] + [Theme] + [Hamburger =/× on FAR RIGHT],
  // opening a full-width TOP-DOWN dropdown panel beneath the sticky header!
  const navLinks = [
    { label: isEn ? 'Docs' : '公司文档', to: '/docs/business-model/AAPL' },
    { label: isEn ? 'Companies' : '全部标的', to: '/companies' },
    { label: isEn ? '13F Masters' : '13F 大师', to: '/companies?filter=13f' },
    ...(STUDIO_ENABLED ? [{ label: isEn ? 'Studio' : '内容后台', to: '/studio' }] : []),
    { label: isEn ? 'About' : '关于本站', to: '/#about-site' },
  ];

  const handleNavClick = (to: string) => {
    setHomeDropdownOpen(false);
    if (to === '/#about-site') {
      const el = document.getElementById('about-site');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(to);
  };

  return (
    <>
      {/* Sticky Homepage Header + Top-Down Mobile Dropdown Panel */}
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: isDark ? '#0F1214' : '#FFFFFF',
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            height: { xs: 56, sm: 62 },
            px: { xs: 2, sm: 3 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          {/* Left: Clean Logo Icon ONLY (Exact match to mui.com desktop & mobile!) + Desktop Nav */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2.5 }, minWidth: 0 }}>
            <Box
              component={RouterLink}
              to="/"
              onClick={() => setHomeDropdownOpen(false)}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'text.primary',
                flexShrink: 0,
              }}
              aria-label="王安安数据中心首页"
            >
              <BrandMark size={28} />
            </Box>

            <Box
              component="nav"
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 0.25,
              }}
            >
              <ButtonBase
                onClick={(e) => setMegaAnchor(e.currentTarget)}
                sx={{
                  px: 1.25,
                  py: 0.75,
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: Boolean(megaAnchor) ? 'primary.main' : 'text.primary',
                  bgcolor: Boolean(megaAnchor)
                    ? isDark
                      ? 'rgba(0,127,255,0.12)'
                      : '#F0F7FF'
                    : 'transparent',
                  '&:hover': {
                    bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F3F6F9',
                  },
                }}
              >
                {isEn ? 'Dimensions' : '分析维度'}
              </ButtonBase>

              {navLinks.map((nav) => (
                <ButtonBase
                  key={nav.label}
                  onClick={() => handleNavClick(nav.to)}
                  onMouseEnter={
                    nav.to.startsWith('/docs')
                      ? prefetchDocs
                      : nav.to.startsWith('/companies')
                        ? prefetchCompanies
                        : undefined
                  }
                  sx={{
                    px: 1.35,
                    py: 0.75,
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'text.primary',
                    '&:hover': {
                      bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F3F6F9',
                    },
                  }}
                >
                  {nav.label}
                </ButtonBase>
              ))}
            </Box>
          </Box>

          {/* Right: Search + Language Switcher + Theme + Far-Right 2-Bar Menu Toggle (< md, exact mui.com!) */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85, flexShrink: 0 }}>
            {searchTrigger}
            <Tooltip title={isEn ? '切换为中文 (Chinese)' : 'Switch to English (英文)'}>
              <IconButton
                onClick={toggleLang}
                size="small"
                aria-label={isEn ? '切换为中文' : 'Switch to English'}
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '12px',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
                  color: 'primary.main',
                }}
              >
                <TranslateRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip
              title={
                mode === 'light'
                  ? isEn
                    ? 'Dark mode'
                    : '切换深色模式'
                  : isEn
                    ? 'Light mode'
                    : '切换浅色模式'
              }
            >
              <IconButton
                onClick={onToggleMode}
                size="small"
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '12px',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
                  color: 'primary.main',
                }}
              >
                {mode === 'light' ? (
                  <DarkModeOutlinedIcon sx={{ fontSize: 18 }} />
                ) : (
                  <LightModeOutlinedIcon sx={{ fontSize: 18 }} />
                )}
              </IconButton>
            </Tooltip>

            {/* Far-right 2-line "=" / "×" Menu button on Homepage mobile (< md) */}
            <IconButton
              onClick={() => setHomeDropdownOpen((prev) => !prev)}
              size="small"
              aria-label={homeDropdownOpen ? '收起菜单' : '展开菜单'}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                width: 36,
                height: 36,
                borderRadius: '12px',
                border: '1px solid',
                borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
                color: 'primary.main',
              }}
            >
              {homeDropdownOpen ? (
                <CloseRoundedIcon sx={{ fontSize: 18 }} />
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="5" width="12" height="1.6" rx="0.8" fill="currentColor" />
                  <rect x="2" y="9.4" width="12" height="1.6" rx="0.8" fill="currentColor" />
                </svg>
              )}
            </IconButton>
          </Box>
        </Container>

        {/* Full-Width Top-Down Mobile Dropdown Panel on Homepage (Exact match to mui.com/) */}
        <Collapse in={homeDropdownOpen} sx={{ display: { xs: 'block', md: 'none' } }}>
          <Box
            sx={{
              borderTop: '1px solid',
              borderColor: 'divider',
              bgcolor: isDark ? '#0F1214' : '#FFFFFF',
              boxShadow: isDark
                ? '0 20px 36px rgba(0, 0, 0, 0.55)'
                : '0 16px 32px rgba(16, 24, 40, 0.12)',
              px: 2.5,
              py: 2,
              maxHeight: 'calc(100dvh - 58px)',
              overflowY: 'auto',
            }}
          >
            {/* Expandable "分析维度" Accordion */}
            <ButtonBase
              onClick={() => setHomeDimAccordionOpen((v) => !v)}
              sx={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                py: 1.1,
                fontSize: '0.92rem',
                fontWeight: 700,
                color: 'text.primary',
              }}
            >
              <span>{isEn ? 'Dimensions' : '分析维度'}</span>
              {homeDimAccordionOpen ? (
                <ExpandLessRoundedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              ) : (
                <ExpandMoreRoundedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              )}
            </ButtonBase>

            <Collapse in={homeDimAccordionOpen}>
              <Box
                sx={{
                  ml: 1,
                  pl: 2,
                  my: 0.5,
                  borderLeft: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.25,
                }}
              >
                {DIMENSIONS.map((dim) => (
                  <Box
                    key={dim.id}
                    onClick={() => handleNavClick(`/docs/${dim.id}/AAPL`)}
                    sx={{ cursor: 'pointer', py: 0.35 }}
                  >
                    <Typography sx={{ fontWeight: 700, fontSize: '0.86rem', color: 'text.primary' }}>
                      {isEn ? dim.enName : dim.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                      {isEn ? dim.enDescription : dim.description}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Collapse>

            <Divider sx={{ my: 1 }} />

            {/* Direct Navigation Rows */}
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              {navLinks.map((nav) => (
                <ButtonBase
                  key={nav.label}
                  onClick={() => handleNavClick(nav.to)}
                  onMouseEnter={
                    nav.to.startsWith('/docs')
                      ? prefetchDocs
                      : nav.to.startsWith('/companies')
                        ? prefetchCompanies
                        : undefined
                  }
                  sx={{
                    width: '100%',
                    justifyContent: 'flex-start',
                    py: 1.15,
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: 'text.primary',
                  }}
                >
                  {nav.label}
                </ButtonBase>
              ))}
            </Box>
          </Box>
        </Collapse>
      </Box>

      {megaAnchor && (
        <Suspense fallback={null}>
          <DimensionMegaMenu
            anchorEl={megaAnchor}
            open={Boolean(megaAnchor)}
            onClose={() => setMegaAnchor(null)}
            activeTicker="AAPL"
          />
        </Suspense>
      )}
      {searchMounted && (
        <Suspense fallback={null}>
          <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
