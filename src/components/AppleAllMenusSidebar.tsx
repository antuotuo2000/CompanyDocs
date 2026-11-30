import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import UnfoldLessRoundedIcon from '@mui/icons-material/UnfoldLessRounded';
import UnfoldMoreRoundedIcon from '@mui/icons-material/UnfoldMoreRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import type { Company } from '../data/companies';
import { DIMENSIONS, type DimensionId } from '../data/dimensions';
import { getLiveVersionsForCompanyDimension, useCmsSnapshot } from '../data/cmsStore';
import type { CompanyVersion } from '../data/versions';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeCompany, localizeVersion } from '../i18n/dataLocale';

interface AppleAllMenusSidebarProps {
  activeCompany: Company;
  activeDimensionId: DimensionId;
  activeVersion: CompanyVersion | null;
  onNavigate?: () => void;
  embedded?: boolean;
}

export function AppleAllMenusSidebar({
  activeCompany,
  activeDimensionId,
  activeVersion,
  onNavigate,
  embedded = false,
}: AppleAllMenusSidebarProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { lang, isEn } = useLanguage();
  const cmsSnap = useCmsSnapshot();
  void cmsSnap;

  const locCompany = localizeCompany(activeCompany, lang);

  const buildAllOpenState = () =>
    DIMENSIONS.reduce<Record<string, boolean>>((acc, d) => {
      acc[d.id] = true;
      return acc;
    }, {});

  // All 5 dimensions expanded by default, with a one-click Expand All / Collapse All toggle
  const [openDims, setOpenDims] = useState<Record<string, boolean>>(buildAllOpenState);

  useEffect(() => {
    setOpenDims((prev) => ({
      ...prev,
      [activeDimensionId]: true,
    }));
  }, [activeDimensionId]);

  const allExpanded = DIMENSIONS.every((d) => Boolean(openDims[d.id]));

  const toggleAllDims = () => {
    if (allExpanded) {
      setOpenDims(
        DIMENSIONS.reduce<Record<string, boolean>>((acc, d) => {
          acc[d.id] = false;
          return acc;
        }, {}),
      );
    } else {
      setOpenDims(buildAllOpenState());
    }
  };

  const toggleDim = (dimId: string) => {
    setOpenDims((prev) => ({ ...prev, [dimId]: !prev[dimId] }));
  };

  const go = (to: string) => {
    navigate(to);
    onNavigate?.();
  };

  return (
    <Box
      component={embedded ? 'div' : 'nav'}
      aria-label={
        embedded
          ? undefined
          : isEn
            ? `${activeCompany.enName} Research Navigation`
            : `${activeCompany.name}全维度研报导航`
      }
      sx={{
        py: embedded ? 0.5 : 3,
        px: embedded ? 0 : 1.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 0.55,
      }}
    >
      {/* Company Context Heading + Expand All / Collapse All Toggle */}
      <Box
        sx={{
          px: 1,
          pb: 0.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Typography
          noWrap
          sx={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            color: 'primary.main',
            minWidth: 0,
          }}
        >
          {activeCompany.ticker} · {locCompany.displayName}
        </Typography>
        <ButtonBase
          onClick={toggleAllDims}
          aria-pressed={allExpanded}
          sx={{
            flexShrink: 0,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.35,
            px: 0.75,
            py: 0.25,
            borderRadius: '6px',
            fontSize: '0.68rem',
            fontWeight: 600,
            color: 'text.secondary',
            bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#F3F6F9',
            border: '1px solid',
            borderColor: 'divider',
            transition: 'all 140ms ease',
            '&:hover': {
              color: 'primary.main',
              borderColor: isDark ? 'rgba(102,178,255,0.4)' : '#99CCF3',
              bgcolor: isDark ? 'rgba(0,127,255,0.12)' : '#EBF5FF',
            },
          }}
        >
          {allExpanded ? (
            <UnfoldLessRoundedIcon sx={{ fontSize: 13 }} />
          ) : (
            <UnfoldMoreRoundedIcon sx={{ fontSize: 13 }} />
          )}
          <span>
            {allExpanded
              ? isEn
                ? 'Collapse'
                : '全部收起'
              : isEn
                ? 'Expand all'
                : '全部展开'}
          </span>
        </ButtonBase>
      </Box>

      {/* All 5 Dimensions with their own independent Versions & Latest badge */}
      {DIMENSIONS.map((dim) => {
        const isOpen = Boolean(openDims[dim.id]);
        const dimVersions = getLiveVersionsForCompanyDimension(activeCompany.ticker, dim.id);

        return (
          <Box key={dim.id}>
            <Box
              onClick={() => toggleDim(dim.id)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1,
                py: 0.75,
                borderRadius: '8px',
                cursor: 'pointer',
                userSelect: 'none',
                '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F6F9' },
              }}
            >
              {isOpen ? (
                <ExpandMoreRoundedIcon sx={{ fontSize: 18, color: '#3399FF', flexShrink: 0 }} />
              ) : (
                <ChevronRightRoundedIcon sx={{ fontSize: 18, color: '#3399FF', flexShrink: 0 }} />
              )}
              <Typography
                variant="subtitle2"
                noWrap
                title={isEn ? dim.enName : dim.name}
                sx={{
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  color: 'text.primary',
                  minWidth: 0,
                }}
              >
                {isEn ? dim.enName : dim.name}
              </Typography>
            </Box>

            <Collapse in={isOpen}>
              <Box
                sx={{
                  mt: 0.3,
                  mb: 0.85,
                  ml: 2,
                  borderLeft: '1px solid',
                  borderColor: isDark ? 'rgba(194, 224, 255, 0.14)' : '#E5EAF2',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.25,
                }}
              >
                {dimVersions.length === 0 ? (
                  <Typography
                    sx={{
                      pl: 1.75,
                      pr: 1.15,
                      py: 0.6,
                      fontSize: '0.78rem',
                      color: 'text.disabled',
                      fontStyle: 'italic',
                    }}
                  >
                    {isEn ? 'No reports yet' : '暂无专题研报'}
                  </Typography>
                ) : (
                  dimVersions.map((ver) => {
                  const locVer = localizeVersion(ver, lang);
                  const selected =
                    dim.id === activeDimensionId && ver.version === activeVersion?.version;
                  const targetUrl = ver.isLatest
                    ? `/docs/${dim.id}/${activeCompany.ticker}`
                    : `/docs/${dim.id}/${activeCompany.ticker}/overview?v=${encodeURIComponent(ver.version)}`;

                  return (
                    <Box
                      key={`${dim.id}-${ver.version}`}
                      onClick={() => go(targetUrl)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 0.75,
                        pl: 1.75,
                        pr: 1.15,
                        py: 0.7,
                        ml: '-1px',
                        borderLeft: '2px solid',
                        borderColor: selected ? '#3399FF' : 'transparent',
                        borderRadius: '0 8px 8px 0',
                        cursor: 'pointer',
                        bgcolor: selected
                          ? isDark
                            ? 'rgba(0, 127, 255, 0.16)'
                            : '#EBF5FF'
                          : 'transparent',
                        color: selected
                          ? isDark
                            ? '#66B2FF'
                            : '#0072E5'
                          : 'text.secondary',
                        fontWeight: selected ? 700 : 500,
                        transition: 'background-color 120ms ease, color 120ms ease',
                        '&:hover': {
                          bgcolor: selected
                            ? isDark
                              ? 'rgba(0, 127, 255, 0.22)'
                              : '#E1F0FF'
                            : isDark
                              ? 'rgba(255,255,255,0.05)'
                              : '#F3F6F9',
                          color: selected
                            ? isDark
                              ? '#66B2FF'
                              : '#0072E5'
                            : 'text.primary',
                        },
                      }}
                    >
                      <Typography
                        component="span"
                        noWrap
                        title={locVer.displayVersion}
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          fontSize: '0.84rem',
                          fontWeight: 'inherit',
                          color: 'inherit',
                          lineHeight: 1.4,
                        }}
                      >
                        {locVer.displayVersion}
                      </Typography>
                      {ver.isLatest && (
                        <Chip
                          label={isEn ? 'NEW' : '最新'}
                          size="small"
                          sx={{
                            flexShrink: 0,
                            height: 18,
                            fontSize: '0.62rem',
                            fontWeight: 700,
                            borderRadius: '999px',
                            color: isDark ? '#4ADE80' : '#047857',
                            border: '1px solid',
                            borderColor: isDark ? 'rgba(74, 222, 128, 0.45)' : '#6EE7B7',
                            bgcolor: isDark ? 'rgba(20, 83, 45, 0.45)' : '#ECFDF5',
                            '& .MuiChip-label': { px: 0.65 },
                          }}
                        />
                      )}
                    </Box>
                  );
                })
                )}
              </Box>
            </Collapse>
          </Box>
        );
      })}

      <Divider sx={{ my: 0.5 }} />

      <Box
        onClick={() => go(`/versions/${activeCompany.ticker}`)}
        sx={{
          px: 1.25,
          py: 0.72,
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '0.83rem',
          fontWeight: 600,
          color: 'text.secondary',
          '&:hover': {
            bgcolor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F6F9',
            color: 'primary.main',
          },
        }}
      >
        {isEn ? 'Versions' : '历史版本 (Versions)'}
      </Box>
    </Box>
  );
}
