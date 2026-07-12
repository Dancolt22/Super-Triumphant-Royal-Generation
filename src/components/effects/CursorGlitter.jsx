import React, { useEffect, useRef } from 'react';

const GOLD_SHADES = [
  '#FFD700', // Classic Gold
  '#FFDF00', // Vibrant Gold
  '#D4AF37', // Metallic Gold
  '#CFB53B', // Darker Gold
  '#FFE875', // Light Gold
  '#B22222'  // Church Red (adds beautiful fiery sparks!)
];

export default function CursorGlitter() {
  const canvasRef = useRef(null);
  
  // Track cursor and lerped position
  const mouseRef = useRef({ x: 0, y: 0 });
  const ringRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef([]);
  const ripplesRef = useRef([]);
  const lastEmitRef = useRef(0);

  useEffect(() => {
    // Disable if user prefers reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle resizing
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse Move
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      const now = Date.now();
      // Throttle particle emission slightly for clean density
      if (now - lastEmitRef.current > 15) {
        createParticles(e.clientX, e.clientY);
        lastEmitRef.current = now;
      }
    };

    // Click Ripple
    const handleMouseDown = (e) => {
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 2,
        maxRadius: 36,
        alpha: 1.0,
        decay: 0.04
      });

      // Emit extra particles on click
      for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        particlesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          size: Math.random() * 4 + 2,
          color: GOLD_SHADES[Math.floor(Math.random() * GOLD_SHADES.length)],
          life: 1.0,
          decay: Math.random() * 0.02 + 0.015,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.1
        });
      }
    };

    const createParticles = (x, y) => {
      // 1 to 2 particles per mousemove frame
      const count = Math.random() > 0.5 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.2,
          vy: -Math.random() * 0.8 - 0.4, // Upward drift
          size: Math.random() * 3 + 1.5,
          color: GOLD_SHADES[Math.floor(Math.random() * GOLD_SHADES.length)],
          life: 1.0,
          decay: Math.random() * 0.02 + 0.01,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.08
        });
      }
    };

    // Animation Loop
    let animId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Lerp follower ring
      const mouse = mouseRef.current;
      const ring = ringRef.current;
      
      // Interpolate towards mouse position
      ring.x += (mouse.x - ring.x) * 0.14;
      ring.y += (mouse.y - ring.y) * 0.14;

      // Draw Follower Ring (magnetic aura)
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, 14, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw Inner dot ring
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212, 175, 55, 0.8)';
      ctx.fill();

      // Draw Glow under the ring
      const glowGrad = ctx.createRadialGradient(ring.x, ring.y, 1, ring.x, ring.y, 24);
      glowGrad.addColorStop(0, 'rgba(212, 175, 55, 0.15)');
      glowGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, 24, 0, Math.PI * 2);
      ctx.fillStyle = glowGrad;
      ctx.fill();

      // 2. Draw & Update Click Ripples
      const activeRipples = [];
      for (let i = 0; i < ripplesRef.current.length; i++) {
        const r = ripplesRef.current[i];
        r.radius += (r.maxRadius - r.radius) * 0.12;
        r.alpha -= r.decay;

        if (r.alpha > 0) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(212, 175, 55, ${r.alpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Double ripple effect
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.65, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(178, 34, 34, ${r.alpha * 0.5})`;
          ctx.lineWidth = 1.0;
          ctx.stroke();

          activeRipples.push(r);
        }
      }
      ripplesRef.current = activeRipples;

      // 3. Draw & Update Particles (Stardust trail)
      const activeParticles = [];
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        p.life -= p.decay;

        if (p.life > 0) {
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.spin;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.life;
          
          // Draw diamond/star shape for stardust look
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.6, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.6, 0);
          ctx.closePath();
          
          ctx.fillStyle = p.color;
          // Add subtle outer glow on screen blend mode
          ctx.shadowBlur = 4;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.restore();

          activeParticles.push(p);
        }
      }
      particlesRef.current = activeParticles;

      animId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        pointerEvents: 'none', 
        zIndex: 99999 
      }} 
    />
  );
}
