'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const homeReferenceKey = 'blog-etc:home-snowfall-height-ratio';

interface SnowflakeTiming {
  element: HTMLElement;
  duration: number;
  delay: number;
}

export function SnowfallSpeed() {
  const markerRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const background = markerRef.current?.parentElement;
    if (!background) return;

    const flakes = Array.from(
      background.querySelectorAll<HTMLElement>(
        '[data-snow-duration][data-snow-delay]',
      ),
    ).map(
      (element): SnowflakeTiming => ({
        element,
        duration: Number(element.dataset.snowDuration),
        delay: Number(element.dataset.snowDelay),
      }),
    );

    const isHome = pathname.replace(/\/$/, '') === '/home';

    const updateSpeed = () => {
      const pageDistance = Math.max(1, background.clientHeight - 20);
      const viewportDistance = Math.max(1, window.innerHeight - 20);
      let homeHeightRatio = 1;

      try {
        if (isHome) {
          homeHeightRatio = pageDistance / viewportDistance;
          window.sessionStorage.setItem(
            homeReferenceKey,
            String(homeHeightRatio),
          );
        } else {
          const savedRatio = Number(
            window.sessionStorage.getItem(homeReferenceKey),
          );
          if (Number.isFinite(savedRatio) && savedRatio > 0)
            homeHeightRatio = savedRatio;
        }
      } catch {
        // Keep the viewport-based speed when browser storage is unavailable.
      }

      const referenceDistance = viewportDistance * homeHeightRatio;
      const scale = pageDistance / referenceDistance;

      for (const flake of flakes) {
        flake.element.style.animationDuration = `${flake.duration * scale}s`;
        flake.element.style.animationDelay = `${flake.delay * scale}s`;
      }
    };

    updateSpeed();

    const observer = new ResizeObserver(updateSpeed);
    observer.observe(background);
    window.addEventListener('resize', updateSpeed);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSpeed);
    };
  }, [pathname]);

  return <span ref={markerRef} hidden />;
}
