/**
 * [RIFT STRIKE PUZZLE · 6성 초월 제우스 전용 전투 연출 & 3연속 관통 번개 VFX 모듈]
 * - images/characters/zeus_transcend.webp?v=9 (7등신 기본 스탠딩 스프라이트)
 * - images/characters/zeus_transcend_attack.webp?v=9 (제자리에서 손앞에 작은 번개 3개를 소환하는 공격 포즈)
 * - images/characters/zeus_transcend_illust.webp?v=9 (보관함·상세창 일러스트)
 * - images/vfx/zeus_transcend_bolt.webp?v=9 (작은 번개 투사체 VFX 스프라이트)
 * - images/cutins/transcend_zeus_cutin.webp (9:16 세로형 풀스크린 궁극기 컷신, 30프레임 3.0초)
 */
(function() {
  const ASSETS = {
    idle: 'images/characters/zeus_transcend.webp?v=9',
    attack: 'images/characters/zeus_transcend_attack.webp?v=9',
    illust: 'images/characters/zeus_transcend_illust.webp?v=9',
    boltVfx: 'images/vfx/zeus_transcend_bolt.webp?v=9',
    cutinGif: 'images/cutins/transcend_zeus_cutin.webp',
    cutinEnd: 'images/cutins/transcend_zeus_cutin_end.webp?v=10',
    cutinFallback: 'images/cutins/zeus_cutin_2.webp'
  };

  const preloaded = {};
  let cutinMemBlob = null;
  let warmedUp = false;

  async function warmupZeusAssets() {
    if (warmedUp) return;
    warmedUp = true;
    Object.entries(ASSETS).forEach(([k, src]) => {
      if (preloaded[k]) return;
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
      preloaded[k] = im;
    });
    ['images/vfx/zeus_overdrive_spear.webp?v=13', 'images/vfx/zeus_overdrive_impact.webp?v=13'].forEach((u) => {
      const im = new Image();
      im.decoding = 'async';
      im.src = u;
    });
    if (!cutinMemBlob) {
      try {
        const res = await fetch(ASSETS.cutinGif);
        if (res.ok) cutinMemBlob = await res.blob();
      } catch (_) {}
    }
  }

  let vfxCanvas = null;
  let vfxCtx = null;
  let activeBolts = [];
  let activeImpacts = [];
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

  function spawnPierceSparks(x, y, isUlt) {
    flashAlpha = Math.max(flashAlpha, isUlt ? 0.30 : 0.14);
    activeImpacts.push({
      x, y, r: 6, maxR: isUlt ? 95 : 58,
      color: '#fde047', lw: isUlt ? 3.5 : 2.5, life: 0, maxLife: 16
    });
    const cnt = isUlt ? 22 : 12;
    for (let i = 0; i < cnt; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 6.5;
      activeParticles.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        size: 1.8 + Math.random() * 2.8,
        color: i % 2 === 0 ? '#fef08a' : '#7dd3fc',
        life: 0, maxLife: 16 + Math.random() * 10
      });
    }
  }

  function drawBoltSprite(ctx, x, y, angle, w, h, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    const im = preloaded.boltVfx;
    if (im && im.complete && im.naturalWidth > 0) {
      ctx.drawImage(im, -w * 0.5, -h * 0.5, w, h);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * 0.45;
      ctx.drawImage(im, -w * 0.52, -h * 0.52, w * 1.04, h * 1.04);
    } else {
      ctx.globalCompositeOperation = 'lighter';
      const grad = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      grad.addColorStop(0, 'rgba(125,211,252,0)');
      grad.addColorStop(0.5, 'rgba(253,224,71,0.9)');
      grad.addColorStop(1, '#ffffff');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 0);
      ctx.lineTo(-w * 0.4, -h * 0.22);
      ctx.lineTo(-w * 0.25, 0);
      ctx.lineTo(-w * 0.4, h * 0.22);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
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
      vfxCtx.fillStyle = '#fef9c3';
      vfxCtx.globalAlpha = flashAlpha;
      vfxCtx.fillRect(0, 0, W, H);
      vfxCtx.restore();
      flashAlpha *= 0.80;
    }

    for (let i = activeBolts.length - 1; i >= 0; i--) {
      const b = activeBolts[i];
      b.life++;

      if (b.life <= b.chargeFrames) {
        // Charging in front of Zeus's outstretched hand
        const cp = Math.min(1, b.life / b.chargeFrames);
        const curX = b.startX;
        const curY = b.startY + Math.sin(b.life * 0.45 + b.seed) * 2.5;
        b.angle = Math.atan2(b.targetY - curY, b.targetX - curX);
        const scale = 0.55 + cp * 0.45;
        drawBoltSprite(vfxCtx, curX, curY, b.angle, b.w * scale, b.h * scale, 0.35 + cp * 0.65);
      } else {
        // Flying straight through target (piercing past the enemy along the vector)
        const fp = (b.life - b.chargeFrames) / b.flightFrames;
        if (fp >= 1.0) {
          activeBolts.splice(i, 1);
          continue;
        }
        // fp=0 at startX/startY, fp=0.58 passes straight through targetX/targetY, fp=1.0 pierces past!
        const travelRatio = fp * 1.72;
        const curX = b.startX + (b.targetX - b.startX) * travelRatio;
        const curY = b.startY + (b.targetY - b.startY) * travelRatio;
        b.angle = Math.atan2(b.targetY - b.startY, b.targetX - b.startX);

        if (!b.hitTriggered && travelRatio >= 0.98) {
          b.hitTriggered = true;
          spawnPierceSparks(b.targetX, b.targetY, b.isUlt);
        }

        const fadeAlpha = fp > 0.78 ? Math.max(0, 1 - (fp - 0.78) / 0.22) : 1.0;

        // Motion trail behind the bolt
        vfxCtx.save();
        vfxCtx.globalCompositeOperation = 'lighter';
        vfxCtx.globalAlpha = fadeAlpha * 0.42;
        vfxCtx.strokeStyle = b.seed === 1 ? '#fde047' : '#7dd3fc';
        vfxCtx.lineWidth = b.isUlt ? 4 : 3;
        vfxCtx.beginPath();
        vfxCtx.moveTo(curX - Math.cos(b.angle) * 62, curY - Math.sin(b.angle) * 62);
        vfxCtx.lineTo(curX, curY);
        vfxCtx.stroke();
        vfxCtx.restore();

        drawBoltSprite(vfxCtx, curX, curY, b.angle, b.w * 1.12, b.h * 1.12, fadeAlpha);
      }
    }

    for (let i = activeImpacts.length - 1; i >= 0; i--) {
      const imp = activeImpacts[i];
      imp.life++;
      const p = imp.life / imp.maxLife;
      if (p >= 1) {
        activeImpacts.splice(i, 1);
        continue;
      }
      const r = imp.r + (imp.maxR - imp.r) * (1 - Math.pow(1 - p, 2));
      vfxCtx.save();
      vfxCtx.globalCompositeOperation = 'lighter';
      vfxCtx.globalAlpha = 1 - p;
      vfxCtx.strokeStyle = imp.color;
      vfxCtx.lineWidth = imp.lw * (1 - p * 0.6);
      vfxCtx.beginPath();
      vfxCtx.arc(imp.x, imp.y, r, 0, Math.PI * 2);
      vfxCtx.stroke();
      vfxCtx.restore();
    }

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
      pt.vx *= 0.90;
      pt.vy *= 0.90;
      vfxCtx.save();
      vfxCtx.globalCompositeOperation = 'lighter';
      vfxCtx.globalAlpha = 1 - p;
      vfxCtx.fillStyle = pt.color;
      vfxCtx.beginPath();
      vfxCtx.arc(pt.x, pt.y, pt.size * (1 - p * 0.5), 0, Math.PI * 2);
      vfxCtx.fill();
      vfxCtx.restore();
    }

    if (activeBolts.length > 0 || activeImpacts.length > 0 || activeParticles.length > 0 || flashAlpha > 0.01) {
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
      y: (uRect.top - aRect.top) + uRect.height * 0.46
    };
  }

  // Launch 3 simultaneous converging & piercing lightning bolts from Zeus's hand:
  // - Top bolt: angled diagonally DOWN through the enemy
  // - Middle bolt: straight horizontally through the enemy
  // - Bottom bolt: angled diagonally UP through the enemy
  function spawnZeus3PiercingBolts(isAllyAttacking, attackerOnLeft, isUlt = false) {
    if (!ensureArenaVfxCanvas()) return;
    const src = getUnitCenterInApp(isAllyAttacking ? 'allySdUnit' : 'enemySdUnit');
    const dst = getUnitCenterInApp(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');
    const dir = attackerOnLeft ? 1 : -1;
    const handX = src.x + dir * 48;
    const handY = src.y - 4;

    const lanes = [
      { dyStart: -44, dyTarget:  18, seed: 0 }, // Top -> diagonal down
      { dyStart:   0, dyTarget:   0, seed: 1 }, // Center -> straight line
      { dyStart:  44, dyTarget: -18, seed: 2 }  // Bottom -> diagonal up
    ];

    lanes.forEach((lane) => {
      activeBolts.push({
        startX: handX,
        startY: handY + lane.dyStart,
        targetX: dst.x,
        targetY: dst.y + lane.dyTarget,
        w: isUlt ? 116 : 184,
        h: isUlt ? 50 : 80,
        chargeFrames: 11, // All 3 spawn & charge together
        flightFrames: 18, // All 3 launch simultaneously & pierce past the enemy
        life: 0,
        seed: lane.seed,
        isUlt,
        hitTriggered: false
      });
    });
  }

  
  // 오버드라이브 분리형 번개창 낙하 + 바닥 충격파 연출
  function spawnOverdriveSpearDrop(isAllyAttacking) {
    const arenaEl = document.getElementById('arenaTop');
    const appEl = document.getElementById('app');
    const mountEl = arenaEl || appEl;
    if (!mountEl) return;

    const unitEl = document.getElementById(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');
    const mRect = mountEl.getBoundingClientRect();
    const uRect = unitEl ? unitEl.getBoundingClientRect() : null;
    const tx = uRect ? (uRect.left - mRect.left) + uRect.width * 0.5 : mRect.width * 0.75;
    const ty = uRect ? (uRect.top - mRect.top) + uRect.height * 0.65 : mRect.height * 0.75;

    const container = document.createElement('div');
    container.className = 'zeus-overdrive-container';
    container.style.zIndex = '40';

    const spear = document.createElement('img');
    spear.src = 'images/vfx/zeus_overdrive_spear.webp?v=13';
    spear.className = 'zeus-overdrive-spear';
    spear.style.left = `${tx - 150}px`;
    spear.style.top = `${ty - 210}px`;
    spear.style.zIndex = '42';

    const impact = document.createElement('img');
    impact.src = 'images/vfx/zeus_overdrive_impact.webp?v=13';
    impact.className = 'zeus-overdrive-impact';
    impact.style.width = '260px';
    impact.style.left = `${tx}px`;
    impact.style.top = `${ty - 135}px`;
    impact.style.zIndex = '41';

    container.appendChild(spear);
    container.appendChild(impact);
    mountEl.appendChild(container);

    setTimeout(() => {
      container.remove();
    }, 950);
  }

  window.TranscendZeusFX = {
    warmup: warmupZeusAssets,
    playBasicAttack(isAllyAttacking, attackerOnLeft) {
      warmupZeusAssets();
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
        spawnZeus3PiercingBolts(isAllyAttacking, attackerOnLeft, false);
      }, 120);
      setTimeout(() => {
        if (imgEl) imgEl.src = prevSrc;
      }, 880);
    },

    playUltimateCutin(ultTitle, ultDesc) {
      return new Promise((resolve) => {
        const appEl = document.getElementById('app');
        if (!appEl) return resolve();

        warmupZeusAssets();
        const modal = document.createElement('div');
        modal.id = 'transcendZeusCutinModal';
        const tempObjUrl = cutinMemBlob ? URL.createObjectURL(cutinMemBlob) : null;
        const gifUrl = tempObjUrl || ASSETS.cutinGif;
        modal.innerHTML = `
          <div class="transcend-zeus-cutin-box">
            <img class="transcend-zeus-cutin-gif" src="${gifUrl}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${ASSETS.illust}';}else{this.onerror=null;this.src='${ASSETS.cutinFallback}';}" alt="" />
            <div class="transcend-zeus-cutin-caption">
              <div style="font-size:0.64rem; color:#fde047; font-weight:900; letter-spacing:1px;">6★ TRANSCENDENT OVERDRIVE!!</div>
              <div style="font-size:1.02rem; font-weight:900;">${ultTitle}</div>
              <div style="font-size:0.66rem; color:#bae6fd;">${ultDesc}</div>
            </div>
          </div>
        `;
        appEl.appendChild(modal);

        let done = false;

        // 1회 재생이 끝나기 직전(2.55초)에 정지 이미지로 교체해 루프 방지
        const imgEl = modal.querySelector('.transcend-zeus-cutin-gif');
        setTimeout(() => {
          if (imgEl && !done) {
            imgEl.src = ASSETS.cutinEnd;
          }
        }, 2550);

        const finish = () => {
          if (done) return;
          done = true;
          modal.remove();
          if (tempObjUrl) { try { URL.revokeObjectURL(tempObjUrl); } catch (_) {} }
          resolve();
        };

        setTimeout(finish, 3050);
      });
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
        setTimeout(() => { imgEl.src = ASSETS.attack; }, 80);
      }
      setTimeout(() => {
        spawnOverdriveSpearDrop(isAllyAttacking);
      }, 110);
      setTimeout(() => {
        if (imgEl) imgEl.src = prevSrc;
      }, 1000);
    }
  };
})();
