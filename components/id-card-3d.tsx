"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

const CARD_W = 3.5;
const CARD_H = 2.2;
const CARD_D = 0.14;

const TEX_W = 1024;
const TEX_H = Math.round((TEX_W * CARD_H) / CARD_W);

const MONO = '"JetBrains Mono", ui-monospace, monospace';
const DISPLAY = '"Space Grotesk", "Inter", sans-serif';

/* ---------------------------------- helpers --------------------------------- */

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

/* ------------------------------- card artwork ------------------------------- */

function drawFront(ctx: CanvasRenderingContext2D) {
  const W = TEX_W;
  const H = TEX_H;

  ctx.clearRect(0, 0, W, H);

  // Card base
  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, "#15151a");
  base.addColorStop(0.55, "#0b0b0e");
  base.addColorStop(1, "#070709");
  roundRect(ctx, 0, 0, W, H, 64);
  ctx.fillStyle = base;
  ctx.fill();

  ctx.save();
  roundRect(ctx, 0, 0, W, H, 64);
  ctx.clip();

  // Soft colour washes
  const lime = ctx.createRadialGradient(
    W * 0.84,
    H * 0.1,
    0,
    W * 0.84,
    H * 0.1,
    W * 0.55,
  );
  lime.addColorStop(0, "rgba(198, 242, 78, 0.20)");
  lime.addColorStop(1, "rgba(198, 242, 78, 0)");
  ctx.fillStyle = lime;
  ctx.fillRect(0, 0, W, H);

  const violet = ctx.createRadialGradient(
    W * 0.1,
    H * 1.02,
    0,
    W * 0.1,
    H * 1.02,
    W * 0.6,
  );
  violet.addColorStop(0, "rgba(139, 92, 246, 0.22)");
  violet.addColorStop(1, "rgba(139, 92, 246, 0)");
  ctx.fillStyle = violet;
  ctx.fillRect(0, 0, W, H);

  // Faint grid
  ctx.strokeStyle = "rgba(255, 255, 255, 0.028)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Header
  ctx.fillStyle = "#c6f24e";
  roundRect(ctx, 56, 50, 14, 14, 4);
  ctx.fill();

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = `500 17px ${MONO}`;
  ctx.fillStyle = "rgba(245, 243, 238, 0.85)";
  spacedText(ctx, "MARCELLINO / ID", 86, 64, 2.5);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(245, 243, 238, 0.42)";
  ctx.font = `400 16px ${MONO}`;
  spacedText(ctx, "2025 · JKT", W - 56, 64, 2);

  // Avatar
  const cx = 152;
  const cy = 248;
  const r = 74;

  const ringGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  ringGrad.addColorStop(0, "#c6f24e");
  ringGrad.addColorStop(0.5, "#7dd3fc");
  ringGrad.addColorStop(1, "#c084fc");

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = ringGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
  ctx.fillStyle = "#0b0b0f";
  ctx.fill();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f5f3ee";
  ctx.font = `600 52px ${DISPLAY}`;
  ctx.fillText(profile.initials, cx, cy + 2);

  ctx.setLineDash([3, 7]);
  ctx.strokeStyle = "rgba(245, 243, 238, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Name
  const nx = 278;

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#f5f3ee";
  ctx.font = `600 46px ${DISPLAY}`;
  ctx.fillText(profile.firstName, nx, 212);
  ctx.fillText(profile.lastName, nx, 264);

  ctx.fillStyle = "#c6f24e";
  ctx.font = `500 18px ${MONO}`;
  spacedText(ctx, profile.role.toUpperCase(), nx, 308, 3.5);

  // Holo monogram
  const hx = W - 122;
  const hy = 246;
  const hr = 58;
  const holo = ctx.createLinearGradient(hx - hr, hy - hr, hx + hr, hy + hr);
  holo.addColorStop(0, "#c6f24e");
  holo.addColorStop(0.45, "#7dd3fc");
  holo.addColorStop(1, "#c084fc");

  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.beginPath();
  ctx.arc(hx, hy, hr, 0, Math.PI * 2);
  ctx.fillStyle = holo;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(hx, hy, hr, 0, Math.PI * 2);
  ctx.strokeStyle = holo;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(hx, hy, hr - 11, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f5f3ee";
  ctx.font = `600 30px ${DISPLAY}`;
  ctx.fillText("MF.", hx, hy - 4);
  ctx.fillStyle = "rgba(245, 243, 238, 0.45)";
  ctx.font = `400 10px ${MONO}`;
  spacedText(ctx, "EST. 2025", hx - 30, hy + 28, 1.5);

  // Divider
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(56, 386);
  ctx.lineTo(W - 56, 386);
  ctx.stroke();

  // Chip
  const chipX = 56;
  const chipY = 438;
  const chipW = 86;
  const chipH = 60;

  const chipGrad = ctx.createLinearGradient(
    chipX,
    chipY,
    chipX + chipW,
    chipY + chipH,
  );
  chipGrad.addColorStop(0, "#e7e2d3");
  chipGrad.addColorStop(0.45, "#a9a390");
  chipGrad.addColorStop(1, "#efeadd");
  roundRect(ctx, chipX, chipY, chipW, chipH, 10);
  ctx.fillStyle = chipGrad;
  ctx.fill();

  ctx.strokeStyle = "rgba(0, 0, 0, 0.30)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(chipX, chipY + chipH / 2);
  ctx.lineTo(chipX + chipW, chipY + chipH / 2);
  ctx.moveTo(chipX + chipW / 2, chipY);
  ctx.lineTo(chipX + chipW / 2, chipY + chipH);
  ctx.stroke();

  roundRect(ctx, chipX + 22, chipY + 16, chipW - 44, chipH - 32, 4);
  ctx.stroke();

  // Location block
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "rgba(245, 243, 238, 0.85)";
  ctx.font = `500 17px ${MONO}`;
  spacedText(ctx, "JAKARTA · INDONESIA", 168, 462, 1.8);

  ctx.fillStyle = "rgba(198, 242, 78, 0.9)";
  ctx.font = `500 13px ${MONO}`;
  spacedText(ctx, "AVAILABLE FOR WORK", 168, 488, 2);

  // Barcode
  const bx = W - 300;
  const by = 438;
  const bw = 244;
  const bh = 60;

  ctx.fillStyle = "rgba(245, 243, 238, 0.72)";
  let barX = bx;
  let i = 0;
  while (barX < bx + bw) {
    const barW = ((i * 7) % 4) + 1;
    if (i % 2 === 0) ctx.fillRect(barX, by, barW, bh);
    barX += barW + 2;
    i += 1;
  }

  ctx.fillStyle = "rgba(245, 243, 238, 0.4)";
  ctx.font = `400 12px ${MONO}`;
  spacedText(ctx, "MF · 2025 · 001", bx, by + bh + 22, 1.2);

  // Footer
  ctx.fillStyle = "rgba(245, 243, 238, 0.4)";
  ctx.font = `400 13px ${MONO}`;
  ctx.fillText("marcellino.dev", 56, H - 34);

  ctx.textAlign = "right";
  spacedText(ctx, "PORTFOLIO 2025", W - 56 - 120, H - 34, 1.5);

  ctx.restore();

  // Border
  roundRect(ctx, 1, 1, W - 2, H - 2, 63);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawBack(ctx: CanvasRenderingContext2D) {
  const W = TEX_W;
  const H = TEX_H;

  ctx.clearRect(0, 0, W, H);

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, "#111116");
  base.addColorStop(1, "#070709");
  roundRect(ctx, 0, 0, W, H, 64);
  ctx.fillStyle = base;
  ctx.fill();

  ctx.save();
  roundRect(ctx, 0, 0, W, H, 64);
  ctx.clip();

  // Magnetic stripe
  ctx.fillStyle = "#050506";
  ctx.fillRect(0, 104, W, 92);

  const violet = ctx.createRadialGradient(
    W * 0.8,
    H * 0.95,
    0,
    W * 0.8,
    H * 0.95,
    W * 0.5,
  );
  violet.addColorStop(0, "rgba(139, 92, 246, 0.25)");
  violet.addColorStop(1, "rgba(139, 92, 246, 0)");
  ctx.fillStyle = violet;
  ctx.fillRect(0, 0, W, H);

  // Monogram
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#c6f24e";
  ctx.font = `600 110px ${DISPLAY}`;
  ctx.fillText("MF.", W / 2, H / 2 - 22);

  ctx.fillStyle = "#f5f3ee";
  ctx.font = `500 20px ${MONO}`;
  spacedText(
    ctx,
    "MARCELLINO FERDIAN ABIMANYU",
    W / 2 - 170,
    H / 2 + 74,
    2.5,
  );

  ctx.fillStyle = "rgba(245, 243, 238, 0.45)";
  ctx.font = `400 16px ${MONO}`;
  spacedText(ctx, "FULL-STACK ENGINEER · JAKARTA", W / 2 - 158, H / 2 + 112, 1.8);

  ctx.fillStyle = "rgba(245, 243, 238, 0.35)";
  ctx.font = `400 13px ${MONO}`;
  ctx.fillText("This card is a design object. If found, please say hi.", W / 2, H - 64);

  ctx.restore();

  roundRect(ctx, 1, 1, W - 2, H - 2, 63);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

/* -------------------------------- component -------------------------------- */

export function IdCard3D({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const card = new THREE.Group();
    scene.add(card);

    // Card body
    const bodyGeo = new RoundedBoxGeometry(CARD_W, CARD_H, CARD_D, 5, 0.16);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d0d11,
      metalness: 0.55,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    card.add(body);

    // Faces
    const frontCanvas = document.createElement("canvas");
    frontCanvas.width = TEX_W;
    frontCanvas.height = TEX_H;
    const frontCtx = frontCanvas.getContext("2d");
    if (frontCtx) drawFront(frontCtx);
    const frontTex = new THREE.CanvasTexture(frontCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const faceGeo = new THREE.PlaneGeometry(CARD_W - 0.04, CARD_H - 0.04);
    const faceMat = new THREE.MeshBasicMaterial({
      map: frontTex,
      transparent: true,
      toneMapped: false,
    });
    const face = new THREE.Mesh(faceGeo, faceMat);
    face.position.z = CARD_D / 2 + 0.002;
    card.add(face);

    const backCanvas = document.createElement("canvas");
    backCanvas.width = TEX_W;
    backCanvas.height = TEX_H;
    const backCtx = backCanvas.getContext("2d");
    if (backCtx) drawBack(backCtx);
    const backTex = new THREE.CanvasTexture(backCanvas);
    backTex.colorSpace = THREE.SRGBColorSpace;
    backTex.anisotropy = frontTex.anisotropy;
    backTex.wrapS = THREE.RepeatWrapping;
    backTex.repeat.x = -1;

    const backMat = new THREE.MeshBasicMaterial({
      map: backTex,
      transparent: true,
      toneMapped: false,
    });
    const back = new THREE.Mesh(faceGeo, backMat);
    back.position.z = -CARD_D / 2 - 0.002;
    back.rotation.y = Math.PI;
    card.add(back);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);

    const limeLight = new THREE.PointLight(0xc6f24e, 22, 22);
    limeLight.position.set(-5, 3, 4);
    scene.add(limeLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 18, 22);
    violetLight.position.set(5, -3.5, 3);
    scene.add(violetLight);

    // Glow behind the card
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const glowCtx = glowCanvas.getContext("2d");
    if (glowCtx) {
      const grd = glowCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
      grd.addColorStop(0, "rgba(198, 242, 78, 0.5)");
      grd.addColorStop(0.42, "rgba(198, 242, 78, 0.14)");
      grd.addColorStop(1, "rgba(198, 242, 78, 0)");
      glowCtx.fillStyle = grd;
      glowCtx.fillRect(0, 0, 256, 256);
    }
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.set(7.5, 5.5, 1);
    glow.position.set(0.3, 0, -2);
    scene.add(glow);

    // Dust
    const dustCount = 80;
    const positions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xc6f24e,
      size: 0.035,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Pointer interaction
    const hover = { x: 0, y: 0 };
    const drag = { x: 0, y: 0 };
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const el = renderer.domElement;

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      el.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      hover.y = ((event.clientX - rect.left) / rect.width - 0.5) * 0.6;
      hover.x = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;

      if (dragging) {
        drag.y += (event.clientX - lastX) * 0.006;
        drag.x += (event.clientY - lastY) * 0.004;
        drag.x = THREE.MathUtils.clamp(drag.x, -0.5, 0.5);
        lastX = event.clientX;
        lastY = event.clientY;
      }
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onPointerLeave = () => {
      dragging = false;
      hover.x = 0;
      hover.y = 0;
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("pointerleave", onPointerLeave);

    // Resize
    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;

      // Keep the drawing buffer in sync without letting the canvas's
      // intrinsic size drive the layout; CSS (100%) controls its box.
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const visibleH =
        2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) *
        camera.position.z;
      const visibleW = visibleH * camera.aspect;
      const fit = Math.min(
        1.55,
        (visibleW * 0.8) / CARD_W,
        (visibleH * 0.78) / CARD_H,
      );
      card.scale.setScalar(Math.max(0.4, fit));
    };

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(mount);
    } else {
      window.addEventListener("resize", resize);
    }
    resize();

    // Visibility
    let onScreen = true;
    let intersectionObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            onScreen = entry.isIntersecting;
          });
        },
        { threshold: 0.05 },
      );
      intersectionObserver.observe(mount);
    }

    let pageVisible = !document.hidden;
    const onVisibility = () => {
      pageVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Redraw sharp text once the webfonts are ready
    let disposed = false;
    document.fonts?.ready
      .then(() => {
        if (disposed) return;
        const fctx = frontCanvas.getContext("2d");
        if (fctx) {
          drawFront(fctx);
          frontTex.needsUpdate = true;
        }
        const bctx = backCanvas.getContext("2d");
        if (bctx) {
          drawBack(bctx);
          backTex.needsUpdate = true;
        }
      })
      .catch(() => {});

    // Render loop
    const clock = new THREE.Clock();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();

      if (!dragging) {
        drag.x *= 0.95;
        drag.y *= 0.95;
      }

      const targetY = hover.y + drag.y - 0.14;
      const targetX = hover.x + drag.x + 0.04;
      card.rotation.y += (targetY - card.rotation.y) * 0.08;
      card.rotation.x += (targetX - card.rotation.x) * 0.08;

      if (!reduceMotion) {
        card.position.y = Math.sin(t * 0.8) * 0.07;
        card.rotation.z = -0.02 + Math.sin(t * 0.5) * 0.02;
        dust.rotation.y = t * 0.02;
        glowMat.opacity = 0.85 + Math.sin(t * 1.2) * 0.12;
      }

      if (onScreen && pageVisible) {
        renderer.render(scene, camera);
      }
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);

      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);

      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("pointerleave", onPointerLeave);

      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = (mesh as THREE.Mesh).material;
        if (Array.isArray(material)) {
          material.forEach((m) => m.dispose());
        } else if (material) {
          material.dispose();
        }
      });

      frontTex.dispose();
      backTex.dispose();
      glowTex.dispose();

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div ref={mountRef} className="relative h-full w-full" />
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full max-w-md rounded-3xl border border-border bg-gradient-to-br from-white/[0.07] to-transparent p-6">
            <div className="mono-label text-muted-foreground">ID / 2025</div>
            <div className="mt-16 font-display text-2xl font-semibold">
              {profile.name}
            </div>
            <div className="mono-label mt-2 text-primary">{profile.role}</div>
          </div>
        </div>
      ) : null}
      <span className="sr-only">
        3D ID card for {profile.name}, {profile.role}.
      </span>
    </div>
  );
}
