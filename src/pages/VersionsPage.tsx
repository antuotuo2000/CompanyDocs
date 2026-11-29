import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate, useParams } from 'react-router-dom';
import { SiteHeader } from '../components/SiteHeader';
import { COMPANIES, getCompanyByTicker } from '../data/companies';
import { DIMENSIONS } from '../data/dimensions';
import { getLiveVersionsForCompany, useCmsSnapshot } from '../data/cmsStore';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeVersion } from '../i18n/dataLocale';

interface VersionsPageProps {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
}

export function VersionsPage({ mode, onToggleMode }: VersionsPageProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { ticker } = useParams();
  const cmsSnap = useCmsSnapshot();
  void cmsSnap;
  const { lang, isEn } = useLanguage();

  const activeCompany = getCompanyByTicker(ticker);
  const versions = getLiveVersionsForCompany(activeCompany.ticker);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <SiteHeader
        variant="home"
        mode={mode}
        onToggleMode={onToggleMode}
      />

      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 5, md: 7 } }}>
        <Box sx={{ maxWidth: 960 }}>
        <Button
          size="small"
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate(`/docs/products-services/${activeCompany.ticker}`)}
          sx={{ mb: 2, fontWeight: 700 }}
        >
          {isEn
            ? `Back to ${activeCompany.enName} Docs`
            : `返回 ${activeCompany.name} 文档阅读页`}
        </Button>

        <Typography
          variant="overline"
          sx={{ display: 'block', color: 'primary.main', fontWeight: 800, letterSpacing: '0.08em' }}
        >
          RELEASE VERSION HISTORY
        </Typography>
        <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', md: '2.2rem' }, mt: 0.5, mb: 1.25 }}>
          {isEn
            ? `${activeCompany.enName} (${activeCompany.ticker}) · Releases & Version Archive`
            : `${activeCompany.name} (${activeCompany.ticker}) · 版本管理与发版记录`}
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3.5, lineHeight: 1.75 }}>
          {isEn
            ? 'Browse every baseline dossier and topic release for this company across its five research dimensions.'
            : '按公司五大分析维度记录基础分析档案与各专题更新版本，点击任意维度标签即可直达对应版本阅读页。'}
        </Typography>

        {/* Quick Switcher Across Tracked Companies */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 4 }}>
          {COMPANIES.slice(0, 12).map((c) => {
            const selected = c.ticker === activeCompany.ticker;
            return (
              <Chip
                key={c.ticker}
                label={isEn ? `${c.ticker}` : `${c.ticker} ${c.name}`}
                size="small"
                onClick={() => navigate(`/versions/${c.ticker}`)}
                sx={{
                  fontFamily: '"IBM Plex Mono", "PingFang SC", sans-serif',
                  fontWeight: 700,
                  borderRadius: '8px',
                  bgcolor: selected
                    ? '#007FFF'
                    : isDark
                      ? 'rgba(255,255,255,0.06)'
                      : '#F3F6F9',
                  color: selected ? '#FFFFFF' : 'text.primary',
                }}
              />
            );
          })}
        </Box>

        {/* Chronological Version Cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}>
          {versions.map((ver, vIdx) => {
            const q = ver.isLatest ? '' : `?v=${encodeURIComponent(ver.version)}`;
            const locVer = localizeVersion(ver, lang);
            return (
              <Paper
                key={`${ver.version}-${vIdx}`}
                elevation={0}
                className="mui-hero-enter"
                sx={{
                  animationDelay: `${Math.min(vIdx, 8) * 45}ms`,
                  p: { xs: 2.25, sm: 3 },
                  borderRadius: '14px',
                  border: '1px solid',
                  borderColor: ver.isLatest
                    ? isDark
                      ? '#3399FF'
                      : '#99CCF3'
                    : 'divider',
                  bgcolor: ver.isLatest
                    ? isDark
                      ? 'rgba(0, 127, 255, 0.06)'
                      : '#F8FBFF'
                    : 'background.paper',
                  transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, box-shadow 200ms ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    borderColor: 'primary.main',
                    boxShadow: isDark
                      ? '0 10px 24px rgba(0, 127, 255, 0.14)'
                      : '0 10px 24px rgba(0, 127, 255, 0.08)',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                    mb: 1.5,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <Typography
                      sx={{
                        fontFamily: '"IBM Plex Mono", monospace',
                        fontWeight: 800,
                        fontSize: '1.12rem',
                        color: ver.isLatest ? 'primary.main' : 'text.primary',
                      }}
                    >
                      {locVer.displayVersion}
                    </Typography>
                    <Chip
                      label={ver.isLatest ? (isEn ? 'Latest' : '最新') : locVer.fiscalPeriod}
                      size="small"
                      sx={{
                        height: 22,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        bgcolor: ver.isLatest
                          ? isDark
                            ? 'rgba(4,120,87,0.22)'
                            : '#ECFDF5'
                          : isDark
                            ? 'rgba(255,255,255,0.06)'
                            : '#F3F6F9',
                        color: ver.isLatest
                          ? isDark
                            ? '#6EE7B7'
                            : '#047857'
                          : 'text.secondary',
                      }}
                    />
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {isEn ? `Released ${ver.releaseDate}` : `发布于 ${ver.releaseDate}`}
                    </Typography>
                  </Box>

                  <Button
                    size="small"
                    variant={ver.isLatest ? 'contained' : 'outlined'}
                    endIcon={<ArrowForwardRoundedIcon />}
                    onClick={() => navigate(`/docs/business-model/${activeCompany.ticker}${q}`)}
                    sx={{ borderRadius: '8px', fontWeight: 700 }}
                  >
                    {isEn ? 'Open Release' : '打开该版文档'}
                  </Button>
                </Box>

                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2 }}>
                  {locVer.changelog}
                </Typography>

                {/* Jump directly to any of the 5 dimensions in this version */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.75 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', mr: 0.5 }}>
                    {isEn ? 'Updated Dimensions:' : '涉及维度快照：'}
                  </Typography>
                  {DIMENSIONS.map((d) => {
                    const updated = ver.updatedDimensions.includes(d.id);
                    const dName = isEn ? d.enName : d.shortName;
                    return (
                      <Chip
                        key={d.id}
                        label={updated ? `${dName} · ${isEn ? 'Updated' : '已更新'}` : dName}
                        size="small"
                        onClick={() => navigate(`/docs/${d.id}/${activeCompany.ticker}${q}`)}
                        sx={{
                          height: 23,
                          fontSize: '0.7rem',
                          cursor: 'pointer',
                          bgcolor: updated
                            ? isDark
                              ? 'rgba(0,127,255,0.16)'
                              : '#EBF5FF'
                            : isDark
                              ? 'rgba(255,255,255,0.04)'
                              : '#F3F6F9',
                          color: updated ? 'primary.main' : 'text.secondary',
                        }}
                      />
                    );
                  })}
                </Box>
              </Paper>
            );
          })}
        </Box>
        </Box>
      </Container>
    </Box>
  );
}
