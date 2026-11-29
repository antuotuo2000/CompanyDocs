import { useEffect, useRef, useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  sx?: SxProps<Theme>;
}

/**
 * Lightweight, GPU-accelerated IntersectionObserver scroll reveal modeled after MUI.com.
 * Triggers once when entering viewport; respects prefers-reduced-motion via CSS.
 */
export function MotionReveal({
  children,
  delay = 0,
  y = 18,
  duration = 520,
  sx,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -28px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={[
        {
          opacity: visible ? 1 : 0,
          transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
          transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
          willChange: visible ? 'auto' : 'opacity, transform',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}

/**
 * 2px MUI-blue reading progress hairline pinned cleanly to the bottom of the sticky Docs header.
 */
export function ReadingProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.transform = `scaleX(${pct})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'fixed',
        top: { xs: 55, sm: 59 },
        left: 0,
        right: 0,
        height: '2px',
        zIndex: 1120,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <Box
        ref={barRef}
        sx={{
          width: '100%',
          height: '100%',
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
          background: 'linear-gradient(90deg, #007FFF 0%, #3399FF 60%, #66B2FF 100%)',
          willChange: 'transform',
        }}
      />
    </Box>
  );
}
