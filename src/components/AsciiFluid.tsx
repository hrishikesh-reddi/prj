import React, { useEffect, useRef } from 'react';

interface AsciiFluidProps {
  className?: string;
}

const AsciiFluid: React.FC<AsciiFluidProps> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 18;
    const charWidth = fontSize * 0.6;
    const chars = " .:-=+*#%@";
    let time = 0;
    let animationId: number;
    let lastFrameTime = 0;
    const targetFPS = 15;
    const frameInterval = 1000 / targetFPS;

    const resize = () => {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    const render = (timestamp: number) => {
      animationId = requestAnimationFrame(render);
      const elapsed = timestamp - lastFrameTime;
      if (elapsed < frameInterval) return;
      lastFrameTime = timestamp - (elapsed % frameInterval);

      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      const columns = Math.ceil(w / charWidth);
      const rows = Math.ceil(h / fontSize);

      ctx.clearRect(0, 0, w, h);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const normalizedX = x / columns;
          const normalizedY = y / rows;

          const v1 = Math.sin(normalizedX * 10 + time);
          const v2 = Math.sin(normalizedY * 10 + time * 0.5);
          const v3 = Math.sin((normalizedX + normalizedY) * 5 + time * 1.5);

          const value = (v1 + v2 + v3) / 3;
          const index = Math.floor(((value + 1) / 2) * (chars.length - 1));
          const char = chars[Math.max(0, Math.min(chars.length - 1, index))];

          if (char !== ' ') {
            const alpha = (value + 1) / 2;
            ctx.fillStyle = Math.random() > 0.95
              ? `rgba(255, 255, 255, ${alpha})`
              : `rgba(0, 255, 65, ${alpha})`;
            ctx.fillText(char, x * charWidth, y * fontSize);
          }
        }
      }

      time += 0.03;
    };

    animationId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className={`w-full h-full ${className}`}>
      <canvas ref={canvasRef} className="block" />
    </div>
  );
};

export default AsciiFluid;
