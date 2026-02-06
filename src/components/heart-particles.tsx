"use client";

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export function HeartParticles({ count = 20 }: { count?: number }) {
    const [particles, setParticles] = useState<JSX.Element[]>([]);

    useEffect(() => {
        const newParticles = Array.from({ length: count }).map((_, i) => {
            const style = {
                left: `${Math.random() * 100}vw`,
                animationDuration: `${Math.random() * 15 + 10}s`,
                animationDelay: `${Math.random() * 15}s`,
                transform: `scale(${Math.random() * 0.5 + 0.2})`,
            };
            return (
                <div key={i} className="absolute top-full animate-particle-float pointer-events-none" style={style}>
                    <Heart className="text-primary/20 fill-primary/10" />
                </div>
            );
        });
        setParticles(newParticles);
    }, [count]);

    return <div className="absolute inset-0 w-full h-full overflow-hidden">{particles}</div>;
}
