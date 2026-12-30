import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createKraftPBRTextures, shouldRender3D } from './kraftMaterials';

/**
 * Lightweight PBR 3D Hero Accent — Architectural kraft carton arrangement
 * with InstancedMesh corrugated flute arches, ACESFilmicToneMapping,
 * mouse parallax, and scroll-linked camera drift.
 * Zero bloom, zero god rays, zero planar reflections.
 */
export const HeroCartonScene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = mountRef.current;
    if (!el || !shouldRender3D()) return;

    const width = el.clientWidth || 480;
    const height = el.clientHeight || 420;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(4.6, 3.1, 5.2);
    camera.lookAt(0, 0.1, 0);

    // Baked-style warm studio lighting
    const hemi = new THREE.HemisphereLight('#F7F4EF', '#2D211C', 1.1);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight('#FFF5E6', 2.1);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#C59B6D', 1.0);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const kraftPBR = createKraftPBRTextures('#C59B6D');
    const darkKraftPBR = createKraftPBRTextures('#7A563C');

    const matKraft = new THREE.MeshStandardMaterial({
      map: kraftPBR.albedo,
      bumpMap: kraftPBR.bump,
      bumpScale: 0.035,
      roughnessMap: kraftPBR.roughness,
      roughness: 0.88,
      metalness: 0.02,
    });
    const matDarkKraft = new THREE.MeshStandardMaterial({
      map: darkKraftPBR.albedo,
      bumpMap: darkKraftPBR.bump,
      bumpScale: 0.04,
      roughness: 0.9,
      metalness: 0.02,
    });
    const matCopper = new THREE.MeshStandardMaterial({
      color: '#A85D2B',
      roughness: 0.36,
      metalness: 0.65,
    });

    const root = new THREE.Group();
    scene.add(root);

    // Main architectural carton stack
    const baseBoxGeo = new THREE.BoxGeometry(2.6, 1.15, 2.0);
    const baseBox = new THREE.Mesh(baseBoxGeo, matKraft);
    baseBox.position.set(-0.15, -0.55, 0);
    root.add(baseBox);

    const topBoxGeo = new THREE.BoxGeometry(1.75, 0.92, 1.5);
    const topBox = new THREE.Mesh(topBoxGeo, matDarkKraft);
    topBox.position.set(0.35, 0.52, -0.15);
    topBox.rotation.y = 0.14;
    root.add(topBox);

    // Subtle burnished copper structural strap band
    const strapGeo = new THREE.BoxGeometry(2.64, 0.12, 2.04);
    const strap = new THREE.Mesh(strapGeo, matCopper);
    strap.position.set(-0.15, -0.55, 0);
    root.add(strap);

    // GPU-Instanced corrugated flute waves along the front cutaway beam (1 draw call)
    const fluteCount = 18;
    const fluteGeo = new THREE.CylinderGeometry(0.065, 0.065, 1.9, 10, 1, false, 0, Math.PI);
    fluteGeo.rotateX(Math.PI / 2);
    const instancedFlutes = new THREE.InstancedMesh(fluteGeo, matDarkKraft, fluteCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < fluteCount; i++) {
      dummy.position.set(-1.35 + i * 0.155, -1.26, 0.0);
      dummy.rotation.set(0, 0, i % 2 === 0 ? 0 : Math.PI);
      dummy.updateMatrix();
      instancedFlutes.setMatrixAt(i, dummy.matrix);
    }
    instancedFlutes.instanceMatrix.needsUpdate = true;
    root.add(instancedFlutes);

    // Mouse parallax + scroll drift targets
    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    };
    const onResize = () => {
      if (!el) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      root.rotation.y += (0.28 + mouseX * 0.7 + t * 0.08 - root.rotation.y) * 0.04;
      root.rotation.x += (mouseY * 0.35 + scrollProgress * 0.18 - root.rotation.x) * 0.04;
      camera.position.y = 3.1 - scrollProgress * 0.7;
      camera.lookAt(0, -0.1, 0);
      renderer.render(scene, camera);
    };

    setReady(true);
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      baseBoxGeo.dispose();
      topBoxGeo.dispose();
      strapGeo.dispose();
      fluteGeo.dispose();
      matKraft.dispose();
      matDarkKraft.dispose();
      matCopper.dispose();
      kraftPBR.dispose();
      darkKraftPBR.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D architectural corrugated carton study"
      className={`h-full w-full transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
    />
  );
};
