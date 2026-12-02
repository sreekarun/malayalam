import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, type PointerEvent } from 'react';

export interface TraceCanvasHandle {
  clear: () => void;
}

interface Props {
  text: string;
  fontFamily: string;
  penColor: string;
}

/** A canvas showing `text` as a dotted guide that children draw over with a finger, stylus or mouse. */
export const TraceCanvas = forwardRef<TraceCanvasHandle, Props>(function TraceCanvas({ text, fontFamily, penColor }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);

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
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#efe7d6';
    ctx.fillText(text, w / 2, h * 0.52);
    ctx.setLineDash([6, 8]);
    ctx.strokeStyle = '#b9a98a';
    ctx.strokeText(text, w / 2, h * 0.52);
    ctx.setLineDash([]);
  }, [text, fontFamily]);

  useImperativeHandle(ref, () => ({ clear: drawGuide }), [drawGuide]);

  useEffect(() => {
    let cancelled = false;
    document.fonts.load(`100px "${fontFamily}"`, text).catch(() => {}).then(() => !cancelled && drawGuide());
    window.addEventListener('resize', drawGuide);
    return () => {
      cancelled = true;
      window.removeEventListener('resize', drawGuide);
    };
  }, [drawGuide, fontFamily, text]);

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
          last.current = pos(e);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const ctx = canvasRef.current?.getContext('2d');
          if (!last.current || !ctx) return;
          const p = pos(e);
          ctx.strokeStyle = penColor;
          ctx.lineWidth = Math.max(10, e.currentTarget.clientWidth / 28);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(last.current.x, last.current.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          last.current = p;
        }}
        onPointerUp={() => (last.current = null)}
        onPointerCancel={() => (last.current = null)}
      />
    </div>
  );
});
