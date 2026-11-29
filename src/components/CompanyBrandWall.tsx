import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import AppleIcon from '@mui/icons-material/Apple';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { MotionReveal } from './MotionReveal';

export function CompanyBrandWall({ isDark }: { isDark: boolean }) {
  const navigate = useNavigate();
  const { isEn } = useLanguage();
  const ink = isDark ? '#F3F6F9' : '#1C2025';
  const mutedInk = isDark ? '#CBD5E1' : '#334155';

  const brands = [
    {
      ticker: 'NVDA',
      label: 'NVIDIA',
      render: () => (
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
          {/* Authentic NVIDIA Eye-Spiral Vector Emblem (#76B900) */}
          <svg width="32" height="24" viewBox="0 0 36 26" fill="none" aria-hidden="true">
            <path
              d="M14.2 4.2C20.5 3.6 26.2 7.4 29.8 13C26.1 18.5 20.6 21.8 14.5 21.8C10.9 21.8 7.6 20.4 5.1 18.1L3.2 20C6.3 22.9 10.3 24.6 14.8 24.6C22.3 24.6 28.9 20.4 33.4 13C29.1 5.8 22.2 1.4 14.4 1.4C9.8 1.4 5.6 3.1 2.4 6L4.4 8C6.9 5.7 10.4 4.5 14.2 4.2Z"
              fill="#76B900"
            />
            <path
              d="M14.6 7.8C18.8 7.8 22.6 10 25.2 13C22.7 16.1 19 18.2 14.8 18.2C11.9 18.2 9.4 16.9 7.8 14.8C9.2 13.1 11.4 12.1 13.8 12.1C15.8 12.1 17.5 13 18.6 14.4L20.6 12.6C18.9 10.6 16.5 9.5 13.7 9.5C10.4 9.5 7.4 11.1 5.5 13.7C4.8 12.8 4.2 11.8 3.8 10.8C6.5 8.9 10.4 7.8 14.6 7.8Z"
              fill="#76B900"
            />
          </svg>
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
              fontWeight: 900,
              fontSize: '1.16rem',
              letterSpacing: '0.03em',
              color: ink,
            }}
          >
            NVIDIA
          </Typography>
        </Box>
      ),
    },
    {
      ticker: 'AMZN',
      label: 'Amazon',
      render: () => (
        <Box sx={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', pt: 0.4 }}>
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
              fontWeight: 800,
              fontSize: '1.34rem',
              letterSpacing: '-0.045em',
              lineHeight: 0.95,
              color: ink,
            }}
          >
            amazon
          </Typography>
          {/* Authentic Amazon a->z Smile Arrow (#FF9900) */}
          <svg width="74" height="14" viewBox="0 0 84 16" fill="none" aria-hidden="true">
            <path
              d="M6 3.5C23 13.2 51 14.2 71.5 5.5"
              stroke="#FF9900"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M67.5 3.2C71.2 2.8 74.8 3.6 76 5.2C76.6 6.2 74.9 9.8 72.2 12.2"
              stroke="#FF9900"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Box>
      ),
    },
    {
      ticker: 'AAPL',
      label: 'Apple',
      render: () => (
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.65 }}>
          <AppleIcon sx={{ fontSize: 28, color: ink, mt: '-3px' }} />
          <Typography
            sx={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif',
              fontWeight: 700,
              fontSize: '1.26rem',
              letterSpacing: '-0.02em',
              color: ink,
            }}
          >
            Apple
          </Typography>
        </Box>
      ),
    },
    {
      ticker: 'NFLX',
      label: 'Netflix',
      render: () => (
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.9 }}>
          {/* Netflix N Ribbon Mark (#E50914) */}
          <svg width="18" height="24" viewBox="0 0 20 28" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="5" height="26" fill="#B1060F" />
            <rect x="14" y="1" width="5" height="26" fill="#B1060F" />
            <polygon points="1,1 6,1 19,27 14,27" fill="#E50914" />
          </svg>
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
              fontWeight: 900,
              fontSize: '1.22rem',
              letterSpacing: '0.07em',
              color: '#E50914',
            }}
          >
            NETFLIX
          </Typography>
        </Box>
      ),
    },
    {
      ticker: 'BRK',
      label: 'Berkshire Hathaway',
      render: () => (
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
          {/* Classic Institutional BH Shield Monogram (#1E3A8A) */}
          <svg width="26" height="28" viewBox="0 0 28 30" fill="none" aria-hidden="true">
            <path
              d="M14 1.5L25.5 5.5V14.5C25.5 21.5 20.5 26.5 14 28.5C7.5 26.5 2.5 21.5 2.5 14.5V5.5L14 1.5Z"
              fill={isDark ? '#1E3A8A' : '#0F295C'}
              stroke={isDark ? '#60A5FA' : '#1E40AF'}
              strokeWidth="1.4"
            />
            <text
              x="14"
              y="18.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontSize="10.5"
              letterSpacing="0.5"
            >
              BH
            </text>
          </svg>
          <Box sx={{ textAlign: 'left', lineHeight: 1 }}>
            <Typography
              sx={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontWeight: 700,
                fontSize: '0.86rem',
                letterSpacing: '0.06em',
                color: ink,
                lineHeight: 1.1,
              }}
            >
              BERKSHIRE
            </Typography>
            <Typography
              sx={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontWeight: 600,
                fontSize: '0.64rem',
                letterSpacing: '0.12em',
                color: mutedInk,
                lineHeight: 1.15,
              }}
            >
              HATHAWAY
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      ticker: 'MSFT',
      label: 'Microsoft',
      render: () => (
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
          {/* Authentic 4-Color Microsoft Window Symbol */}
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <rect x="0" y="0" width="10" height="10" fill="#F25022" />
            <rect x="12" y="0" width="10" height="10" fill="#7FBA00" />
            <rect x="0" y="12" width="10" height="10" fill="#00A4EF" />
            <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
          </svg>
          <Typography
            sx={{
              fontFamily: '"Segoe UI", "Inter", sans-serif',
              fontWeight: 600,
              fontSize: '1.18rem',
              letterSpacing: '-0.01em',
              color: mutedInk,
            }}
          >
            Microsoft
          </Typography>
        </Box>
      ),
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, pt: { xs: 4, md: 7 }, pb: { xs: 6, md: 8 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(6, 1fr)' },
          rowGap: { xs: 4, md: 3 },
          columnGap: 2,
          alignItems: 'center',
          justifyItems: 'center',
          mb: { xs: 4, md: 4 },
        }}
      >
        {brands.map((b, idx) => (
          <MotionReveal key={b.ticker} delay={idx * 55} y={14}>
            <Box
              role="link"
              tabIndex={0}
              aria-label={`查看 ${b.label} 深度投研档案`}
              onClick={() => navigate(`/docs/business-model/${b.ticker}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(`/docs/business-model/${b.ticker}`);
                }
              }}
              sx={{
                minHeight: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                opacity: 0.92,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
                '&:hover': {
                  opacity: 1,
                  transform: 'translateY(-3px) scale(1.03)',
                },
                '&:active': {
                  transform: 'translateY(-1px) scale(0.99)',
                },
              }}
            >
              {b.render()}
            </Box>
          </MotionReveal>
        ))}
      </Box>

      <Typography
        variant="body2"
        sx={{
          textAlign: 'center',
          color: 'text.secondary',
          fontSize: { xs: '0.86rem', md: '0.9rem' },
          lineHeight: 1.65,
          maxWidth: 520,
          mx: 'auto',
        }}
      >
        {isEn
          ? 'Tracking the world’s widest-moat tech giants and enduring compounders — 82 core companies and 271 research monographs archived.'
          : '深度跟踪全球最具护城河的科技巨头与复利常青树，原站体系已持续收录 82 家核心标的与 271 篇研究专著。'}
      </Typography>
    </Container>
  );
}
