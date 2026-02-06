"use client";

import { Heart } from 'lucide-react';
import { useMemo } from 'react';

export function ExplodingHearts({ count = 20 }: { count?: number }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * 360;
      const radius = Math.random() * 150 + 80;
      const x = Math.cos(angle * Math.PI / 180) * radius;
      const y = Math.sin(angle * Math.PI / 180) * radius;
      const duration = Math.random() * 0.8 + 0.5;
      const delay = Math.random() * 0.3;
      const scale = Math.random() * 0.8 + 0.5;
      const colorClass = i % 3 === 0 ? 'text-secondary fill-secondary/50' : 'text-primary fill-primary/50';

      const style = {
        '--x': `${x}px`,
        '--y': `${y}px`,
        '--scale': `${scale}`,
        animation: `explode ${duration}s ease-out ${delay}s forwards`,
      } as React.CSSProperties;

      return (
        <div key={i} className="absolute left-1/2 top-1/2" style={style}>
          <Heart className={colorClass} />
        </div>
      );
    });
  }, [count]);

  return <div className="absolute inset-0">{particles}</div>;
}
