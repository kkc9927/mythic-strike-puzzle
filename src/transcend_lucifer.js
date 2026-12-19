(function() {
  const ASSETS = {
    idle: 'images/characters/lucifer_transcend.webp',
    attack: 'images/characters/lucifer_transcend_attack.webp',
    cutinGif: 'images/cutins/transcend_lucifer_cutin.webp',
    cutinPoster: 'images/cutins/transcend_lucifer_poster.webp',
    cutinFallback1: 'images/cutins/lucifer_cutin_1.webp',
    cutinFallback2: 'images/cutins/lucifer_cutin_2.webp',
    vfxBlackhole: 'images/vfx/lucifer_transcend_blackhole.webp',
    vfxSlash: 'images/vfx/lucifer_transcend_slash.webp'
  };

  const preloaded = {};
  const loadedOk = {};
  let cutinMemBlob = null;
  let warmedUp = false;

  async function warmupLuciferAssets() {
    if (warmedUp) return;
    warmedUp = true;
    Object.entries(ASSETS).forEach(([k, src]) => {
      if (preloaded[k]) return;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => { loadedOk[k] = true; };
      im.onerror = () => { loadedOk[k] = false; };
      im.src = src;
      preloaded[k] = im;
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
        const size = 250 * ef.scale * (0.78 + p * 0.42);
        const alpha = Math.sin((1 - p) * Math.PI * 0.88);
        vfxCtx.save();
        vfxCtx.translate(ef.x, ef.y);
        vfxCtx.rotate(ef.angle + p * 0.25);
        vfxCtx.globalAlpha = alpha;
        if (loadedOk.vfxSlash && preloaded.vfxSlash && preloaded.vfxSlash.complete) {
          vfxCtx.drawImage(preloaded.vfxSlash, -size / 2, -size / 2, size, size);
          vfxCtx.globalCompositeOperation = 'lighter';
          vfxCtx.scale(0.84, 0.84);
          vfxCtx.drawImage(preloaded.vfxSlash, -size / 2, -size / 2, size, size);
        } else {
          // Procedural crimson-violet crescent scythe slash fallback
          vfxCtx.globalCompositeOperation = 'lighter';
          const grad = vfxCtx.createLinearGradient(-size * 0.65, 0, size * 0.65, 0);
          grad.addColorStop(0, 'rgba(168,85,247,0)');
          grad.addColorStop(0.3, '#e879f9');
          grad.addColorStop(0.5, '#ffffff');
          grad.addColorStop(0.7, '#f43f5e');
          grad.addColorStop(1, 'rgba(244,63,94,0)');
          vfxCtx.strokeStyle = grad;
          vfxCtx.lineWidth = 22 * (1 - p * 0.55);
          vfxCtx.lineCap = 'round';
          vfxCtx.beginPath();
          vfxCtx.arc(0, 28, size * 0.48, -Math.PI * 0.82, -Math.PI * 0.18);
          vfxCtx.stroke();
        }
        vfxCtx.restore();
      } else if (ef.type === 'blackhole') {
        let baseSize = 260;
        let alpha = 1;
        if (p < 0.72) {
          const t = p / 0.72;
          baseSize = 110 + Math.sin(t * Math.PI * 0.65) * 210;
          alpha = Math.min(1, t * 2.5);
        } else {
          if (!ef.detonated) {
            ef.detonated = true;
            flashAlpha = 0.62;
            spawnTranscendLuciferSlash(ef.x, ef.y, 1.25, -24);
            spawnTranscendLuciferSlash(ef.x, ef.y, 1.25, 34);
          }
          const bt = (p - 0.72) / 0.28;
          baseSize = 310 + bt * 190;
          alpha = 1 - bt;
        }

        if (loadedOk.vfxBlackhole && preloaded.vfxBlackhole && preloaded.vfxBlackhole.complete) {
          vfxCtx.save();
          vfxCtx.translate(ef.x, ef.y);
          vfxCtx.rotate(-ef.life * 0.06);
          vfxCtx.globalAlpha = alpha * 0.88;
          vfxCtx.drawImage(preloaded.vfxBlackhole, -baseSize * 0.56, -baseSize * 0.56, baseSize * 1.12, baseSize * 1.12);
          vfxCtx.restore();

          vfxCtx.save();
          vfxCtx.translate(ef.x, ef.y);
          vfxCtx.rotate(ef.life * 0.11);
          vfxCtx.globalCompositeOperation = 'lighter';
          vfxCtx.globalAlpha = alpha;
          vfxCtx.drawImage(preloaded.vfxBlackhole, -baseSize / 2, -baseSize / 2, baseSize, baseSize);
          vfxCtx.restore();
        } else {
          // Procedural eclipse singularity blackhole fallback
          const r = baseSize * 0.44;
          vfxCtx.save();
          vfxCtx.translate(ef.x, ef.y);
          vfxCtx.globalAlpha = alpha;
          const aura = vfxCtx.createRadialGradient(0, 0, r * 0.18, 0, 0, r);
          aura.addColorStop(0, '#020005');
          aura.addColorStop(0.38, '#090114');
          aura.addColorStop(0.58, '#9333ea');
          aura.addColorStop(0.76, '#f43f5e');
          aura.addColorStop(1, 'rgba(244,63,94,0)');
          vfxCtx.fillStyle = aura;
          vfxCtx.beginPath();
          vfxCtx.arc(0, 0, r, 0, Math.PI * 2);
          vfxCtx.fill();

          vfxCtx.rotate(ef.life * 0.12);
          vfxCtx.strokeStyle = '#fde047';
          vfxCtx.lineWidth = 3.5;
          vfxCtx.setLineDash([14, 10]);
          vfxCtx.beginPath();
          vfxCtx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
          vfxCtx.stroke();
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
    warmup: warmupLuciferAssets,
    playBasicAttack(isAllyAttacking, attackerOnLeft) {
      warmupLuciferAssets();
      const spriteWrap = document.getElementById(isAllyAttacking ? 'allySdSprite' : 'enemySdSprite');
      const unitEl = document.getElementById(isAllyAttacking ? 'allySdUnit' : 'enemySdUnit');
      const imgEl = spriteWrap ? spriteWrap.querySelector('img') : null;
      const prevSrc = imgEl ? imgEl.src : ASSETS.idle;

      if (unitEl) {
        unitEl.classList.remove('sd-idle', 'atk-r', 'atk-l', 'transcend-lucifer-atk-r', 'transcend-lucifer-atk-l');
        void unitEl.offsetWidth;
        unitEl.classList.add(attackerOnLeft ? 'transcend-lucifer-atk-r' : 'transcend-lucifer-atk-l');
      }
      const isRaidBossImgInline = !!(document.getElementById('arenaTop') && document.getElementById('arenaTop').classList.contains('is-transcend-raid'));
      if (imgEl && !isRaidBossImgInline && loadedOk.attack !== false) {
        setTimeout(() => { imgEl.src = ASSETS.attack; }, 140);
      }
      setTimeout(() => {
        const pt = getUnitCenterInApp(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');
        spawnTranscendLuciferSlash(pt.x, pt.y, 1.05, attackerOnLeft ? -22 : 22);
      }, 310);
      setTimeout(() => {
        if (imgEl) imgEl.src = prevSrc;
      }, 780);
    },

    playUltimateCutin(ultTitle, ultDesc) {
      return new Promise((resolve) => {
        const appEl = document.getElementById('app');
        if (!appEl) return resolve();

        const oldModal = document.getElementById('transcendLuciferCutinModal');
        if (oldModal) oldModal.remove();

        warmupLuciferAssets();
        const modal = document.createElement('div');
        modal.id = 'transcendLuciferCutinModal';
        const tempObjUrl = cutinMemBlob ? URL.createObjectURL(cutinMemBlob) : null;
        const gifUrl = tempObjUrl || ASSETS.cutinGif;
        modal.innerHTML = `
          <div class="transcend-lucifer-cutin-box">
            <img class="transcend-lucifer-cutin-gif" src="${gifUrl}"
              onerror="if(this.dataset.fb!=='1'){this.dataset.fb='1';this.src='${ASSETS.cutinPoster}';}else{this.onerror=null;this.src='${ASSETS.cutinFallback2}';}"
              alt="" />
            <div class="transcend-lucifer-cutin-caption">
              <div style="font-size:0.64rem; color:#fde047; font-weight:900; letter-spacing:1px;">6★ TRANSCENDENT OVERDRIVE!!</div>
              <div style="font-size:1.02rem; font-weight:900;">${ultTitle}</div>
            </div>
          </div>
        `;
        appEl.appendChild(modal);

        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          if (modal.parentNode) modal.remove();
          if (tempObjUrl) { try { URL.revokeObjectURL(tempObjUrl); } catch (_) {} }
          resolve();
        };

        // GIF 1회 재생 길이(3.0s)에 맞춰 자동 종료
        setTimeout(finish, 3050);
      });
    },

    playUltimateBlackhole(isAllyAttacking) {
      const pt = getUnitCenterInApp(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');
      spawnTranscendLuciferBlackhole(pt.x, pt.y);
    },
    spawnBoardBlackhole(x, y, scale = 1.25) {
      spawnTranscendLuciferBlackhole(x, y);
    }
  };
})();
