"use client";

import { useEffect, useRef, useState } from "react";
import { Box, BoxSelect, Grid3X3, Hand, RotateCcw, ScanLine } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { studio } from "@/lib/studio";
import { createVaseRenderer } from "@/lib/vaseRenderer";

const views = [ScanLine, Box, Grid3X3, BoxSelect];
const initial = { yaw: -.32, pitch: .225 };

export function VasePreview() {
  const { lang } = useLanguage();
  const t = studio[lang];
  const canvas = useRef<HTMLCanvasElement>(null);
  const angles = useRef(initial);
  const draw = useRef(() => {});
  const drag = useRef<{ id: number; x: number; y: number }>();
  const mode = useRef(0);
  const [selected, setSelected] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = canvas.current!;
    const abort = new AbortController();
    let frame = 0;
    let renderer: ReturnType<typeof createVaseRenderer> | undefined;
    function invalidate() {
      if (frame || !renderer) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const { yaw, pitch } = angles.current;
        renderer?.render(yaw, pitch, mode.current);
      });
    }
    draw.current = invalidate;
    const observer = new ResizeObserver(invalidate);
    observer.observe(node);
    function lost(e: Event) {
      e.preventDefault();
      renderer = undefined;
      setReady(false);
    }
    async function initialize() {
      try {
        const response = await fetch("/models/vase.bin", { signal: abort.signal });
        if (!response.ok) return;
        const data = await response.arrayBuffer();
        if (abort.signal.aborted) return;
        renderer = createVaseRenderer(node, data);
        renderer.render(angles.current.yaw, angles.current.pitch, mode.current);
        setReady(true);
      } catch {
        // Keep the locally rendered poster when the GPU or model is unavailable.
        if (!abort.signal.aborted) setReady(false);
      }
    }
    node.addEventListener("webglcontextlost", lost);
    node.addEventListener("webglcontextrestored", initialize);
    initialize();
    return () => {
      node.removeEventListener("webglcontextlost", lost);
      node.removeEventListener("webglcontextrestored", initialize);
      abort.abort();
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer?.dispose();
    };
  }, []);

  function reset() {
    angles.current = initial;
    draw.current();
  }
  function rotate(x: number, y: number) {
    angles.current = {
      yaw: angles.current.yaw + x,
      pitch: Math.max(-1.3, Math.min(1.3, angles.current.pitch + y)),
    };
    draw.current();
  }

  return (
    <div className="studio" aria-label={t.tools} role="group">
      <div className="studio-heading">
        <span><Box size={17} aria-hidden />{t.sample}</span>
        {ready && <button type="button" aria-label={t.reset} title={t.reset} onClick={reset}><RotateCcw size={17} /></button>}
      </div>
      <div className="studio-viewport">
        <div className="studio-orbit" aria-hidden />
        {!ready && <div role="img" aria-label={t.image} className="studio-poster" />}
        <canvas
          ref={canvas}
          aria-label={t.keys}
          aria-hidden={!ready}
          tabIndex={ready ? 0 : -1}
          style={{ visibility: ready ? "visible" : "hidden" }}
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
          }}
          onPointerMove={e => {
            const prev = drag.current;
            if (prev?.id !== e.pointerId) return;
            rotate((e.clientX - prev.x) * .012, (e.clientY - prev.y) * .01);
            prev.x = e.clientX;
            prev.y = e.clientY;
          }}
          onLostPointerCapture={() => { drag.current = undefined; }}
          onKeyDown={e => {
            if (e.key === "Home") reset();
            else if (e.key === "ArrowLeft") rotate(-.2, 0);
            else if (e.key === "ArrowRight") rotate(.2, 0);
            else if (e.key === "ArrowDown") rotate(0, .15);
            else if (e.key === "ArrowUp") rotate(0, -.15);
            else return;
            e.preventDefault();
          }}
        />
      </div>
      <div className="studio-hint">{ready && <Hand size={15} aria-hidden />}{ready ? t.touch : t.fallback}</div>
      {ready && <div role="group" className="studio-toolbar" aria-label={t.tools}>
        {views.map((Icon, i) => (
          <button key={i} type="button" aria-pressed={i === selected}
            onClick={() => { mode.current = i; setSelected(i); draw.current(); }}>
            <Icon size={16} aria-hidden />{t.modes[i]}
          </button>
        ))}
      </div>}
    </div>
  );
}
