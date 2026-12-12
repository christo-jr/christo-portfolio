import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroWebGLCanvasProps {
  className?: string;
  interactive?: boolean;
}

/**
 * Lightweight Three.js wireframe + particle mist canvas for the hero backdrop.
 * Capped at 2x DPR, responds smoothly to pointer parallax, and disposes cleanly.
 */
export default function HeroWebGLCanvas({
  className = "",
  interactive = true,
}: HeroWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Gracefully skip if WebGL context cannot be created in headless/restricted environments
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const rig = new THREE.Group();
    rig.position.set(1.35, 0.1, 0);
    scene.add(rig);

    // Primary wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.85, 1);
    const icoWireGeo = new THREE.WireframeGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.18,
    });
    const icoLines = new THREE.LineSegments(icoWireGeo, icoMat);
    rig.add(icoLines);

    // Secondary orbital ring
    const ringGeo = new THREE.TorusGeometry(2.55, 0.008, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.16,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 3;
    orbitalRing.rotation.y = -Math.PI / 6;
    rig.add(orbitalRing);

    // Subtle atmospheric particle field
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 14;
      positions[i3 + 1] = (Math.random() - 0.5) * 9;
      positions[i3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xe5e7eb,
      size: 0.032,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    function handlePointerMove(event: PointerEvent) {
      if (!interactive) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      targetPointer.x = nx;
      targetPointer.y = ny;
    }

    if (interactive) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextWidth = Math.max(entry.contentRect.width, 1);
      const nextHeight = Math.max(entry.contentRect.height, 1);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    function renderFrame() {
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      if (!prefersReducedMotion) {
        icoLines.rotation.y = elapsed * 0.12 + currentPointer.x * 0.35;
        icoLines.rotation.x = elapsed * 0.07 + currentPointer.y * 0.25;
        orbitalRing.rotation.z = elapsed * 0.09;
        particles.rotation.y = elapsed * 0.015 + currentPointer.x * 0.08;
        particles.rotation.x = currentPointer.y * 0.05;
      }

      rig.position.x = (width < 768 ? 0 : 1.35) + currentPointer.x * 0.32;
      rig.position.y = 0.1 + currentPointer.y * 0.22;

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      resizeObserver.disconnect();
      if (interactive) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
      icoGeo.dispose();
      icoWireGeo.dispose();
      icoMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
