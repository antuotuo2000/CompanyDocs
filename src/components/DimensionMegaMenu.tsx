import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import {
  DIMENSIONS,
  EXTENDED_MODULES,
  type DimensionId,
} from '../data/dimensions';
import { DimensionIcon, ExtendedModuleIcon } from './BrandMark';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeDimension } from '../i18n/dataLocale';

interface DimensionMegaMenuProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  activeDimensionId?: DimensionId;
  activeTicker?: string;
  versionQuery?: string;
}

export function DimensionMegaMenu({
  anchorEl,
  open,
  onClose,
  activeDimensionId,
  activeTicker = 'AAPL',
  versionQuery = '',
}: DimensionMegaMenuProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { lang, isEn } = useLanguage();

  const handleDimensionClick = (dimensionId: DimensionId) => {
    onClose();
    if (dimensionId === activeDimensionId) return;
    navigate(`/docs/${dimensionId}/${activeTicker}${versionQuery}`);
  };

  const handleExtendedClick = (to: string, external?: boolean) => {
    onClose();
    if (external) {
      window.open(to, '_blank', 'noopener,noreferrer');
    } else {
      navigate(to);
    }
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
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
            width: { xs: 'calc(100vw - 24px)', sm: 620 },
            maxWidth: 640,
            maxHeight: 'calc(100dvh - 76px)',
            overflowY: 'auto',
            borderRadius: '14px',
            border: '1px solid',
            borderColor: isDark ? 'rgba(194, 224, 255, 0.16)' : '#DAE2ED',
            bgcolor: isDark ? '#141A1F' : '#FFFFFF',
            boxShadow: isDark
              ? '0 20px 44px rgba(0, 0, 0, 0.55)'
              : '0 16px 40px rgba(16, 24, 40, 0.10), 0 2px 6px rgba(16, 24, 40, 0.04)',
            overflow: 'hidden',
          },
        },
      }}
    >
      {/* Top Core 5 Dimensions Section */}
      <Box sx={{ p: 1.5 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 1,
          }}
        >
          {DIMENSIONS.map((dim) => {
            const isSelected = activeDimensionId === dim.id;
            const locDim = localizeDimension(dim, lang);
            return (
              <Box
                key={dim.id}
                role="menuitem"
                tabIndex={0}
                onClick={() => handleDimensionClick(dim.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDimensionClick(dim.id);
                  }
                }}
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                  p: 1.5,
                  borderRadius: '10px',
                  cursor: 'pointer',
                  transition: 'all 140ms ease',
                  border: isSelected ? '2px solid' : '1px solid transparent',
                  borderColor: isSelected
                    ? isDark
                      ? '#3399FF'
                      : '#99CCF3'
                    : 'transparent',
                  bgcolor: isSelected
                    ? isDark
                      ? 'rgba(0, 127, 255, 0.14)'
                      : '#F0F7FF'
                    : 'transparent',
                  '&:hover': {
                    bgcolor: isSelected
                      ? isDark
                        ? 'rgba(0, 127, 255, 0.18)'
                        : '#E8F3FF'
                      : isDark
                        ? 'rgba(255, 255, 255, 0.05)'
                        : '#F3F6F9',
                    borderColor: isSelected
                      ? isDark
                        ? '#3399FF'
                        : '#99CCF3'
                      : isDark
                        ? 'rgba(255,255,255,0.08)'
                        : '#E5EAF2',
                  },
                }}
              >
                <Box sx={{ mt: 0.2, flexShrink: 0 }}>
                  <DimensionIcon iconKey={dim.iconKey} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      lineHeight: 1.35,
                      color: isSelected
                        ? isDark
                          ? '#66B2FF'
                          : '#0059B2'
                        : 'text.primary',
                    }}
                  >
                    {locDim.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      mt: 0.35,
                      fontSize: '0.78rem',
                      lineHeight: 1.45,
                      color: 'text.secondary',
                    }}
                  >
                    {locDim.description}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Divider />

      {/* Bottom Extended Modules Section (Matching MUI X COMPONENTS) */}
      <Box sx={{ p: 1.5, pt: 1.75 }}>
        <Typography
          variant="overline"
          sx={{
            display: 'block',
            px: 1.5,
            mb: 1,
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.09em',
            color: 'text.secondary',
            lineHeight: 1.2,
          }}
        >
          {isEn ? 'RESEARCH MODULES' : '数据枢纽与扩展 · RESEARCH MODULES'}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 0.75,
          }}
        >
          {EXTENDED_MODULES.map((mod) => (
            <Box
              key={mod.id}
              role="menuitem"
              tabIndex={0}
              onClick={() => handleExtendedClick(mod.to, mod.external)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleExtendedClick(mod.to, mod.external);
                }
              }}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.5,
                p: 1.25,
                px: 1.5,
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 140ms ease',
                '&:hover': {
                  bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#F3F6F9',
                },
              }}
            >
              <Box sx={{ mt: 0.25, flexShrink: 0 }}>
                <ExtendedModuleIcon iconKey={mod.iconKey} />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      lineHeight: 1.35,
                      color: 'text.primary',
                    }}
                  >
                    {isEn ? mod.enName : mod.name}
                  </Typography>
                  {mod.external && (
                    <OpenInNewRoundedIcon
                      sx={{ fontSize: 13, color: 'text.secondary' }}
                    />
                  )}
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.25,
                    fontSize: '0.76rem',
                    lineHeight: 1.45,
                    color: 'text.secondary',
                  }}
                >
                  {isEn ? mod.enDescription : mod.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Popover>
  );
}
