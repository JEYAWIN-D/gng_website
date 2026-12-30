import React, { Suspense, useEffect, useRef, useState } from 'react';

const LazyHero3D = React.lazy(() =>
  import('./HeroCartonScene3D').then((m) => ({ default: m.HeroCartonScene3D }))
);

const LazyBoxInspector3D = React.lazy(() =>
  import('./CorrugatedBox3DInspector').then((m) => ({ default: m.CorrugatedBox3DInspector }))
);

export const LazyHeroCarton3D: React.FC = () => {
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMount(true), 250);
    return () => window.clearTimeout(id);
  }, []);

  if (!mount) return null;
  return (
    <Suspense fallback={null}>
      <LazyHero3D />
    </Suspense>
  );
};

export const LazyCorrugatedBox3DInspector: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="min-h-[200px]">
      {visible ? (
        <Suspense
          fallback={
            <div className="flex h-[380px] items-center justify-center rounded-[4px] border border-[#E5DDD3] bg-[#1C1613] font-tech text-[12px] uppercase tracking-[0.14em] text-[#C59B6D]">
              Initializing WebGL 3D Ply Inspector...
            </div>
          }
        >
          <LazyBoxInspector3D />
        </Suspense>
      ) : (
        <div className="flex h-[380px] items-center justify-center rounded-[4px] border border-[#E5DDD3] bg-[#1C1613] font-tech text-[12px] uppercase tracking-[0.14em] text-white/50">
          3D Ply Inspector loads on scroll
        </div>
      )}
    </div>
  );
};
