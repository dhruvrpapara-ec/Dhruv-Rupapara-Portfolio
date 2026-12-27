import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function HeroSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setWebglFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio PBR Environment Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    // Lighting: Deep Navy + Cobalt + Electric Blue Rim
    const ambient = new THREE.AmbientLight(0x8bb5ff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const cobaltRim = new THREE.PointLight(0x467fff, 6.5, 16);
    cobaltRim.position.set(-3.5, -2.5, 3);
    scene.add(cobaltRim);

    const iceRim = new THREE.PointLight(0x8bb5ff, 3.5, 14);
    iceRim.position.set(3.5, 3.0, -2.5);
    scene.add(iceRim);

    // Architectural Sculpture Group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Brushed Aluminium Outer Architectural Ring
    const brushedMetal = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.92,
      roughness: 0.24,
    });
    const outerRingGeo = new THREE.TorusGeometry(1.75, 0.055, 24, 120);
    const outerRing = new THREE.Mesh(outerRingGeo, brushedMetal);
    outerRing.rotation.x = Math.PI * 0.22;
    outerRing.rotation.y = Math.PI * 0.12;
    sculpture.add(outerRing);

    // 2. Polished Chrome Interlocking Architectural Ribbon (TorusKnot 2,3)
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.98,
      roughness: 0.08,
    });
    const knotGeo = new THREE.TorusKnotGeometry(1.05, 0.075, 180, 28, 2, 3);
    const knotMesh = new THREE.Mesh(knotGeo, chromeMat);
    sculpture.add(knotMesh);

    // 3. Translucent Architectural Glass Prism Core (single-pass PBR for 60fps+)
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x8bb5ff,
      metalness: 0.25,
      roughness: 0.08,
      envMapIntensity: 1.8,
      transparent: true,
      opacity: 0.42,
    });
    const prismGeo = new THREE.OctahedronGeometry(0.68, 0);
    const prismMesh = new THREE.Mesh(prismGeo, glassMat);
    sculpture.add(prismMesh);

    // 4. Precision Cobalt Wireframe Frame
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x467fff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireGeo = new THREE.OctahedronGeometry(1.38, 0);
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    sculpture.add(wireMesh);

    // Pointer & Scroll State
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollProgress = 0;
    let isVisible = true;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / window.innerHeight, 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      // Slow continuous architectural rotation + subtle pointer parallax
      sculpture.rotation.y = t * 0.16 + currentX;
      sculpture.rotation.x = Math.sin(t * 0.25) * 0.08 + currentY;

      outerRing.rotation.z = t * 0.12;
      knotMesh.rotation.z = -t * 0.08;
      prismMesh.rotation.y = -t * 0.28;
      wireMesh.rotation.y = t * 0.1;

      // Scroll-linked camera depth
      camera.position.z = 6.2 + scrollProgress * 1.4;
      camera.position.y = -scrollProgress * 0.6;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      outerRingGeo.dispose();
      knotGeo.dispose();
      prismGeo.dispose();
      wireGeo.dispose();
      brushedMetal.dispose();
      chromeMat.dispose();
      glassMat.dispose();
      wireMat.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-64 w-64 rounded-full border border-[#467FFF]/35 bg-gradient-to-br from-[#17243A] to-[#080E1B] flex items-center justify-center">
          <span className="font-mono-tech text-[#8BB5FF]">DR · Architecture</span>
        </div>
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
