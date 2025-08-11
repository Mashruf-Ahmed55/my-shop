'use client';

import { usePathname } from 'next/navigation';
import nProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { useEffect } from 'react';

// ✅ Custom Configuration
nProgress.configure({
  minimum: 0.2,
  easing: 'ease-in-out',
  speed: 600,
  showSpinner: false,
  trickle: true,
  trickleSpeed: 300,
  parent: 'body',
});

export default function NProgressProvider() {
  const pathname = usePathname();

  useEffect(() => {
    nProgress.start();
    const timer = setTimeout(() => {
      nProgress.done();
    });

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
