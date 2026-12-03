import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, type PointerEvent } from 'react';
import { scoreTrace, type TraceResult } from '../lib/trace';

export interface TraceCanvasHandle {
  clear: () => void;
  /** Compare the drawing with the letter, highlight what was missed, and return the result. */
  check: () => TraceResult | null;
}

interface Props {
  text: string;
  fontFamily: string;
  penColor: string;
  /** Called when the child starts a new stroke */
  onDraw?: () => void;
  /** Called when the canvas wiped itself because its size changed */
  onReset?: () => void;
}

type Point = { x: number; y: number };

/** Scoring grid width in cells; enough detail for letter shapes and fast on any phone. */
const GRID = 160;
const MISSED = [242, 140, 40, 170]; // orange, partly see-through

/** Where the guide letter sits, in CSS pixels. */
interface Layout { w: number; h: number; font: string; x: number; y: number; pen: number }

/** A canvas showing `text` as a dotted guide that children draw over with a finger, stylus or mouse. */
export const TraceCanvas = forwardRef<TraceCanvasHandle, Props>(function TraceCanvas({ text, fontFamily, penColor, onDraw, onReset }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const last = useRef<Point | null>(null);
  const strokes = useRef<Point[][]>([]);
  const layout = useRef<Layout | null>(null);

  const drawGuide = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { width: w, height: h } = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    strokes.current = [];

    // writing lines
    ctx.strokeStyle = '#e7dcc4';
    ctx.lineWidth = 2;
    for (const y of [0.28, 0.72]) {
      ctx.beginPath();
      ctx.moveTo(10, h * y);
      ctx.lineTo(w - 10, h * y);
      ctx.stroke();
    }

    // letter guide, shrunk to fit long words
    let size = h * 0.62;
    ctx.font = `${size}px "${fontFamily}", sans-serif`;
    const tw = ctx.measureText(text).width;
    if (tw > w * 0.86) {
      size *= (w * 0.86) / tw;
      ctx.font = `${size}px "${fontFamily}", sans-serif`;
    }
    layout.current = { w, h, font: ctx.font, x: w / 2, y: h * 0.52, pen: Math.max(10, w / 28) };
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#efe7d6';
    ctx.fillText(text, w / 2, h * 0.52);
    ctx.setLineDash([6, 8]);
    ctx.strokeStyle = '#b9a98a';
    ctx.strokeText(text, w / 2, h * 0.52);
    ctx.setLineDash([]);
  }, [text, fontFamily]);

  const check = useCallback((): TraceResult | null => {
    const L = layout.current;
    const ctx = canvasRef.current?.getContext('2d');
    if (!L || !ctx) return null;
    const s = GRID / L.w;
    const gw = GRID;
    const gh = Math.max(1, Math.round(L.h * s));

    // Draw something on a small grid and read back which cells are filled.
    const mask = (paint: (g: CanvasRenderingContext2D) => void) => {
      const c = document.createElement('canvas');
      c.width = gw;
      c.height = gh;
      const g = c.getContext('2d')!;
      g.setTransform(s, 0, 0, s, 0, 0);
      g.fillStyle = g.strokeStyle = '#000';
      g.lineCap = g.lineJoin = 'round';
      paint(g);
      const px = g.getImageData(0, 0, gw, gh).data;
      const out = new Uint8Array(gw * gh);
      for (let i = 0; i < out.length; i++) out[i] = px[i * 4 + 3] > 110 ? 1 : 0;
      return out;
    };
    const glyph = (g: CanvasRenderingContext2D, widen: number) => {
      g.font = L.font;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, L.x, L.y);
      if (widen) {
        g.lineWidth = widen;
        g.strokeText(text, L.x, L.y);
      }
    };

    const letter = mask((g) => glyph(g, 0));
    // Ink up to about 0.6 of a pen width outside the letter still counts as on it.
    const near = mask((g) => glyph(g, L.pen * 1.2));
    const ink = mask((g) => {
      g.lineWidth = L.pen;
      for (const st of strokes.current) {
        g.beginPath();
        g.moveTo(st[0].x, st[0].y);
        for (const p of st.length > 1 ? st.slice(1) : [{ x: st[0].x + 0.1, y: st[0].y }]) g.lineTo(p.x, p.y);
        g.stroke();
      }
    });
    const result = scoreTrace(letter, near, ink);

    // Paint the missed parts of the letter in orange so the child sees what's left.
    // When the ink missed the letter entirely, the whole letter lights up as the target.
    if (result.stars < 3 && result.miss !== 'blank') {
      const c = document.createElement('canvas');
      c.width = gw;
      c.height = gh;
      const g = c.getContext('2d')!;
      const img = g.createImageData(gw, gh);
      result.missed.forEach((m, i) => m && img.data.set(MISSED, i * 4));
      g.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(c, 0, 0, L.w, L.h);
    }
    return result;
  }, [text]);

  useImperativeHandle(ref, () => ({ clear: drawGuide, check }), [drawGuide, check]);

  useEffect(() => {
    let cancelled = false;
    document.fonts.load(`100px "${fontFamily}"`, text).catch(() => {}).then(() => !cancelled && drawGuide());
    // Phones fire resize when the address bar slides away; only redraw (which wipes the ink)
    // when the canvas really changed width.
    const onResize = () => {
      const w = canvasRef.current?.getBoundingClientRect().width;
      if (w && Math.abs(w - (layout.current?.w ?? 0)) > 1) {
        drawGuide();
        onReset?.();
      }
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, [drawGuide, fontFamily, text, onReset]);

  const pos = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div className="canvas-box">
      <canvas
        ref={canvasRef}
        className="trace-pad"
        aria-label={`Tracing area for ${text}`}
        onPointerDown={(e) => {
          const p = pos(e);
          last.current = p;
          strokes.current.push([p]);
          e.currentTarget.setPointerCapture(e.pointerId);
          onDraw?.();
        }}
        onPointerMove={(e) => {
          const ctx = canvasRef.current?.getContext('2d');
          if (!last.current || !ctx) return;
          const p = pos(e);
          ctx.strokeStyle = penColor;
          ctx.lineWidth = layout.current?.pen ?? 10;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(last.current.x, last.current.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          strokes.current.at(-1)?.push(p);
          last.current = p;
        }}
        onPointerUp={() => (last.current = null)}
        onPointerCancel={() => (last.current = null)}
      />
    </div>
  );
});
