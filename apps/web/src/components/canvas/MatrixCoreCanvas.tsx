import React, { useEffect, useRef } from 'react';

export const MatrixCoreCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Mouse tracking for subtle ±1-2 degree pointer parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left - width / 2) * 0.0005;
      targetMouseY = (e.clientY - rect.top - height / 2) * 0.0005;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 3D Cube Vertices for Machined Industrial Block
    const cubeSize = Math.min(width, height) * 0.18;
    const vertices: Array<[number, number, number]> = [
      [-cubeSize, -cubeSize, -cubeSize],
      [cubeSize, -cubeSize, -cubeSize],
      [cubeSize, cubeSize, -cubeSize],
      [-cubeSize, cubeSize, -cubeSize],
      [-cubeSize, -cubeSize, cubeSize],
      [cubeSize, -cubeSize, cubeSize],
      [cubeSize, cubeSize, cubeSize],
      [-cubeSize, cubeSize, cubeSize],
    ];

    const edges: Array<[number, number]> = [
      [0, 1], [1, 2], [2, 3], [3, 0], // Back face
      [4, 5], [5, 6], [6, 7], [7, 4], // Front face
      [0, 4], [1, 5], [2, 6], [3, 7], // Connecting edges
    ];

    let rotX = 0.35;
    let rotY = 0.45;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse easing for restrained tilt
      mouseX += (targetMouseX - mouseX) * 0.03;
      mouseY += (targetMouseY - mouseY) * 0.03;

      const currentRotX = rotX + mouseY;
      const currentRotY = rotY + mouseX;

      const centerX = width * 0.75; // Offset to right for asymmetric hero composition
      const centerY = height * 0.45;

      // Project and draw 3D cube edges
      const projectedPoints: Array<{ x: number; y: number }> = [];

      vertices.forEach(([vx, vy, vz]) => {
        // Rotate Y
        const x1 = vx * Math.cos(currentRotY) + vz * Math.sin(currentRotY);
        const z1 = -vx * Math.sin(currentRotY) + vz * Math.cos(currentRotY);

        // Rotate X
        const y2 = vy * Math.cos(currentRotX) - z1 * Math.sin(currentRotX);
        const z2 = vy * Math.sin(currentRotX) + z1 * Math.cos(currentRotX);

        // Perspective projection
        const fov = 400;
        const scale = fov / (fov + z2 + 300);
        const px = centerX + x1 * scale;
        const py = centerY + y2 * scale;

        projectedPoints.push({ x: px, y: py });
      });

      // Draw thin architectural rules
      ctx.beginPath();
      edges.forEach(([i, j]) => {
        const p1 = projectedPoints[i];
        const p2 = projectedPoints[j];
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
      });
      ctx.strokeStyle = '#11110F';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw Signal Orange industrial accent vertex nodes
      projectedPoints.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx % 2 === 0 ? 3.5 : 2, 0, Math.PI * 2);
        ctx.fillStyle = idx === 5 || idx === 6 ? '#FF4D00' : '#11110F';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40 hidden md:block"
    />
  );
};
