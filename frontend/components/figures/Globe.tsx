"use client";

import { useEffect, useRef, useState } from "react";
import { LAND_BITS, LAND_EQUATOR, LAND_ROWS } from "@/lib/content/land-mask";
import figure from "@/components/home/diagram.module.css";
import styles from "./Globe.module.css";

/**
 * A dotted globe that turns continuously, drawn on a 2D canvas with plain trigonometry,
 * so there is no 3D library to download: about 1,900 land dots are rotated, projected and
 * painted each frame. It can be dragged.
 *
 * Two versions:
 *  - "locations": the four places Techsara works from, and the lines between them.
 *  - "network": the same four places, named, plus unnamed points in other parts of the
 *    world with lines travelling to the US offices. Those extra points illustrate
 *    international hiring in general. They are deliberately not named, because they are
 *    not Techsara offices; edit HUBS to match where the company actually recruits.
 *
 * Motion stops while the figure is off screen and never starts for visitors who have
 * asked for reduced motion; they get a still view. The pause control is visually hidden
 * and appears on keyboard focus. The named places are also given as text on the page, so
 * the figure is never the only way to learn them.
 */

type Place = { name: string; lat: number; lon: number };

/** Where Techsara works from. These are the only points that are named on the globe. */
const PLACES: Place[] = [
  { name: "Frisco", lat: 33.15, lon: -96.82 },
  { name: "Warren", lat: 40.63, lon: -74.5 },
  { name: "Ahmedabad", lat: 23.02, lon: 72.57 },
  { name: "Noida", lat: 28.54, lon: 77.39 },
];

/** Illustrative points for the "network" version: latitude, longitude. Not offices. */
const HUBS: [number, number][] = [
  [43.65, -79.38],
  [19.43, -99.13],
  [-23.55, -46.63],
  [51.51, -0.13],
  [52.52, 13.4],
  [6.52, 3.38],
  [25.2, 55.27],
  [1.35, 103.82],
  [14.6, 120.98],
  [35.68, 139.69],
  [-33.87, 151.21],
];

const RAD = Math.PI / 180;
/** One full turn. Slow enough to read a label as it passes. */
const TURN_MS = 52000;
/** The longitude facing the viewer when the figure first appears: the western Atlantic. */
const START_YAW = -58 * RAD;
/** The north pole leans toward the viewer, which is where most of the lines pass. */
const TILT = 24 * RAD;
const ARC_STEPS = 56;
const ARC_LIFT = 0.2;
const TRAVEL_MS = 3200;

const DOT = "169, 176, 255";
const SIGNAL = "226, 160, 63";
const LABEL = "244, 243, 238";

type Vec = [number, number, number];

function toVec(lat: number, lon: number): Vec {
  const phi = lat * RAD;
  const lambda = lon * RAD;
  return [Math.cos(phi) * Math.sin(lambda), Math.sin(phi), Math.cos(phi) * Math.cos(lambda)];
}

/** Unpack the land mask into unit vectors, one per land dot. */
function landVectors(): Float32Array {
  const bytes = Uint8Array.from(atob(LAND_BITS), (char) => char.charCodeAt(0));
  const out: number[] = [];
  let index = 0;
  for (let row = 0; row < LAND_ROWS; row += 1) {
    const lat = 90 - ((row + 0.5) * 180) / LAND_ROWS;
    const count = Math.max(1, Math.round(Math.cos(lat * RAD) * LAND_EQUATOR));
    for (let col = 0; col < count; col += 1) {
      if (bytes[index >> 3] & (1 << (index & 7))) {
        out.push(...toVec(lat, -180 + ((col + 0.5) * 360) / count));
      }
      index += 1;
    }
  }
  return Float32Array.from(out);
}

/** Points along the great circle from a to b, lifted off the surface in the middle. */
function arcPoints(a: Vec, b: Vec): Vec[] {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const sin = Math.sin(omega) || 1;
  const lift = ARC_LIFT * (omega / Math.PI + 0.35);
  const points: Vec[] = [];
  for (let step = 0; step <= ARC_STEPS; step += 1) {
    const t = step / ARC_STEPS;
    const wa = Math.sin((1 - t) * omega) / sin;
    const wb = Math.sin(t * omega) / sin;
    const scale = 1 + lift * Math.sin(Math.PI * t);
    points.push([(a[0] * wa + b[0] * wb) * scale, (a[1] * wa + b[1] * wb) * scale, (a[2] * wa + b[2] * wb) * scale]);
  }
  return points;
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

type Props = {
  variant?: "locations" | "network";
  /** The text alternative for the drawing. */
  label: string;
};

export default function Globe({ variant = "locations", label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const network = variant === "network";
    const land = landVectors();
    /** Screen x, screen y and depth for every land dot, refilled each frame. */
    const projected = new Float32Array(land.length);
    const places = PLACES.map((place) => toVec(place.lat, place.lon));
    const hubs = network ? HUBS.map(([lat, lon]) => toVec(lat, lon)) : [];
    // Every line ends at one of the two US offices. In the network version each point
    // abroad sends its line to the nearer of the two.
    const nearer = (from: Vec) =>
      from[0] * places[0][0] + from[1] * places[0][1] + from[2] * places[0][2] >
      from[0] * places[1][0] + from[1] * places[1][1] + from[2] * places[1][2]
        ? places[0]
        : places[1];
    const routes = network
      ? [...hubs, places[2], places[3]].map((from) => arcPoints(from, nearer(from)))
      : [arcPoints(places[0], places[2]), arcPoints(places[1], places[3])];

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fontFamily = getComputedStyle(canvas).fontFamily;

    let size = 0;
    let ratio = 1;
    let frame = 0;
    let inView = false;
    /** Time the animation has actually run: it does not advance while paused or hidden. */
    let clock = 0;
    let last = 0;
    let dragYaw = 0;
    let dragTilt = 0;
    let dragging = false;
    let pointerX = 0;
    let pointerY = 0;
    let releasedAt = 0;

    const draw = () => {
      if (!size) return;
      const ctx = context;
      const centre = size / 2;
      const radius = size * 0.42;
      // On arrival the globe turns in a little faster, then settles into its steady turn.
      const intro = reduced ? 0 : 34 * RAD * (1 - easeOut(Math.min(clock / 2400, 1)));
      const turn = reduced ? 0 : (clock / TURN_MS) * Math.PI * 2;
      // The reduced-motion still shows the Atlantic, with both countries in frame.
      const yaw = (reduced ? -12 * RAD : START_YAW - turn + intro) + dragYaw;
      const tilt = (reduced ? 38 * RAD : TILT) + dragTilt;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      /** Rotate a point into view space. Returns screen x, screen y and depth (z > 0 faces us). */
      const project = (x: number, y: number, z: number): Vec => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosT - z1 * sinT;
        const z2 = y * sinT + z1 * cosT;
        return [centre + x1 * radius, centre - y2 * radius, z2];
      };

      ctx.clearRect(0, 0, size, size);

      // The sphere: a soft glow at the edge, a body, and a rim.
      const glow = ctx.createRadialGradient(centre, centre, radius * 0.96, centre, centre, radius * 1.18);
      glow.addColorStop(0, `rgba(${DOT}, 0.16)`);
      glow.addColorStop(1, `rgba(${DOT}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(centre, centre, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      const body = ctx.createRadialGradient(
        centre - radius * 0.35,
        centre - radius * 0.45,
        radius * 0.1,
        centre,
        centre,
        radius,
      );
      body.addColorStop(0, "rgba(39, 42, 97, 0.92)");
      body.addColorStop(1, "rgba(10, 11, 31, 0.96)");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(centre, centre, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(${DOT}, 0.32)`;
      ctx.lineWidth = ratio;
      ctx.stroke();

      // Land, in three depth bands so dots dim toward the edge of the sphere.
      const dot = Math.max(radius * 0.0078, ratio * 0.9);
      for (let index = 0; index < land.length; index += 3) {
        const x1 = land[index] * cosY - land[index + 2] * sinY;
        const z1 = land[index] * sinY + land[index + 2] * cosY;
        projected[index] = centre + x1 * radius;
        projected[index + 1] = centre - (land[index + 1] * cosT - z1 * sinT) * radius;
        projected[index + 2] = land[index + 1] * sinT + z1 * cosT;
      }
      const bands: [number, number][] = [
        [0.0, 0.3],
        [0.33, 0.55],
        [0.66, 0.9],
      ];
      for (let band = 0; band < bands.length; band += 1) {
        const [from, alpha] = bands[band];
        const to = band + 1 < bands.length ? bands[band + 1][0] : 2;
        ctx.fillStyle = `rgba(${DOT}, ${alpha})`;
        ctx.beginPath();
        for (let index = 0; index < projected.length; index += 3) {
          const depth = projected[index + 2];
          if (depth <= from || depth > to) continue;
          ctx.moveTo(projected[index] + dot, projected[index + 1]);
          ctx.arc(projected[index], projected[index + 1], dot, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // Lines. A point above the surface shows if it faces us or clears the rim.
      ctx.lineCap = "round";
      routes.forEach((points, routeIndex) => {
        const screen = points.map((point) => project(point[0], point[1], point[2]));
        const visible = screen.map(
          ([sx, sy, depth]) => depth > 0 || Math.hypot(sx - centre, sy - centre) > radius * 1.005,
        );

        ctx.strokeStyle = `rgba(${SIGNAL}, ${network ? 0.3 : 0.42})`;
        ctx.lineWidth = ratio * (network ? 0.9 : 1.1);
        ctx.beginPath();
        for (let step = 1; step < screen.length; step += 1) {
          if (!visible[step] || !visible[step - 1]) continue;
          ctx.moveTo(screen[step - 1][0], screen[step - 1][1]);
          ctx.lineTo(screen[step][0], screen[step][1]);
        }
        ctx.stroke();

        if (reduced) return;
        // A point of light travels each line. In the network version the lines fire in
        // turn, toward the United States; in the other it goes out and comes back.
        let head: number;
        let direction: number;
        if (network) {
          const phase = (clock / TRAVEL_MS + routeIndex * 0.37) % 1.9;
          if (phase > 1) return;
          head = phase * (screen.length - 1);
          direction = -1;
        } else {
          const phase = (clock / TRAVEL_MS + routeIndex) % 2;
          head = (phase < 1 ? phase : 2 - phase) * (screen.length - 1);
          direction = phase < 1 ? -1 : 1;
        }
        for (let tail = 0; tail < 9; tail += 1) {
          const at = Math.round(head + direction * tail);
          if (at < 1 || at >= screen.length || !visible[at] || !visible[at - 1]) continue;
          ctx.strokeStyle = `rgba(${SIGNAL}, ${0.95 - tail * 0.1})`;
          ctx.lineWidth = ratio * (2.4 - tail * 0.16);
          ctx.beginPath();
          ctx.moveTo(screen[at - 1][0], screen[at - 1][1]);
          ctx.lineTo(screen[at][0], screen[at][1]);
          ctx.stroke();
        }
      });

      // Unnamed points: a small dot each.
      hubs.forEach((hub) => {
        const [sx, sy, depth] = project(hub[0], hub[1], hub[2]);
        if (depth <= 0) return;
        ctx.fillStyle = `rgba(${SIGNAL}, ${0.3 + 0.6 * Math.min(1, depth * 3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, ratio * 2.1, 0, Math.PI * 2);
        ctx.fill();
      });

      // Named places: a ring that breathes, a dot, and a name set outward from the centre.
      const pulse = reduced ? 0.5 : (clock % 2400) / 2400;
      ctx.font = `600 ${Math.round(11.5 * ratio)}px ${fontFamily}`;
      ctx.textBaseline = "middle";
      places.forEach((place, index) => {
        const [sx, sy, depth] = project(place[0], place[1], place[2]);
        if (depth <= 0) return;
        const strength = Math.min(1, depth * 3);

        ctx.strokeStyle = `rgba(${SIGNAL}, ${(1 - pulse) * 0.7 * strength})`;
        ctx.lineWidth = ratio;
        ctx.beginPath();
        ctx.arc(sx, sy, ratio * (4 + pulse * 10), 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `rgba(${SIGNAL}, ${0.35 + 0.65 * strength})`;
        ctx.beginPath();
        ctx.arc(sx, sy, ratio * 3.2, 0, Math.PI * 2);
        ctx.fill();

        if (depth < 0.12) return;
        const left = sx < centre;
        // Neighbouring places take alternate sides of their dot so the names do not collide.
        const above = index % 2 === 1;
        ctx.textAlign = left ? "right" : "left";
        ctx.fillStyle = `rgba(${LABEL}, ${0.25 + 0.75 * strength})`;
        ctx.fillText(PLACES[index].name, sx + (left ? -1 : 1) * ratio * 10, sy + (above ? -1 : 1) * ratio * 9);
      });
    };

    const resize = () => {
      const width = canvas.clientWidth;
      if (!width) return;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.round(width * ratio);
      canvas.width = size;
      canvas.height = size;
      draw();
    };

    const tick = (now: number) => {
      frame = 0;
      const running = inView && !pausedRef.current && !reduced;
      if (running) clock += Math.min(now - last, 64);
      last = now;
      // After a drag the view eases back to where the steady turn would have it.
      if (!dragging && (dragYaw !== 0 || dragTilt !== 0) && now - releasedAt > 900) {
        dragYaw *= 0.94;
        dragTilt *= 0.94;
        if (Math.abs(dragYaw) < 0.001 && Math.abs(dragTilt) < 0.001) {
          dragYaw = 0;
          dragTilt = 0;
        }
      }
      draw();
      if (running || dragging || dragYaw !== 0 || dragTilt !== 0) schedule();
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };
    const resume = () => {
      last = performance.now();
      schedule();
    };

    const onDown = (event: PointerEvent) => {
      dragging = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
      canvas.dataset.dragging = "true";
      resume();
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      dragYaw -= (event.clientX - pointerX) * 0.006;
      dragTilt = Math.max(-0.5, Math.min(0.9, dragTilt + (event.clientY - pointerY) * 0.004));
      pointerX = event.clientX;
      pointerY = event.clientY;
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      releasedAt = performance.now();
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
      delete canvas.dataset.dragging;
    };

    const visibility = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) resume();
      },
      { threshold: 0.05 },
    );
    const sizes = new ResizeObserver(resize);

    visibility.observe(canvas);
    sizes.observe(canvas);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    // The pause control changes a ref, not this effect; it asks for the loop to restart.
    canvas.addEventListener("globe:resume", resume);
    canvas.dataset.ready = "true";
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      visibility.disconnect();
      sizes.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("globe:resume", resume);
    };
  }, [variant]);

  // Declared after the setup effect so its listener exists before the first resume.
  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) canvasRef.current?.dispatchEvent(new Event("globe:resume"));
  }, [paused]);

  return (
    <figure className={figure.figure}>
      <button
        type="button"
        className={figure.motionToggle}
        aria-pressed={paused}
        aria-label="Pause animation"
        onClick={() => setPaused((value) => !value)}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" focusable="false">
          {paused ? <path d="M2.5 1.2v9.6L10.5 6z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
        </svg>
      </button>
      <div className={styles.stage}>
        <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={label} />
      </div>
    </figure>
  );
}
