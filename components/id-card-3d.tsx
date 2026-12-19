"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { idCard, profile } from "@/lib/settings";
import { cn } from "@/lib/utils";

/* --------------------------------- geometry -------------------------------- */

const CARD_W = 2.4;
const CARD_H = 3.2; // 3:4 portrait
const CARD_D = 0.12;

const TEX_W = 900;
const TEX_H = Math.round((TEX_W * CARD_H) / CARD_W);

const PIVOT_Y = 4.2;
const STRAP_LENGTH = 2.4;

const MONO = '"JetBrains Mono", ui-monospace, monospace';
const DISPLAY = '"Space Grotesk", "Inter", sans-serif';

const LIME = "#c6f24e";
const CREAM = "#f6f4ee";

/* ---------------------------------- canvas --------------------------------- */

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function spacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
) {
  let cursor = x;
  for (const char of text) {
    ctx.fillText(char, cursor, y);
    cursor += ctx.measureText(char).width + spacing;
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  const iw = image.naturalWidth || image.width;
  const ih = image.naturalHeight || image.height;
  if (!iw || !ih) return;

  ctx.save();
  roundRect(ctx, x, y, w, h, radius);
  ctx.clip();

  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(image, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);

  ctx.restore();
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seed: string,
) {
  let hash = 7;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;

  let cursor = x;
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  while (cursor < x + w) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const bar = 2 + (hash % 5);
    const gap = 2 + ((hash >> 3) % 4);
    if (cursor + bar > x + w) break;
    ctx.fillRect(cursor, y, bar, h);
    cursor += bar + gap;
  }
}

/* ------------------------------- card artwork ------------------------------ */

function drawFront(
  ctx: CanvasRenderingContext2D,
  photo: HTMLImageElement | null,
) {
  const W = TEX_W;
  const H = TEX_H;

  ctx.clearRect(0, 0, W, H);

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, "#17171c");
  base.addColorStop(0.55, "#0b0b0f");
  base.addColorStop(1, "#070709");
  roundRect(ctx, 0, 0, W, H, 56);
  ctx.fillStyle = base;
  ctx.fill();

  const glow = ctx.createRadialGradient(W * 0.82, 0, 0, W * 0.82, 0, W);
  glow.addColorStop(0, "rgba(198,242,78,0.16)");
  glow.addColorStop(1, "rgba(198,242,78,0)");
  ctx.save();
  roundRect(ctx, 0, 0, W, H, 56);
  ctx.clip();
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  roundRect(ctx, 14, 14, W - 28, H - 28, 44);
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Lanyard slot.
  roundRect(ctx, W / 2 - 95, 24, 190, 26, 13);
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.stroke();

  // Header.
  ctx.textBaseline = "alphabetic";
  ctx.font = `500 24px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  spacedText(ctx, idCard.front.eyebrow, 56, 108, 3);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillText(idCard.front.year, W - 56, 108);
  ctx.textAlign = "left";

  // Portrait.
  const px = 56;
  const py = 150;
  const pw = W - 112;
  const ph = 560;

  ctx.save();
  roundRect(ctx, px, py, pw, ph, 32);
  ctx.clip();

  if (photo) {
    drawCoverImage(ctx, photo, px, py, pw, ph, 32);
  } else {
    const placeholder = ctx.createLinearGradient(px, py, px + pw, py + ph);
    placeholder.addColorStop(0, "#1d1d24");
    placeholder.addColorStop(1, "#111116");
    ctx.fillStyle = placeholder;
    ctx.fillRect(px, py, pw, ph);

    ctx.font = `600 150px ${DISPLAY}`;
    ctx.fillStyle = "rgba(198,242,78,0.22)";
    ctx.textAlign = "center";
    ctx.fillText(profile.initials, px + pw / 2, py + ph / 2 + 50);
    ctx.textAlign = "left";
  }

  const fade = ctx.createLinearGradient(0, py + ph * 0.55, 0, py + ph);
  fade.addColorStop(0, "rgba(7,7,9,0)");
  fade.addColorStop(1, "rgba(7,7,9,0.88)");
  ctx.fillStyle = fade;
  ctx.fillRect(px, py, pw, ph);

  ctx.font = `500 20px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  spacedText(ctx, idCard.front.holderLabel, px + 28, py + ph - 28, 3);
  ctx.restore();

  roundRect(ctx, px, py, pw, ph, 32);
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Name and role.
  ctx.font = `600 56px ${DISPLAY}`;
  ctx.fillStyle = CREAM;
  const nameLines = wrapText(ctx, profile.name, W - 112);
  let cursorY = 796;
  for (const line of nameLines) {
    ctx.fillText(line, 56, cursorY);
    cursorY += 62;
  }

  ctx.font = `500 26px ${MONO}`;
  ctx.fillStyle = LIME;
  spacedText(ctx, profile.role.toUpperCase(), 56, cursorY + 26, 2);

  ctx.font = `400 22px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.42)";
  ctx.fillText(profile.location, 56, cursorY + 66);

  // Footer.
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(56, 1030);
  ctx.lineTo(W - 56, 1030);
  ctx.stroke();

  const chip = ctx.createLinearGradient(56, 1055, 142, 1109);
  chip.addColorStop(0, "#d8d3b8");
  chip.addColorStop(0.5, "#a9a488");
  chip.addColorStop(1, "#e8e3c6");
  roundRect(ctx, 56, 1055, 86, 54, 10);
  ctx.fillStyle = chip;
  ctx.fill();

  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.moveTo(56, 1078);
  ctx.lineTo(142, 1078);
  ctx.moveTo(99, 1055);
  ctx.lineTo(99, 1109);
  ctx.stroke();

  ctx.font = `400 20px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillText(idCard.front.serial, 170, 1090);

  ctx.textAlign = "right";
  ctx.font = `500 20px ${MONO}`;
  ctx.fillStyle = LIME;
  ctx.fillText(`● ${idCard.front.status}`, W - 56, 1090);
  ctx.textAlign = "left";

  drawBarcode(ctx, 56, 1128, W - 112, 28, idCard.front.barcode);
}

function drawBack(ctx: CanvasRenderingContext2D) {
  const W = TEX_W;
  const H = TEX_H;

  ctx.clearRect(0, 0, W, H);

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, "#141419");
  base.addColorStop(1, "#08080a");
  roundRect(ctx, 0, 0, W, H, 56);
  ctx.fillStyle = base;
  ctx.fill();

  roundRect(ctx, 14, 14, W - 28, H - 28, 44);
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Magnetic stripe.
  ctx.fillStyle = "#050507";
  ctx.fillRect(0, 150, W, 160);
  ctx.fillStyle = "rgba(198,242,78,0.35)";
  ctx.fillRect(0, 150, W, 3);

  // Watermark.
  ctx.save();
  ctx.font = `700 340px ${DISPLAY}`;
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  ctx.textAlign = "right";
  ctx.fillText(profile.initials, W - 20, H - 120);
  ctx.restore();

  ctx.textAlign = "left";
  ctx.font = `600 52px ${DISPLAY}`;
  ctx.fillStyle = CREAM;
  ctx.fillText(idCard.back.title, 56, 440);

  ctx.font = `400 26px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  let cursorY = 510;
  for (const line of idCard.back.lines) {
    ctx.fillText(line, 56, cursorY);
    cursorY += 42;
  }

  ctx.font = `400 22px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillText(idCard.back.note, 56, cursorY + 40);

  drawBarcode(ctx, 56, 900, W - 112, 70, idCard.back.barcode);
  ctx.textAlign = "center";
  ctx.font = `400 18px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillText(idCard.back.barcode, W / 2, 1000);
  ctx.textAlign = "left";

  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.beginPath();
  ctx.moveTo(56, 1080);
  ctx.lineTo(W - 56, 1080);
  ctx.stroke();

  ctx.font = `500 18px ${MONO}`;
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  spacedText(ctx, idCard.back.footer, 56, 1124, 2);

  ctx.textAlign = "right";
  ctx.fillStyle = LIME;
  ctx.fillText(profile.timezone, W - 56, 1124);
  ctx.textAlign = "left";
}

function drawStrapTexture(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#101014";
    ctx.fillRect(0, 0, 512, 128);

    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(0, 9);
    ctx.lineTo(512, 9);
    ctx.moveTo(0, 119);
    ctx.lineTo(512, 119);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = `600 34px ${MONO}`;
    ctx.fillStyle = LIME;
    ctx.textBaseline = "middle";
    const label = `${profile.firstName.toUpperCase()} · PORTFOLIO · `;
    const step = ctx.measureText(label).width;
    for (let x = 0; x < 512 + step; x += step) {
      ctx.fillText(label, x, 66);
    }
  }

  return canvas;
}

/* -------------------------------- 3D helpers ------------------------------- */

function createStrapGeometry(
  curve: THREE.CatmullRomCurve3,
  width: number,
  segments = 72,
) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const forward = new THREE.Vector3(0, 0, 1);
  const side = new THREE.Vector3();

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const point = curve.getPoint(t);
    const tangent = curve.getTangent(t);
    side.crossVectors(tangent, forward).normalize().multiplyScalar(width / 2);

    positions.push(point.x - side.x, point.y - side.y, point.z - side.z);
    positions.push(point.x + side.x, point.y + side.y, point.z + side.z);

    uvs.push(t * 3, 0, t * 3, 1);

    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function strapCurve(topOffset: number, bottomOffset: number) {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(topOffset, 0, 0.03),
    new THREE.Vector3(topOffset * 1.1, -0.7, 0.06),
    new THREE.Vector3(bottomOffset * 1.3, -1.6, 0.09),
    new THREE.Vector3(bottomOffset, -STRAP_LENGTH, 0.1),
  ]);
}

/* -------------------------------- component ------------------------------- */

export function IdCard3D({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let disposed = false;

    const frontCanvas = document.createElement("canvas");
    frontCanvas.width = TEX_W;
    frontCanvas.height = TEX_H;
    const frontCtx = frontCanvas.getContext("2d");

    const backCanvas = document.createElement("canvas");
    backCanvas.width = TEX_W;
    backCanvas.height = TEX_H;
    const backCtx = backCanvas.getContext("2d");

    if (!frontCtx || !backCtx) {
      setFailed(true);
      return;
    }

    const photo = new Image();
    let photoLoaded = false;
    photo.decoding = "async";

    drawFront(frontCtx, null);
    drawBack(backCtx);

    const frontTexture = new THREE.CanvasTexture(frontCanvas);
    frontTexture.colorSpace = THREE.SRGBColorSpace;
    const backTexture = new THREE.CanvasTexture(backCanvas);
    backTexture.colorSpace = THREE.SRGBColorSpace;

    photo.onload = () => {
      if (disposed) return;
      photoLoaded = true;
      drawFront(frontCtx, photo);
      frontTexture.needsUpdate = true;
    };
    photo.onerror = () => {
      photoLoaded = false;
    };

    const strapCanvas = drawStrapTexture();
    const strapTexture = new THREE.CanvasTexture(strapCanvas);
    strapTexture.colorSpace = THREE.SRGBColorSpace;
    strapTexture.wrapS = THREE.RepeatWrapping;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      frontTexture.dispose();
      backTexture.dispose();
      strapTexture.dispose();
      setFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const targetY = 0.7;
    camera.position.set(0, targetY, 9);
    camera.lookAt(0, targetY, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.7);
    keyLight.position.set(3, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc6f24e, 1.1);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const pointLight = new THREE.PointLight(0xc6f24e, 14, 14);
    pointLight.position.set(0, 1.5, 3);
    scene.add(pointLight);

    /* card */
    const cardGeometry = new RoundedBoxGeometry(
      CARD_W,
      CARD_H,
      CARD_D,
      6,
      0.12,
    );

    const sideMaterial = new THREE.MeshStandardMaterial({
      color: 0x0b0b0e,
      roughness: 0.5,
      metalness: 0.35,
    });
    const frontMaterial = new THREE.MeshStandardMaterial({
      map: frontTexture,
      roughness: 0.42,
      metalness: 0.18,
    });
    const backMaterial = new THREE.MeshStandardMaterial({
      map: backTexture,
      roughness: 0.5,
      metalness: 0.2,
    });

    const card = new THREE.Mesh(cardGeometry, [
      sideMaterial,
      sideMaterial,
      sideMaterial,
      sideMaterial,
      frontMaterial,
      backMaterial,
    ]);

    /* clip */
    const clipGeometry = new RoundedBoxGeometry(0.42, 0.2, 0.12, 4, 0.05);
    const clipMaterial = new THREE.MeshStandardMaterial({
      color: 0xb9b6a6,
      roughness: 0.3,
      metalness: 0.85,
    });
    const clip = new THREE.Mesh(clipGeometry, clipMaterial);

    /* strap */
    const strapMaterial = new THREE.MeshStandardMaterial({
      map: strapTexture,
      roughness: 0.8,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const strapGeometryA = createStrapGeometry(strapCurve(0.06, 0.025), 0.14);
    const strapGeometryB = createStrapGeometry(strapCurve(-0.06, -0.025), 0.14);
    const strapA = new THREE.Mesh(strapGeometryA, strapMaterial);
    const strapB = new THREE.Mesh(strapGeometryB, strapMaterial);

    /* hanger: rotates around the point where the lanyard leaves the frame */
    const hanger = new THREE.Group();
    hanger.position.y = PIVOT_Y;

    card.position.y = -STRAP_LENGTH - CARD_H / 2;
    clip.position.set(0, -STRAP_LENGTH + 0.04, 0.08);

    hanger.add(strapA, strapB, clip, card);
    scene.add(hanger);

    /* interaction */
    let targetX = 0;
    let targetZ = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    el.style.cursor = "grab";
    el.style.touchAction = "pan-y";

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      el.setPointerCapture?.(event.pointerId);
      el.style.cursor = "grabbing";
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      targetZ = THREE.MathUtils.clamp(targetZ + dx * 0.005, -0.3, 0.3);
      targetX = THREE.MathUtils.clamp(targetX + dy * 0.003, -0.2, 0.2);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.releasePointerCapture?.(event.pointerId);
      el.style.cursor = "grab";
      targetX = 0;
      targetZ = 0;
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("pointerleave", onPointerUp);

    /* resize */
    const resize = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (!width || !height) return;

      camera.aspect = width / height;
      const fov = THREE.MathUtils.degToRad(camera.fov);
      const distanceHeight = 5.6 / 2 / Math.tan(fov / 2);
      const distanceWidth =
        3.2 / 2 / (Math.tan(fov / 2) * camera.aspect);
      camera.position.z = Math.max(distanceHeight, distanceWidth) * 1.12;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    resize();
    window.addEventListener("resize", resize);
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(resize)
        : null;
    observer?.observe(el);

    /* loop */
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frame = 0;
    let sway = 0;
    let last = performance.now();

    const render = () => {
      frame = requestAnimationFrame(render);

      const now = performance.now();
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      sway += delta;

      const idleZ = reducedMotion ? 0 : Math.sin(sway * 0.8) * 0.035;
      const idleX = reducedMotion ? 0 : Math.sin(sway * 0.6) * 0.02;

      hanger.rotation.z += (targetZ + idleZ - hanger.rotation.z) * 0.08;
      hanger.rotation.x += (targetX + idleX - hanger.rotation.x) * 0.08;

      renderer.render(scene, camera);
    };

    render();

    const onVisibility = () => {
      last = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibility);

    /* late fonts and photo */
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (disposed) return;
          drawFront(frontCtx, photoLoaded ? photo : null);
          drawBack(backCtx);
          frontTexture.needsUpdate = true;
          backTexture.needsUpdate = true;
        })
        .catch(() => {});
    }

    photo.src = profile.photo;

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);

      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("pointerleave", onPointerUp);

      photo.onload = null;
      photo.onerror = null;

      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = mesh.material;
        if (Array.isArray(material)) {
          material.forEach((entry) => entry.dispose());
        } else if (material) {
          material.dispose();
        }
      });

      frontTexture.dispose();
      backTexture.dispose();
      strapTexture.dispose();

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div ref={mountRef} className="relative h-full w-full" />

      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full max-w-[280px] overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-white/[0.07] to-transparent p-5">
            <div className="mono-label text-muted-foreground">
              {idCard.fallback.label}
            </div>
            <div className="mt-6 aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-secondary">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo}
                alt={profile.photoAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 font-display text-lg font-semibold">
              {profile.name}
            </div>
            <div className="mono-label mt-1 text-primary">{profile.role}</div>
          </div>
        </div>
      ) : null}

      <span className="sr-only">
        {idCard.ariaTemplate
          .replace("{name}", profile.name)
          .replace("{role}", profile.role)}
      </span>
    </div>
  );
}
