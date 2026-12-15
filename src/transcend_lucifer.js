/**
 * [RIFT STRIKE PUZZLE · 6성 초월 루시퍼 전용 공격 모션 & 임팩트 VFX 모듈]
 * 사용 에셋:
 *  - images/characters/lucifer_transcend.webp        : 인게임 전투 대기 & 보관함 아이콘
 *  - images/characters/lucifer_transcend_attack.webp : 일반 공격 모션 시 일시 전환
 *  - images/characters/lucifer_transcend_illust.webp : 보관함 상세 / 메인 로비 / 초월 제단 일러스트
 *  - images/vfx/lucifer_transcend_slash.webp         : 일반 공격 적중 참격 임팩트 이펙트
 *  - images/vfx/lucifer_transcend_blackhole.webp     : 스트라이크 샷 적중 블랙홀 폭발 이펙트
 */
(function() {
  const ASSETS = {
    idle: 'images/characters/lucifer_transcend.webp',
    attack: 'images/characters/lucifer_transcend_attack.webp',
    illust: 'images/characters/lucifer_transcend_illust.webp',
    vfxSlash: 'images/vfx/lucifer_transcend_slash.webp',
    vfxBlackhole: 'images/vfx/lucifer_transcend_blackhole.webp'
  };

  const preloaded = {};
  Object.entries(ASSETS).forEach(([k, src]) => {
    const im = new Image();
    im.src = src;
    preloaded[k] = im;
  });

  function getReadySlashImg() {
    if (preloaded.vfxSlash && preloaded.vfxSlash.complete && preloaded.vfxSlash.naturalWidth > 0) {
      return preloaded.vfxSlash;
    }
    return null;
  }

  function getReadyBlackholeImg() {
    if (preloaded.vfxBlackhole && preloaded.vfxBlackhole.complete && preloaded.vfxBlackhole.naturalWidth > 0) {
      return preloaded.vfxBlackhole;
    }
    return null;
  }

  let vfxCanvas = null;
  let vfxCtx = null;
  let activeEffects = [];
  let activeParticles = [];
  let flashAlpha = 0;
  let loopRunning = false;

  function ensureArenaVfxCanvas() {
    const appEl = document.getElementById('app');
    if (!appEl) return null;
    if (!vfxCanvas || !appEl.contains(vfxCanvas)) {
      vfxCanvas = document.getElementById('transcendLuciferVfxCanvas');
      if (!vfxCanvas) {
        vfxCanvas = document.createElement('canvas');
        vfxCanvas.id = 'transcendLuciferVfxCanvas';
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
      vfxCtx.fillStyle = '#f43f5e';
      vfxCtx.globalAlpha = flashAlpha;
      vfxCtx.fillRect(0, 0, W, H);
      vfxCtx.restore();
      flashAlpha *= 0.84;
    }

    for (let i = activeEffects.length - 1; i >= 0; i--) {
      const ef = activeEffects[i];
      ef.life++;
      const p = ef.life / ef.maxLife;
      if (p >= 1) {
        activeEffects.splice(i, 1);
        continue;
      }

      if (ef.type === 'slash') {
        const slashImg = getReadySlashImg();
        if (slashImg) {
          const size = 245 * ef.scale * (0.78 + p * 0.42);
          vfxCtx.save();
          vfxCtx.translate(ef.x, ef.y);
          vfxCtx.rotate(ef.angle + p * 0.25);
          vfxCtx.globalAlpha = Math.sin((1 - p) * Math.PI * 0.88);
          vfxCtx.drawImage(slashImg, -size / 2, -size / 2, size, size);
          vfxCtx.globalCompositeOperation = 'lighter';
          vfxCtx.scale(0.84, 0.84);
          vfxCtx.drawImage(slashImg, -size / 2, -size / 2, size, size);
          vfxCtx.restore();
        }
      } else if (ef.type === 'blackhole') {
        const bhImg = getReadyBlackholeImg();
        if (bhImg) {
          let baseSize = 250;
          let alpha = 1;
          if (p < 0.72) {
            const t = p / 0.72;
            baseSize = 110 + Math.sin(t * Math.PI * 0.65) * 205;
            alpha = Math.min(1, t * 2.5);
          } else {
            if (!ef.detonated) {
              ef.detonated = true;
              flashAlpha = 0.62;
              spawnTranscendLuciferSlash(ef.x, ef.y, 1.25, -24);
              spawnTranscendLuciferSlash(ef.x, ef.y, 1.25, 34);
            }
            const bt = (p - 0.72) / 0.28;
            baseSize = 300 + bt * 185;
            alpha = 1 - bt;
          }

          vfxCtx.save();
          vfxCtx.translate(ef.x, ef.y);
          vfxCtx.rotate(-ef.life * 0.06);
          vfxCtx.globalAlpha = alpha * 0.88;
          vfxCtx.drawImage(bhImg, -baseSize * 0.56, -baseSize * 0.56, baseSize * 1.12, baseSize * 1.12);
          vfxCtx.restore();

          vfxCtx.save();
          vfxCtx.translate(ef.x, ef.y);
          vfxCtx.rotate(ef.life * 0.11);
          vfxCtx.globalCompositeOperation = 'lighter';
          vfxCtx.globalAlpha = alpha;
          vfxCtx.drawImage(bhImg, -baseSize / 2, -baseSize / 2, baseSize, baseSize);
          vfxCtx.restore();
        }
      }
    }

    for (let i = activeParticles.length - 1; i >= 0; i--) {
      const pt = activeParticles[i];
      pt.life++;
      const p = pt.life / pt.maxLife;
      if (p >= 1) {
        activeParticles.splice(i, 1);
        continue;
      }
      if (pt.suction) {
        pt.x += (pt.tx - pt.x) * 0.12;
        pt.y += (pt.ty - pt.y) * 0.12;
      } else {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.92;
        pt.vy *= 0.92;
      }
      vfxCtx.save();
      vfxCtx.globalCompositeOperation = 'lighter';
      vfxCtx.globalAlpha = 1 - p;
      vfxCtx.fillStyle = pt.color;
      vfxCtx.beginPath();
      vfxCtx.arc(pt.x, pt.y, pt.size * (1 - p * 0.5), 0, Math.PI * 2);
      vfxCtx.fill();
      vfxCtx.restore();
    }

    if (activeEffects.length > 0 || activeParticles.length > 0 || flashAlpha > 0.01) {
      requestAnimationFrame(renderVfxLoop);
    } else {
      vfxCtx.clearRect(0, 0, W, H);
      loopRunning = false;
    }
  }

  function spawnTranscendLuciferSlash(x, y, scale = 1.0, angleDeg = -20) {
    if (!ensureArenaVfxCanvas()) return;
    flashAlpha = Math.max(flashAlpha, 0.34);
    activeEffects.push({
      type: 'slash',
      x,
      y,
      scale,
      angle: (angleDeg * Math.PI) / 180,
      life: 0,
      maxLife: 28
    });
    for (let i = 0; i < 28; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 3 + Math.random() * 11;
      activeParticles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        size: 2.2 + Math.random() * 4,
        color: i % 2 === 0 ? '#f43f5e' : '#e879f9',
        life: 0,
        maxLife: 24 + Math.random() * 14
      });
    }
  }

  function spawnTranscendLuciferBlackhole(x, y) {
    if (!ensureArenaVfxCanvas()) return;
    activeEffects.push({
      type: 'blackhole',
      x,
      y,
      life: 0,
      maxLife: 66,
      detonated: false
    });
    for (let i = 0; i < 48; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 110 + Math.random() * 140;
      activeParticles.push({
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist,
        tx: x,
        ty: y,
        suction: true,
        size: 2 + Math.random() * 3.8,
        color: i % 2 === 0 ? '#f43f5e' : '#c084fc',
        life: 0,
        maxLife: 44
      });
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

  window.TranscendLuciferFX = {
    playBasicAttack(isAllyAttacking, attackerOnLeft) {
      const spriteWrap = document.getElementById(isAllyAttacking ? 'allySdSprite' : 'enemySdSprite');
      const unitEl = document.getElementById(isAllyAttacking ? 'allySdUnit' : 'enemySdUnit');
      const imgEl = spriteWrap ? spriteWrap.querySelector('img') : null;
      const prevSrc = imgEl ? imgEl.getAttribute('src') : ASSETS.idle;

      if (unitEl) {
        unitEl.classList.remove('sd-idle', 'atk-r', 'atk-l', 'transcend-lucifer-atk-r', 'transcend-lucifer-atk-l');
        void unitEl.offsetWidth;
        unitEl.classList.add(attackerOnLeft ? 'transcend-lucifer-atk-r' : 'transcend-lucifer-atk-l');
      }
      if (imgEl) {
        setTimeout(() => {
          imgEl.src = ASSETS.attack;
        }, 140);
      }
      setTimeout(() => {
        const pt = getUnitCenterInApp(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');
        spawnTranscendLuciferSlash(pt.x, pt.y, 1.05, attackerOnLeft ? -22 : 22);
      }, 310);
      if (imgEl) {
        setTimeout(() => {
          imgEl.src = prevSrc || ASSETS.idle;
        }, 780);
      }
    },

    playUltimateBlackhole(isAllyAttacking) {
      const pt = getUnitCenterInApp(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');
      spawnTranscendLuciferBlackhole(pt.x, pt.y);
    }
  };
})();
