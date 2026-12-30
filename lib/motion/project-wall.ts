import gsap from "gsap";
import { $, $$, clamp, isPhone, lerp } from "./utils";

/** Tiles are laid out larger than they end up, so they stay sharp while the wall is zoomed in. */
const TILE = 720;

/** Gentle at both ends, steady in between. */
const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

type View = { x: number; y: number; scale: number };

/**
 * Starts inside one project and zooms out to the featured ones.
 * With more than the featured seven, it zooms out a second time to show them all.
 */
export function projectWall(calm: boolean) {
  const stage = $(".wl");
  const wall = $(".wg", stage);
  const title = $(".big", stage);
  const count = $(".ct2", stage);
  const tiles = $$(":scope > a", wall);
  const featured = Number(wall.dataset.featured);
  const twice = tiles.length > featured;

  // Tiles fill cells from the middle outward, so the featured ones are always the centre block.
  const arrange = () => {
    const phone = isPhone();
    const [w, h] = [innerWidth, innerHeight];
    const tileW = TILE;
    const tileH = tileW / (phone ? 1.45 : 1.5);
    const gap = tileW * 0.05;
    const top = phone ? (twice ? 168 : 138) : Math.min(200, h * 0.235);
    const roomW = w - (phone ? 28 : 60);
    const roomH = h - top - (phone ? 92 : 40);
    const ratio = roomW / roomH;

    const cells: [number, number][] = [];
    for (let row = -7; row <= 7; row++)
      for (let col = -7; col <= 7; col++)
        cells.push([(phone ? col + 0.5 : col + (row & 1 ? 0.5 : 0)) * (tileW + gap), row * (tileH + gap)]);
    const ringOf = ([x, y]: [number, number]) => Math.max(Math.abs(x) / ratio, Math.abs(y));
    cells.sort((a, b) => ringOf(a) - ringOf(b) || Math.hypot(...a) - Math.hypot(...b));

    const viewOf = (n: number): View => {
      const xs = cells.slice(0, n).map((c) => c[0]);
      const ys = cells.slice(0, n).map((c) => c[1]);
      const [left, right] = [Math.min(...xs) - tileW / 2, Math.max(...xs) + tileW / 2];
      const [up, down] = [Math.min(...ys) - tileH / 2, Math.max(...ys) + tileH / 2];
      return {
        x: (left + right) / 2,
        y: (up + down) / 2,
        scale: Math.min(roomW / (right - left), roomH / (down - up)),
      };
    };
    tiles.forEach((tile, i) =>
      gsap.set(tile, { x: cells[i][0] - tileW / 2, y: cells[i][1] - tileH / 2, width: tileW, height: tileH }),
    );
    return {
      w,
      h,
      middle: top + roomH / 2,
      inside: { x: cells[0][0], y: cells[0][1], scale: Math.max(w / tileW, h / tileH) * 1.04 },
      featured: viewOf(Math.min(featured, tiles.length)),
      all: viewOf(tiles.length),
    };
  };

  let layout = arrange();
  const state = { progress: 0 };

  const look = (from: View, to: View, t: number, fromY: number, toY: number) => {
    // Scale changes by ratio, which reads as a steady camera move.
    const scale = from.scale * Math.pow(to.scale / from.scale, t);
    const along = (from.scale - scale) / (from.scale - to.scale || 1);
    gsap.set(wall, {
      x: layout.w / 2 - lerp(from.x, to.x, along) * scale,
      y: lerp(fromY, toY, t) - lerp(from.y, to.y, along) * scale,
      scale,
    });
  };

  // Set once per layout. Changing these on every frame would repaint each tile and make the zoom stutter.
  const setSizes = () => {
    const { scale } = twice ? layout.all : layout.featured;
    wall.style.setProperty("--r", `${12 / scale}px`);
    wall.style.setProperty("--k", String(1 / scale));
  };
  setSizes();

  const draw = () => {
    const p = state.progress;
    const first = clamp(p / (twice ? 0.52 : 0.86));
    const second = twice ? ease(clamp((p - 0.62) / 0.34)) : 0;
    if (second > 0) look(layout.featured, layout.all, second, layout.middle, layout.middle);
    else look(layout.inside, layout.featured, ease(first), layout.h / 2, layout.middle);
    title.style.opacity = String(clamp((first - 0.72) / 0.2));
    wall.classList.toggle("ready", first > 0.9);
    wall.classList.toggle("far", second > 0.5 && layout.all.scale * TILE < 150);
    if (!twice) return;
    count.style.opacity = String(clamp((first - 0.85) / 0.1));
    count.textContent =
      second > 0.5 ? `All ${tiles.length} projects` : `${featured} featured, ${tiles.length - featured} more`;
    tiles.slice(featured).forEach((tile) => (tile.style.opacity = String(0.25 + 0.75 * clamp(second * 1.5))));
  };

  if (calm) {
    state.progress = 1;
    draw();
    return;
  }
  draw();
  gsap.to(state, {
    progress: 1,
    ease: "none",
    onUpdate: draw,
    scrollTrigger: {
      trigger: stage,
      pin: true,
      start: "top top",
      end: () => `+=${innerHeight * (twice ? 2.3 : 1.3)}`,
      scrub: 0.5,
      onRefreshInit: () => {
        layout = arrange();
        setSizes();
        draw();
      },
    },
  });
}
