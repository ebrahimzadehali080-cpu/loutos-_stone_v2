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
  const reset = () => { const el = ref.current; if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); } };
  const innerContent = (
    <div ref={ref} onMouseMove={onMove} className="group rounded-2xl border border-neutral-200 bg-white p-3 transition-transform duration-200 [transform-style:preserve-3d] will-change-transform" style={{ transform: hovered ? 'rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(0)' : undefined }}>
      <div className="relative aspect-square overflow-hidden rounded-xl">
        <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
        {subtitle && <span className="absolute right-2 top-2 rounded-full bg-black/50 px-2.5 py-1 text-[11px] text-white">{subtitle}</span>}
      </div>
      <h3 className="mt-3 truncate text-sm font-semibold text-neutral-800">{title}</h3>
      {children}
    </div>
  );
  return (
    <div className="block [perspective:1200px]" onMouseEnter={() => setHovered(true)} onMouseLeave={() => { setHovered(false); reset(); }}>
      {href ? <a href={href} className="block">{innerContent}</a> : innerContent}
    </div>
  );
}
