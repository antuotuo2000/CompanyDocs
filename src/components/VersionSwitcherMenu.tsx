import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import ArrowDropDownRoundedIcon from '@mui/icons-material/ArrowDropDownRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import type { Company } from '../data/companies';
import type { DimensionId } from '../data/dimensions';
import type { CompanyVersion } from '../data/versions';
import { getLiveVersionsForCompanyDimension, useCmsSnapshot } from '../data/cmsStore';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeVersion } from '../i18n/dataLocale';

interface VersionSwitcherMenuProps {
  activeCompany: Company;
  activeDimensionId: DimensionId;
  activeArticleSlug?: string;
  activeVersion: CompanyVersion | null;
}

export function VersionSwitcherMenu({
  activeCompany,
  activeDimensionId,
  activeArticleSlug,
  activeVersion,
}: VersionSwitcherMenuProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { lang, isEn } = useLanguage();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);
  const cmsSnap = useCmsSnapshot();
  void cmsSnap;

  const versions = getLiveVersionsForCompanyDimension(activeCompany.ticker, activeDimensionId);

  const handleSelectVersion = (ver: CompanyVersion) => {
    setAnchorEl(null);
    const targetDim = ver.customHtmlReport?.dimensionId ?? activeDimensionId;
    const basePath = activeArticleSlug
      ? `/docs/${targetDim}/${activeCompany.ticker}/${activeArticleSlug}`
      : `/docs/${targetDim}/${activeCompany.ticker}`;
    const search = ver.isLatest ? '' : `?v=${encodeURIComponent(ver.version)}`;
    navigate(`${basePath}${search}`);
  };

  const handleViewAllVersions = () => {
    setAnchorEl(null);
    navigate(`/versions/${activeCompany.ticker}`);
  };

  const isLatestActive = !activeVersion || Boolean(activeVersion.isLatest);

  return (
    <>
      <ButtonBase
        onClick={(e) => setAnchorEl(e.currentTarget)}
        aria-haspopup="listbox"
        aria-expanded={open}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: { xs: 0.1, sm: 0.4 },
          px: { xs: 0.6, sm: 1.1 },
          py: 0.5,
          borderRadius: '8px',
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: { xs: '0.74rem', sm: '0.82rem' },
          fontWeight: 600,
          whiteSpace: 'nowrap',
          minWidth: 0,
          maxWidth: '100%',
          flexShrink: { xs: 1, md: 0 },
          color: isLatestActive
            ? 'text.primary'
            : isDark
              ? '#FBBF24'
              : '#B45309',
          bgcolor: !isLatestActive
            ? isDark
              ? 'rgba(245, 158, 11, 0.14)'
              : '#FFFBEB'
            : open
              ? isDark
                ? 'rgba(255,255,255,0.08)'
                : '#F3F6F9'
              : 'transparent',
          border: '1px solid',
          borderColor: !isLatestActive
            ? isDark
              ? 'rgba(251, 191, 36, 0.35)'
              : '#FDE68A'
            : 'transparent',
          transition: 'all 140ms ease',
          '&:hover': {
            bgcolor: !isLatestActive
              ? isDark
                ? 'rgba(245, 158, 11, 0.22)'
                : '#FEF3C7'
              : isDark
                ? 'rgba(255,255,255,0.08)'
                : '#F3F6F9',
          },
        }}
      >
        <Box
          component="span"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            minWidth: 0,
          }}
        >
          {activeVersion
            ? localizeVersion(activeVersion, lang).displayVersion
            : isEn
              ? 'No reports'
              : '暂无研报'}
        </Box>
        <ArrowDropDownRoundedIcon sx={{ fontSize: 18, color: 'text.secondary', flexShrink: 0 }} />
      </ButtonBase>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        disableScrollLock
        disableAutoFocus
        disableEnforceFocus
        disableRestoreFocus
        sx={{ zIndex: 1450 }}
        transitionDuration={120}
        marginThreshold={12}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{
          paper: {
            elevation: 0,
            style: { backgroundColor: isDark ? '#141A1F' : '#FFFFFF' },
            sx: {
              mt: 1,
              minWidth: 248,
              maxWidth: 'calc(100vw - 24px)',
              maxHeight: 'calc(100dvh - 76px)',
              overflowY: 'auto',
              borderRadius: '14px',
              border: '1px solid',
              borderColor: isDark ? 'rgba(194, 224, 255, 0.16)' : '#DAE2ED',
              bgcolor: isDark ? '#141A1F' : '#FFFFFF',
              boxShadow: isDark
                ? '0 20px 44px rgba(0, 0, 0, 0.55)'
                : '0 14px 36px rgba(16, 24, 40, 0.10), 0 2px 6px rgba(16, 24, 40, 0.04)',
              overflow: 'hidden',
            },
          },
        }}
      >
        <Box sx={{ p: 0.75 }}>
          {versions.length === 0 ? (
            <Typography
              sx={{ px: 1.5, py: 1.25, fontSize: '0.8rem', color: 'text.secondary' }}
            >
              {isEn ? 'No reports in this dimension yet.' : '当前维度暂未收录专题研报。'}
            </Typography>
          ) : (
            versions.map((ver) => {
            const isSelected = ver.version === activeVersion?.version;
            return (
              <Box
                key={ver.version}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelectVersion(ver)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                  px: 1.5,
                  py: 1,
                  mb: 0.25,
                  borderRadius: '9px',
                  cursor: 'pointer',
                  bgcolor: isSelected
                    ? isDark
                      ? 'rgba(0, 127, 255, 0.18)'
                      : '#EBF5FF'
                    : 'transparent',
                  color: isSelected
                    ? isDark
                      ? '#66B2FF'
                      : '#0072E5'
                    : 'text.primary',
                  transition: 'background-color 120ms ease',
                  '&:hover': {
                    bgcolor: isSelected
                      ? isDark
                        ? 'rgba(0, 127, 255, 0.22)'
                        : '#E2F1FF'
                      : isDark
                        ? 'rgba(255,255,255,0.06)'
                        : '#F3F6F9',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: '"IBM Plex Mono", monospace',
                      fontSize: '0.84rem',
                      fontWeight: isSelected ? 700 : 600,
                    }}
                  >
                    {localizeVersion(ver, lang).displayVersion}
                  </Typography>
                  {ver.isLatest ? (
                    <Chip
                      label={isEn ? 'Latest' : '最新'}
                      size="small"
                      sx={{
                        height: 18,
                        fontSize: '0.64rem',
                        fontWeight: 700,
                        bgcolor: isDark ? 'rgba(4,120,87,0.22)' : '#ECFDF5',
                        color: isDark ? '#6EE7B7' : '#047857',
                        '& .MuiChip-label': { px: 0.65 },
                      }}
                    />
                  ) : (
                    <Typography
                      component="span"
                      sx={{ fontSize: '0.73rem', color: 'text.secondary' }}
                    >
                      ({localizeVersion(ver, lang).fiscalPeriod})
                    </Typography>
                  )}
                </Box>

                {isSelected && (
                  <CheckRoundedIcon
                    sx={{
                      fontSize: 17,
                      color: isDark ? '#66B2FF' : '#007FFF',
                      flexShrink: 0,
                    }}
                  />
                )}
              </Box>
            );
          })
          )}
        </Box>

        <Divider />

        <Box sx={{ p: 0.75 }}>
          <Box
            role="button"
            tabIndex={0}
            onClick={handleViewAllVersions}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleViewAllVersions();
              }
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.85,
              px: 1.5,
              py: 1,
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'text.primary',
              transition: 'background-color 120ms ease',
              '&:hover': {
                bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F3F6F9',
              },
            }}
          >
            <HistoryRoundedIcon sx={{ fontSize: 17, color: 'text.secondary' }} />
            <span>{isEn ? 'View all releases' : '查看全部发版记录'}</span>
          </Box>
        </Box>
      </Popover>
    </>
  );
}
