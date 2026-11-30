import * as THREE from 'three';

/**
 * Procedural Texture Generator for Project Galaxy 3D Planets
 * Creates distinct, high-resolution textures on offscreen canvases:
 * 1. Claimora: Oceanic blue with continental landmasses, green/ochre terrain, and polar ice caps
 * 2. Lakshya: Terracotta/amber Mars-Jupiter banded geological strata with impact basins
 * 3. GuardianTwin: Deep purple cosmic mantle with glowing cybernetic grid & city lights
 * 4. NeuroGuard: Bio-electric lavender with branching synaptic neural fissures & glowing veins
 * 5. Dataknot: Oceanic turquoise with crystalline geometric lattice networks
 */

export function createPlanetTexture(theme) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const { surfaceType, color, secondaryColor, emissive } = theme;

  // Base background fill
  ctx.fillStyle = '#060913';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (surfaceType === 'oceanic-ice') {
    // Claimora: Forensic Oceanic Blue & Continental Landmasses
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#e0f2fe'); // North Ice Cap
    grad.addColorStop(0.12, '#38bdf8');
    grad.addColorStop(0.5, '#0284c7'); // Equatorial Ocean
    grad.addColorStop(0.88, '#0369a1');
    grad.addColorStop(1, '#e0f2fe'); // South Ice Cap
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Continental landmasses
    ctx.fillStyle = '#10b981';
    for (let i = 0; i < 22; i++) {
      const cx = (Math.sin(i * 1.7) * 0.5 + 0.5) * canvas.width;
      const cy = (Math.cos(i * 2.3) * 0.35 + 0.5) * canvas.height;
      const rx = 40 + (i % 5) * 20;
      const ry = 25 + (i % 4) * 15;

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, (i * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }

    // Swirling white clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let c = 0; c < 14; c++) {
      ctx.beginPath();
      const y = (c / 14) * canvas.height;
      ctx.ellipse(
        (c * 95) % canvas.width,
        y,
        120 + (c % 4) * 35,
        18 + (c % 3) * 8,
        0.1 * Math.sin(c),
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  } else if (surfaceType === 'desert-banded') {
    // Lakshya: Mars/Jupiter Terracotta & Amber Banded Strata
    for (let y = 0; y < canvas.height; y++) {
      const normY = y / canvas.height;
      const wave = Math.sin(normY * 30) * 0.15 + Math.sin(normY * 12) * 0.25;
      const hue = 22 + wave * 10; // warm amber / terracotta
      const sat = 70 + Math.cos(normY * 20) * 15;
      const light = 35 + Math.sin(normY * 45) * 18;

      ctx.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
      ctx.fillRect(0, y, canvas.width, 1);
    }

    // Atmospheric swirling storms / Great Red Basin
    ctx.fillStyle = 'rgba(154, 52, 18, 0.65)';
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.65, canvas.height * 0.62, 85, 38, 0.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(251, 146, 60, 0.45)';
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.35, canvas.height * 0.38, 65, 26, -0.05, 0, Math.PI * 2);
    ctx.fill();
  } else if (surfaceType === 'cyber-city') {
    // GuardianTwin: Deep Cosmic Purple & Glowing Cyber Grid Network
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#120426');
    grad.addColorStop(0.5, '#2e1065');
    grad.addColorStop(1, '#0f021e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Purple energy continents
    ctx.fillStyle = 'rgba(168, 85, 247, 0.35)';
    for (let i = 0; i < 16; i++) {
      const cx = (i * 71) % canvas.width;
      const cy = ((i * 47) % (canvas.height - 120)) + 60;
      ctx.beginPath();
      ctx.arc(cx, cy, 55 + (i % 4) * 20, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing Cyber Grid Lines (Latitude & Longitude Network)
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
    ctx.lineWidth = 1.2;
    for (let x = 0; x < canvas.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Glowing City Cluster Light Nodes (Gold & Neon Cyan points)
    for (let p = 0; p < 180; p++) {
      const px = Math.random() * canvas.width;
      const py = Math.random() * canvas.height;
      const r = Math.random() * 2.5 + 0.8;
      const isCyan = p % 3 === 0;

      ctx.fillStyle = isCyan ? 'rgba(56, 189, 248, 0.9)' : 'rgba(253, 224, 71, 0.95)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (surfaceType === 'bio-neural') {
    // NeuroGuard: Lavender with Branching Synaptic Fissure Veins
    const grad = ctx.createRadialGradient(
      canvas.width * 0.5,
      canvas.height * 0.5,
      20,
      canvas.width * 0.5,
      canvas.height * 0.5,
      canvas.width * 0.5
    );
    grad.addColorStop(0, '#581c87');
    grad.addColorStop(0.6, '#3b0764');
    grad.addColorStop(1, '#1e0538');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Synaptic lightning veins
    ctx.strokeStyle = 'rgba(233, 213, 255, 0.85)';
    ctx.lineWidth = 2.2;
    ctx.shadowColor = '#c084fc';
    ctx.shadowBlur = 12;

    for (let b = 0; b < 12; b++) {
      let x = (b * 90) % canvas.width;
      let y = Math.random() * canvas.height;
      ctx.beginPath();
      ctx.moveTo(x, y);

      for (let s = 0; s < 7; s++) {
        x += (Math.random() - 0.5) * 70;
        y += (Math.random() - 0.5) * 60;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.shadowBlur = 0; // reset
  } else if (surfaceType === 'crystalline-lattice') {
    // Dataknot: Oceanic Turquoise with Geometric Data Grid Matrix
    const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    grad.addColorStop(0, '#042f2e');
    grad.addColorStop(0.35, '#0f766e');
    grad.addColorStop(0.7, '#14b8a6');
    grad.addColorStop(1, '#042f2e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Crystalline faceted polygons
    ctx.fillStyle = 'rgba(45, 212, 191, 0.25)';
    ctx.strokeStyle = 'rgba(153, 246, 228, 0.5)';
    ctx.lineWidth = 1.5;

    for (let hex = 0; hex < 30; hex++) {
      const hx = (hex * 82) % canvas.width;
      const hy = ((hex * 63) % (canvas.height - 80)) + 40;
      const size = 32 + (hex % 3) * 12;

      ctx.beginPath();
      for (let side = 0; side < 6; side++) {
        const angle = (side * Math.PI) / 3;
        const vx = hx + size * Math.cos(angle);
        const vy = hy + size * Math.sin(angle);
        if (side === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Creates Planetary Ring Texture for GuardianTwin
 */
export function createRingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, 'rgba(192, 132, 252, 0)');
  grad.addColorStop(0.15, 'rgba(192, 132, 252, 0.4)');
  grad.addColorStop(0.4, 'rgba(233, 213, 255, 0.75)');
  grad.addColorStop(0.55, 'rgba(168, 85, 247, 0.3)');
  grad.addColorStop(0.8, 'rgba(192, 132, 252, 0.6)');
  grad.addColorStop(1, 'rgba(192, 132, 252, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle ring gaps / Cassini division lines
  ctx.fillStyle = 'rgba(10, 4, 20, 0.9)';
  ctx.fillRect(canvas.width * 0.48, 0, 14, canvas.height);
  ctx.fillRect(canvas.width * 0.72, 0, 6, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
