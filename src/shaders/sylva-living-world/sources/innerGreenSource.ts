export interface HeroCMSData {
  heroEyebrow?: string;
  heroTitle?: string;
  heroLede?: string;
  heroCtaText?: string;
  heroCtaLink?: string;
  heroCard1?: {
    subtitle?: string;
    title?: string;
    imageUrl?: string;
    link?: string;
  };
  heroCard2?: {
    subtitle?: string;
    title?: string;
    imageUrl?: string;
    link?: string;
  };
  heroBadge1?: string;
  heroBadge2?: string;
}

export function getSylvaHeroSource(cmsData?: HeroCMSData): string {
  const eyebrow = cmsData?.heroEyebrow || "NOOR-E-FLAMES SHOWROOM";
  const title = cmsData?.heroTitle || "Where Fragrance <br>Meets <em>Flames</em>";
  const lede = cmsData?.heroLede || "Discover hand-poured soy candles, pure concentrated attars, and bespoke eau de parfums crafted with rare botanicals and timeless Indian artistry.";
  const ctaText = cmsData?.heroCtaText || "Explore Atelier Collections";
  const ctaLink = cmsData?.heroCtaLink || "#shop";

  const card1Sub = cmsData?.heroCard1?.subtitle || "Artisanal Attars";
  const card1Title = cmsData?.heroCard1?.title || "Oud Royale & Kashmiri Rose";
  const card1Img = cmsData?.heroCard1?.imageUrl || "/landing-pages/inner-green-assets/card-ethos.jpg";
  const card1Link = cmsData?.heroCard1?.link || "/product/mukhallat-e-noor";

  const card2Sub = cmsData?.heroCard2?.subtitle || "Luxury Candles";
  const card2Title = cmsData?.heroCard2?.title || "Amber & Saffron Flame";
  const card2Img = cmsData?.heroCard2?.imageUrl || "/landing-pages/inner-green-assets/card-ecostove.jpg";
  const card2Link = cmsData?.heroCard2?.link || "/product/cutting-chai-candle";

  const badge1 = cmsData?.heroBadge1 || "Pure Concentrates &nbsp;<b>100% Organic</b>";
  const badge2 = cmsData?.heroBadge2 || "Hand-Poured &nbsp;<b>New Delhi Atelier</b>";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NOOR-E-FLAMES — Where Fragrance Meets Flames</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@200;300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');

    :root {
      --ink: #ffffff;
      --ink-soft: rgba(255, 255, 255, 0.78);
      --bg-dark: #161514;
      --accent-gold: #e2b978;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      user-select: none;
      -webkit-font-smoothing: antialiased;
    }

    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: var(--bg-dark);
      font-family: 'Lexend', -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--ink);
    }

    #gl-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
    }

    .veil {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background: radial-gradient(circle at 50% 50%, rgba(22, 21, 20, 0.15) 0%, rgba(12, 11, 10, 0.8) 100%);
    }

    .hero-content {
      position: absolute;
      inset: 0;
      z-index: 5;
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      padding: 0 8vw;
      pointer-events: none;
    }

    .left-col {
      display: flex;
      flex-direction: column;
      gap: 24px;
      max-width: 540px;
      pointer-events: auto;
    }

    .brand-tag {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--accent-gold);
    }

    .brand-tag::before {
      content: '';
      width: 24px;
      height: 1px;
      background: var(--accent-gold);
    }

    .headline {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2.8rem, 5.5vw, 5.2rem);
      font-weight: 400;
      line-height: 1.05;
      letter-spacing: -0.01em;
      color: #ffffff;
      text-shadow: 0 2px 24px rgba(0,0,0,0.5);
    }

    .headline em {
      font-style: italic;
      color: var(--accent-gold);
    }

    .lede {
      font-size: clamp(0.95rem, 1.2vw, 1.2rem);
      font-weight: 300;
      line-height: 1.65;
      color: var(--ink-soft);
      max-width: 460px;
    }

    .pill-wrap {
      margin-top: 12px;
      position: relative;
      display: inline-flex;
    }

    .pill-button {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 16px 36px;
      border-radius: 9999px;
      background: rgba(30, 26, 24, 0.85);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(226, 185, 120, 0.35);
      color: #ffffff;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.05em;
      cursor: pointer;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.3);
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .pill-button:hover {
      transform: translateY(-2px) scale(1.02);
      border-color: rgba(226, 185, 120, 0.7);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), 0 0 25px rgba(226, 185, 120, 0.25);
    }

    .pill-button svg {
      width: 16px;
      height: 16px;
      color: var(--accent-gold);
    }

    .right-col {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-end;
      gap: 28px;
    }

    .glass-card {
      width: clamp(180px, 14vw, 230px);
      aspect-ratio: 1 / 1;
      padding: 12px;
      border-radius: 22px;
      background: rgba(250, 247, 242, 0.94);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      color: #1a1614;
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.4);
      transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: auto;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      cursor: pointer;
    }

    .glass-card:hover {
      transform: translateY(-5px) scale(1.02);
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.5);
    }

    .card-img {
      width: 100%;
      height: 58%;
      object-fit: cover;
      border-radius: 14px;
      margin-bottom: 6px;
    }

    .card-info {
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding-right: 28px;
    }

    .card-subtitle {
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #8c7352;
      margin-bottom: 2px;
    }

    .card-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(0.92rem, 1.05vw, 1.1rem);
      font-weight: 500;
      line-height: 1.15;
      color: #1a1614;
    }

    .card-action-btn {
      position: absolute;
      right: 12px;
      bottom: 12px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: #1a1614;
      color: #e2b978;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
      font-size: 13px;
      transition: transform 0.3s ease;
    }

    .glass-card:hover .card-action-btn {
      transform: scale(1.1) rotate(45deg);
    }

    .telemetry-group {
      position: absolute;
      right: 8vw;
      top: 14vh;
      display: flex;
      flex-direction: column;
      gap: 16px;
      pointer-events: auto;
    }

    .telemetry-badge {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 11px;
      color: var(--ink-soft);
      letter-spacing: 0.05em;
    }

    .telemetry-badge b {
      color: var(--accent-gold);
      font-weight: 600;
      font-size: 13px;
    }

    .telemetry-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-gold);
      box-shadow: 0 0 10px var(--accent-gold);
    }

    @media (max-width: 1024px) {
      .hero-content {
        grid-template-columns: 1fr;
        padding: 95px 6vw 40px;
        align-items: flex-start;
        gap: 32px;
        overflow-y: auto;
      }

      .left-col {
        max-width: 100%;
        gap: 18px;
      }

      .headline {
        font-size: clamp(2.2rem, 5.5vw, 4.2rem);
      }

      .lede {
        max-width: 100%;
      }

      .right-col {
        align-items: flex-start;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 14px;
        margin-top: 10px;
      }

      .glass-card {
        width: clamp(170px, 35vw, 240px) !important;
      }

      .telemetry-group {
        position: relative;
        right: auto;
        top: auto;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 16px;
        margin-top: 10px;
      }
    }

    @media (max-width: 640px) {
      .hero-content {
        padding: 85px 20px 30px;
        gap: 24px;
      }

      .headline {
        font-size: clamp(1.9rem, 7.5vw, 3.2rem);
      }

      .lede {
        font-size: 0.95rem;
        line-height: 1.55;
      }

      .pill-wrap {
        width: 100%;
      }

      .pill-button {
        width: 100%;
        justify-content: center;
        padding: 14px 24px;
      }

      .right-col {
        flex-direction: row;
        flex-wrap: wrap;
        width: 100%;
        gap: 12px;
      }

      .glass-card {
        width: clamp(140px, 44vw, 180px) !important;
        min-width: 0;
      }

      .telemetry-group {
        flex-direction: column;
        gap: 10px;
        width: 100%;
      }
    }
  </style>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
</head>
<body>
  <canvas id="gl-canvas"></canvas>
  <div class="veil"></div>

  <div class="hero-content">
    <div class="left-col">
      <div class="brand-tag">${eyebrow}</div>
      <h1 class="headline">${title}</h1>
      <p class="lede">${lede}</p>

      <div class="pill-wrap">
        <button class="pill-button" id="hero-main-cta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <span>${ctaText}</span>
        </button>
      </div>
    </div>

    <div class="right-col">
      <div class="glass-card" id="hero-card-1">
        <img src="${card1Img}" alt="${card1Title}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=600&auto=format&fit=crop&q=80'">
        <div class="card-info">
          <div class="card-subtitle">${card1Sub}</div>
          <div class="card-title">${card1Title}</div>
        </div>
        <button class="card-action-btn">&nearr;</button>
      </div>

      <div class="glass-card" id="hero-card-2">
        <img src="${card2Img}" alt="${card2Title}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80'">
        <div class="card-info">
          <div class="card-subtitle">${card2Sub}</div>
          <div class="card-title">${card2Title}</div>
        </div>
        <button class="card-action-btn">&nearr;</button>
      </div>
    </div>
  </div>

  <div class="telemetry-group">
    <div class="telemetry-badge">
      <div class="telemetry-dot"></div>
      <span>${badge1}</span>
    </div>
    <div class="telemetry-badge">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      <span>${badge2}</span>
    </div>
  </div>

  <script>
    (function() {
      // ── Interactive Navigation Buttons ──────────────────
      document.getElementById('hero-main-cta')?.addEventListener('click', function() {
        window.parent.postMessage({ type: 'NOOR_NAVIGATE', url: '${ctaLink}' }, '*');
      });

      document.getElementById('hero-card-1')?.addEventListener('click', function() {
        window.parent.postMessage({ type: 'NOOR_NAVIGATE', url: '${card1Link}' }, '*');
      });

      document.getElementById('hero-card-2')?.addEventListener('click', function() {
        window.parent.postMessage({ type: 'NOOR_NAVIGATE', url: '${card2Link}' }, '*');
      });

      // ── 3D Scene Initialization ──────────────────────
      const canvas = document.getElementById('gl-canvas');
      if (!canvas) return;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x161514, 0.07);

      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 7);

      const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const ambientLight = new THREE.AmbientLight(0xf5e1c4, 0.9);
      scene.add(ambientLight);

      const flameLight = new THREE.PointLight(0xe2b978, 3.5, 15);
      flameLight.position.set(0, -1, 3);
      scene.add(flameLight);

      const emeraldSpot = new THREE.SpotLight(0x73a985, 2.0);
      emeraldSpot.position.set(-5, 4, 3);
      scene.add(emeraldSpot);

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.5, -3.5, -1),
        new THREE.Vector3(-2.5, -0.5, 0.5),
        new THREE.Vector3(0.5, 1.8, 0),
        new THREE.Vector3(3.2, 0.2, -1),
        new THREE.Vector3(4.8, -3.5, -2)
      ]);

      const tubeGeo = new THREE.TubeGeometry(curve, 80, 0.7, 24, false);
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0x2e2722,
        roughness: 0.3,
        metalness: 0.7,
      });

      const goldMesh = new THREE.Mesh(tubeGeo, goldMat);
      scene.add(goldMesh);

      const ringGeo = new THREE.TorusGeometry(1.8, 0.08, 16, 100);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xe2b978,
        roughness: 0.2,
        metalness: 0.9
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 3;
      ringMesh.position.set(-0.5, 0.2, 0);
      scene.add(ringMesh);

      const particleCount = 220;
      const particleGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 14;
        positions[i + 1] = (Math.random() - 0.5) * 9;
        positions[i + 2] = (Math.random() - 0.5) * 6;
      }

      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const particleMat = new THREE.PointsMaterial({
        color: 0xe2b978,
        size: 0.06,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;

      window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      });

      window.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches.length > 0) {
          mouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
          mouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
        }
      }, { passive: true });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      const clock = new THREE.Clock();

      function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        flameLight.intensity = 3.2 + Math.sin(elapsedTime * 8) * 0.4 + Math.cos(elapsedTime * 13) * 0.2;

        targetX += (mouseX * 0.4 - targetX) * 0.05;
        targetY += (-mouseY * 0.3 - targetY) * 0.05;
        camera.position.x = targetX;
        camera.position.y = targetY;
        camera.lookAt(0, 0, 0);

        goldMesh.rotation.z = Math.sin(elapsedTime * 0.3) * 0.03;
        ringMesh.rotation.y = elapsedTime * 0.2;
        ringMesh.rotation.z = Math.sin(elapsedTime * 0.4) * 0.1;

        const posAttr = particleGeo.attributes.position;
        for (let i = 1; i < particleCount * 3; i += 3) {
          posAttr.array[i] += 0.003;
          if (posAttr.array[i] > 4.5) posAttr.array[i] = -4.5;
        }
        posAttr.needsUpdate = true;

        renderer.render(scene, camera);
      }

      animate();
    })();
  </script>
</body>
</html>`;
}

export const DEFAULT_INNER_GREEN_SOURCE = getSylvaHeroSource();
