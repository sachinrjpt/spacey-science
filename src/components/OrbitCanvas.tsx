import { useEffect, useRef } from 'react';
import type { Planet } from '@/types';

interface OrbitCanvasProps {
  planet: Planet;
  orbitSpeed: number;
  planetSize: number;
}

export function OrbitCanvas({ planet, orbitSpeed, planetSize }: OrbitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const angleRef = useRef(0);
  const propsRef = useRef({ planet, orbitSpeed, planetSize });

  // Keep props ref updated without restarting animation
  useEffect(() => {
    propsRef.current = { planet, orbitSpeed, planetSize };
  }, [planet, orbitSpeed, planetSize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    function resize() {
      const parent = canvas!.parentElement!;
      canvas!.width = parent.offsetWidth;
      canvas!.height = parent.offsetHeight;
    }
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    function draw() {
      const { planet: p, orbitSpeed: speed, planetSize: pSize } = propsRef.current;
      const w = canvas!.width;
      const h = canvas!.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const orbitR = Math.min(w, h) * 0.36;

      // ── Background micro-stars ──
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      for (let i = 0; i < 40; i++) {
        const sx = ((i * 157.31 * w) % w + w) % w;
        const sy = ((i * 83.17 * h) % h + h) % h;
        ctx.beginPath();
        ctx.arc(sx, sy, 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── Sun ──
      const sunGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 26);
      sunGrad.addColorStop(0, '#fff7ed');
      sunGrad.addColorStop(0.4, '#fbbf24');
      sunGrad.addColorStop(1, '#f97316');
      ctx.shadowBlur = 50;
      ctx.shadowColor = '#fbbf24';
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // ── Orbit path ──
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // ── Advance angle ──
      angleRef.current += 0.005 * speed;

      // ── Planet ──
      const px = cx + Math.cos(angleRef.current) * orbitR;
      const py = cy + Math.sin(angleRef.current) * orbitR;

      ctx.shadowBlur = 24;
      ctx.shadowColor = p.color;

      const pGrad = ctx.createRadialGradient(px - 3, py - 3, 1, px, py, pSize);
      pGrad.addColorStop(0, 'rgba(255,255,255,0.9)');
      pGrad.addColorStop(0.3, p.color);
      pGrad.addColorStop(1, p.color + '55');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(px, py, pSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // ── Saturn rings ──
      if (p.id === 'saturn') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(0.45);
        ctx.scale(1, 0.28);
        ctx.strokeStyle = 'rgba(217,119,6,0.55)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 0, pSize + 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // ── Planet label ──
      ctx.font = `bold ${Math.max(11, pSize * 0.6)}px Inter, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.textAlign = 'center';
      ctx.fillText(p.emoji, px, py - pSize - 8);

      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, []); // Only run once — props updated via ref

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block', width: '100%', height: '100%' }}
      aria-label={`${planet.name} orbit simulation`}
    />
  );
}
