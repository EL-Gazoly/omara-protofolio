"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const C = {
  warmWhite: "#FDFBF7",
  charcoal: "#181818",
  orange: "#C2410C",
  sand: "#D6C9B8",
  stone: "#78716C",
  beige: "#E7E2D9",
};

const SCREEN_W = 360;
const SCREEN_H = 760;

type Ctx = CanvasRenderingContext2D;

function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function text(
  ctx: Ctx,
  s: string,
  x: number,
  y: number,
  size: number,
  fill: string,
  weight = 400,
  align: CanvasTextAlign = "start",
) {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.fillText(s, x, y);
  ctx.textAlign = "start";
}

function header(ctx: Ctx, app: string, title: string) {
  text(ctx, app, 28, 96, 15, C.orange, 700);
  text(ctx, title, 28, 130, 27, C.charcoal, 700);
}

function cta(ctx: Ctx, label: string, t: number, fill = C.charcoal) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  rr(ctx, 24, 664, SCREEN_W - 48, 60, 30, fill);
  ctx.globalAlpha = 0.15 + 0.25 * pulse;
  rr(ctx, 24, 664, SCREEN_W - 48, 60, 30, fill === C.orange ? C.charcoal : C.orange);
  ctx.globalAlpha = 1;
  text(ctx, label, SCREEN_W / 2, 701, 19, C.warmWhite, 700, "center");
}

/** Simplified screens of the four featured apps (no real brand assets). */
const APPS: ((ctx: Ctx, t: number) => void)[] = [
  // Yazdan — floor plan + smart lock
  (ctx, t) => {
    header(ctx, "Yazdan", "Floor 2 · Desks");
    rr(ctx, 24, 156, 312, 330, 22, C.beige);
    rr(ctx, 42, 174, 124, 86, 12, C.sand);
    rr(ctx, 194, 174, 124, 86, 12, C.warmWhite);
    const booked = [1, 4, 7, 10];
    for (let i = 0; i < 12; i++) {
      const x = 46 + (i % 4) * 70;
      const y = 284 + Math.floor(i / 4) * 64;
      const mine = i === 3;
      rr(ctx, x, y, 54, 44, 10, mine ? C.orange : booked.includes(i) ? C.sand : C.warmWhite);
      if (mine) {
        ctx.globalAlpha = 0.35 * (0.5 + 0.5 * Math.sin(t * 4));
        rr(ctx, x - 5, y - 5, 64, 54, 13, C.orange);
        ctx.globalAlpha = 1;
      }
    }
    rr(ctx, 24, 506, 312, 128, 20, C.warmWhite);
    ctx.strokeStyle = C.beige;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(24, 506, 312, 128, 20);
    ctx.stroke();
    text(ctx, "Desk D4 · Today", 46, 548, 18, C.charcoal, 700);
    text(ctx, "10:00 – 14:00 · Door ready", 46, 578, 15, C.stone);
    cta(ctx, "Unlock door", t);
  },
  // SAN — live route + fleet
  (ctx, t) => {
    header(ctx, "SAN", "My fleet");
    rr(ctx, 24, 156, 312, 230, 22, C.beige);
    const p0 = [56, 350],
      p1 = [150, 180],
      p2 = [300, 200];
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.setLineDash([14, 12]);
    ctx.lineDashOffset = -t * 30;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
    ctx.stroke();
    ctx.setLineDash([]);
    const k = (t * 0.25) % 1;
    const bx = (1 - k) ** 2 * p0[0] + 2 * (1 - k) * k * p1[0] + k * k * p2[0];
    const by = (1 - k) ** 2 * p0[1] + 2 * (1 - k) * k * p1[1] + k * k * p2[1];
    ctx.fillStyle = C.charcoal;
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fill();
    rr(ctx, 40, 172, 132, 34, 17, C.warmWhite);
    text(ctx, `ETA ${Math.max(1, Math.round(18 * (1 - k)))} min`, 106, 195, 15, C.charcoal, 700, "center");
    ["Vehicle 1 · Oil service", "Vehicle 2 · Tyres", "Vehicle 3 · Up to date"].forEach((v, i) => {
      const y = 404 + i * 82;
      rr(ctx, 24, y, 312, 70, 18, C.warmWhite);
      rr(ctx, 40, y + 13, 58, 44, 10, i === 0 ? C.orange : C.sand);
      text(ctx, v, 114, y + 42, 16, C.charcoal, 600);
    });
    cta(ctx, "Order a service", t);
  },
  // SMAT — checkout
  (ctx, t) => {
    header(ctx, "SMAT", "Checkout");
    ["Item 1 · 2 add-ons", "Item 2"].forEach((v, i) => {
      const y = 158 + i * 84;
      rr(ctx, 24, y, 312, 72, 18, C.beige);
      rr(ctx, 38, y + 12, 48, 48, 12, C.sand);
      text(ctx, v, 100, y + 43, 16, C.charcoal, 600);
    });
    const rows: [string, string, string][] = [
      ["Subtotal", "70.00", C.charcoal],
      ["Coupon (10%)", "−7.00", C.orange],
      ["Tax", "9.45", C.charcoal],
      ["Loyalty points", "−5.00", C.orange],
    ];
    rows.forEach(([k, v, c], i) => {
      const y = 368 + i * 40;
      const shown = Math.min(1, Math.max(0, (t % 6) * 1.5 - i * 0.6));
      ctx.globalAlpha = shown;
      text(ctx, k, 32, y, 16, C.stone);
      text(ctx, v, 328, y, 16, c, 700, "right");
      ctx.globalAlpha = 1;
    });
    rr(ctx, 24, 540, 312, 2, 1, C.sand);
    text(ctx, "Total", 32, 600, 20, C.charcoal, 700);
    text(ctx, "67.45", 328, 600, 26, C.charcoal, 700, "right");
    cta(ctx, "Pay now", t, C.orange);
  },
  // Salonat — bookings timeline
  (ctx, t) => {
    header(ctx, "Salonat", "Today's bookings");
    ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((d, i) => {
      const x = 24 + i * 63;
      rr(ctx, x, 154, 54, 62, 14, i === 2 ? C.charcoal : C.beige);
      text(ctx, d, x + 27, 192, 15, i === 2 ? C.warmWhite : C.stone, 600, "center");
    });
    ["10:00", "11:00", "12:00", "13:00", "14:00"].forEach((h, i) => text(ctx, h, 24, 258 + i * 70, 13, C.stone));
    rr(ctx, 90, 238, 246, 110, 16, C.sand);
    text(ctx, "Haircut & styling", 108, 276, 17, C.charcoal, 700);
    text(ctx, "Stylist 1 · 90 min", 108, 302, 14, C.charcoal);
    const slide = Math.min(1, (t % 5) / 0.6);
    rr(ctx, 90 + (1 - slide) * 260, 372, 246, 60, 16, C.orange);
    text(ctx, "New request · Colour", 108 + (1 - slide) * 260, 409, 16, C.warmWhite, 700);
    rr(ctx, 90, 456, 246, 90, 16, C.beige);
    text(ctx, "Manicure", 108, 494, 17, C.charcoal, 700);
    text(ctx, "Stylist 2 · 60 min", 108, 520, 14, C.stone);
    cta(ctx, "Accept request", t);
  },
];

const SLIDE_EVERY = 4; // seconds per app
const SLIDE_TIME = 0.6; // transition length

/** Draws the phone screen: the current app, sliding to the next one every few seconds. */
function drawScreen(ctx: Ctx, t: number) {
  const w = SCREEN_W;
  const h = SCREEN_H;
  const slot = Math.floor(t / SLIDE_EVERY);
  const local = t - slot * SLIDE_EVERY;
  const cur = slot % APPS.length;
  const next = (cur + 1) % APPS.length;
  const p = Math.max(0, (local - (SLIDE_EVERY - SLIDE_TIME)) / SLIDE_TIME);
  const eased = p * p * (3 - 2 * p);

  const paint = (i: number, dx: number) => {
    ctx.save();
    ctx.translate(dx, 0);
    ctx.fillStyle = C.warmWhite;
    ctx.fillRect(0, 0, w, h);
    APPS[i](ctx, local);
    ctx.restore();
  };
  paint(cur, -eased * w);
  if (eased > 0) paint(next, (1 - eased) * w);

  // status bar + notch stay fixed
  rr(ctx, w / 2 - 54, 18, 108, 30, 15, C.charcoal);
  text(ctx, "9:41", 30, 40, 16, C.charcoal, 600);
  // page dots
  APPS.forEach((_, i) => rr(ctx, w / 2 - 34 + i * 18, 740, i === cur ? 22 : 8, 8, 4, i === cur ? C.orange : C.sand));
}

/**
 * Floating phone with a live-rendered screen and a palette-coloured particle field.
 * The canvas ignores pointer events, caps device pixel ratio at 1.5, and pauses
 * whenever it is offscreen or the tab is hidden.
 */
export default function HeroScene({ particleCount = 380 }: { particleCount?: number }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    scene.add(new THREE.AmbientLight(0xffffff, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 5);
    scene.add(key);

    // phone
    const phone = new THREE.Group();
    const body = new THREE.Mesh(
      new RoundedBoxGeometry(1.9, 3.9, 0.22, 6, 0.24),
      new THREE.MeshStandardMaterial({ color: C.charcoal, roughness: 0.45, metalness: 0.3 }),
    );
    phone.add(body);

    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = SCREEN_W;
    screenCanvas.height = SCREEN_H;
    const ctx = screenCanvas.getContext("2d")!;
    drawScreen(ctx, 0);
    const texture = new THREE.CanvasTexture(screenCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 3.67), new THREE.MeshBasicMaterial({ map: texture }));
    screen.position.z = 0.112;
    phone.add(screen);
    phone.rotation.set(-0.08, -0.35, 0.06);
    scene.add(phone);

    // orbiting accent ring
    const RING_RADIUS = 2.45;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(RING_RADIUS, 0.025, 8, 160),
      new THREE.MeshBasicMaterial({ color: C.orange, transparent: true, opacity: 0.55 }),
    );
    // tilted like a planet's orbit, centred on the phone
    ring.rotation.set(1.25, 0.2, 0);
    // small dot riding the ring; spinning the ring around its own axis carries it along
    const satellite = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 16, 16),
      new THREE.MeshBasicMaterial({ color: C.orange }),
    );
    satellite.position.set(RING_RADIUS, 0, 0);
    ring.add(satellite);
    scene.add(ring);

    // particles
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [C.sand, C.sand, C.stone, C.orange].map((c) => new THREE.Color(c));
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 3.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.8;
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.5;
      const col = palette[i % palette.length];
      colors.set([col.r, col.g, col.b], i * 3);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const points = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.9 }),
    );
    scene.add(points);

    // pointer tilt (listens on window so the canvas itself never captures input)
    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // "hero:next-app" (fired by the hero's tap target) jumps straight into the next slide
    let screenOffset = 0;
    const onNext = () => {
      const now = (performance.now() - startTime) / 1000 + screenOffset;
      const local = now % SLIDE_EVERY;
      const transitionStart = SLIDE_EVERY - SLIDE_TIME;
      if (local < transitionStart) screenOffset += transitionStart - local;
    };
    window.addEventListener("hero:next-app", onNext);

    // the phone turns and lifts as the hero scrolls away
    let scroll = 0;
    const onScroll = () => {
      scroll = Math.min(1, window.scrollY / window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Pull the camera back on narrow canvases so the ring (plus a margin) is never clipped.
    const halfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fitCamera = (aspect: number) => {
      // The orbit's left/right ends sit ~0.5 units nearer the camera (y-tilt), so add that back.
      const need = RING_RADIUS + 0.35;
      camera.position.z = Math.max(9, need / (halfFov * Math.min(1, aspect)) + 0.5);
    };
    fitCamera(camera.aspect);

    const onResize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      fitCamera(camera.aspect);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    // run only while visible
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) loop();
    });
    io.observe(mount);

    const startTime = performance.now();
    let raf = 0;
    let lastScreen = 0;
    function loop() {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
      const t = (performance.now() - startTime) / 1000;

      phone.position.y = Math.sin(t * 0.9) * 0.12 + scroll * 0.6;
      phone.rotation.y += (-0.35 + pointer.x * 0.25 + scroll * 1.4 - phone.rotation.y) * 0.08;
      phone.rotation.x += (-0.08 + pointer.y * 0.15 - phone.rotation.x) * 0.05;
      ring.rotation.z = t * 0.6;
      points.rotation.y = t * 0.03;

      // redraw the screen texture at ~20fps; it doesn't need 60
      if (t - lastScreen > 0.05) {
        drawScreen(ctx, t + screenOffset);
        texture.needsUpdate = true;
        lastScreen = t;
      }
      renderer.render(scene, camera);
    }
    const onVisibility = () => loop();
    document.addEventListener("visibilitychange", onVisibility);
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hero:next-app", onNext);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      texture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [particleCount]);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0" />;
}
