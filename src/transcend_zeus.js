/**
 * [RIFT STRIKE PUZZLE · 6성 초월 제우스 전용 전투 연출 & 캔버스 뇌창 투사체 VFX 모듈]
 * - images/characters/zeus_transcend.webp (왕좌에 앉은 기본 초월 스프라이트)
 * - images/characters/zeus_transcend_attack.webp (짧은 번개 창 소환·사출 포즈)
 * - images/characters/zeus_transcend_illust.webp (보관함·상세창 일러스트)
 *
 * 연출 특징:
 * 1) 제우스 본체는 직접 달려나가지 않고 왕좌에 앉아 공중 부유 상태로 공격 포즈로 전환
 * 2) 제우스 주변 5~7개 지점에 짧은 금빛·청백색 뇌창(Lightning Spears)이 순차 생성되어 차징
 * 3) 상대 유닛을 향해 고속 유도 궤적으로 연속 발사되며 명중 시 프랙탈 낙뢰와 감전 스파크 폭발
 */
(function() {
  const ASSETS = {
    idle: 'images/characters/zeus_transcend.webp',
    attack: 'images/characters/zeus_transcend_attack.webp',
    illust: 'images/characters/zeus_transcend_illust.webp'
  };

  const preloaded = {};
  Object.entries(ASSETS).forEach(([k, src]) => {
    const im = new Image();
    im.src = src;
    preloaded[k] = im;
  });

  let vfxCanvas = null;
  let vfxCtx = null;
  let activeSpears = [];
  let activeBolts = [];
  let activeShockwaves = [];
  let activeParticles = [];
  let flashAlpha = 0;
  let loopRunning = false;

  function ensureArenaVfxCanvas() {
    const appEl = document.getElementById('app');
    if (!appEl) return null;
    if (!vfxCanvas || !appEl.contains(vfxCanvas)) {
      vfxCanvas = document.getElementById('transcendZeusVfxCanvas');
      if (!vfxCanvas) {
        vfxCanvas = document.createElement('canvas');
        vfxCanvas.id = 'transcendZeusVfxCanvas';
        appEl.appendChild(vfxCanvas);
      }
      vfxCtx = vfxCanvas.getContext('2d');
    }
    const rect = appEl.getBoundingClientRect();
    if (vfxCanvas.width !== Math.round(rect.width) || vfxCanvas.height !== Math.round(rect.height)) {
      vfxCanvas.width = Math.max(320, Math.round(rect.width));
      vfxCanvas.height = Math.max(480, Math.round(rect.height));
    }
    if (!loopRunning) {
      loopRunning = true;
      requestAnimationFrame(renderVfxLoop);
    }
    return vfxCanvas;
  }

  function generateFractalBolt(x1, y1, x2, y2, displace) {
    if (displace < 3.5) {
      return [{ x1, y1, x2, y2 }];
    }
    const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
    const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.7;
    return [
      ...generateFractalBolt(x1, y1, midX, midY, displace * 0.52),
      ...generateFractalBolt(midX, midY, x2, y2, displace * 0.52)
    ];
  }

  function drawShortLightningSpear(ctx, x, y, angle, length, scale, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.globalCompositeOperation = 'lighter';

    // Outer electric aura
    const grad = ctx.createLinearGradient(-length * 0.55, 0, length * 0.55, 0);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    grad.addColorStop(0.25, 'rgba(56, 189, 248, 0.85)');
    grad.addColorStop(0.65, 'rgba(253, 224, 71, 0.95)');
    grad.addColorStop(1, '#ffffff');

    // Jagged lightning spear body
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(length * 0.58, 0);
    ctx.lineTo(length * 0.14, -7.5);
    ctx.lineTo(length * 0.22, -2.5);
    ctx.lineTo(-length * 0.52, -4.2);
    ctx.lineTo(-length * 0.34, 0);
    ctx.lineTo(-length * 0.52, 4.2);
    ctx.lineTo(length * 0.22, 2.5);
    ctx.lineTo(length * 0.14, 7.5);
    ctx.closePath();
    ctx.fill();

    // Bright white-gold core
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(length * 0.52, 0);
    ctx.lineTo(length * 0.12, -3.2);
    ctx.lineTo(-length * 0.38, 0);
    ctx.lineTo(length * 0.12, 3.2);
    ctx.closePath();
    ctx.fill();

    // Crackling mini-arcs around the spear
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-length * 0.35, -3);
    ctx.lineTo(-length * 0.05, -9 + (Math.random() - 0.5) * 4);
    ctx.lineTo(length * 0.25, -4);
    ctx.stroke();

    ctx.restore();
  }

  function spawnImpactBurst(x, y, isUlt) {
    flashAlpha = Math.max(flashAlpha, isUlt ? 0.45 : 0.22);
    activeShockwaves.push({
      x,
      y,
      r: 8,
      maxR: isUlt ? 150 : 92,
      color: '#fde047',
      lw: isUlt ? 5 : 3.5,
      life: 0,
      maxLife: 20
    });
    activeShockwaves.push({
      x,
      y,
      r: 5,
      maxR: isUlt ? 110 : 66,
      color: '#38bdf8',
      lw: 3,
      life: 0,
      maxLife: 18
    });

    const boltCount = isUlt ? 4 : 2;
    for (let b = 0; b < boltCount; b++) {
      const sx = x + (Math.random() - 0.5) * (isUlt ? 120 : 70);
      const sy = Math.max(10, y - (isUlt ? 140 : 85));
      activeBolts.push({
        segs: generateFractalBolt(sx, sy, x + (Math.random() - 0.5) * 18, y + (Math.random() - 0.5) * 18, 34),
        life: 0,
        maxLife: 14
      });
    }

    const pCount = isUlt ? 34 : 18;
    for (let i = 0; i < pCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.8 + Math.random() * 8.5;
      activeParticles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2.2 + Math.random() * 3.8,
        color: i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? '#fde047' : '#38bdf8'),
        life: 0,
        maxLife: 18 + Math.random() * 12
      });
    }
  }

  function renderVfxLoop() {
    if (!vfxCanvas || !vfxCtx) {
      loopRunning = false;
      return;
    }
    const W = vfxCanvas.width;
    const H = vfxCanvas.height;
    vfxCtx.clearRect(0, 0, W, H);

    if (flashAlpha > 0.01) {
      vfxCtx.save();
      vfxCtx.fillStyle = '#fef08a';
      vfxCtx.globalAlpha = flashAlpha;
      vfxCtx.fillRect(0, 0, W, H);
      vfxCtx.restore();
      flashAlpha *= 0.82;
    }

    // 1. Short lightning spears orbiting/charging around Zeus, then launching at target
    for (let i = activeSpears.length - 1; i >= 0; i--) {
      const sp = activeSpears[i];
      sp.life++;

      if (sp.life < sp.launchFrame) {
        // Charging & hovering around Zeus
        const cp = Math.min(1, sp.life / Math.max(1, sp.launchFrame * 0.65));
        const hoverY = Math.sin((sp.life + sp.seed) * 0.25) * 4;
        sp.x = sp.spawnX;
        sp.y = sp.spawnY + hoverY;
        const aimAngle = Math.atan2(sp.targetY - sp.y, sp.targetX - sp.x);
        sp.angle = aimAngle;

        // Charging ring glow
        vfxCtx.save();
        vfxCtx.globalCompositeOperation = 'lighter';
        vfxCtx.strokeStyle = 'rgba(125, 211, 252, ' + (0.65 * (1 - cp * 0.4)) + ')';
        vfxCtx.lineWidth = 2;
        vfxCtx.beginPath();
        vfxCtx.arc(sp.x, sp.y, (1 - cp) * 18 + 6, 0, Math.PI * 2);
        vfxCtx.stroke();
        vfxCtx.restore();

        drawShortLightningSpear(vfxCtx, sp.x, sp.y, sp.angle, sp.length, 0.5 + cp * 0.5, cp);
      } else {
        // High-speed flight toward target
        const flightDur = sp.flightFrames;
        const fp = (sp.life - sp.launchFrame) / flightDur;
        if (fp >= 1) {
          spawnImpactBurst(sp.targetX, sp.targetY, sp.isUlt);
          activeSpears.splice(i, 1);
          continue;
        }
        const ease = fp * fp * (2 - fp * 0.3);
        const curX = sp.spawnX + (sp.targetX - sp.spawnX) * Math.min(1, ease);
        const curY = sp.spawnY + (sp.targetY - sp.spawnY) * Math.min(1, ease) + Math.sin(fp * Math.PI) * sp.arcOffset;
        const dx = curX - sp.x;
        const dy = curY - sp.y;
        sp.angle = Math.atan2(dy, dx);
        sp.x = curX;
        sp.y = curY;

        // Motion trail
        vfxCtx.save();
        vfxCtx.globalCompositeOperation = 'lighter';
        vfxCtx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        vfxCtx.lineWidth = 3;
        vfxCtx.beginPath();
        vfxCtx.moveTo(sp.x - Math.cos(sp.angle) * 44, sp.y - Math.sin(sp.angle) * 44);
        vfxCtx.lineTo(sp.x, sp.y);
        vfxCtx.stroke();
        vfxCtx.restore();

        drawShortLightningSpear(vfxCtx, sp.x, sp.y, sp.angle, sp.length * 1.15, 1.05, 1);
      }
    }

    // 2. Impact fractal bolts
    for (let i = activeBolts.length - 1; i >= 0; i--) {
      const b = activeBolts[i];
      b.life++;
      const p = b.life / b.maxLife;
      if (p >= 1) {
        activeBolts.splice(i, 1);
        continue;
      }
      vfxCtx.save();
      vfxCtx.globalCompositeOperation = 'lighter';
      vfxCtx.globalAlpha = 1 - p;
      vfxCtx.strokeStyle = '#38bdf8';
      vfxCtx.lineWidth = 5 * (1 - p * 0.5);
      b.segs.forEach(s => {
        vfxCtx.beginPath();
        vfxCtx.moveTo(s.x1, s.y1);
        vfxCtx.lineTo(s.x2, s.y2);
        vfxCtx.stroke();
      });
      vfxCtx.strokeStyle = '#ffffff';
      vfxCtx.lineWidth = 2;
      b.segs.forEach(s => {
        vfxCtx.beginPath();
        vfxCtx.moveTo(s.x1, s.y1);
        vfxCtx.lineTo(s.x2, s.y2);
        vfxCtx.stroke();
      });
      vfxCtx.restore();
    }

    // 3. Shockwaves
    for (let i = activeShockwaves.length - 1; i >= 0; i--) {
      const sw = activeShockwaves[i];
      sw.life++;
      const p = sw.life / sw.maxLife;
      if (p >= 1) {
        activeShockwaves.splice(i, 1);
        continue;
      }
      const r = sw.r + (sw.maxR - sw.r) * (1 - Math.pow(1 - p, 2));
      vfxCtx.save();
      vfxCtx.globalCompositeOperation = 'lighter';
      vfxCtx.globalAlpha = 1 - p;
      vfxCtx.strokeStyle = sw.color;
      vfxCtx.lineWidth = sw.lw * (1 - p * 0.6);
      vfxCtx.beginPath();
      vfxCtx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
      vfxCtx.stroke();
      vfxCtx.restore();
    }

    // 4. Electric sparks
    for (let i = activeParticles.length - 1; i >= 0; i--) {
      const pt = activeParticles[i];
      pt.life++;
      const p = pt.life / pt.maxLife;
      if (p >= 1) {
        activeParticles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vx *= 0.91;
      pt.vy *= 0.91;
      vfxCtx.save();
      vfxCtx.globalCompositeOperation = 'lighter';
      vfxCtx.globalAlpha = 1 - p;
      vfxCtx.fillStyle = pt.color;
      vfxCtx.beginPath();
      vfxCtx.arc(pt.x, pt.y, pt.size * (1 - p * 0.5), 0, Math.PI * 2);
      vfxCtx.fill();
      vfxCtx.restore();
    }

    if (
      activeSpears.length > 0 ||
      activeBolts.length > 0 ||
      activeShockwaves.length > 0 ||
      activeParticles.length > 0 ||
      flashAlpha > 0.01
    ) {
      requestAnimationFrame(renderVfxLoop);
    } else {
      vfxCtx.clearRect(0, 0, W, H);
      loopRunning = false;
    }
  }

  function getUnitCenterInApp(unitDomId) {
    const appEl = document.getElementById('app');
    const unitEl = document.getElementById(unitDomId);
    if (!appEl || !unitEl) return { x: 260, y: 150 };
    const aRect = appEl.getBoundingClientRect();
    const uRect = unitEl.getBoundingClientRect();
    return {
      x: (uRect.left - aRect.left) + uRect.width * 0.5,
      y: (uRect.top - aRect.top) + uRect.height * 0.45
    };
  }

  function spawnZeusLightningVolley(isAllyAttacking, isUlt = false) {
    if (!ensureArenaVfxCanvas()) return;
    const src = getUnitCenterInApp(isAllyAttacking ? 'allySdUnit' : 'enemySdUnit');
    const dst = getUnitCenterInApp(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');

    // Orbit offsets around Zeus's throne where short lightning spears materialize
    const offsets = isUlt
      ? [
          { dx: -52, dy: -46, arc: -26 },
          { dx:  52, dy: -46, arc: -22 },
          { dx: -66, dy:  -8, arc: -10 },
          { dx:  66, dy:  -8, arc:  10 },
          { dx: -48, dy:  34, arc:  22 },
          { dx:  48, dy:  34, arc:  26 },
          { dx:   0, dy: -62, arc: -32 }
        ]
      : [
          { dx: -48, dy: -38, arc: -18 },
          { dx:  48, dy: -38, arc: -14 },
          { dx: -58, dy:   6, arc:   6 },
          { dx:  58, dy:   6, arc:  12 },
          { dx:   0, dy: -52, arc: -22 }
        ];

    offsets.forEach((off, idx) => {
      const sx = src.x + off.dx;
      const sy = src.y + off.dy;
      const tx = dst.x + (Math.random() - 0.5) * 26;
      const ty = dst.y + (Math.random() - 0.5) * 26;
      activeSpears.push({
        x: sx,
        y: sy,
        spawnX: sx,
        spawnY: sy,
        targetX: tx,
        targetY: ty,
        angle: Math.atan2(ty - sy, tx - sx),
        length: isUlt ? 66 : 52,
        arcOffset: off.arc,
        launchFrame: 12 + idx * 3,
        flightFrames: 11,
        life: 0,
        seed: idx * 7,
        isUlt
      });
    });
  }

  window.TranscendZeusFX = {
    playBasicAttack(isAllyAttacking, attackerOnLeft) {
      const spriteWrap = document.getElementById(isAllyAttacking ? 'allySdSprite' : 'enemySdSprite');
      const unitEl = document.getElementById(isAllyAttacking ? 'allySdUnit' : 'enemySdUnit');
      const imgEl = spriteWrap ? spriteWrap.querySelector('img') : null;
      const prevSrc = imgEl ? imgEl.src : ASSETS.idle;

      if (unitEl) {
        unitEl.classList.remove('sd-idle', 'atk-r', 'atk-l', 'transcend-zeus-atk-r', 'transcend-zeus-atk-l');
        void unitEl.offsetWidth;
        unitEl.classList.add(attackerOnLeft ? 'transcend-zeus-atk-r' : 'transcend-zeus-atk-l');
      }
      if (imgEl) {
        setTimeout(() => { imgEl.src = ASSETS.attack; }, 110);
      }
      setTimeout(() => {
        spawnZeusLightningVolley(isAllyAttacking, false);
      }, 150);
      setTimeout(() => {
        if (imgEl) imgEl.src = prevSrc;
      }, 860);
    },

    playUltimateVolley(isAllyAttacking, attackerOnLeft) {
      const spriteWrap = document.getElementById(isAllyAttacking ? 'allySdSprite' : 'enemySdSprite');
      const unitEl = document.getElementById(isAllyAttacking ? 'allySdUnit' : 'enemySdUnit');
      const imgEl = spriteWrap ? spriteWrap.querySelector('img') : null;
      const prevSrc = imgEl ? imgEl.src : ASSETS.idle;

      if (unitEl) {
        unitEl.classList.remove('sd-idle', 'atk-r', 'atk-l', 'transcend-zeus-atk-r', 'transcend-zeus-atk-l');
        void unitEl.offsetWidth;
        unitEl.classList.add(attackerOnLeft ? 'transcend-zeus-atk-r' : 'transcend-zeus-atk-l');
      }
      if (imgEl) {
        setTimeout(() => { imgEl.src = ASSETS.attack; }, 90);
      }
      setTimeout(() => {
        spawnZeusLightningVolley(isAllyAttacking, true);
      }, 130);
      setTimeout(() => {
        if (imgEl) imgEl.src = prevSrc;
      }, 1050);
    }
  };
})();
