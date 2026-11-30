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
import type { DimensionId } from '../data/dimensions';
import type { ResearchArticle } from '../data/articles';
import { getLiveArticleGroupsFor, useCmsSnapshot } from '../data/cmsStore';
import type { CompanyVersion } from '../data/versions';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeNavGroups } from '../i18n/dataLocale';
import { AppleAllMenusSidebar } from './AppleAllMenusSidebar';

interface DocsSidebarProps {
  activeCompany: Company;
  activeDimensionId: DimensionId;
  activeArticle: ResearchArticle;
  activeVersion: CompanyVersion;
  onNavigate?: () => void;
}

export function DocsSidebar({
  activeCompany,
  activeDimensionId,
  activeArticle,
  activeVersion,
  onNavigate,
}: DocsSidebarProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const cmsSnap = useCmsSnapshot();
  void cmsSnap;
  const { lang, isEn } = useLanguage();

  const rawGroups = getLiveArticleGroupsFor(activeCompany.ticker, activeDimensionId);
  const groups = localizeNavGroups(rawGroups, activeCompany, lang);

  // Default all groups expanded, with one-click Expand All / Collapse All toggle
  const firstGroupTitle = groups[0]?.groupTitle ?? (isEn ? 'Research Guide' : '研究导读');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    groups.reduce<Record<string, boolean>>((acc, g) => {
      acc[g.groupTitle] = true;
      return acc;
    }, {}),
  );

  useEffect(() => {
    setOpenGroups((prev) => {
      const next = { ...prev };
      for (const g of groups) {
        if (next[g.groupTitle] === undefined) {
          next[g.groupTitle] = true;
        }
      }
      next[activeArticle.group] = true;
      return next;
    });
  }, [activeArticle.group, groups.length, firstGroupTitle]);

  const allGroupsExpanded = groups.every((g) => Boolean(openGroups[g.groupTitle]));

  const toggleAllGroups = () => {
    const nextVal = !allGroupsExpanded;
    setOpenGroups(
      groups.reduce<Record<string, boolean>>((acc, g) => {
        acc[g.groupTitle] = nextVal;
        return acc;
      }, {}),
    );
  };

  const vQuery = activeVersion.isLatest
    ? ''
    : `?v=${encodeURIComponent(activeVersion.version)}`;

  const toggleGroup = (title: string) => {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const go = (to: string) => {
    navigate(to);
    onNavigate?.();
  };

  return (
    <Box
      component="nav"
      aria-label="详情页切换导航"
      sx={{
        py: 3,
        px: 1.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 0.65,
      }}
    >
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
          }}
        >
          {isEn ? 'BASIC ANALYSIS' : '基础分析目录'}
        </Typography>
        <ButtonBase
          onClick={toggleAllGroups}
          aria-pressed={allGroupsExpanded}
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
          {allGroupsExpanded ? (
            <UnfoldLessRoundedIcon sx={{ fontSize: 13 }} />
          ) : (
            <UnfoldMoreRoundedIcon sx={{ fontSize: 13 }} />
          )}
          <span>
            {allGroupsExpanded
              ? isEn
                ? 'Collapse'
                : '全部收起'
              : isEn
                ? 'Expand all'
                : '全部展开'}
          </span>
        </ButtonBase>
      </Box>

      {groups.map((grp) => {
        const isOpen = Boolean(openGroups[grp.groupTitle]);
        return (
          <Box key={grp.groupTitle}>
            <Box
              onClick={() => toggleGroup(grp.groupTitle)}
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
                <ExpandMoreRoundedIcon sx={{ fontSize: 18, color: '#3399FF' }} />
              ) : (
                <ChevronRightRoundedIcon sx={{ fontSize: 18, color: '#3399FF' }} />
              )}
              <Typography
                variant="subtitle2"
                noWrap
                title={grp.groupTitle}
                sx={{
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  color: 'text.primary',
                  minWidth: 0,
                }}
              >
                {grp.groupTitle}
              </Typography>
            </Box>

            <Collapse in={isOpen}>
              <Box
                sx={{
                  mt: 0.35,
                  mb: 1,
                  ml: 2,
                  borderLeft: '1px solid',
                  borderColor: isDark ? 'rgba(194, 224, 255, 0.14)' : '#E5EAF2',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.25,
                }}
              >
                {grp.items.map((art) => {
                  const selected = art.slug === activeArticle.slug;
                  return (
                    <Box
                      key={art.slug}
                      onClick={() =>
                        go(`/docs/${activeDimensionId}/${activeCompany.ticker}/${art.slug}${vQuery}`)
                      }
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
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
                        title={art.navLabel}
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
                        {art.navLabel}
                      </Typography>
                      {art.isNew && activeVersion.isLatest && (
                        <Chip
                          label="NEW"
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
                })}

                {/* Inside first group, also include "Versions" just like MUI's Getting started -> Versions */}
                {grp.groupTitle === firstGroupTitle && (
                  <Box
                    onClick={() => go(`/versions/${activeCompany.ticker}`)}
                    sx={{
                      pl: 1.75,
                      pr: 1.15,
                      py: 0.7,
                      borderRadius: '0 8px 8px 0',
                      cursor: 'pointer',
                      fontSize: '0.84rem',
                      fontWeight: 500,
                      color: 'text.secondary',
                      '&:hover': {
                        bgcolor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F6F9',
                        color: 'text.primary',
                      },
                    }}
                  >
                    {isEn ? 'Versions' : '历史版本 (Versions)'}
                  </Box>
                )}
              </Box>
            </Collapse>
          </Box>
        );
      })}

      {/* Secondary Company-Wide 5-Dimension & Versions Menu */}
      <Divider sx={{ my: 1.25 }} />
      <AppleAllMenusSidebar
        embedded
        activeCompany={activeCompany}
        activeDimensionId={activeDimensionId}
        activeVersion={activeVersion}
        onNavigate={onNavigate}
      />
    </Box>
  );
}
