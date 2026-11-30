import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import InputBase from '@mui/material/InputBase';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import ArrowDropDownRoundedIcon from '@mui/icons-material/ArrowDropDownRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { COMPANIES, type Company } from '../data/companies';
import type { DimensionId } from '../data/dimensions';
import { useLanguage } from '../i18n/LanguageContext';

interface CompanySwitcherMenuProps {
  activeCompany: Company;
  activeDimensionId: DimensionId;
}

export function CompanySwitcherMenu({
  activeCompany,
  activeDimensionId,
}: CompanySwitcherMenuProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { isEn } = useLanguage();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [query, setQuery] = useState('');
  const open = Boolean(anchorEl);

  const filtered = COMPANIES.filter((c) => {
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      c.ticker.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.enName.toLowerCase().includes(q) ||
      c.sector.toLowerCase().includes(q)
    );
  });

  const handleSelectCompany = (ticker: string) => {
    setAnchorEl(null);
    setQuery('');
    navigate(`/docs/${activeDimensionId}/${ticker}`);
  };

  const handleViewAll = () => {
    setAnchorEl(null);
    setQuery('');
    navigate('/companies');
  };

  return (
    <>
      <ButtonBase
        onClick={(e) => setAnchorEl(e.currentTarget)}
        aria-haspopup="listbox"
        aria-expanded={open}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: { xs: 0.1, sm: 0.25 },
          px: { xs: 0.65, sm: 1.1 },
          py: 0.5,
          borderRadius: '8px',
          fontSize: { xs: '0.76rem', sm: '0.84rem' },
          fontWeight: 600,
          whiteSpace: 'nowrap',
          flexShrink: 0,
          color: 'text.primary',
          bgcolor: open
            ? isDark
              ? 'rgba(255,255,255,0.08)'
              : '#F3F6F9'
            : 'transparent',
          transition: 'background-color 140ms ease',
          '&:hover': {
            bgcolor: isDark ? 'rgba(255,255,255,0.08)' : '#F3F6F9',
          },
        }}
      >
        <Box
          component="span"
          sx={{
            fontFamily: '"IBM Plex Mono", monospace',
            fontWeight: 700,
            fontSize: { xs: '0.72rem', sm: '0.75rem' },
            px: 0.65,
            py: 0.15,
            borderRadius: '6px',
            bgcolor: isDark ? 'rgba(0, 127, 255, 0.16)' : '#EBF5FF',
            color: isDark ? '#66B2FF' : '#0072E5',
            lineHeight: 1.35,
          }}
        >
          {activeCompany.ticker}
        </Box>
        <Box
          component="span"
          sx={{
            ml: 0.5,
            color: 'text.primary',
            fontWeight: 600,
            display: { xs: 'none', sm: 'inline' },
          }}
        >
          {isEn ? activeCompany.enName : activeCompany.name}
        </Box>
        <ArrowDropDownRoundedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
      </ButtonBase>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => {
          setAnchorEl(null);
          setQuery('');
        }}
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
              width: 248,
              maxWidth: 'calc(100vw - 24px)',
              maxHeight: 'calc(100dvh - 76px)',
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
        {/* Quick filter box */}
        <Box
          sx={{
            px: 1.5,
            py: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 0.75,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <SearchRoundedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <InputBase
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isEn ? 'Filter ticker or company...' : '快速筛选代码或公司...'}
            sx={{
              fontSize: '0.8rem',
              width: '100%',
              color: 'text.primary',
            }}
          />
        </Box>

        {/* Company list styled exactly like MUI v9.6.0 version switcher */}
        <Box sx={{ p: 0.75, maxHeight: 330, overflowY: 'auto' }}>
          {filtered.map((company) => {
            const isSelected = company.ticker === activeCompany.ticker;
            return (
              <Box
                key={company.ticker}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelectCompany(company.ticker)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1.5,
                  py: 0.9,
                  mb: 0.25,
                  borderRadius: '8px',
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
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, minWidth: 0 }}>
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: '"IBM Plex Mono", monospace',
                      fontSize: '0.84rem',
                      fontWeight: isSelected ? 700 : 600,
                    }}
                  >
                    {company.ticker}
                  </Typography>
                  <Typography
                    component="span"
                    noWrap
                    sx={{
                      fontSize: '0.8rem',
                      color: isSelected
                        ? isDark
                          ? '#99CCF3'
                          : '#0059B2'
                        : 'text.secondary',
                    }}
                  >
                    {isEn ? company.enName : company.name}
                  </Typography>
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
          })}
          {filtered.length === 0 && (
            <Typography
              variant="body2"
              sx={{ py: 2, textAlign: 'center', color: 'text.secondary', fontSize: '0.8rem' }}
            >
              {isEn ? 'No matching companies' : '未匹配到公司'}
            </Typography>
          )}
        </Box>

        <Divider />

        {/* Bottom footer action matching "View all versions" */}
        <Box sx={{ p: 0.75 }}>
          <Box
            role="button"
            tabIndex={0}
            onClick={handleViewAll}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleViewAll();
              }
            }}
            sx={{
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
            {isEn ? `View all companies (${COMPANIES.length}+)` : `查看全部公司 (${COMPANIES.length}+)`}
          </Box>
        </Box>
      </Popover>
    </>
  );
}
