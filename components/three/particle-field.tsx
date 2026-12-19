"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";

const COUNT = 3200;
const TAU = Math.PI * 2;

type Shape = "planet" | "person" | "skill" | "project" | "contact";

function shapeFor(pathname: string): Shape {
  if (pathname.startsWith("/about")) return "person";
  if (pathname.startsWith("/skill")) return "skill";
  if (pathname.startsWith("/project")) return "project";
  if (pathname.startsWith("/contact")) return "contact";
  return "planet";
}

/* ------------------------------ point builders ----------------------------- */

function sphereSurface(
  count: number,
  radius: number,
  center = new THREE.Vector3(),
): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push(
      new THREE.Vector3(
        center.x + Math.cos(theta) * r * radius,
        center.y + y * radius,
        center.z + Math.sin(theta) * r * radius,
      ),
    );
  }

  return points;
}

function ellipsoid(
  count: number,
  center: THREE.Vector3,
  rx: number,
  ry: number,
  rz: number,
): THREE.Vector3[] {
  return sphereSurface(count, 1, center).map(
    (point) =>
      new THREE.Vector3(
        center.x + (point.x - center.x) * rx,
        center.y + (point.y - center.y) * ry,
        center.z + (point.z - center.z) * rz,
      ),
  );
}

function capsule(
  count: number,
  a: THREE.Vector3,
  b: THREE.Vector3,
  radius: number,
): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const axis = new THREE.Vector3().subVectors(b, a).normalize();
  const offset = new THREE.Vector3();
  const random = new THREE.Vector3();

  for (let i = 0; i < count; i += 1) {
    random
      .set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
      .addScaledVector(axis, -random.dot(axis));

    if (random.lengthSq() < 1e-6) random.set(1, 0, 0);

    offset
      .copy(random)
      .normalize()
      .multiplyScalar(radius * Math.sqrt(Math.random()));

    points.push(new THREE.Vector3().lerpVectors(a, b, Math.random()).add(offset));
  }

  return points;
}

/* --------------------------------- shapes --------------------------------- */

function buildPlanet(): THREE.Vector3[] {
  const points = sphereSurface(2300, 2);
  const tilt = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(0.45, 0, -0.16),
  );

  for (let i = 0; i < 900; i += 1) {
    const angle = Math.random() * TAU;
    const radius = 2.55 + Math.random() * 0.9;
    const point = new THREE.Vector3(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 0.07,
      Math.sin(angle) * radius,
    );
    points.push(point.applyQuaternion(tilt));
  }

  return points;
}

function buildPerson(): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];

  points.push(...sphereSurface(520, 0.37, new THREE.Vector3(0, 1.5, 0)));
  points.push(...ellipsoid(900, new THREE.Vector3(0, 0.92, 0), 0.42, 0.6, 0.24));
  points.push(
    ...capsule(160, new THREE.Vector3(0, 1.18, 0), new THREE.Vector3(0, 1.34, 0), 0.11),
  );
  points.push(
    ...capsule(
      330,
      new THREE.Vector3(-0.36, 1.2, 0),
      new THREE.Vector3(-0.7, 0.28, 0.06),
      0.1,
    ),
  );
  points.push(
    ...capsule(
      330,
      new THREE.Vector3(0.36, 1.2, 0),
      new THREE.Vector3(0.7, 0.28, 0.06),
      0.1,
    ),
  );
  points.push(
    ...capsule(
      380,
      new THREE.Vector3(-0.17, 0.42, 0),
      new THREE.Vector3(-0.26, -1.12, 0.04),
      0.13,
    ),
  );
  points.push(
    ...capsule(
      380,
      new THREE.Vector3(0.17, 0.42, 0),
      new THREE.Vector3(0.26, -1.12, 0.04),
      0.13,
    ),
  );

  return points;
}

function buildSkill(): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];

  for (let i = 0; i < COUNT; i += 1) {
    const t = (i / COUNT) * TAU;
    const r = 1.15 + 0.65 * Math.cos(3 * t);
    const jitter = new THREE.Vector3(
      Math.random() - 0.5,
      Math.random() - 0.5,
      Math.random() - 0.5,
    )
      .normalize()
      .multiplyScalar(Math.random() * 0.14);

    points.push(
      new THREE.Vector3(
        r * Math.cos(2 * t),
        0.75 * Math.sin(3 * t),
        r * Math.sin(2 * t),
      ).add(jitter),
    );
  }

  return points;
}

function buildProject(): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const half = 1.6;

  for (let i = 0; i < COUNT; i += 1) {
    if (i % 5 === 0) {
      points.push(
        new THREE.Vector3(
          (Math.random() * 2 - 1) * half,
          (Math.random() * 2 - 1) * half,
          (Math.random() * 2 - 1) * half,
        ),
      );
      continue;
    }

    const face = Math.floor(Math.random() * 6);
    const u = (Math.random() * 2 - 1) * half;
    const v = (Math.random() * 2 - 1) * half;
    const point = new THREE.Vector3();

    if (face === 0) point.set(half, u, v);
    else if (face === 1) point.set(-half, u, v);
    else if (face === 2) point.set(u, half, v);
    else if (face === 3) point.set(u, -half, v);
    else if (face === 4) point.set(u, v, half);
    else point.set(u, v, -half);

    points.push(point);
  }

  return points;
}

function buildContact(): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const rings = 3;

  for (let ring = 0; ring < rings; ring += 1) {
    const radius = 0.9 + ring * 0.65;
    const quaternion = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(ring * 0.7, ring * 0.9, ring * 0.4),
    );

    for (let i = 0; i < Math.round(COUNT / rings); i += 1) {
      const angle = Math.random() * TAU;
      const point = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        (Math.random() - 0.5) * 0.05,
      );
      points.push(point.applyQuaternion(quaternion));
    }
  }

  points.push(...sphereSurface(300, 0.22));
  return points;
}

/* --------------------------------- helpers -------------------------------- */

function toPositions(points: THREE.Vector3[], count = COUNT) {
  const shuffled = points.slice();

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const point = shuffled[i % shuffled.length];
    const jitter = i >= shuffled.length ? 0.05 : 0;
    positions[i * 3] = point.x + (Math.random() - 0.5) * jitter;
    positions[i * 3 + 1] = point.y + (Math.random() - 0.5) * jitter;
    positions[i * 3 + 2] = point.z + (Math.random() - 0.5) * jitter;
  }

  return positions;
}

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  attribute float aAlpha;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // A quiet breathing motion so the cloud never feels frozen.
    pos.x += sin(uTime * 0.45 + aSeed * 6.2831) * 0.025;
    pos.y += cos(uTime * 0.38 + aSeed * 6.2831) * 0.025;
    pos.z += sin(uTime * 0.31 + aSeed * 3.1415) * 0.02;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = aSize * uPixelRatio * (34.0 / max(0.001, -mvPosition.z));

    // Fade particles that drift far from the camera.
    vAlpha = aAlpha * smoothstep(18.0, 6.0, -mvPosition.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    float circle = smoothstep(0.5, 0.08, dist);

    if (circle < 0.01) discard;

    gl_FragColor = vec4(uColor, circle * vAlpha * uOpacity);
  }
`;

/* -------------------------------- component ------------------------------- */

/**
 * Persistent monochrome particle field behind every page.
 *
 * The shape morphs with a per-particle stagger when the route changes:
 * planet (home), person (about), knot (skill), cube (project), orbit (contact).
 * Scroll pushes the cloud back and the pointer tilts it, so the background is
 * part of the page instead of a static image.
 */
export function ParticleField() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const shapeRef = useRef<Shape>(shapeFor(pathname));

  useEffect(() => {
    shapeRef.current = shapeFor(pathname);
  }, [pathname]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const shapes: Record<Shape, Float32Array> = {
      planet: toPositions(buildPlanet()),
      person: toPositions(buildPerson()),
      skill: toPositions(buildSkill()),
      project: toPositions(buildProject()),
      contact: toPositions(buildContact()),
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const sizes = new Float32Array(COUNT);
    const seeds = new Float32Array(COUNT);
    const alphas = new Float32Array(COUNT);
    const delays = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i += 1) {
      sizes[i] = 0.55 + Math.pow(Math.random(), 2.2) * 1.9;
      seeds[i] = Math.random();
      alphas[i] = 0.35 + Math.random() * 0.65;
      delays[i] = Math.random() * 0.32;
    }

    const positions = shapes[shapeRef.current].slice();
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));

    const isDark = () => document.documentElement.classList.contains("dark");

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(isDark() ? 0xf2f2f2 : 0x111111) },
        uOpacity: { value: isDark() ? 0.72 : 0.58 },
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const applyTheme = () => {
      material.uniforms.uColor.value.set(isDark() ? 0xf2f2f2 : 0x111111);
      material.uniforms.uOpacity.value = isDark() ? 0.72 : 0.58;
    };

    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;

    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let scrollTarget = 0;
    let scrollValue = 0;
    const onScroll = () => {
      scrollTarget = Math.min(
        1.2,
        window.scrollY / Math.max(1, window.innerHeight),
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const resize = () => {
      const width = el.clientWidth || window.innerWidth;
      const height = el.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      material.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    };

    resize();
    window.addEventListener("resize", resize);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(resize)
        : null;
    resizeObserver?.observe(el);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const attribute = geometry.getAttribute("position") as THREE.BufferAttribute;
    const array = attribute.array as Float32Array;

    let morphFrom = shapes[shapeRef.current].slice();
    let morphTarget = shapes[shapeRef.current];
    let activeShape = shapeRef.current;
    let morph = 1;

    let frame = 0;
    let spin = 0;
    let elapsed = 0;
    let last = performance.now();

    const render = () => {
      frame = requestAnimationFrame(render);

      const now = performance.now();
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += delta;

      if (activeShape !== shapeRef.current) {
        morphFrom.set(array);
        morphTarget = shapes[shapeRef.current];
        activeShape = shapeRef.current;
        morph = reducedMotion ? 1 : 0;

        if (reducedMotion) {
          array.set(morphTarget);
          attribute.needsUpdate = true;
        }
      }

      if (morph < 1) {
        morph = Math.min(1, morph + delta / 1.35);

        for (let i = 0; i < COUNT; i += 1) {
          const delay = delays[i];
          const local = Math.min(
            1,
            Math.max(0, (morph - delay) / (1 - delay)),
          );
          const eased = local * local * (3 - 2 * local);
          const index = i * 3;

          array[index] =
            morphFrom[index] + (morphTarget[index] - morphFrom[index]) * eased;
          array[index + 1] =
            morphFrom[index + 1] +
            (morphTarget[index + 1] - morphFrom[index + 1]) * eased;
          array[index + 2] =
            morphFrom[index + 2] +
            (morphTarget[index + 2] - morphFrom[index + 2]) * eased;
        }

        attribute.needsUpdate = true;
      }

      scrollValue += (scrollTarget - scrollValue) * 0.06;

      if (reducedMotion) {
        group.rotation.set(0, 0, 0);
        group.position.set(0, 0, 0);
      } else {
        spin += delta * (activeShape === "person" ? 0.05 : 0.09);
        group.rotation.y = spin + pointer.x * 0.3;
        group.rotation.x +=
          (pointer.y * 0.2 + scrollValue * 0.06 - group.rotation.x) * 0.05;
        group.position.y = scrollValue * 1.1;
        group.position.z = -scrollValue * 1.4;
      }

      material.uniforms.uTime.value = elapsed;

      renderer.render(scene, camera);
    };

    render();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      resizeObserver?.disconnect();
      themeObserver.disconnect();

      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="particle-mask pointer-events-none fixed inset-0 z-0"
    />
  );
}
