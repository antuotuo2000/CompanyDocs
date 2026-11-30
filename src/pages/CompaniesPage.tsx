import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import InputBase from '@mui/material/InputBase';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SiteHeader } from '../components/SiteHeader';
import { COMPANIES, SECTORS } from '../data/companies';
import { DIMENSIONS } from '../data/dimensions';
import { getLiveVersionsForCompanyDimension } from '../data/cmsStore';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeCompany, localizeSector } from '../i18n/dataLocale';

interface CompaniesPageProps {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
}

export function CompaniesPage({ mode, onToggleMode }: CompaniesPageProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, isEn } = useLanguage();

  const initial13F = searchParams.get('filter') === '13f';
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('全部');
  const [only13F, setOnly13F] = useState(initial13F);

  const filtered = useMemo(() => {
    return COMPANIES.filter((c) => {
      if (only13F && !c.is13FOverlap) return false;
      if (sector !== '全部' && c.sector !== sector) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      return (
        c.ticker.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.enName.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
      );
    });
  }, [query, sector, only13F]);

  const toggle13F = () => {
    const next = !only13F;
    setOnly13F(next);
    if (next) {
      setSearchParams({ filter: '13f' });
    } else {
      setSearchParams({});
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <SiteHeader variant="home" mode={mode} onToggleMode={onToggleMode} />

      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 5, md: 7 } }}>
        <Typography
          variant="overline"
          sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.08em' }}
        >
          COMPANY COVERAGE DIRECTORY
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.4rem' }, mt: 0.5, mb: 1.25 }}>
          {isEn ? 'Global Core Companies & Five-Dimension Matrix' : '全球核心公司与五维覆盖矩阵'}
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 680, mb: 4 }}>
          {isEn
            ? 'Filter any covered company and click any dimension pill to jump straight into its Products, Leadership, Business Model, Culture, or Financials dossier.'
            : '检索任意代表性公司，点击对应维度标签即可直接切入该标的的「产品与服务、高管与董事、商业模式、企业文化、财报分析」研究文档。'}
        </Typography>

        {/* Search & Filter Bar */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 1.5,
            mb: 3,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              height: 40,
              px: 1.75,
              minWidth: { xs: '100%', sm: 320 },
              borderRadius: '10px',
              border: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <SearchRoundedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
            <InputBase
              fullWidth
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isEn ? 'Filter by ticker or company name...' : '输入股票代码或公司名称筛选...'}
              sx={{ fontSize: '0.88rem' }}
            />
          </Paper>

          <Chip
            label={isEn ? '★ 13F Superinvestor Overlap Only' : '★ 仅看 13F 大师交集标的'}
            onClick={toggle13F}
            sx={{
              height: 40,
              borderRadius: '10px',
              fontWeight: 700,
              bgcolor: only13F
                ? '#007FFF'
                : isDark
                  ? 'rgba(255,255,255,0.06)'
                  : '#F3F6F9',
              color: only13F ? '#FFFFFF' : 'text.primary',
            }}
          />

          <Typography
            variant="caption"
            sx={{
              ml: { xs: 0, sm: 'auto' },
              fontFamily: '"IBM Plex Mono", "PingFang SC", sans-serif',
              fontWeight: 700,
              color: 'text.secondary',
              fontSize: '0.8rem',
            }}
          >
            {isEn
              ? `Showing ${filtered.length} / ${COMPANIES.length} companies`
              : `当前显示 ${filtered.length} / ${COMPANIES.length} 家标的`}
          </Typography>
        </Box>

        {/* Sector Filter Pills (Horizontal touch scroll on mobile, wrap on tablet+) */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: { xs: 'nowrap', sm: 'wrap' },
            overflowX: { xs: 'auto', sm: 'visible' },
            pb: { xs: 1, sm: 0 },
            gap: 0.85,
            mb: 3.5,
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {['全部', ...SECTORS].map((s) => {
            const active = sector === s;
            return (
              <Chip
                key={s}
                label={localizeSector(s, lang)}
                size="small"
                onClick={() => setSector(s)}
                sx={{
                  flexShrink: 0,
                  borderRadius: '999px',
                  fontWeight: 600,
                  bgcolor: active
                    ? isDark
                      ? 'rgba(0,127,255,0.24)'
                      : '#EBF5FF'
                    : 'transparent',
                  color: active ? 'primary.main' : 'text.secondary',
                  border: '1px solid',
                  borderColor: active ? 'primary.main' : 'divider',
                }}
              />
            );
          })}
        </Box>

        {/* Company Matrix Cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filtered.map((c) => {
            const loc = localizeCompany(c, lang);
            return (
            <Paper
              key={c.ticker}
              elevation={0}
              sx={{
                p: { xs: 2.25, sm: 2.75 },
                borderRadius: '14px',
                border: '1px solid',
                borderColor: 'divider',
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
                gap: 2.5,
                alignItems: 'center',
                contentVisibility: 'auto',
                containIntrinsicSize: 'auto 142px',
                transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, box-shadow 200ms ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                  boxShadow: isDark
                    ? '0 10px 26px rgba(0, 127, 255, 0.14)'
                    : '0 10px 26px rgba(0, 127, 255, 0.08)',
                },
              }}
            >
              <Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 0.75 }}>
                  <Typography
                    sx={{
                      fontFamily: '"IBM Plex Mono", monospace',
                      fontWeight: 800,
                      fontSize: '1rem',
                      color: 'primary.main',
                    }}
                  >
                    {c.ticker}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {loc.displayName}
                  </Typography>
                  {!isEn && (
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {c.enName}
                    </Typography>
                  )}
                  {c.is13FOverlap && (
                    <Chip
                      label={isEn ? '13F Overlap' : '13F 交集'}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.65rem',
                        bgcolor: isDark ? 'rgba(0,127,255,0.18)' : '#EBF5FF',
                        color: 'primary.main',
                      }}
                    />
                  )}
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  {loc.tagline}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {isEn
                    ? `${loc.sector} · ${c.reportCount} Monographs (${c.wordCountK}k words) · Updated ${c.updatedAt}`
                    : `${c.sector} · 原站专著 ${c.reportCount} 篇（${c.wordCountK}k 字）· 更新 ${c.updatedAt}`}
                </Typography>
              </Box>

              {/* 5-Dimension Interactive Matrix Buttons */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(3, 1fr)', sm: 'repeat(5, 1fr)' },
                  gap: 1,
                }}
              >
                {DIMENSIONS.map((d) => {
                  const covered = getLiveVersionsForCompanyDimension(c.ticker, d.id).length > 0;
                  return (
                    <Paper
                      key={d.id}
                      elevation={0}
                      onClick={() => navigate(`/docs/${d.id}/${c.ticker}`)}
                      sx={{
                        p: 1.15,
                        minHeight: 58,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        border: '1px solid',
                        borderColor: covered
                          ? isDark
                            ? 'rgba(0,127,255,0.28)'
                            : '#C2E0FF'
                          : 'divider',
                        bgcolor: covered
                          ? isDark
                            ? 'rgba(0,127,255,0.1)'
                            : '#F8FBFF'
                          : 'transparent',
                        '&:hover': {
                          bgcolor: '#007FFF',
                          color: '#FFFFFF',
                          borderColor: '#007FFF',
                          '& svg, & span': { color: '#FFFFFF !important' },
                        },
                      }}
                    >
                      {covered ? (
                        <CheckCircleRoundedIcon
                          sx={{ fontSize: 16, color: '#007FFF', mb: 0.25 }}
                        />
                      ) : (
                        <RadioButtonUncheckedRoundedIcon
                          sx={{ fontSize: 16, color: 'text.secondary', mb: 0.25 }}
                        />
                      )}
                      <Typography
                        component="span"
                        sx={{
                          display: 'block',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: 'text.primary',
                        }}
                      >
                        {isEn ? d.enName : d.shortName}
                      </Typography>
                    </Paper>
                  );
                })}
              </Box>
            </Paper>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
