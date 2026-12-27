"use client";

import { useEffect, useRef } from "react";

const RAMP = ".:-=+*#%@";
const FRAME_MS = 1000 / 30;
/** How far the cursor reaches, and how far it throws characters (CSS px). */
const REACH = 110;
const THROW = 28;
/** Share of the scatter left after each frame. */
const SETTLE = 0.9;

type Cell = {
  x: number;
  y: number;
  /** How much of this cell the letter covers, 0 to 1. */
  cover: number;
  /** Fixed random direction, so the scatter looks loose but never flickers. */
  angle: number;
  energy: number;
  pushX: number;
  pushY: number;
};

/** Draws large text out of small monospace characters. */
export function AsciiName({ lines }: { lines: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const text = lines.join("\n");

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, active: false };
    let cells: Cell[] = [];
    let width = 0;
    let height = 0;
    let glyph = 12;
    let ink = "";
    let accent = "";
    let mono = "";
    let visible = true;
    let frame = 0;
    let last = 0;
    let stopped = false;

    const readColors = () => {
      const style = getComputedStyle(canvas);
      ink = style.getPropertyValue("--ink");
      accent = style.getPropertyValue("--accent");
      mono = style.fontFamily;
    };

    const build = () => {
      const box = canvas.getBoundingClientRect();
      if (!box.width) return;
      width = box.width;
      height = box.height;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      glyph = width < 640 ? 5 : Math.min(11, width / 125);
      context.font = `500 ${glyph}px ${mono}`;
      const stepX = context.measureText("M").width * 1.02;
      const stepY = glyph * 0.98;
      const columns = Math.floor(width / stepX);
      const rows = Math.floor(height / stepY);

      // Draw the text once, off screen, and measure how much ink each cell has.
      const detail = 4;
      const mask = document.createElement("canvas");
      mask.width = columns * detail;
      mask.height = rows * detail;
      const pen = mask.getContext("2d", { willReadFrequently: true });
      if (!pen) return;
      const names = text.split("\n");
      const sans = getComputedStyle(document.body).fontFamily;
      const margin = (width < 640 ? 16 : 24) / stepX;
      pen.scale(detail / stepX, detail / stepY);
      const fontAt = (size: number) => `800 ${size}px ${sans}`;
      pen.font = fontAt(100);
      pen.letterSpacing = "-3px";
      const widest = Math.max(...names.map((n) => pen.measureText(n).width));
      const byWidth = ((width - margin * stepX * 2) / widest) * 100;
      const byHeight = height / (names.length * 0.86 + 0.12);
      const size = Math.min(byWidth, byHeight);
      pen.font = fontAt(size);
      pen.letterSpacing = `${size * -0.03}px`;
      const lineHeight = size * 0.86;
      const capHeight = size * 0.727;
      const block = lineHeight * (names.length - 1) + capHeight;
      const top = (height - block) / 2 + capHeight;
      names.forEach((name, index) => {
        pen.fillText(
          name,
          margin * stepX - size * 0.06,
          top + lineHeight * index,
        );
      });
      const { data } = pen.getImageData(0, 0, mask.width, mask.height);

      cells = [];
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          let sum = 0;
          for (let y = 0; y < detail; y++) {
            for (let x = 0; x < detail; x++) {
              const at =
                (row * detail + y) * mask.width + (column * detail + x);
              sum += data[at * 4 + 3];
            }
          }
          const cover = sum / (detail * detail * 255);
          if (cover < 0.12) continue;
          const noise = Math.sin(column * 127.1 + row * 311.7) * 43758.5453;
          cells.push({
            x: column * stepX,
            y: row * stepY,
            cover,
            angle: (noise - Math.floor(noise)) * Math.PI * 2,
            energy: 0,
            pushX: 0,
            pushY: 0,
          });
        }
      }
    };

    const draw = (time: number) => {
      const seconds = time / 1000;
      context.clearRect(0, 0, width, height);
      context.font = `500 ${glyph}px ${mono}`;
      context.textBaseline = "top";
      const lit: [string, number, number][] = [];
      context.fillStyle = ink;

      for (const cell of cells) {
        if (pointer.active) {
          const dx = cell.x - pointer.x;
          const dy = cell.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < REACH) {
            const force = (1 - distance / REACH) ** 1.5;
            if (force > cell.energy) {
              cell.energy = force;
              cell.pushX = distance ? dx / distance : 0;
              cell.pushY = distance ? dy / distance : 0;
            }
          }
        }

        // Two slow waves crossing. The floor of 0.5 keeps the name readable.
        const wave =
          Math.sin(cell.x * 0.011 - seconds * 1.1 + cell.y * 0.006) * 0.5 +
          Math.sin(cell.y * 0.021 + seconds * 0.7 - cell.x * 0.004) * 0.5;
        const tone = cell.cover * (0.75 + wave * 0.25);
        const index = Math.min(
          RAMP.length - 1,
          Math.max(0, Math.round(tone * (RAMP.length - 1))),
        );

        if (cell.energy < 0.02) {
          cell.energy = 0;
          context.fillText(RAMP[index], cell.x, cell.y);
          continue;
        }
        const reach = cell.energy * THROW;
        lit.push([
          RAMP[index],
          cell.x + (cell.pushX + Math.cos(cell.angle) * 0.6) * reach,
          cell.y + (cell.pushY + Math.sin(cell.angle) * 0.6) * reach,
        ]);
        cell.energy *= SETTLE;
      }

      context.fillStyle = accent;
      for (const [character, x, y] of lit) context.fillText(character, x, y);
    };

    const still = () => {
      for (const cell of cells) cell.energy = 0;
      draw(0);
    };

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      if (time - last < FRAME_MS - 2) return;
      last = time;
      draw(time);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (stopped) return;
      if (reduced.matches) still();
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const refresh = () => {
      readColors();
      build();
      sync();
    };

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.active = true;
    };
    const leave = () => {
      pointer.active = false;
    };

    const resize = new ResizeObserver(refresh);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const theme = new MutationObserver(() => {
      readColors();
      sync();
    });

    // The letters are measured from Inter, so wait until it has loaded.
    document.fonts.ready.then(() => {
      if (stopped) return;
      resize.observe(canvas);
      view.observe(canvas);
      theme.observe(document.documentElement, {
        attributeFilter: ["data-theme"],
      });
    });
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [text]);

  return (
    <div aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="block aspect-[2/1] w-full font-mono md:aspect-[1440/560]"
      />
    </div>
  );
}
