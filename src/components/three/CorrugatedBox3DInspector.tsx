import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Layers, Maximize2, Minimize2, RotateCw } from 'lucide-react';
import { createKraftPBRTextures, shouldRender3D } from './kraftMaterials';

type PlyVariant = '3-ply' | '5-ply' | '7-ply' | 'e-flute';

const CONFIGS: Record<
  PlyVariant,
  { title: string; subtitle: string; layers: ('liner' | 'flute')[]; flutePitch: number }
> = {
  '3-ply': {
    title: '3-Ply (Single Wall)',
    subtitle: '2 Kraft Liners + 1 Fluted Medium',
    layers: ['liner', 'flute', 'liner'],
    flutePitch: 0.2,
  },
  '5-ply': {
    title: '5-Ply (Double Wall)',
    subtitle: '3 Kraft Liners + 2 Fluted Mediums',
    layers: ['liner', 'flute', 'liner', 'flute', 'liner'],
    flutePitch: 0.17,
  },
  '7-ply': {
    title: '7-Ply (Triple Wall)',
    subtitle: '4 Kraft Liners + 3 Fluted Mediums',
    layers: ['liner', 'flute', 'liner', 'flute', 'liner', 'flute', 'liner'],
    flutePitch: 0.16,
  },
  'e-flute': {
    title: 'E-Flute (Fine Profile)',
    subtitle: 'Print-Grade Liner + Fine Dense Flute + Back Liner',
    layers: ['liner', 'flute', 'liner'],
    flutePitch: 0.095,
  },
};

export const CorrugatedBox3DInspector: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<PlyVariant>('5-ply');
  const [exploded, setExploded] = useState(true);
  const [supported, setSupported] = useState(true);

  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    if (!shouldRender3D()) {
      setSupported(false);
      return;
    }

    const width = el.clientWidth || 640;
    const height = el.clientHeight || 380;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(3.4, 2.35, 4.1);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.HemisphereLight('#F7F4EF', '#2D211C', 1.2));
    const key = new THREE.DirectionalLight('#FFF7EA', 2.2);
    key.position.set(5, 7, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight('#C59B6D', 0.9);
    fill.position.set(-4, 2, -4);
    scene.add(fill);

    const kraftPBR = createKraftPBRTextures('#C59B6D');
    const flutePBR = createKraftPBRTextures('#A85D2B');
    const linerMat = new THREE.MeshStandardMaterial({
      map: kraftPBR.albedo,
      bumpMap: kraftPBR.bump,
      bumpScale: 0.03,
      roughnessMap: kraftPBR.roughness,
      roughness: 0.88,
      metalness: 0.02,
    });
    const fluteMat = new THREE.MeshStandardMaterial({
      map: flutePBR.albedo,
      bumpMap: flutePBR.bump,
      bumpScale: 0.04,
      roughness: 0.82,
      metalness: 0.06,
    });

    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    const cfg = CONFIGS[variant];
    const layerObjects: { obj: THREE.Object3D; idx: number }[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [];
    const boardWidth = 2.8;
    const boardDepth = 1.85;

    cfg.layers.forEach((kind, idx) => {
      if (kind === 'liner') {
        const g = new THREE.BoxGeometry(boardWidth, 0.065, boardDepth);
        disposableGeos.push(g);
        const m = new THREE.Mesh(g, linerMat);
        boardGroup.add(m);
        layerObjects.push({ obj: m, idx });
      } else {
        const count = Math.floor(boardWidth / cfg.flutePitch);
        const radius = cfg.flutePitch * 0.48;
        const g = new THREE.CylinderGeometry(radius, radius, boardDepth * 0.98, 10, 1, false, 0, Math.PI);
        g.rotateX(Math.PI / 2);
        disposableGeos.push(g);
        const inst = new THREE.InstancedMesh(g, fluteMat, count);
        const dummy = new THREE.Object3D();
        const startX = -((count - 1) * cfg.flutePitch) / 2;
        for (let i = 0; i < count; i++) {
          dummy.position.set(startX + i * cfg.flutePitch, 0, 0);
          dummy.rotation.set(0, 0, i % 2 === 0 ? 0 : Math.PI);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        boardGroup.add(inst);
        layerObjects.push({ obj: inst, idx });
      }
    });

    // Pointer drag-to-orbit
    let dragging = false;
    let lastX = 0;
    let targetRotY = -0.35;
    let targetRotX = 0.08;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      targetRotY += (e.clientX - lastX) * 0.01;
      lastX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const total = cfg.layers.length;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!dragging) targetRotY += 0.0025;
      boardGroup.rotation.y += (targetRotY - boardGroup.rotation.y) * 0.08;
      boardGroup.rotation.x += (targetRotX - boardGroup.rotation.x) * 0.08;

      const spacing = explodedRef.current ? 0.34 : 0.095;
      const offset = ((total - 1) * spacing) / 2;
      layerObjects.forEach(({ obj, idx }) => {
        const targetY = offset - idx * spacing;
        obj.position.y += (targetY - obj.position.y) * 0.1;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      disposableGeos.forEach((g) => g.dispose());
      linerMat.dispose();
      fluteMat.dispose();
      kraftPBR.dispose();
      flutePBR.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === el) el.removeChild(renderer.domElement);
    };
  }, [variant]);

  if (!supported) return null;

  return (
    <div className="cad-grid-dark overflow-hidden rounded-[4px] border border-[#C59B6D]/30 bg-[#1C1613] text-white">
      <div className="flex flex-col justify-between gap-4 border-b border-white/15 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="type-label flex items-center gap-2 text-[#C59B6D]">
            <Layers className="h-4 w-4" />
            Real-Time WebGL 3D · PBR Kraft &amp; Instanced Flutes
          </p>
          <h3 className="type-card mt-1 text-white">{CONFIGS[variant].title}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(CONFIGS) as PlyVariant[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setVariant(k)}
              className={`rounded-[3px] px-3 py-1.5 font-tech text-[11.5px] uppercase tracking-[0.08em] transition-colors ${
                variant === k
                  ? 'bg-[#A85D2B] text-white'
                  : 'border border-white/20 text-white/75 hover:border-white/50 hover:text-white'
              }`}
            >
              {k}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#C59B6D]/60 px-3 py-1.5 font-tech text-[11.5px] uppercase tracking-[0.08em] text-[#C59B6D] hover:bg-[#C59B6D]/15"
          >
            {exploded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {exploded ? 'Assemble' : 'Explode'}
          </button>
        </div>
      </div>

      <div className="relative h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[400px]">
        <div ref={mountRef} className="h-full w-full" />
        <div className="pointer-events-none absolute bottom-4 left-6 flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.1em] text-white/60">
          <RotateCw className="h-3.5 w-3.5" />
          Drag to orbit · {CONFIGS[variant].subtitle}
        </div>
      </div>
    </div>
  );
};
