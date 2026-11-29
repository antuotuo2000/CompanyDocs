import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Typography from '@mui/material/Typography';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import KeyboardReturnRoundedIcon from '@mui/icons-material/KeyboardReturnRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { COMPANIES } from '../data/companies';
import { DIMENSIONS, getDimensionById, type DimensionId } from '../data/dimensions';
import { getLiveArticlesFor, useCmsSnapshot } from '../data/cmsStore';
import { DimensionIcon } from './BrandMark';
import { STUDIO_ENABLED } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeSector } from '../i18n/dataLocale';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

interface RecentEntry {
  id: string;
  title: string;
  badge: string;
  to: string;
  starred?: boolean;
}

interface FlatResultRow {
  id: string;
  category: string;
  kind: 'page' | 'section';
  isLastChild?: boolean;
  title: string;
  parentTitle?: string;
  badge: string;
  to: string;
  sectionId?: string;
}

const RECENT_STORAGE_KEY = 'gptdocs-search-recent-v2';

const DEFAULT_RECENT: RecentEntry[] = [
  {
    id: 'rec-aapl-bm',
    title: '苹果 (AAPL) — 增长飞轮与价值链卡位',
    badge: '商业模式',
    to: '/docs/business-model/AAPL/aapl-business-model-flywheel-value-chain',
  },
  {
    id: 'rec-brk-bm',
    title: '伯克希尔 (BRK) — 增长飞轮与价值链卡位',
    badge: '商业模式',
    to: '/docs/business-model/BRK/brk-business-model-flywheel-value-chain',
  },
];

function loadRecentEntries(): RecentEntry[] {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return DEFAULT_RECENT;
    const parsed = JSON.parse(raw) as RecentEntry[];
    return parsed.length > 0 ? parsed : DEFAULT_RECENT;
  } catch {
    return DEFAULT_RECENT;
  }
}

function HighlightedText({
  text,
  query,
  isDark,
}: {
  text: string;
  query: string;
  isDark: boolean;
}) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase();
  const qLower = q.toLowerCase();
  const idx = lower.indexOf(qLower);
  if (idx === -1) return <>{text}</>;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);

  return (
    <>
      {before}
      <Box
        component="span"
        sx={{
          color: isDark ? '#66B2FF' : '#0072E5',
          fontWeight: 700,
          textDecoration: 'underline',
          textDecorationThickness: '1.5px',
          textUnderlineOffset: '3px',
        }}
      >
        {match}
      </Box>
      {after}
    </>
  );
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const cmsSnap = useCmsSnapshot();
  const { lang, isEn } = useLanguage();

  const [query, setQuery] = useState('');
  const [recentList, setRecentList] = useState<RecentEntry[]>(() => loadRecentEntries());
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  const persistRecent = (next: RecentEntry[]) => {
    setRecentList(next);
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const toggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = recentList.map((r) => (r.id === id ? { ...r, starred: !r.starred } : r));
    persistRecent(next);
  };

  const removeRecent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = recentList.filter((r) => r.id !== id);
    persistRecent(next);
  };

  // Build hierarchical DocSearch-style index across companies, pages, and #sections
  const groupedResults = useMemo(() => {
    void cmsSnap; // reactive to CMS edits
    const q = query.trim().toLowerCase();
    const qCompact = q.replace(/[\s']/g, '');
    if (!q) return [];

    const rows: FlatResultRow[] = [];
    const dims: DimensionId[] = [
      'products-services',
      'executives-board',
      'business-model',
      'corporate-culture',
      'financial-analysis',
    ];

    // 1. Direct Company Matches (also tolerates Pinyin IME syllable spaces like "mei t" -> "meit")
    const matchedCompanies = COMPANIES.filter((c) => {
      const enCompact = c.enName.toLowerCase().replace(/\s+/g, '');
      const tickerLower = c.ticker.toLowerCase();
      return (
        tickerLower.includes(q) ||
        (qCompact.length >= 2 && tickerLower.includes(qCompact)) ||
        c.name.toLowerCase().includes(q) ||
        c.enName.toLowerCase().includes(q) ||
        (qCompact.length >= 2 && enCompact.includes(qCompact)) ||
        c.sector.toLowerCase().includes(q)
      );
    }).slice(0, 4);

    for (const comp of matchedCompanies) {
      rows.push({
        id: `comp-${comp.ticker}`,
        category: isEn ? 'COMPANIES' : '公司标的 · COMPANIES',
        kind: 'page',
        title: isEn ? `${comp.ticker} · ${comp.enName}` : `${comp.ticker} · ${comp.name} (${comp.enName})`,
        badge: localizeSector(comp.sector, lang),
        to: `/docs/business-model/${comp.ticker}`,
      });
    }

    // 2. Hierarchical Page + Child #Section Matches (like Algolia DocSearch Screenshot 2!)
    const searchPoolTickers = [
      'AAPL',
      'BRK',
      'AMZN',
      'NVDA',
      'GOOGL',
      'MSFT',
      'TTWO',
      'NFLX',
      'META',
      'TSLA',
      'AVGO',
      'ASML',
      'PDD',
      'MEITUAN',
    ];
    for (const dimId of dims) {
      const dim = getDimensionById(dimId);
      let dimPageCount = 0;

      for (const ticker of searchPoolTickers) {
        if (dimPageCount >= 3) break;
        const articles = getLiveArticlesFor(ticker, dimId);

        for (const art of articles) {
          if (dimPageCount >= 3) break;
          const pageMatched =
            art.title.toLowerCase().includes(q) ||
            art.navLabel.toLowerCase().includes(q) ||
            art.subtitle.toLowerCase().includes(q) ||
            ticker.toLowerCase().includes(q);

          const matchedSections = art.sections
            .filter(
              (s) =>
                s.title.toLowerCase().includes(q) ||
                s.paragraphs.some((p) => p.toLowerCase().includes(q)),
            )
            .slice(0, 3);

          if (!pageMatched && matchedSections.length === 0) continue;

          dimPageCount += 1;
          const pageTo = `/docs/${dimId}/${ticker}/${art.slug}`;
          const badgeLabel = `${ticker} · ${dim.shortName}`;

          rows.push({
            id: `page-${art.slug}`,
            category: `${dim.name} · ${dim.enName.toUpperCase()}`,
            kind: 'page',
            title: art.title,
            badge: badgeLabel,
            to: pageTo,
          });

          const childSections =
            matchedSections.length > 0 ? matchedSections : art.sections.slice(0, 2);

          childSections.forEach((sec, idx) => {
            rows.push({
              id: `sec-${art.slug}-${sec.id}`,
              category: `${dim.name} · ${dim.enName.toUpperCase()}`,
              kind: 'section',
              isLastChild: idx === childSections.length - 1,
              title: sec.title,
              parentTitle: art.navLabel,
              badge: badgeLabel,
              to: pageTo,
              sectionId: sec.id,
            });
          });
        }
      }
    }

    return rows.slice(0, 18);
  }, [query, cmsSnap]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleNavigateRow = (
    title: string,
    badge: string,
    to: string,
    sectionId?: string,
  ) => {
    const newEntry: RecentEntry = {
      id: `rec-${to}-${sectionId ?? 'top'}`,
      title,
      badge,
      to,
    };
    const deduped = [
      newEntry,
      ...recentList.filter((r) => r.to !== to || r.starred),
    ].slice(0, 6);
    persistRecent(deduped);
    onClose();
    navigate(to);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  // Group flat rows by category while preserving global index for keyboard navigation
  const categorizedGroups = useMemo(() => {
    const map = new Map<string, { row: FlatResultRow; globalIdx: number }[]>();
    groupedResults.forEach((row, idx) => {
      const list = map.get(row.category) ?? [];
      list.push({ row, globalIdx: idx });
      map.set(row.category, list);
    });
    return Array.from(map.entries());
  }, [groupedResults]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    const isSearching = query.trim().length > 0;
    const listLen = isSearching ? groupedResults.length : recentList.length;
    if (listLen === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % listLen);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + listLen) % listLen);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (isSearching) {
        const target = groupedResults[activeIndex] ?? groupedResults[0];
        if (target) {
          handleNavigateRow(target.title, target.badge, target.to, target.sectionId);
        }
      } else {
        const rec = recentList[activeIndex] ?? recentList[0];
        if (rec) {
          handleNavigateRow(rec.title, rec.badge, rec.to);
        }
      }
    }
  };

  const rowCardSx = (selected: boolean) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 1.5,
    px: 1.75,
    py: 1.25,
    borderRadius: '11px',
    cursor: 'pointer',
    border: '1px solid',
    borderColor: selected
      ? isDark
        ? '#007FFF'
        : '#66B2FF'
      : isDark
        ? 'rgba(194, 224, 255, 0.10)'
        : '#E5EAF2',
    bgcolor: selected
      ? isDark
        ? 'rgba(0, 114, 229, 0.22)'
        : '#EBF5FF'
      : isDark
        ? 'rgba(20, 26, 31, 0.65)'
        : '#FFFFFF',
    transition: 'all 120ms ease',
  });

  const badgePillSx = {
    px: 1.15,
    py: 0.3,
    borderRadius: '999px',
    border: '1px solid',
    borderColor: isDark ? 'rgba(194, 224, 255, 0.18)' : '#DAE2ED',
    bgcolor: isDark ? 'rgba(15, 18, 20, 0.65)' : '#FFFFFF',
    fontSize: '0.72rem',
    fontWeight: 700,
    color: 'text.primary',
    whiteSpace: 'nowrap',
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      disableScrollLock
      transitionDuration={0}
      sx={{
        '& .MuiDialog-container': {
          alignItems: 'flex-start',
          pt: { xs: 0, sm: '9vh' },
        },
      }}
      PaperProps={{
        elevation: 0,
        style: { backgroundColor: isDark ? '#101418' : '#FFFFFF' },
        sx: {
          maxWidth: { xs: '100vw !important', sm: '640px !important' },
          width: { xs: '100vw', sm: '640px' },
          height: {
            xs: '100dvh',
            sm: 'min(560px, calc(100dvh - 120px))',
          },
          minHeight: {
            xs: '100dvh',
            sm: 'min(560px, calc(100dvh - 120px))',
          },
          maxHeight: {
            xs: '100dvh',
            sm: 'min(560px, calc(100dvh - 120px))',
          },
          display: 'flex',
          flexDirection: 'column',
          borderRadius: { xs: 0, sm: '14px' },
          border: { xs: 'none', sm: '1px solid' },
          borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
          bgcolor: isDark ? '#101418' : '#FFFFFF',
          boxShadow: {
            xs: 'none',
            sm: isDark
              ? '0 28px 64px rgba(0, 0, 0, 0.72)'
              : '0 24px 56px rgba(16, 24, 40, 0.18)',
          },
          overflow: 'hidden',
          m: 0,
          transition: 'none',
        },
      }}
    >
      {/* Top Search Input Row (Algolia DocSearch Style) */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2.25,
          height: 58,
          flexShrink: 0,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <SearchRoundedIcon sx={{ color: '#3399FF', fontSize: 22, flexShrink: 0 }} />
        <InputBase
          autoFocus
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            isEn
              ? 'Search companies, research monographs, or chapters...'
              : '你想查找哪家公司或研究专题？'
          }
          sx={{
            fontSize: '0.98rem',
            fontWeight: 500,
            color: 'text.primary',
          }}
        />
        {query && (
          <IconButton
            size="small"
            onClick={() => setQuery('')}
            aria-label="清空输入"
            sx={{ color: 'text.secondary', p: 0.5 }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
        <Box
          sx={{
            height: 20,
            borderLeft: '1px solid',
            borderColor: 'divider',
          }}
        />
        <Box
          component="button"
          type="button"
          onClick={onClose}
          sx={{
            display: { xs: 'none', sm: 'inline-flex' },
            px: 0.95,
            py: 0.35,
            borderRadius: '6px',
            border: '1px solid',
            borderColor: isDark ? 'rgba(194,224,255,0.2)' : '#DAE2ED',
            bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#F6F8FA',
            color: 'text.secondary',
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: '0.72rem',
            fontWeight: 700,
            cursor: 'pointer',
            lineHeight: 1.2,
          }}
        >
          esc
        </Box>
        <Box
          component="button"
          type="button"
          onClick={onClose}
          sx={{
            display: { xs: 'inline-flex', sm: 'none' },
            px: 0.5,
            py: 0.5,
            border: 'none',
            bgcolor: 'transparent',
            color: 'primary.main',
            fontSize: '0.88rem',
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {isEn ? 'Cancel' : '取消'}
        </Box>
      </Box>

      {/* Scrollable Body — fills the fixed-height modal so container never grows or shrinks */}
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: 2.25, py: 2 }}>
        {query.trim() === '' ? (
          <>
            {/* RECENT Section (Matching Screenshot 1) */}
            {recentList.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="overline"
                  sx={{
                    display: 'block',
                    px: 0.5,
                    mb: 1,
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: 'text.secondary',
                  }}
                >
                  {isEn ? 'RECENT' : 'RECENT · 最近访问'}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {recentList.map((item, idx) => {
                    const selected = activeIndex === idx;
                    return (
                      <Box
                        key={item.id}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleNavigateRow(item.title, item.badge, item.to)}
                        sx={rowCardSx(selected)}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                          <HistoryRoundedIcon
                            sx={{
                              fontSize: 19,
                              color: selected ? '#3399FF' : 'text.secondary',
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            noWrap
                            sx={{
                              fontSize: '0.88rem',
                              fontWeight: 600,
                              color: 'text.primary',
                            }}
                          >
                            {item.title}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexShrink: 0 }}>
                          <IconButton
                            size="small"
                            onClick={(e) => toggleStar(item.id, e)}
                            aria-label="收藏"
                            sx={{
                              p: 0.4,
                              color: item.starred ? '#F59E0B' : '#3399FF',
                            }}
                          >
                            {item.starred ? (
                              <StarRoundedIcon sx={{ fontSize: 18 }} />
                            ) : (
                              <StarBorderRoundedIcon sx={{ fontSize: 18 }} />
                            )}
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={(e) => removeRecent(item.id, e)}
                            aria-label="移除历史"
                            sx={{ p: 0.4, color: '#3399FF' }}
                          >
                            <CloseRoundedIcon sx={{ fontSize: 17 }} />
                          </IconButton>
                          <Box component="span" sx={badgePillSx}>
                            {item.badge}
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            )}

            {/* Two-Column Quick Links Grid (Matching MATERIAL UI / MUI X in Screenshot 1) */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2.5,
              }}
            >
              {/* Left Column: 5 Analysis Dimensions */}
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    display: 'block',
                    px: 0.5,
                    mb: 1,
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: 'text.secondary',
                  }}
                >
                  {isEn ? 'FIVE DIMENSIONS' : '五大分析维度'}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {DIMENSIONS.map((dim) => (
                    <Box
                      key={dim.id}
                      onClick={() =>
                        handleNavigateRow(
                          isEn ? `Apple (AAPL) — ${dim.enName}` : `苹果 (AAPL) — ${dim.name}`,
                          isEn ? dim.enName : dim.name,
                          `/docs/${dim.id}/AAPL`,
                        )
                      }
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.25,
                        px: 1.75,
                        py: 1.2,
                        borderRadius: '11px',
                        cursor: 'pointer',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(194,224,255,0.10)' : '#E5EAF2',
                        bgcolor: isDark ? 'rgba(20, 26, 31, 0.55)' : '#FFFFFF',
                        '&:hover': {
                          borderColor: '#3399FF',
                          bgcolor: isDark ? 'rgba(0, 127, 255, 0.14)' : '#F0F7FF',
                        },
                      }}
                    >
                      <DimensionIcon iconKey={dim.iconKey} color="#3399FF" />
                      <Typography
                        sx={{
                          fontSize: '0.86rem',
                          fontWeight: 600,
                          color: isDark ? '#66B2FF' : '#0072E5',
                        }}
                      >
                        {isEn ? dim.enName : dim.name}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Right Column: Core Companies & Studio */}
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    display: 'block',
                    px: 0.5,
                    mb: 1,
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: 'text.secondary',
                  }}
                >
                  {isEn
                    ? STUDIO_ENABLED
                      ? 'CORE COMPANIES & STUDIO'
                      : 'CORE COMPANIES & DIRECTORY'
                    : STUDIO_ENABLED
                      ? '核心标的与工作台'
                      : '核心标的与目录'}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {[
                    {
                      label: isEn ? 'AAPL · Apple Inc. Dossier' : 'AAPL · 苹果深度档案',
                      icon: <TrendingUpRoundedIcon sx={{ fontSize: 19, color: '#3399FF' }} />,
                      badge: isEn ? 'Business Model' : '商业模式',
                      to: '/docs/business-model/AAPL',
                    },
                    {
                      label: isEn ? 'BRK · Berkshire Hathaway' : 'BRK · 伯克希尔深度档案',
                      icon: <TrendingUpRoundedIcon sx={{ fontSize: 19, color: '#3399FF' }} />,
                      badge: isEn ? 'Business Model' : '商业模式',
                      to: '/docs/business-model/BRK',
                    },
                    {
                      label: isEn ? 'AMZN · Amazon.com Dossier' : 'AMZN · 亚马逊深度档案',
                      icon: <TrendingUpRoundedIcon sx={{ fontSize: 19, color: '#3399FF' }} />,
                      badge: isEn ? 'Business Model' : '商业模式',
                      to: '/docs/business-model/AMZN',
                    },
                    {
                      label: isEn ? 'All Covered Companies' : '全量公司标的目录',
                      icon: <ApartmentOutlinedIcon sx={{ fontSize: 19, color: '#3399FF' }} />,
                      badge: isEn ? 'Directory' : '标的库',
                      to: '/companies',
                    },
                    STUDIO_ENABLED
                      ? {
                          label: isEn ? 'Content Studio CMS' : '后台文章编辑工作台',
                          icon: <EditNoteRoundedIcon sx={{ fontSize: 20, color: '#3399FF' }} />,
                          badge: 'Studio',
                          to: '/studio',
                        }
                      : {
                          label: isEn ? 'AAPL · Release History' : 'AAPL · 历史发版记录',
                          icon: <HistoryRoundedIcon sx={{ fontSize: 19, color: '#3399FF' }} />,
                          badge: isEn ? 'Versions' : '版本',
                          to: '/versions/AAPL',
                        },
                  ].map((item) => (
                    <Box
                      key={item.label}
                      onClick={() => handleNavigateRow(item.label, item.badge, item.to)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.25,
                        px: 1.75,
                        py: 1.2,
                        borderRadius: '11px',
                        cursor: 'pointer',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(194,224,255,0.10)' : '#E5EAF2',
                        bgcolor: isDark ? 'rgba(20, 26, 31, 0.55)' : '#FFFFFF',
                        '&:hover': {
                          borderColor: '#3399FF',
                          bgcolor: isDark ? 'rgba(0, 127, 255, 0.14)' : '#F0F7FF',
                        },
                      }}
                    >
                      {item.icon}
                      <Typography
                        sx={{
                          fontSize: '0.86rem',
                          fontWeight: 600,
                          color: isDark ? '#66B2FF' : '#0072E5',
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </>
        ) : (
          /* ACTIVE QUERY VIEW (Hierarchical Page + ├─ # Section Cards matching Screenshot 2!) */
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}>
            {categorizedGroups.map(([categoryName, items]) => (
              <Box key={categoryName}>
                <Typography
                  variant="overline"
                  sx={{
                    display: 'block',
                    px: 0.5,
                    mb: 1,
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.09em',
                    color: 'text.secondary',
                  }}
                >
                  {categoryName}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                  {items.map(({ row, globalIdx }) => {
                    const selected = activeIndex === globalIdx;

                    if (row.kind === 'page') {
                      return (
                        <Box
                          key={row.id}
                          onMouseEnter={() => setActiveIndex(globalIdx)}
                          onClick={() => handleNavigateRow(row.title, row.badge, row.to)}
                          sx={rowCardSx(selected)}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                            <DescriptionOutlinedIcon
                              sx={{
                                fontSize: 20,
                                color: selected ? '#007FFF' : 'text.secondary',
                                flexShrink: 0,
                              }}
                            />
                            <Typography
                              noWrap
                              sx={{
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                color: 'text.primary',
                              }}
                            >
                              <HighlightedText text={row.title} query={query} isDark={isDark} />
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
                            {selected && (
                              <KeyboardReturnRoundedIcon
                                sx={{ fontSize: 17, color: '#007FFF' }}
                              />
                            )}
                            <Box component="span" sx={badgePillSx}>
                              {row.badge}
                            </Box>
                          </Box>
                        </Box>
                      );
                    }

                    // Child Section Row with ├─ # or └─ # Tree Connector (Exact match to Screenshot 2!)
                    return (
                      <Box
                        key={row.id}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={() =>
                          handleNavigateRow(row.title, row.badge, row.to, row.sectionId)
                        }
                        sx={{
                          ...rowCardSx(selected),
                          py: 1,
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                          {/* ├─ / └─ Tree Branch + # Anchor Glyph */}
                          <Box
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              pl: 0.75,
                              flexShrink: 0,
                              color: selected ? '#007FFF' : 'text.secondary',
                            }}
                          >
                            <Box
                              sx={{
                                position: 'relative',
                                width: 12,
                                height: 32,
                                mr: 0.5,
                                '&::before': {
                                  content: '""',
                                  position: 'absolute',
                                  left: 0,
                                  top: 0,
                                  bottom: row.isLastChild ? '50%' : 0,
                                  borderLeft: '1.5px solid',
                                  borderColor: isDark
                                    ? 'rgba(194,224,255,0.22)'
                                    : '#C7D0DD',
                                },
                                '&::after': {
                                  content: '""',
                                  position: 'absolute',
                                  left: 0,
                                  top: '50%',
                                  width: 10,
                                  borderTop: '1.5px solid',
                                  borderColor: isDark
                                    ? 'rgba(194,224,255,0.22)'
                                    : '#C7D0DD',
                                },
                              }}
                            />
                            <Typography
                              component="span"
                              sx={{
                                fontFamily: '"IBM Plex Mono", monospace',
                                fontSize: '0.95rem',
                                fontWeight: 600,
                                opacity: 0.85,
                              }}
                            >
                              #
                            </Typography>
                          </Box>

                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              noWrap
                              sx={{
                                fontSize: '0.86rem',
                                fontWeight: 600,
                                color: 'text.primary',
                                lineHeight: 1.35,
                              }}
                            >
                              <HighlightedText text={row.title} query={query} isDark={isDark} />
                            </Typography>
                            {row.parentTitle && (
                              <Typography
                                noWrap
                                sx={{
                                  fontSize: '0.75rem',
                                  color: 'text.secondary',
                                  mt: 0.15,
                                }}
                              >
                                <HighlightedText
                                  text={row.parentTitle}
                                  query={query}
                                  isDark={isDark}
                                />
                              </Typography>
                            )}
                          </Box>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
                          {selected && (
                            <KeyboardReturnRoundedIcon
                              sx={{ fontSize: 17, color: '#007FFF' }}
                            />
                          )}
                          <Box component="span" sx={badgePillSx}>
                            {row.badge}
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            ))}

            {categorizedGroups.length === 0 && (
              <Box
                sx={{
                  minHeight: 360,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 1,
                  textAlign: 'center',
                }}
              >
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                  {isEn
                    ? `No matching companies, dossiers, or chapters for "${query}"`
                    : `未找到与 “${query}” 匹配的公司、研报或章节标题`}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                  {isEn
                    ? 'Try a ticker (AAPL, BRK, AMZN, NVDA) or company name'
                    : '可尝试输入股票代码（如 AAPL、BRK、AMZN、NVDA）或中文公司名称'}
                </Typography>
              </Box>
            )}
          </Box>
        )}
      </Box>

      {/* Bottom Footer Bar (Matching Algolia DocSearch bottom bar) */}
      <Box
        sx={{
          px: 2.25,
          py: 1.25,
          flexShrink: 0,
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: isDark ? '#0B0E11' : '#FAFBFC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.73rem' }}>
          {isEn ? '↑↓ Navigate · ↵ Open · esc Close' : '↑↓ 选择 · ↵ 跳转 · esc 关闭'}
        </Typography>
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.73rem' }}>
            Search by
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 800,
              fontSize: '0.76rem',
              color: '#007FFF',
              letterSpacing: '-0.01em',
            }}
          >
            {isEn ? 'GPTDOCS Search' : 'GPTDOCS 检索中心'}
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
}
