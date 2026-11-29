import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import NewReleasesOutlinedIcon from '@mui/icons-material/NewReleasesOutlined';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import type { Company } from '../data/companies';
import { DIMENSIONS, getDimensionById, type DimensionId } from '../data/dimensions';
import type { ResearchArticle } from '../data/articles';
import type { CompanyVersion } from '../data/versions';
import { getLiveArticlesFor, getLiveVersionsForCompanyDimension } from '../data/cmsStore';
import { DimensionIcon } from './BrandMark';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArticle, localizeVersion } from '../i18n/dataLocale';

interface ArticleContentProps {
  company: Company;
  dimensionId: DimensionId;
  article: ResearchArticle;
  activeVersion: CompanyVersion;
}

export function ArticleContent({
  company,
  dimensionId,
  article,
  activeVersion,
}: ArticleContentProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { lang, isEn } = useLanguage();

  const currentDim = getDimensionById(dimensionId);
  const nextDims = DIMENSIONS.filter((d) => d.id !== dimensionId).slice(0, 3);
  const latestVersion = getLiveVersionsForCompanyDimension(company.ticker, dimensionId)[0];
  const locVersion = localizeVersion(activeVersion, lang);
  const vQuery = activeVersion.isLatest
    ? ''
    : `?v=${encodeURIComponent(activeVersion.version)}`;

  return (
    <Box
      component="article"
      sx={{
        maxWidth: 820,
        mx: 'auto',
        pt: { xs: 3, md: 3.5 },
        pb: { xs: 10, md: 18 },
        px: { xs: 2, sm: 4 },
      }}
    >
      {/* Historical Snapshot Warning Banner (when viewing older version) */}
      {!activeVersion.isLatest && (
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: '12px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
            border: '1px solid',
            borderColor: isDark ? 'rgba(251, 191, 36, 0.35)' : '#FDE68A',
            bgcolor: isDark ? 'rgba(245, 158, 11, 0.10)' : '#FFFBEB',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <HistoryRoundedIcon sx={{ color: isDark ? '#FBBF24' : '#B45309', fontSize: 20 }} />
            <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.85rem' }}>
              {isEn ? 'Viewing archived snapshot ' : '当前正在查看历史归档快照 '}
              <Box component="strong" sx={{ fontFamily: '"IBM Plex Mono", monospace' }}>
                {activeVersion.version}
              </Box>{' '}
              {isEn
                ? `(released ${activeVersion.releaseDate} · ${locVersion.fiscalPeriod})`
                : `（发布于 ${activeVersion.releaseDate} · ${activeVersion.fiscalPeriod}）`}
            </Typography>
          </Box>
          <Button
            size="small"
            variant="contained"
            onClick={() => navigate(`/docs/${dimensionId}/${company.ticker}/${article.slug}`)}
            sx={{ borderRadius: '8px', fontSize: '0.78rem', py: 0.45 }}
          >
            {isEn ? `Switch to Latest ${latestVersion.version}` : `切换至最新版 ${latestVersion.version}`}
          </Button>
        </Paper>
      )}

      {/* Meta Chips */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2 }}>
        <Chip
          label={`${company.ticker} · ${company.exchange}`}
          size="small"
          sx={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontWeight: 700,
            fontSize: '0.72rem',
            bgcolor: isDark ? 'rgba(0,127,255,0.16)' : '#EBF5FF',
            color: 'primary.main',
          }}
        />
        <Chip
          label={locVersion.displayVersion}
          size="small"
          onClick={() => navigate(`/versions/${company.ticker}`)}
          sx={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontWeight: 700,
            fontSize: '0.72rem',
            cursor: 'pointer',
            bgcolor: activeVersion.isLatest
              ? isDark
                ? 'rgba(4,120,87,0.22)'
                : '#ECFDF5'
              : isDark
                ? 'rgba(245,158,11,0.2)'
                : '#FEF3C7',
            color: activeVersion.isLatest
              ? isDark
                ? '#6EE7B7'
                : '#047857'
              : isDark
                ? '#FBBF24'
                : '#B45309',
          }}
        />
        <Chip
          label={isEn ? currentDim.enName : currentDim.name}
          size="small"
          sx={{ fontSize: '0.72rem', bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F3F6F9' }}
        />
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {isEn ? `Released ${activeVersion.releaseDate}` : `发版日期 ${activeVersion.releaseDate}`} · {article.wordCount}
        </Typography>
      </Box>

      {/* Main Title & Lead */}
      <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' }, mb: 1.75 }}>
        {article.title}
      </Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75, mb: 3 }}>
        {article.subtitle}
      </Typography>

      {/* Version Release Changelog & Source Box */}
      <Paper
        elevation={0}
        sx={{
          p: 2.25,
          mb: 4,
          borderRadius: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 1.25,
          border: '1px solid',
          borderColor: isDark ? 'rgba(194,224,255,0.14)' : '#DCE5F0',
          bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#F6F8FA',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
          <NewReleasesOutlinedIcon sx={{ fontSize: 19, color: 'primary.main', mt: 0.25 }} />
          <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.65 }}>
            <Box component="strong" sx={{ fontFamily: '"IBM Plex Mono", monospace', mr: 0.75 }}>
              {isEn ? `[${locVersion.displayVersion}]` : `[${locVersion.displayVersion} · 发版记录]`}
            </Box>
            {locVersion.changelog}
          </Typography>
        </Box>
        {locVersion.highlightNote && (
          <Typography variant="caption" sx={{ pl: 4, color: 'text.secondary', lineHeight: 1.6 }}>
            {isEn ? 'Snapshot note: ' : '历史快照备注：'}
            {locVersion.highlightNote}
          </Typography>
        )}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, pt: 0.75, borderTop: '1px dashed', borderColor: 'divider' }}>
          <InfoOutlinedIcon sx={{ fontSize: 18, color: 'text.secondary', mt: 0.2 }} />
          <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
            {article.sourceNote}
          </Typography>
        </Box>
      </Paper>

      {/* Mobile & iPad Inline Table of Contents (< lg) */}
      {article.sections.length > 0 && (
        <Paper
          elevation={0}
          sx={{
            display: { xs: 'block', lg: 'none' },
            p: 1.75,
            mb: 3.5,
            borderRadius: '12px',
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#FAFBFC',
          }}
        >
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: 'text.secondary',
              mb: 0.75,
            }}
          >
            {isEn ? 'ON THIS PAGE · CONTENTS' : '本页目录 · CONTENTS'}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {article.sections.map((sec) => (
              <Chip
                key={sec.id}
                label={sec.title}
                size="small"
                onClick={() =>
                  document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' })
                }
                sx={{
                  borderRadius: '8px',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  bgcolor: isDark ? 'rgba(0,127,255,0.12)' : '#EBF5FF',
                  color: 'primary.main',
                }}
              />
            ))}
          </Box>
        </Paper>
      )}

      {/* KPI Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' },
          gap: 1.5,
          mb: 5,
        }}
      >
        {article.kpis.map((kpi) => (
          <Paper
            key={kpi.label}
            elevation={0}
            sx={{
              p: 1.75,
              borderRadius: '10px',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
              {kpi.label}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', my: 0.35, fontSize: '1.08rem' }}>
              {kpi.value}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
              {kpi.note ?? ''}
              {activeVersion.snapshotOverrides?.kpiSuffix ? ` ${activeVersion.snapshotOverrides.kpiSuffix}` : ''}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Sections */}
      {article.sections.map((sec) => (
        <Box
          key={sec.id}
          id={sec.id}
          sx={{ mb: 5.5, scrollMarginTop: { xs: '112px', sm: '84px' } }}
        >
          <Typography
            variant="h5"
            sx={{
              fontSize: '1.35rem',
              mb: 1.75,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>{sec.title}</span>
            <Box
              component="span"
              role="button"
              tabIndex={0}
              onClick={() => {
                document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              sx={{
                cursor: 'pointer',
                fontSize: '0.9rem',
                color: 'text.secondary',
                opacity: 0.45,
                '&:hover': { opacity: 1, color: 'primary.main' },
              }}
            >
              #
            </Box>
          </Typography>

          {sec.paragraphs.map((p, i) => (
            <Typography key={i} variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 2 }}>
              {p}
            </Typography>
          ))}

          {sec.bullets && (
            <Box component="ul" sx={{ pl: 2.5, my: 2, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              {sec.bullets.map((b) => (
                <Box component="li" key={b.lead} sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                  <Box component="strong" sx={{ color: 'text.primary' }}>
                    {b.lead}
                  </Box>
                  {b.text}
                </Box>
              ))}
            </Box>
          )}

          {sec.table && (
            <Paper
              elevation={0}
              sx={{
                mt: 2.5,
                borderRadius: '10px',
                border: '1px solid',
                borderColor: 'divider',
                overflowX: 'auto',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              <Box
                component="table"
                sx={{
                  width: '100%',
                  minWidth: 500,
                  borderCollapse: 'collapse',
                  fontSize: '0.85rem',
                }}
              >
                <Box component="thead" sx={{ bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#F6F8FA' }}>
                  <Box component="tr">
                    {sec.table.headers.map((h) => (
                      <Box
                        component="th"
                        key={h}
                        sx={{
                          textAlign: 'left',
                          px: 2,
                          py: 1.25,
                          fontWeight: 700,
                          borderBottom: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        {h}
                      </Box>
                    ))}
                  </Box>
                </Box>
                <Box component="tbody">
                  {sec.table.rows.map((row, rIdx) => (
                    <Box component="tr" key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <Box
                          component="td"
                          key={cIdx}
                          sx={{
                            px: 2,
                            py: 1.25,
                            color: cIdx === 0 ? 'text.primary' : 'text.secondary',
                            fontWeight: cIdx === 0 ? 600 : 400,
                            borderBottom:
                              rIdx < sec.table!.rows.length - 1 ? '1px solid' : 'none',
                            borderColor: 'divider',
                          }}
                        >
                          {cell}
                        </Box>
                      ))}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Paper>
          )}
        </Box>
      ))}

      {/* Prev / Next Sub-Article Jump Cards */}
      {(() => {
        const siblingArticles = getLiveArticlesFor(company.ticker, dimensionId).map((a) =>
          localizeArticle(a, company, lang),
        );
        const idx = siblingArticles.findIndex((a) => a.slug === article.slug);
        const prevArt = idx > 0 ? siblingArticles[idx - 1] : null;
        const nextArt =
          idx >= 0 && idx < siblingArticles.length - 1 ? siblingArticles[idx + 1] : null;
        if (!prevArt && !nextArt) return null;
        return (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 2,
              mb: 4,
              pt: 3,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            {prevArt ? (
              <Paper
                elevation={0}
                onClick={() =>
                  navigate(`/docs/${dimensionId}/${company.ticker}/${prevArt.slug}${vQuery}`)
                }
                sx={{
                  p: 2,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { borderColor: 'primary.main' },
                }}
              >
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  {isEn ? '← Previous' : '← 上一篇文档'}
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main', mt: 0.4 }}>
                  {prevArt.navLabel}
                </Typography>
              </Paper>
            ) : (
              <Box />
            )}

            {nextArt ? (
              <Paper
                elevation={0}
                onClick={() =>
                  navigate(`/docs/${dimensionId}/${company.ticker}/${nextArt.slug}${vQuery}`)
                }
                sx={{
                  p: 2,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  textAlign: { xs: 'left', sm: 'right' },
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { borderColor: 'primary.main' },
                }}
              >
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  {isEn ? 'Next →' : '下一篇文档 →'}
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main', mt: 0.4 }}>
                  {nextArt.navLabel}
                </Typography>
              </Paper>
            ) : (
              <Box />
            )}
          </Box>
        );
      })()}

      {/* Next Dimensions Cards */}
      <Box sx={{ pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.75 }}>
          {isEn
            ? `Explore Other Dimensions for ${company.enName} (${locVersion.displayVersion})`
            : `继续探索 ${company.name} 的其他维度（${locVersion.displayVersion}）`}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
          {isEn
            ? `Continue reading core research modules for ${company.ticker} in this release:`
            : `在当前所选版本下继续阅读 ${company.ticker} 的其他核心研究模块：`}
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {nextDims.map((d) => (
            <Paper
              key={d.id}
              elevation={0}
              onClick={() => navigate(`/docs/${d.id}/${company.ticker}${vQuery}`)}
              sx={{
                p: 2.25,
                borderRadius: '12px',
                cursor: 'pointer',
                border: '1px solid',
                borderColor: 'divider',
                transition: 'border-color 140ms ease, transform 140ms ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '8px',
                  bgcolor: isDark ? 'rgba(0,127,255,0.14)' : '#F0F7FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1.5,
                }}
              >
                <DimensionIcon iconKey={d.iconKey} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                {isEn ? d.enName : d.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.5, display: 'block' }}>
                {isEn ? d.enDescription : d.description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
