"use client";

import { useEffect, useRef } from "react";

export default function HeroWavesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    let width = parent?.offsetWidth || window.innerWidth;
    let height = parent?.offsetHeight || 650;

    const resize = () => {
      if (!canvas) return;
      width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.parentElement?.offsetHeight || 650;
      canvas.width = width;
      canvas.height = height;
    };

    resize();

    let phase = Math.random() * Math.PI * 2;
    const amplitude = 50;
    const frequency = 0.0018;
    const offset = 160;

    const pos = { x: width / 2, y: Math.min(300, height / 2) };
    const trails = 36;
    const size = 40;
    const frictionBase = 0.5;
    const dampening = 0.025;
    const tension = 0.99;

    interface WaveNode {
      x: number;
      y: number;
      vx: number;
      vy: number;
    }

    interface WaveLine {
      spring: number;
      friction: number;
      nodes: WaveNode[];
    }

    const lines: WaveLine[] = [];
    for (let i = 0; i < trails; i++) {
      const nodes: WaveNode[] = [];
      for (let n = 0; n < size; n++) {
        nodes.push({ x: pos.x, y: pos.y, vx: 0, vy: 0 });
      }
      lines.push({
        spring: 0.45 + (i / trails) * 0.025 + (0.1 * Math.random() - 0.05),
        friction: frictionBase + (0.01 * Math.random() - 0.005),
        nodes,
      });
    }

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      if ("touches" in e && e.touches.length > 0) {
        pos.x = e.touches[0].clientX - rect.left;
        pos.y = e.touches[0].clientY - rect.top;
      } else if ("clientX" in e) {
        pos.x = e.clientX - rect.left;
        pos.y = e.clientY - rect.top;
      }
    };

    window.addEventListener("resize", resize);
    const heroSection = canvas.closest("section");
    heroSection?.addEventListener("mousemove", onPointerMove, { passive: true });
    heroSection?.addEventListener("touchmove", onPointerMove, { passive: true });

    let isVisible = true;
    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting && !document.hidden;
          });
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let rafId = 0;
    const render = () => {
      if (isVisible) {
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        phase += frequency;
        const hue = Math.round(offset + Math.sin(phase) * amplitude);
        ctx.strokeStyle = `hsla(${hue}, 85%, 36%, 0.06)`;
        ctx.lineWidth = 1.8;

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          let spring = line.spring;
          const first = line.nodes[0];
          first.vx += (pos.x - first.x) * spring;
          first.vy += (pos.y - first.y) * spring;

          for (let j = 0; j < line.nodes.length; j++) {
            const node = line.nodes[j];
            if (j > 0) {
              const prev = line.nodes[j - 1];
              node.vx += (prev.x - node.x) * spring;
              node.vy += (prev.y - node.y) * spring;
              node.vx += prev.vx * dampening;
              node.vy += prev.vy * dampening;
            }
            node.vx *= line.friction;
            node.vy *= line.friction;
            node.x += node.vx;
            node.y += node.vy;
            spring *= tension;
          }

          ctx.beginPath();
          ctx.moveTo(line.nodes[0].x, line.nodes[0].y);
          const end = line.nodes.length - 2;
          let k = 1;
          for (; k < end; k++) {
            const curr = line.nodes[k];
            const next = line.nodes[k + 1];
            ctx.quadraticCurveTo(
              curr.x,
              curr.y,
              0.5 * (curr.x + next.x),
              0.5 * (curr.y + next.y)
            );
          }
          const lastCtrl = line.nodes[k];
          const lastEnd = line.nodes[k + 1];
          ctx.quadraticCurveTo(lastCtrl.x, lastCtrl.y, lastEnd.x, lastEnd.y);
          ctx.stroke();
          ctx.closePath();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      heroSection?.removeEventListener("mousemove", onPointerMove);
      heroSection?.removeEventListener("touchmove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}
