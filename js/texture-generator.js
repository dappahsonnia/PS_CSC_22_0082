/**
 * Procedural Texture Generator
 * Generates all required textures as canvas elements and saves them to a-assets.
 * These serve as high-quality procedural replacements for .jpg textures.
 */

const TextureGenerator = {
  textures: {},
  canvas: null,
  ctx: null,

  init: function () {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 512;
    this.ctx = this.canvas.getContext('2d');
    this.generateAll();
  },

  createCanvas: function (w, h) {
    const c = document.createElement('canvas');
    c.width = w || 512;
    c.height = h || 512;
    return c;
  },

  /* ─── Marble Floor ─── */
  generateMarbleFloor: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    // Base white/cream
    ctx.fillStyle = '#f0ebe3';
    ctx.fillRect(0, 0, 512, 512);
    // Veins
    ctx.strokeStyle = 'rgba(180, 170, 160, 0.3)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      let x = Math.random() * 512;
      let y = Math.random() * 512;
      ctx.moveTo(x, y);
      for (let j = 0; j < 5; j++) {
        x += (Math.random() - 0.5) * 150;
        y += (Math.random() - 0.5) * 150;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // Subtle grey veins
    ctx.strokeStyle = 'rgba(140, 135, 130, 0.2)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      let x = Math.random() * 512;
      let y = Math.random() * 512;
      ctx.moveTo(x, y);
      for (let j = 0; j < 4; j++) {
        x += (Math.random() - 0.5) * 200;
        y += (Math.random() - 0.5) * 200;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // Noise overlay
    for (let i = 0; i < 5000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 200 + Math.random() * 55;
      ctx.fillStyle = `rgba(${v},${v},${v},0.1)`;
      ctx.fillRect(x, y, 2, 2);
    }
    this.textures['marble-floor'] = c;
    return c;
  },

  /* ─── Wood Floor ─── */
  generateWoodFloor: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c8a882';
    ctx.fillRect(0, 0, 512, 512);
    // Wood planks
    const plankH = 64;
    for (let y = 0; y < 512; y += plankH) {
      const offset = (Math.floor(y / plankH) % 2) * 128;
      for (let x = -128 + offset; x < 640; x += 256) {
        const shade = 180 + Math.random() * 30;
        ctx.fillStyle = `rgb(${shade}, ${shade * 0.78}, ${shade * 0.6})`;
        ctx.fillRect(x, y, 254, plankH - 2);
        // Wood grain lines
        ctx.strokeStyle = `rgba(100, 70, 40, 0.15)`;
        ctx.lineWidth = 0.5;
        for (let g = 0; g < 8; g++) {
          const gy = y + 4 + Math.random() * (plankH - 8);
          ctx.beginPath();
          ctx.moveTo(x, gy);
          ctx.lineTo(x + 254, gy + (Math.random() - 0.5) * 4);
          ctx.stroke();
        }
      }
      // Plank gap
      ctx.fillStyle = 'rgba(80, 50, 30, 0.3)';
      ctx.fillRect(0, y + plankH - 2, 512, 2);
    }
    this.textures['wood-floor'] = c;
    return c;
  },

  /* ─── White Wall ─── */
  generateWhiteWall: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f5f2ee';
    ctx.fillRect(0, 0, 512, 512);
    // Subtle texture
    for (let i = 0; i < 8000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 230 + Math.random() * 25;
      ctx.fillStyle = `rgba(${v},${v},${v - 5},0.08)`;
      ctx.fillRect(x, y, 3, 3);
    }
    this.textures['wall-white'] = c;
    return c;
  },

  /* ─── Accent Wall ─── */
  generateAccentWall: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 5000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 40 + Math.random() * 30;
      ctx.fillStyle = `rgba(${v},${v},${v},0.1)`;
      ctx.fillRect(x, y, 2, 2);
    }
    this.textures['wall-accent'] = c;
    return c;
  },

  /* ─── Concrete ─── */
  generateConcrete: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c8c4be';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 10000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 160 + Math.random() * 60;
      ctx.fillStyle = `rgba(${v},${v},${v - 5},0.08)`;
      ctx.fillRect(x, y, 2, 2);
    }
    this.textures['concrete'] = c;
    return c;
  },

  /* ─── Pool Tile ─── */
  generatePoolTile: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#4a90b8';
    ctx.fillRect(0, 0, 512, 512);
    const tileSize = 32;
    for (let y = 0; y < 512; y += tileSize) {
      for (let x = 0; x < 512; x += tileSize) {
        const shade = 70 + Math.random() * 30;
        ctx.fillStyle = `rgb(${shade}, ${shade + 60}, ${shade + 100})`;
        ctx.fillRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
      }
    }
    this.textures['pool-tile'] = c;
    return c;
  },

  /* ─── Water Normal ─── */
  generateWaterNormal: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#8080ff';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 4) {
      for (let x = 0; x < 512; x += 4) {
        const nx = 128 + Math.sin(x * 0.05 + y * 0.03) * 40 + Math.random() * 20;
        const ny = 128 + Math.cos(y * 0.04 + x * 0.02) * 40 + Math.random() * 20;
        ctx.fillStyle = `rgb(${nx}, ${ny}, 240)`;
        ctx.fillRect(x, y, 4, 4);
      }
    }
    this.textures['water-normal'] = c;
    return c;
  },

  /* ─── Grass ─── */
  generateGrass: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3a7d2a';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 15000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const g = 80 + Math.random() * 80;
      ctx.fillStyle = `rgba(${g * 0.4}, ${g + 40}, ${g * 0.3}, 0.15)`;
      ctx.fillRect(x, y, 1, 3 + Math.random() * 4);
    }
    this.textures['grass'] = c;
    return c;
  },

  /* ─── Kitchen Counter ─── */
  generateKitchenCounter: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, 0, 512, 512);
    // Granite speckle
    for (let i = 0; i < 20000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = Math.random() * 80;
      ctx.fillStyle = `rgba(${v + 20}, ${v + 20}, ${v + 25}, 0.15)`;
      ctx.fillRect(x, y, 1, 1);
    }
    // Slight shine streaks
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = 'rgba(100, 100, 110, 0.1)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, Math.random() * 512);
      ctx.lineTo(512, Math.random() * 512);
      ctx.stroke();
    }
    this.textures['kitchen-counter'] = c;
    return c;
  },

  /* ─── Fabric Sofa ─── */
  generateFabricSofa: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6b6b6b';
    ctx.fillRect(0, 0, 512, 512);
    // Fabric weave
    for (let y = 0; y < 512; y += 2) {
      for (let x = 0; x < 512; x += 2) {
        const v = 90 + Math.random() * 30;
        ctx.fillStyle = `rgb(${v}, ${v}, ${v})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    this.textures['fabric-sofa'] = c;
    return c;
  },

  /* ─── Fabric Bed ─── */
  generateFabricBed: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e8e0d4';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 2) {
      for (let x = 0; x < 512; x += 2) {
        const v = 210 + Math.random() * 30;
        ctx.fillStyle = `rgb(${v}, ${v - 5}, ${v - 15})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    this.textures['fabric-bed'] = c;
    return c;
  },

  /* ─── Wood Table ─── */
  generateWoodTable: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5c3d2e';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(40, 25, 15, 0.2)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 40; i++) {
      const y = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + (Math.random() - 0.5) * 10);
      ctx.stroke();
    }
    this.textures['wood-table'] = c;
    return c;
  },

  /* ─── Wood Cabinet ─── */
  generateWoodCabinet: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#7a5c42';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(50, 35, 20, 0.15)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 30; i++) {
      const y = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + (Math.random() - 0.5) * 8);
      ctx.stroke();
    }
    this.textures['wood-cabinet'] = c;
    return c;
  },

  /* ─── Curtain ─── */
  generateCurtain: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d5cfc5';
    ctx.fillRect(0, 0, 512, 512);
    // Vertical folds
    for (let x = 0; x < 512; x += 24) {
      const grad = ctx.createLinearGradient(x, 0, x + 24, 0);
      grad.addColorStop(0, 'rgba(0,0,0,0.06)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.06)');
      grad.addColorStop(1, 'rgba(0,0,0,0.06)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, 0, 24, 512);
    }
    this.textures['curtain'] = c;
    return c;
  },

  /* ─── Rug ─── */
  generateRug: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#8b7355';
    ctx.fillRect(0, 0, 512, 512);
    // Border
    ctx.strokeStyle = '#6b5335';
    ctx.lineWidth = 20;
    ctx.strokeRect(30, 30, 452, 452);
    ctx.strokeStyle = '#a08868';
    ctx.lineWidth = 4;
    ctx.strokeRect(50, 50, 412, 412);
    // Inner pattern
    for (let i = 0; i < 8000; i++) {
      const x = 60 + Math.random() * 392;
      const y = 60 + Math.random() * 392;
      const v = 120 + Math.random() * 40;
      ctx.fillStyle = `rgba(${v}, ${v * 0.8}, ${v * 0.6}, 0.1)`;
      ctx.fillRect(x, y, 2, 2);
    }
    this.textures['rug'] = c;
    return c;
  },

  /* ─── Stone Patio ─── */
  generateStonePatio: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d4c8b8';
    ctx.fillRect(0, 0, 512, 512);
    // Tile pattern
    const ts = 64;
    for (let y = 0; y < 512; y += ts) {
      for (let x = 0; x < 512; x += ts) {
        const v = 190 + Math.random() * 30;
        ctx.fillStyle = `rgb(${v}, ${v - 5}, ${v - 15})`;
        ctx.fillRect(x + 1, y + 1, ts - 2, ts - 2);
      }
    }
    this.textures['stone-patio'] = c;
    return c;
  },

  /* ─── Tree Bark ─── */
  generateTreeBark: function () {
    const c = this.createCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5a4030';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 50; i++) {
      const y = Math.random() * 256;
      ctx.strokeStyle = `rgba(30, 20, 10, ${0.1 + Math.random() * 0.2})`;
      ctx.lineWidth = 1 + Math.random() * 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + (Math.random() - 0.5) * 20);
      ctx.stroke();
    }
    this.textures['tree-bark'] = c;
    return c;
  },

  /* ─── Leaf (Green) ─── */
  generateLeaf: function () {
    const c = this.createCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2d5a1e';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5000; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const g = 60 + Math.random() * 100;
      ctx.fillStyle = `rgba(${g * 0.3}, ${g}, ${g * 0.2}, 0.12)`;
      ctx.fillRect(x, y, 3, 3);
    }
    this.textures['leaf'] = c;
    return c;
  },

  /* ─── Sky Dusk ─── */
  generateSkyDusk: function () {
    const c = this.createCanvas(1024, 512);
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#0a1628');
    grad.addColorStop(0.3, '#1a2a4a');
    grad.addColorStop(0.5, '#2a4a6a');
    grad.addColorStop(0.7, '#d4804a');
    grad.addColorStop(0.85, '#e8a060');
    grad.addColorStop(1, '#f0c888');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);
    // Stars on top portion
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * 1024;
      const y = Math.random() * 200;
      const s = Math.random() * 2;
      ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.7})`;
      ctx.beginPath();
      ctx.arc(x, y, s, 0, Math.PI * 2);
      ctx.fill();
    }
    this.textures['sky-dusk'] = c;
    return c;
  },

  /* ─── Metallic Corrugated Wall ─── */
  generateMetallicWall: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    // Dark metallic base
    ctx.fillStyle = '#2a2a30';
    ctx.fillRect(0, 0, 512, 512);
    // Corrugated ridges (horizontal ribbed pattern)
    const ribHeight = 18;
    for (let y = 0; y < 512; y += ribHeight) {
      // Alternating light/dark ridges for 3D corrugation effect
      const grad = ctx.createLinearGradient(0, y, 0, y + ribHeight);
      const baseLight = 55 + Math.random() * 15;
      grad.addColorStop(0, `rgb(${baseLight + 30}, ${baseLight + 28}, ${baseLight + 25})`);
      grad.addColorStop(0.3, `rgb(${baseLight + 50}, ${baseLight + 46}, ${baseLight + 42})`);
      grad.addColorStop(0.5, `rgb(${baseLight + 35}, ${baseLight + 32}, ${baseLight + 28})`);
      grad.addColorStop(0.7, `rgb(${baseLight + 15}, ${baseLight + 13}, ${baseLight + 10})`);
      grad.addColorStop(1, `rgb(${baseLight}, ${baseLight - 2}, ${baseLight - 5})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, 512, ribHeight);
    }
    // Metallic highlight streaks (diagonal shimmer)
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const len = 40 + Math.random() * 80;
      ctx.strokeStyle = `rgba(180, 175, 165, ${0.06 + Math.random() * 0.08})`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y + (Math.random() - 0.5) * 10);
      ctx.stroke();
    }
    // Fine grain noise for metal texture
    for (let i = 0; i < 12000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 30 + Math.random() * 50;
      ctx.fillStyle = `rgba(${v}, ${v}, ${v + 5}, 0.06)`;
      ctx.fillRect(x, y, 1, 1);
    }
    this.textures['metallic-wall'] = c;
    return c;
  },

  /* ─── Glass ─── */
  generateGlass: function () {
    const c = this.createCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(180, 210, 230, 0.25)';
    ctx.fillRect(0, 0, 256, 256);
    // Subtle reflection streaks
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, 'rgba(255,255,255,0.05)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.15)');
    grad.addColorStop(1, 'rgba(255,255,255,0.05)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    this.textures['glass'] = c;
    return c;
  },

  /* ─── Pebbles ─── */
  generatePebbles: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#666'; // Mortar/soil color
    ctx.fillRect(0, 0, 512, 512);

    const stoneColors = ['#999', '#aaa', '#bbb', '#c8c4be', '#888', '#777', '#d4c8b8'];

    for (let i = 0; i < 2000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 4 + Math.random() * 8;
      const color = stoneColors[Math.floor(Math.random() * stoneColors.length)];

      // Shadow/depth
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.arc(x + 2, y + 2, r, 0, Math.PI * 2);
      ctx.fill();

      // Stone
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      // Highlight
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.beginPath();
      ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    this.textures['pebbles'] = c;
    return c;
  },

  /* ─── Ornate Door Wood ─── */
  generateOrnateWood: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    // Deep dark mahogany base
    ctx.fillStyle = '#3d1e10';
    ctx.fillRect(0, 0, 512, 512);

    // Wood grain
    ctx.strokeStyle = 'rgba(20, 10, 5, 0.4)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (Math.random() - 0.5) * 20, 512);
      ctx.stroke();
    }

    // Gold grain accents
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (Math.random() - 0.5) * 15, 512);
      ctx.stroke();
    }

    // Panel molding effect
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, 432, 200);
    ctx.strokeRect(40, 272, 432, 200);

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(42, 42, 428, 196);
    ctx.strokeRect(42, 274, 428, 196);

    this.textures['ornate-wood'] = c;
    return c;
  },

  /* ─── Generate All ─── */
  generateAll: function () {
    this.generateMarbleFloor();
    this.generateWoodFloor();
    this.generateWhiteWall();
    this.generateAccentWall();
    this.generateConcrete();
    this.generatePoolTile();
    this.generateWaterNormal();
    this.generateGrass();
    this.generateKitchenCounter();
    this.generateFabricSofa();
    this.generateFabricBed();
    this.generateWoodTable();
    this.generateWoodCabinet();
    this.generateCurtain();
    this.generateRug();
    this.generateStonePatio();
    this.generateTreeBark();
    this.generateLeaf();
    this.generateSkyDusk();
    this.generateGlass();
    this.generateMetallicWall();
    this.generatePebbles();
    this.generateOrnateWood();
    this.generateMauveFabric();
    this.generateFlutedWhite();
    this.generateFloralMural();
    this.generateCircularRug();
  },

  /* ─── Mauve Fabric ─── */
  generateMauveFabric: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#b398a6'; // Mauve/Dusty Rose base
    ctx.fillRect(0, 0, 512, 512);
    // Textile weave
    for (let y = 0; y < 512; y += 2) {
      for (let x = 0; x < 512; x += 2) {
        const v = 160 + Math.random() * 30;
        ctx.fillStyle = `rgba(${v}, ${v - 20}, ${v - 10}, 0.15)`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    // Vertical thread highlights
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    this.textures['fabric-mauve'] = c;
    return c;
  },

  /* ─── Fluted White Wood ─── */
  generateFlutedWhite: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f8f8f8';
    ctx.fillRect(0, 0, 512, 512);
    // Vertical fluting (ribs)
    const ribWidth = 16;
    for (let x = 0; x < 512; x += ribWidth) {
      const grad = ctx.createLinearGradient(x, 0, x + ribWidth, 0);
      grad.addColorStop(0, 'rgba(0,0,0,0.15)');
      grad.addColorStop(0.3, 'rgba(0,0,0,0.02)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.4)');
      grad.addColorStop(0.7, 'rgba(0,0,0,0.02)');
      grad.addColorStop(1, 'rgba(0,0,0,0.15)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, 0, ribWidth, 512);
    }
    this.textures['fluted-white'] = c;
    return c;
  },

  /* ─── Floral Mural ─── */
  generateFloralMural: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f0ede9'; // Creamy off-white
    ctx.fillRect(0, 0, 512, 512);

    // Abstract floral/branch sketches
    ctx.strokeStyle = 'rgba(120, 115, 110, 0.3)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      // Main branch
      ctx.beginPath();
      let x = 100 + Math.random() * 300;
      let y = 512;
      ctx.moveTo(x, y);
      for (let j = 0; j < 8; j++) {
        x += (Math.random() - 0.5) * 80;
        y -= 60;
        ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 40, y + 30, x, y);

        // Leaves/Flowers
        if (Math.random() > 0.3) {
          ctx.fillStyle = 'rgba(150, 145, 140, 0.2)';
          ctx.beginPath();
          ctx.ellipse(x, y, 10 + Math.random() * 10, 5 + Math.random() * 10, Math.random() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.stroke();
    }
    this.textures['floral-mural'] = c;
    return c;
  },

  /* ─── Circular Rug ─── */
  generateCircularRug: function () {
    const c = this.createCanvas(512, 512);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d8d4cf';
    ctx.fillRect(0, 0, 512, 512);
    // Concentric noise/texture
    ctx.translate(256, 256);
    for (let r = 0; r < 256; r += 2) {
      ctx.beginPath();
      const shade = 200 + Math.random() * 40;
      ctx.strokeStyle = `rgba(${shade}, ${shade * 0.95}, ${shade * 0.9}, 0.3)`;
      ctx.lineWidth = 2.5;
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Abstract patches
    for (let i = 0; i < 20; i++) {
      const x = (Math.random() - 0.5) * 400;
      const y = (Math.random() - 0.5) * 400;
      const rad = 20 + Math.random() * 80;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
      grad.addColorStop(0, 'rgba(255,255,255,0.1)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    this.textures['circular-rug'] = c;
    return c;
  },

  /* ─── Get texture as data URL for A-Frame ─── */
  getDataURL: function (name, format) {
    const canvas = this.textures[name];
    if (!canvas) {
      console.warn('Texture not found:', name);
      return '';
    }
    return canvas.toDataURL(format || 'image/jpeg', 0.9);
  },

  /* ─── Register all textures into A-Frame assets ─── */
  registerAssets: function (assetsEl) {
    Object.keys(this.textures).forEach(function (name) {
      const img = document.createElement('img');
      img.id = 'tex-' + name;
      img.src = this.getDataURL(name);
      img.crossOrigin = 'anonymous';
      assetsEl.appendChild(img);
    }.bind(this));
  },

  /* ─── Download all as .jpg files ─── */
  downloadAll: function () {
    Object.keys(this.textures).forEach(function (name) {
      const link = document.createElement('a');
      link.download = name + '.jpg';
      link.href = this.getDataURL(name, 'image/jpeg');
      link.click();
    }.bind(this));
  }
};
