import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUp } from "lucide-react";

type HalftoneWordmarkFooterProps = {
  /** the word printed in halftone dots along the bottom edge. */
  wordmark?: string;
  /** studio line and link columns shown above the wordmark. */
  children?: ReactNode;
};

type Dot = {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

type Ring = { x: number; y: number; radius: number; strength: number };
type Rgb = [number, number, number];

const POINTER_REACH = 120;
const SPRING = 0.07;
const DAMPING = 0.84;

function tokenAsRgb(context: CanvasRenderingContext2D, tokenName: string, fallback: Rgb): Rgb {
  const value = getComputedStyle(document.documentElement).getPropertyValue(tokenName).trim();
  if (!value) return fallback;
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  if (red === undefined || green === undefined || blue === undefined) return fallback;
  return [red, green, blue];
}

export default function HalftoneWordmarkFooter({
  wordmark = "agentry",
  children,
}: HalftoneWordmarkFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!footer || !canvas || !context) return;

    const probe = document.createElement("canvas");
    probe.width = 1;
    probe.height = 1;
    const probeContext = probe.getContext("2d", { willReadFrequently: true });
    if (!probeContext) return;
    const restColor = tokenAsRgb(probeContext, "--foreground", [205, 214, 244]);
    const warmColor = tokenAsRgb(probeContext, "--amber", [250, 179, 135]);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // the wordmark is set in the same pixel display face as the page headings.
    const fontFamily = getComputedStyle(canvas).fontFamily || "monospace";
    const pointer = { x: 0, y: 0, active: false };
    let dots: Dot[] = [];
    let rings: Ring[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let disposed = false;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      // resting dots share one path; displaced dots are tinted one by one.
      context.fillStyle = `rgb(${restColor.join(",")})`;
      context.beginPath();
      const moved: Dot[] = [];
      for (const dot of dots) {
        if (Math.abs(dot.x - dot.homeX) + Math.abs(dot.y - dot.homeY) > 0.6) {
          moved.push(dot);
          continue;
        }
        context.moveTo(dot.x + dot.radius, dot.y);
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      }
      context.fill();
      for (const dot of moved) {
        const heat = Math.min(1, Math.hypot(dot.x - dot.homeX, dot.y - dot.homeY) / 26);
        const mix = (index: 0 | 1 | 2) =>
          Math.round(restColor[index] + (warmColor[index] - restColor[index]) * heat);
        context.fillStyle = `rgb(${mix(0)},${mix(1)},${mix(2)})`;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius * (1 + heat * 0.25), 0, Math.PI * 2);
        context.fill();
      }
    };

    const step = () => {
      frame = 0;
      let moving = false;
      for (const ring of rings) {
        ring.radius += 14;
        ring.strength *= 0.955;
      }
      rings = rings.filter((ring) => ring.strength > 0.04);

      for (const dot of dots) {
        if (pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < POINTER_REACH && distance > 0.01) {
            const push = (1 - distance / POINTER_REACH) ** 2 * 5.5;
            dot.vx += (dx / distance) * push;
            dot.vy += (dy / distance) * push;
          }
        }
        for (const ring of rings) {
          const dx = dot.x - ring.x;
          const dy = dot.y - ring.y;
          const distance = Math.hypot(dx, dy);
          const offset = Math.abs(distance - ring.radius);
          if (offset < 34 && distance > 0.01) {
            const push = (1 - offset / 34) * ring.strength * 4.2;
            dot.vx += (dx / distance) * push;
            dot.vy += (dy / distance) * push;
          }
        }
        dot.vx = (dot.vx + (dot.homeX - dot.x) * SPRING) * DAMPING;
        dot.vy = (dot.vy + (dot.homeY - dot.y) * SPRING) * DAMPING;
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (Math.abs(dot.vx) + Math.abs(dot.vy) > 0.02) moving = true;
      }
      draw();
      // the loop sleeps once every dot has settled, and wakes on the next pointer event.
      if (moving || rings.length > 0) wake();
    };

    const wake = () => {
      if (reducedMotion || disposed || frame) return;
      frame = requestAnimationFrame(step);
    };

    const build = () => {
      if (disposed) return;
      width = canvas.parentElement?.clientWidth ?? 0;
      if (width === 0) return;
      const gap = width < 640 ? 4 : width < 1100 ? 6 : 7;
      const font = (size: number) => `400 ${size}px ${fontFamily}`;

      context.font = font(100);
      const measured = context.measureText(wordmark);
      const fontSize = (100 * width * 0.97) / Math.max(1, measured.width);
      const ascent = (measured.actualBoundingBoxAscent / 100) * fontSize;
      // the baseline sits just above the bottom edge, so the edge crops the descenders.
      const baseline = Math.ceil(ascent + gap * 2);
      height = Math.ceil(baseline + fontSize * 0.1);

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      // drawing the word at one pixel per cell lets antialiasing report each cell's coverage.
      const columns = Math.ceil(width / gap);
      const rows = Math.ceil(height / gap);
      const mask = document.createElement("canvas");
      mask.width = columns;
      mask.height = rows;
      const maskContext = mask.getContext("2d", { willReadFrequently: true });
      if (!maskContext) return;
      maskContext.scale(1 / gap, 1 / gap);
      maskContext.font = font(fontSize);
      maskContext.textAlign = "center";
      maskContext.textBaseline = "alphabetic";
      maskContext.fillStyle = "#000";
      maskContext.fillText(wordmark, width / 2, baseline);
      const coverage = maskContext.getImageData(0, 0, columns, rows).data;

      dots = [];
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const alpha = (coverage[(row * columns + column) * 4 + 3] ?? 0) / 255;
          if (alpha < 0.12) continue;
          const homeX = column * gap + gap / 2;
          const homeY = row * gap + gap / 2;
          dots.push({ homeX, homeY, x: homeX, y: homeY, vx: 0, vy: 0, radius: Math.sqrt(alpha) * gap * 0.46 });
        }
      }
      draw();
    };

    const local = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const onMove = (event: PointerEvent) => {
      const point = local(event);
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.active = true;
      wake();
    };
    const onLeave = () => {
      pointer.active = false;
      wake();
    };
    const onDown = (event: PointerEvent) => {
      const point = local(event);
      rings.push({ x: point.x, y: point.y, radius: 0, strength: 1 });
      wake();
    };

    footer.addEventListener("pointermove", onMove);
    footer.addEventListener("pointerleave", onLeave);
    footer.addEventListener("pointerdown", onDown);
    const resizeObserver = new ResizeObserver(build);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);
    // the word is measured again once the web font arrives, since its widths differ from the fallback's.
    void document.fonts.load(`400 100px ${fontFamily}`, wordmark).then(build, build);
    build();

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      footer.removeEventListener("pointermove", onMove);
      footer.removeEventListener("pointerleave", onLeave);
      footer.removeEventListener("pointerdown", onDown);
    };
  }, [wordmark]);

  return (
    <footer ref={footerRef} className="site-footer halftone-footer">
      <div className="halftone-footer-grain" aria-hidden="true" />
      <div className="halftone-footer-content">{children}</div>
      <div className="container halftone-footer-top">
        <button
          type="button"
          className="halftone-footer-back"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          back to top
          <ArrowUp aria-hidden="true" />
        </button>
      </div>
      <div className="halftone-footer-wordmark" role="img" aria-label={wordmark}>
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
    </footer>
  );
}
