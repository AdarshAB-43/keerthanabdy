import React, { useEffect, useRef } from 'react';

interface TrailParticle {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

const CursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailParticlesRef = useRef<TrailParticle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Add new trail particle
      if (Math.random() < 0.3) {
        trailParticlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          life: 30,
          maxLife: 30
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = '#FFB6C1';
      ctx.translate(x, y);
      ctx.scale(size, size);
      
      ctx.beginPath();
      ctx.arc(-2, -1, 2, 0, Math.PI * 2);
      ctx.arc(2, -1, 2, 0, Math.PI * 2);
      ctx.moveTo(0, 2);
      ctx.lineTo(-4, -2);
      ctx.lineTo(4, -2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      trailParticlesRef.current = trailParticlesRef.current.filter(particle => {
        particle.life--;
        const opacity = particle.life / particle.maxLife;
        const size = (particle.life / particle.maxLife) * 0.3 + 0.1;
        
        drawHeart(ctx, particle.x, particle.y, size, opacity);
        
        return particle.life > 0;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ background: 'transparent' }}
    />
  );
};

export default CursorTrail;