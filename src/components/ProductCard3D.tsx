'use client';
import { useRef, useState, type ReactNode } from 'react';

type Props = { image: string; title: string; subtitle?: string; href?: string; children?: ReactNode; };

export default function ProductCard3D({ image, title, subtitle, href, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-y * 10}deg`);
    el.style.setProperty('--ry', `${x * 12}deg`);
  };

  const reset = () => { 
    const el = ref.current; 
    if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); } 
  };

  const innerContent = (
    <div 
      ref={ref} 
      onMouseMove={onMove} 
      className="group rounded-[2rem] border border-gray-200/60 bg-white p-4 transition-all duration-300 [transform-style:preserve-3d] will-change-transform shadow-lg shadow-gray-200/30 hover:shadow-2xl hover:shadow-gold/10 hover:border-gold/30" 
      style={{ transform: hovered ? 'rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(0)' : undefined }}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
        <img 
          src={image} 
          alt={title} 
          loading="lazy" 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        {subtitle && (
          <span className="absolute top-4 right-4 rounded-full bg-charcoal/80 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-gold shadow-lg">
            {subtitle}
          </span>
        )}
      </div>
      <h3 className="mt-5 text-lg font-bold text-charcoal truncate">{title}</h3>
      {children}
    </div>
  );

  return (
    <div 
      className="block [perspective:1200px]" 
      onMouseEnter={() => setHovered(true)} 
      onMouseLeave={() => { setHovered(false); reset(); }}
    >
      {href ? <a href={href} className="block">{innerContent}</a> : innerContent}
    </div>
  );
}
