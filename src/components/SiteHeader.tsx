import { useEffect, useState } from 'react';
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
import GitHubIcon from '@mui/icons-material/GitHub';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import { DimensionMegaMenu } from './DimensionMegaMenu';
import { CompanySwitcherMenu } from './CompanySwitcherMenu';
import { VersionSwitcherMenu } from './VersionSwitcherMenu';
import { SearchDialog } from './SearchDialog';
import type { Company } from '../data/companies';
import { DIMENSIONS, getDimensionById, type DimensionId } from '../data/dimensions';
import type { CompanyVersion } from '../data/versions';
import { STUDIO_ENABLED } from '../config';

interface DocsContextSelectorsProps {
  activeDimensionId: DimensionId;
  activeCompany: Company;
  activeArticleSlug?: string;
  activeVersion: CompanyVersion;
  compact?: boolean;
}

export function DocsContextSelectors({
  activeDimensionId,
  activeCompany,
  activeArticleSlug,
  activeVersion,
  compact = false,
}: DocsContextSelectorsProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [megaAnchor, setMegaAnchor] = useState<HTMLElement | null>(null);
  const activeDim = getDimensionById(activeDimensionId);

  return (
    <>
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: compact ? 0.35 : 0.75,
          minWidth: 0,
        }}
      >
        {/* Selector 1: 5 Analysis Dimensions (Unified text.primary color & flat unselected trigger) */}
        <ButtonBase
          onClick={(e) => setMegaAnchor(e.currentTarget)}
          aria-haspopup="menu"
          aria-expanded={Boolean(megaAnchor)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.2,
            px: compact ? 0.85 : 1.1,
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
          <span>{activeDim.name}</span>
          <ArrowDropDownRoundedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
        </ButtonBase>

        {/* Selector 2: Company Switcher */}
        <CompanySwitcherMenu
          activeCompany={activeCompany}
          activeDimensionId={activeDim.id}
        />

        {/* Selector 3: Version Switcher */}
        <VersionSwitcherMenu
          activeCompany={activeCompany}
          activeDimensionId={activeDim.id}
          activeArticleSlug={activeArticleSlug}
          activeVersion={activeVersion}
        />
      </Box>

      <DimensionMegaMenu
        anchorEl={megaAnchor}
        open={Boolean(megaAnchor)}
        onClose={() => setMegaAnchor(null)}
        activeDimensionId={activeDim.id}
        activeTicker={activeCompany.ticker}
        versionQuery={
          !activeVersion.isLatest
            ? `?v=${encodeURIComponent(activeVersion.version)}`
            : ''
        }
      />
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
  activeVersion?: CompanyVersion;
  onToggleMobileDrawer?: () => void;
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
}: SiteHeaderProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();

  const [megaAnchor, setMegaAnchor] = useState<HTMLElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Homepage mobile top-down dropdown panel state (distinct from Detail page's left drawer!)
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [homeDimAccordionOpen, setHomeDimAccordionOpen] = useState(true);

  const activeDim = getDimensionById(activeDimensionId);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const searchTrigger = (
    <ButtonBase
      onClick={() => setSearchOpen(true)}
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
          搜索...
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

  // ======================== DETAIL PAGE HEADER (Matches mui.com/material-ui/getting-started/) ========================
  // Mobile (< md): Left has [≡ Hamburger] + [Logo Icon ONLY]; the 3 menus hide together with the left sidebar into the Left Drawer!
  // Desktop (md+): Left has [Logo] + [分析维度 ▾] + [AAPL 苹果 ▾] + [v20261109Q3 ▾]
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
            px: { xs: 1.5, sm: 2, md: 2.5 },
            gap: 1,
            borderBottom: '1px solid',
            borderColor: 'divider',
            bgcolor: isDark
              ? 'rgba(15, 18, 20, 0.9)'
              : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.85,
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
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
                  color: 'primary.main',
                }}
              >
                <MenuRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            )}

            {/* Logo Icon ONLY (Exact match to MUI Docs Header) */}
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                mr: 0.25,
                flexShrink: 0,
              }}
              aria-label="返回王安安数据中心首页"
            >
              <BrandMark size={26} />
            </Box>

            {/* The 3 Context Menus hide together with the Left Sidebar on < md, and live inside the Left Drawer! */}
            {activeCompany && activeVersion && (
              <Box sx={{ display: { xs: 'none', md: 'inline-flex' }, alignItems: 'center' }}>
                <DocsContextSelectors
                  activeDimensionId={activeDim.id}
                  activeCompany={activeCompany}
                  activeArticleSlug={activeArticleSlug}
                  activeVersion={activeVersion}
                />
              </Box>
            )}
          </Box>

          {/* Right: Search + GitHub + Theme */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.65, flexShrink: 0 }}>
            {searchTrigger}

            <Tooltip title="查看 GitHub 仓库">
              <IconButton
                component="a"
                href="https://github.com/antuotuo2000/GPTDOCS"
                target="_blank"
                rel="noopener noreferrer"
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
                <GitHubIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title={mode === 'light' ? '切换深色模式' : '切换浅色模式'}>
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

        <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      </>
    );
  }

  // ======================== HOMEPAGE HEADER (Matches mui.com/ Homepage!) ========================
  // Mobile (< md): Left has [Logo] ONLY; Right has [Search] + [GitHub] + [Theme] + [Hamburger =/× on FAR RIGHT],
  // opening a full-width TOP-DOWN dropdown panel beneath the sticky header!
  const navLinks = [
    { label: '公司文档', to: '/docs/products-services/AAPL' },
    { label: '全部标的', to: '/companies' },
    { label: '13F 大师', to: '/companies?filter=13f' },
    ...(STUDIO_ENABLED ? [{ label: '内容后台', to: '/studio' }] : []),
    { label: '关于本站', to: '/#about-site' },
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
      <Box
        sx={{
          bgcolor: '#007FFF',
          background: 'linear-gradient(90deg, #0072E5 0%, #007FFF 50%, #0066CC 100%)',
          color: '#FFFFFF',
          py: { xs: 0.7, sm: 0.85 },
          px: 1.5,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: { xs: '0.74rem', sm: '0.82rem' },
            fontWeight: 500,
            display: 'inline-flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 0.75,
          }}
        >
          <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
            🚀 王安安 · 数据中心五维投研体系全新上线
          </Box>
          <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
            🚀 王安安 · 数据中心（GPTDOCS）五维投研体系全新重构！按「产品与服务、高管与董事、商业模式、企业文化、财报分析」全景拆解全球优质企业
          </Box>
          <Box
            component={RouterLink}
            to="/docs/business-model/AAPL"
            sx={{
              color: '#FFFFFF',
              fontWeight: 700,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.25,
            }}
          >
            立即进入文档
            <ArrowForwardRoundedIcon sx={{ fontSize: 14 }} />
          </Box>
        </Typography>
      </Box>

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
                分析维度
              </ButtonBase>

              {navLinks.map((nav) => (
                <ButtonBase
                  key={nav.label}
                  onClick={() => handleNavClick(nav.to)}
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

          {/* Right: Search + GitHub + Theme + Far-Right 2-Bar Menu Toggle (< md, exact mui.com!) */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85, flexShrink: 0 }}>
            {searchTrigger}
            <Tooltip title="查看 GitHub 仓库">
              <IconButton
                component="a"
                href="https://github.com/antuotuo2000/GPTDOCS"
                target="_blank"
                rel="noopener noreferrer"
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
                <GitHubIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title={mode === 'light' ? '切换深色模式' : '切换浅色模式'}>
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
              <span>分析维度</span>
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
                      {dim.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                      {dim.description}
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

      <DimensionMegaMenu
        anchorEl={megaAnchor}
        open={Boolean(megaAnchor)}
        onClose={() => setMegaAnchor(null)}
        activeTicker="AAPL"
      />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
