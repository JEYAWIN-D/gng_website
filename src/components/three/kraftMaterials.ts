import * as THREE from 'three';

export function shouldRender3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export interface KraftPBRSet {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates lightweight procedural PBR textures simulating raw kraft
 * paperboard fibers, organic speckles, and subtle flute ribbing.
 * Zero external network texture fetches required.
 */
export function createKraftPBRTextures(baseHex = '#C59B6D'): KraftPBRSet {
  const size = 256;

  // Albedo canvas
  const aCanvas = document.createElement('canvas');
  aCanvas.width = size;
  aCanvas.height = size;
  const aCtx = aCanvas.getContext('2d')!;
  aCtx.fillStyle = baseHex;
  aCtx.fillRect(0, 0, size, size);

  // Subtle horizontal paper grain & fiber flecks
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 2 + Math.random() * 14;
    const dark = Math.random() > 0.45;
    aCtx.strokeStyle = dark ? 'rgba(62, 42, 28, 0.08)' : 'rgba(248, 240, 228, 0.07)';
    aCtx.lineWidth = Math.random() * 1.2 + 0.4;
    aCtx.beginPath();
    aCtx.moveTo(x, y);
    aCtx.lineTo(x + len, y + (Math.random() - 0.5) * 2);
    aCtx.stroke();
  }

  // Subtle vertical flute ribs
  for (let x = 0; x < size; x += 8) {
    aCtx.fillStyle = 'rgba(40, 24, 14, 0.035)';
    aCtx.fillRect(x, 0, 2, size);
  }

  // Bump canvas
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  for (let x = 0; x < size; x += 8) {
    const grad = bCtx.createLinearGradient(x, 0, x + 8, 0);
    grad.addColorStop(0, '#6a6a6a');
    grad.addColorStop(0.5, '#9d9d9d');
    grad.addColorStop(1, '#6a6a6a');
    bCtx.fillStyle = grad;
    bCtx.fillRect(x, 0, 8, size);
  }
  for (let i = 0; i < 900; i++) {
    bCtx.fillStyle = Math.random() > 0.5 ? 'rgba(220,220,220,0.08)' : 'rgba(30,30,30,0.08)';
    bCtx.fillRect(Math.random() * size, Math.random() * size, 3, 1);
  }

  // Roughness canvas (matte paperboard: 0.78 - 0.94)
  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d')!;
  rCtx.fillStyle = '#d8d8d8';
  rCtx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1200; i++) {
    const v = 195 + Math.floor(Math.random() * 48);
    rCtx.fillStyle = `rgb(${v},${v},${v})`;
    rCtx.fillRect(Math.random() * size, Math.random() * size, 6, 3);
  }

  const albedo = new THREE.CanvasTexture(aCanvas);
  const bump = new THREE.CanvasTexture(bCanvas);
  const roughness = new THREE.CanvasTexture(rCanvas);

  [albedo, bump, roughness].forEach((tex) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
  });
  albedo.colorSpace = THREE.SRGBColorSpace;

  return {
    albedo,
    bump,
    roughness,
    dispose: () => {
      albedo.dispose();
      bump.dispose();
      roughness.dispose();
    },
  };
}
