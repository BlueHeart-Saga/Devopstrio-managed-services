'use client';

import dynamic from 'next/dynamic';

const DotGrid = dynamic(() => import('@/components/ui/DotGrid'), {
  ssr: false,
});

export default function GlobalDotGridBg() {
  return (
    <div
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      aria-hidden="true"
    >
      <DotGrid
        baseColor="#27272a"
        activeColor="#52525b"
        shape="circle"
        dotSize={2}
        gap={24}
        proximity={120}
        strength={0.8}
        bounce={0.5}
        tension={0.3}
        returnDuration={1}
        shockRadius={260}
        shockStrength={3}
        swell={0.5}
        stretch={0.3}
        glow={0.3}
        fade={0.15}
        opacity={0.45}
        intro={false}
        mouseInteraction={false}
        clickShock={false}
      />
    </div>
  );
}
