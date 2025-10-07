import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  type: 'star' | 'heart' | 'butterfly';
  size: number;
  opacity: number;
}

const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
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

    // Initialize particles
    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < 45; i++) {
        particlesRef.current.push(createParticle());
      }
    };

    const createParticle = (): Particle => {
      const types: ('star' | 'heart' | 'butterfly')[] = ['star', 'heart', 'butterfly'];
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: Math.random() * 100 + 100,
        type: types[Math.floor(Math.random() * types.length)],
        size: Math.random() * 3 + 2,
        opacity: Math.random() * 0.6 + 0.2
      };
    };

    const drawParticle = (particle: Particle) => {
      ctx.save();
      ctx.globalAlpha = particle.opacity;
      ctx.fillStyle = '#FFD6E7';
      ctx.translate(particle.x, particle.y);

      switch (particle.type) {
        case 'star':
          drawStar(ctx, particle.size);
          break;
        case 'heart':
          drawHeart(ctx, particle.size);
          break;
        case 'butterfly':
          drawButterfly(ctx, particle.size);
          break;
      }
      ctx.restore();
    };

    const drawStar = (ctx: CanvasRenderingContext2D, size: number) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 144 * Math.PI) / 180;
        const x = size * Math.cos(angle);
        const y = size * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    };

    const drawHeart = (ctx: CanvasRenderingContext2D, size: number) => {
      ctx.beginPath();
      ctx.arc(-size/2, -size/3, size/2, 0, Math.PI * 2);
      ctx.arc(size/2, -size/3, size/2, 0, Math.PI * 2);
      ctx.moveTo(0, size/2);
      ctx.lineTo(-size, -size/4);
      ctx.lineTo(size, -size/4);
      ctx.closePath();
      ctx.fill();
    };

    const drawButterfly = (ctx: CanvasRenderingContext2D, size: number) => {
      ctx.beginPath();
      ctx.ellipse(-size/2, -size/4, size/2, size/3, 0, 0, Math.PI * 2);
      ctx.ellipse(size/2, -size/4, size/2, size/3, 0, 0, Math.PI * 2);
      ctx.ellipse(-size/3, size/4, size/3, size/4, 0, 0, Math.PI * 2);
      ctx.ellipse(size/3, size/4, size/3, size/4, 0, 0, Math.PI * 2);
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;

        // Wrap around screen
        if (particle.x < -10) particle.x = canvas.width + 10;
        if (particle.x > canvas.width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = canvas.height + 10;
        if (particle.y > canvas.height + 10) particle.y = -10;

        // Fade effect
        particle.opacity = Math.sin((particle.life / 100) * Math.PI) * 0.6 + 0.2;

        if (particle.life <= 0) {
          particlesRef.current[index] = createParticle();
        }

        drawParticle(particle);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    initParticles();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default ParticleBackground;