"use client";

import { useEffect, useRef } from "react";

/**
 * Hero media effect, rebuilt from the reference's Canvas 2D trace:
 *
 *  - c1: the photograph, drawn cover-fit into a canvas inset -120px.
 *  - c2: a 40px triangulated lattice stroked at `rgba(255,255,255,0.049)`,
 *        lineWidth 0.9, one batched path per frame, blend-mode screen.
 *  - c3: a single mono (`20px monospace`) label that lags the pointer and
 *        cycles every 250ms: RESONATE, ACTIVATE, CAPTIVATE, ORCHESTRATE, …
 *
 * The reference's canvases sit at inset -120px (a 1680×1140 buffer for a
 * 1440×900 hero); the lattice carries a slow warp and a pointer bulge, and
 * the glow, grain and label trail live on the third buffer.
 */
const WORDS = [
  "RESONATE",
  "ACTIVATE",
  "CAPTIVATE",
  "ORCHESTRATE",
  "PARTICIPATE",
  "COLLABORATE",
];

const CELL = 40; // reference spacing measured from the trace (36–40px after warp)
const LINE_ALPHA = 0.049; // rgba(255,255,255,0.049)
const LINE_WIDTH = 0.9;
const WORD_MS = 250; // label swap cadence in the trace
const LAG = 0.085; // pointer smoothing per frame at 60Hz
const GRID_DELAY_MS = 1400; // grid opacity 0 → 0.85, 1s, 1.4s delay
const SETTLE_MS = 200; // lattice jitter decay, measured in the trace
const IDLE_MS = 600; // the label keeps cycling this long after the pointer stops, then freezes

export function HeroCanvas() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<HTMLCanvasElement | null>(null);
  const fxRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const imageCanvas = imageRef.current;
    const gridCanvas = gridRef.current;
    const fxCanvas = fxRef.current;
    if (!wrap || !imageCanvas || !gridCanvas || !fxCanvas) return;

    const imageCtx = imageCanvas.getContext("2d");
    const gridCtx = gridCanvas.getContext("2d");
    const fxCtx = fxCanvas.getContext("2d");
    if (!imageCtx || !gridCtx || !fxCtx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;

    /* ---------- grain tile ---------- */
    const grainTile = document.createElement("canvas");
    grainTile.width = 128;
    grainTile.height = 128;
    const grainCtx = grainTile.getContext("2d");
    let grainPattern: CanvasPattern | null = null;
    let grainAt = -1e9;

    const paintGrain = () => {
      if (!grainCtx) return;
      const data = grainCtx.createImageData(128, 128);
      const px = data.data;
      for (let i = 0; i < px.length; i += 4) {
        const v = 90 + Math.random() * 76;
        px[i] = v;
        px[i + 1] = v;
        px[i + 2] = v;
        px[i + 3] = 255;
      }
      grainCtx.putImageData(data, 0, 0);
      grainPattern = fxCtx.createPattern(grainTile, "repeat");
    };
    paintGrain();

    /* ---------- photograph ---------- */
    const photo = new Image();
    photo.src = "/sites/spector/images/hero.jpg";
    let photoReady = false;
    photo.onload = () => {
      photoReady = true;
    };

    /* ---------- pointer ---------- */
    const target = { x: 0.5, y: 0.5 };
    const lagged = { x: 0.5, y: 0.5 };
    let pointerInside = false;
    let lastMoveAt = -1e9;
    let wordAt = 0;
    let wordIndex = 0;
    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      // A zero-sized rect (hidden or not yet laid out) would divide to
      // Infinity/NaN and poison every later frame's gradient and geometry.
      if (!rect.width || !rect.height) return;
      target.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      target.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      pointerInside = inside;
      const now = performance.now();
      // A new gesture restarts the label cycle; while the pointer rests the
      // label holds its last word (the reference freezes it fully spelled).
      if (now - lastMoveAt > IDLE_MS) wordAt = now;
      lastMoveAt = now;
    };
    const onPointerLeave = () => {
      pointerInside = false;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    /* ---------- sizing ---------- */
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const canvas of [imageCanvas, gridCanvas, fxCanvas]) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      grainPattern = fxCtx.createPattern(grainTile, "repeat");
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);

    /* ---------- lattice ---------- */
    const cols = () => Math.ceil(width / CELL) + 1;
    const rows = () => Math.ceil(height / CELL) + 1;

    // The settle starts when the grid actually appears, not on mount, so the
    // net is seen assembling as it fades in.
    const settleAt = performance.now() + GRID_DELAY_MS;

    const drawLattice = (rawTime: number, px: number, py: number) => {
      const c = cols();
      const r = rows();
      const colsN = c;
      const rowsN = r;
      const points: { x: number; y: number }[] = new Array(colsN * rowsN);
      const lensR = Math.min(width, height) * 0.34;
      const lensR2 = lensR * lensR;

      // The reference lattice is a uniform 40px grid: it enters as a jittered
      // mesh (~4px offsets) that settles onto exact 40px spacing in about a
      // second, then holds perfectly still. Deterministic offsets keep every
      // load identical.
      const settle = reduce ? 0 : Math.exp(-Math.max(0, rawTime - settleAt) / SETTLE_MS);
      const jitter = (i: number, j: number, k: number) => {
        const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
        return (s - Math.floor(s)) * 2 - 1;
      };

      for (let j = 0; j < rowsN; j += 1) {
        for (let i = 0; i < colsN; i += 1) {
          let x = i * CELL;
          let y = j * CELL;
          if (settle > 0.001) {
            x += jitter(i, j, 1) * 4 * settle;
            y += jitter(i, j, 2) * 4 * settle;
          }
          // pointer bulge — only while the cursor is over the hero, so the net
          // visibly parts around it and reads as a reaction
          const dx = x - px;
          const dy = y - py;
          const d2 = dx * dx + dy * dy;
          if (pointerInside && d2 < lensR2) {
            const falloff = Math.exp(-(d2 / lensR2) * 2.2);
            const push = falloff * 30;
            const swirl = falloff * 9;
            const len = Math.sqrt(d2) || 1;
            x += (dx / len) * push + (-dy / len) * swirl;
            y += (dy / len) * push + (dx / len) * swirl;
          }
          points[j * colsN + i] = { x, y };
        }
      }

      // Rows, columns and one diagonal per cell, as the trace's cell-by-cell
      // path draws them. The reference strokes every shared edge once per
      // adjacent cell, so the path is stroked twice here for the same
      // accumulation (~0.096 effective alpha) at a fraction of the ops.
      gridCtx.clearRect(0, 0, width, height);
      gridCtx.beginPath();
      for (let j = 0; j < rowsN; j += 1) {
        for (let i = 0; i < colsN; i += 1) {
          const p = points[j * colsN + i];
          if (i === 0) gridCtx.moveTo(p.x, p.y);
          else gridCtx.lineTo(p.x, p.y);
        }
      }
      for (let i = 0; i < colsN; i += 1) {
        for (let j = 0; j < rowsN; j += 1) {
          const p = points[j * colsN + i];
          if (j === 0) gridCtx.moveTo(p.x, p.y);
          else gridCtx.lineTo(p.x, p.y);
        }
      }
      gridCtx.strokeStyle = `rgba(255,255,255,${LINE_ALPHA})`;
      gridCtx.lineWidth = LINE_WIDTH;
      gridCtx.lineCap = "round";
      gridCtx.lineJoin = "round";
      gridCtx.stroke();
      gridCtx.stroke();

      // One diagonal per cell, stroked once — the reference's cell path draws
      // each shared edge from both neighbours but the diagonal only once.
      gridCtx.beginPath();
      for (let j = 0; j < rowsN - 1; j += 1) {
        for (let i = 0; i < colsN - 1; i += 1) {
          const a = points[j * colsN + i];
          const b = points[(j + 1) * colsN + i + 1];
          gridCtx.moveTo(a.x, a.y);
          gridCtx.lineTo(b.x, b.y);
        }
      }
      gridCtx.stroke();
    };

    /* ---------- frame ---------- */
    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (!width || !height) return;

      lagged.x += (target.x - lagged.x) * (reduce ? 1 : LAG);
      lagged.y += (target.y - lagged.y) * (reduce ? 1 : LAG);
      const px = Number.isFinite(lagged.x) ? lagged.x * width : width / 2;
      const py = Number.isFinite(lagged.y) ? lagged.y * height : height / 2;

      // 1. photograph — cover fit to the visible hero (the canvas itself is
      // inset -120px, so the hero is the middle width-240 × height-240 box),
      // with a slight pointer parallax
      imageCtx.clearRect(0, 0, width, height);
      if (photoReady && photo.naturalWidth) {
        const inset = 120;
        const heroW = Math.max(1, width - inset * 2);
        const heroH = Math.max(1, height - inset * 2);
        const scale = Math.max(heroW / photo.naturalWidth, heroH / photo.naturalHeight);
        const dw = photo.naturalWidth * scale;
        const dh = photo.naturalHeight * scale;
        const offX = inset + heroW / 2 - dw / 2 + (lagged.x - 0.5) * -26;
        const offY = inset + heroH / 2 - dh / 2 + (lagged.y - 0.5) * -18;
        imageCtx.imageSmoothingEnabled = true;
        imageCtx.imageSmoothingQuality = "medium";
        imageCtx.drawImage(photo, offX, offY, dw, dh);
      }

      // 2. lattice
      drawLattice(time, px, py);

      // 3. glow, grain, mono label
      fxCtx.clearRect(0, 0, width, height);

      const glowR = Math.max(width, height) * 0.24;
      const glow = fxCtx.createRadialGradient(px, py, 0, px, py, glowR);
      glow.addColorStop(0, "rgba(249,65,55,0.17)");
      glow.addColorStop(0.68, "rgba(249,65,55,0)");
      glow.addColorStop(1, "rgba(249,65,55,0)");
      fxCtx.globalCompositeOperation = "screen";
      fxCtx.fillStyle = glow;
      fxCtx.fillRect(0, 0, width, height);

      if (!reduce && time - grainAt > 66) {
        grainAt = time;
        paintGrain();
      }
      if (grainPattern) {
        fxCtx.globalCompositeOperation = "overlay";
        fxCtx.globalAlpha = 0.055;
        fxCtx.fillStyle = grainPattern;
        fxCtx.fillRect(0, 0, width, height);
        fxCtx.globalAlpha = 1;
      }

      fxCtx.globalCompositeOperation = "source-over";
      if (pointerInside) {
        // The reference only scrambles while the pointer is in motion; once it
        // rests for IDLE_MS the last word resolves and the label stops.
        const moving = time - lastMoveAt < IDLE_MS;
        let label = WORDS[wordIndex % WORDS.length];
        if (moving) {
          if (time - wordAt >= WORD_MS) {
            wordIndex += 1;
            wordAt = time;
          }
          const current = WORDS[wordIndex % WORDS.length];
          // letters resolve left to right over the first half of each cycle,
          // the rest flicker — the reference catches it mid-word while moving
          const reveal = ((time - wordAt) / WORD_MS) * 2;
          label = "";
          for (let i = 0; i < current.length; i += 1) {
            label +=
              i / current.length <= reveal
                ? current[i]
                : String.fromCharCode(65 + Math.floor(Math.random() * 26));
          }
        }
        fxCtx.font = "20px monospace";
        fxCtx.fillStyle = "rgb(255,255,255)";
        fxCtx.fillText(label, px + 12, py);
      }
    };
    raf = requestAnimationFrame(draw);

    // grid fades in after the hero copy, as on the reference
    const ready = window.setTimeout(() => {
      gridCanvas.classList.add("is-ready");
    }, GRID_DELAY_MS);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(ready);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="sp-hero-canvas-wrap" ref={wrapRef} aria-hidden="true">
      <canvas ref={imageRef} className="sp-hero-canvas sp-hero-canvas--image" />
      <canvas ref={gridRef} className="sp-hero-canvas sp-hero-canvas--grid" />
      <canvas ref={fxRef} className="sp-hero-canvas sp-hero-canvas--fx" />
    </div>
  );
}
