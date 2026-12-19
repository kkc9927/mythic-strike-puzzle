(() => {

  // =========================================================================
  // 0-D. RIFT VECTOR ICONS, STAR PIPS & CUSTOM CONFIRM HELPER
  // =========================================================================
  const ICO = {
    gold:   `<img src="images/icons/ico_gold.webp" class="rpg-ico" alt="" />`,
    gem:    `<img src="images/icons/ico_gem.webp" class="rpg-ico" alt="" />`,
    stam:   `<img src="images/icons/ico_stam.webp" class="rpg-ico" alt="" />`,
    sword:  `<img src="images/icons/ico_sword.webp" class="rpg-ico" alt="" />`,
    flame:  `<img src="images/icons/ico_flame.webp" class="rpg-ico" alt="" />`,
    target: `<img src="images/icons/ico_target.webp" class="rpg-ico" alt="" />`,
    ticket: `<img src="images/icons/ico_ticket.webp" class="rpg-ico" alt="" />`,
    stone:  `<img src="images/icons/ico_stone.webp" class="rpg-ico" alt="" />`,
    crown:  `<img src="images/icons/ico_crown.webp" class="rpg-ico" alt="" />`,
    dice:   `<img src="images/icons/rune_dice.webp" style="width:74px;height:74px;object-fit:contain;" alt="" />`,
    check:  `<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    lock:   `<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    link:   `<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.4"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    shield: `<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    bolt:   `<svg class="svg-ico" viewBox="0 0 24 24" fill="#facc15" stroke="#fef08a" stroke-width="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    bomb:   `<svg class="svg-ico" viewBox="0 0 24 24" fill="#fb7185" stroke="#fff" stroke-width="1.6"><circle cx="11" cy="13" r="7"/><path d="M16 8l3-3m-1-2l3 3"/></svg>`,
    nova:   `<svg class="svg-ico" viewBox="0 0 24 24" fill="#fef08a" stroke="#fff" stroke-width="1.5"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2 12 2"/></svg>`,
    speaker:`<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.35"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    elemFire: `<svg class="svg-ico" style="width:12px;height:12px;" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C9 6 6 9.5 6 14a6 6 0 0 0 12 0c0-3.5-2-6.5-4-9-1 2-2 3-2 3s1-3 0-6z"/></svg>`,
    elemIce:  `<svg class="svg-ico" style="width:12px;height:12px;" viewBox="0 0 24 24" fill="#fff"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    elemLeaf: `<svg class="svg-ico" style="width:12px;height:12px;" viewBox="0 0 24 24" fill="#fff"><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z"/></svg>`,
    elemBolt: `<svg class="svg-ico" style="width:12px;height:12px;" viewBox="0 0 24 24" fill="#fff"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    elemDark: `<svg class="svg-ico" style="width:12px;height:12px;" viewBox="0 0 24 24" fill="#fff"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
  };

  function showMythicConfirm(title, bodyText, onConfirm, onCancel = null) {
    const modal = document.getElementById('mythicConfirmModal');
    document.getElementById('mythicConfirmTitle').textContent = title;
    document.getElementById('mythicConfirmBody').textContent = bodyText;
    modal.classList.remove('hidden');
    const okBtn = document.getElementById('btnMythicConfirmOk');
    const cancelBtn = document.getElementById('btnMythicConfirmCancel');
    const cleanup = () => {
      modal.classList.add('hidden');
      okBtn.onclick = null;
      cancelBtn.onclick = null;
    };
    cancelBtn.onclick = () => { cleanup(); if (typeof onCancel === 'function') onCancel(); };
    okBtn.onclick = () => { cleanup(); onConfirm(); };
  }

  // Cute Puyo-style Combo Voice Announcer (3~9 combos: Audio/combo_3.wav ~ combo_9.wav, 10+ combos: Audio/fantastic_combo.wav)
  const comboVoiceBlobCache = {};
  const comboVoiceArrayBufCache = {};
  const comboVoiceAudioBufCache = {};
  const comboVoiceMissing = {};

  function getComboVoicePath(clipIdx) {
    return clipIdx >= 10 ? 'Audio/fantastic_combo.wav' : `Audio/combo_${clipIdx}.wav`;
  }

  function getSharedGameAudioCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!window._taikoCtx) window._taikoCtx = new AudioCtx();
    if (window._taikoCtx.state === 'suspended') {
      window._taikoCtx.resume().catch(() => {});
    }
    return window._taikoCtx;
  }

  function decodeComboVoiceBuffer(cIdx) {
    if (comboVoiceAudioBufCache[cIdx] || !comboVoiceArrayBufCache[cIdx]) return;
    const c = getSharedGameAudioCtx();
    if (!c) return;
    c.decodeAudioData(comboVoiceArrayBufCache[cIdx].slice(0), (decoded) => {
      comboVoiceAudioBufCache[cIdx] = decoded;
    }, () => {});
  }

  for (let cIdx = 3; cIdx <= 10; cIdx++) {
    const cPath = getComboVoicePath(cIdx);
    fetch(cPath)
      .then(r => r.ok ? r.arrayBuffer() : null)
      .then(arrBuf => {
        if (arrBuf && arrBuf.byteLength > 100) {
          comboVoiceArrayBufCache[cIdx] = arrBuf;
          comboVoiceBlobCache[cIdx] = URL.createObjectURL(new Blob([arrBuf], { type: 'audio/wav' }));
          decodeComboVoiceBuffer(cIdx);
        } else {
          comboVoiceMissing[cIdx] = true;
        }
      })
      .catch(() => { comboVoiceMissing[cIdx] = true; });
  }

  let cachedKoFemaleVoice = null;
  let speechUnlockedOnWeb = false;
  function loadPreferredKoVoice() {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      const voices = window.speechSynthesis.getVoices() || [];
      if (voices.length > 0) {
        cachedKoFemaleVoice =
          voices.find(v => v.lang && v.lang.toLowerCase().includes('ko') && (v.name.includes('SunHi') || v.name.includes('Yuna') || v.name.includes('Heami') || v.name.includes('Female') || v.name.includes('여성') || v.name.includes('Google 한국의'))) ||
          voices.find(v => v.lang && v.lang.toLowerCase().includes('ko')) ||
          null;
      }
    } catch (_) {}
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    loadPreferredKoVoice();
    window.speechSynthesis.onvoiceschanged = loadPreferredKoVoice;
  }

  function unlockWebComboSpeech() {
    if (speechUnlockedOnWeb) return;
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        loadPreferredKoVoice();
        const u = new SpeechSynthesisUtterance(' ');
        u.lang = 'ko-KR';
        u.volume = 0.01;
        u.rate = 2.0;
        window.speechSynthesis.speak(u);
        speechUnlockedOnWeb = true;
      }
    } catch (_) {}
  }

  const preloadedComboImgs = {};
  const brokenComboImgs = {};
  for (let ci = 2; ci <= 10; ci++) {
    const p = ci >= 10 ? 'images/ui/combo_fantastic.webp?v=205' : `images/ui/combo_${ci}.webp?v=205`;
    const im = new Image();
    im.decoding = 'async';
    im.onerror = () => { brokenComboImgs[ci] = true; };
    im.src = p;
    preloadedComboImgs[ci] = p;
  }

  function playTaikoFestivalPercussion(combo) {
    if (typeof SFX === 'undefined' || (SFX.isMuted && SFX.isMuted())) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!window._taikoCtx) window._taikoCtx = new AudioCtx();
      const c = window._taikoCtx;
      if (c.state === 'suspended') c.resume().catch(() => {});
      const now = c.currentTime;

      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      const baseFreq = combo >= 7 ? 165 : 140;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.16);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.19);

      if (combo >= 5) {
        const rimOsc = c.createOscillator();
        const rimGain = c.createGain();
        rimOsc.type = 'triangle';
        rimOsc.frequency.setValueAtTime(920, now + 0.06);
        rimOsc.frequency.exponentialRampToValueAtTime(420, now + 0.12);
        rimGain.gain.setValueAtTime(0.22, now + 0.06);
        rimGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        rimOsc.connect(rimGain);
        rimGain.connect(c.destination);
        rimOsc.start(now + 0.06);
        rimOsc.stop(now + 0.14);
      }

      if (combo >= 7) {
        const notes = combo >= 10 ? [1046.5, 1318.5, 1568.0, 2093.0] : [1046.5, 1318.5, 1568.0];
        notes.forEach((freq, idx) => {
          const bOsc = c.createOscillator();
          const bGain = c.createGain();
          bOsc.type = 'sine';
          bOsc.frequency.setValueAtTime(freq, now + idx * 0.045);
          bGain.gain.setValueAtTime(0.14, now + idx * 0.045);
          bGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.22);
          bOsc.connect(bGain);
          bGain.connect(c.destination);
          bOsc.start(now + idx * 0.045);
          bOsc.stop(now + idx * 0.045 + 0.24);
        });
      }
    } catch (_) {}
  }

  let activeComboVoiceEl = null;
  let activeComboWebAudioSrc = null;
  let lastComboSpokenKey = '';
  let lastComboSpokenAt = 0;

  function stopCurrentComboVoice() {
    if (activeComboWebAudioSrc) {
      try {
        activeComboWebAudioSrc.src.stop(0);
      } catch (_) {}
      activeComboWebAudioSrc = null;
    }
    if (activeComboVoiceEl) {
      try {
        activeComboVoiceEl.pause();
        activeComboVoiceEl.currentTime = 0;
      } catch (_) {}
      activeComboVoiceEl = null;
    }
  }

  function speakCutePuyoCombo(combo) {
    if (combo < 3 || document.hidden) return;
    if (typeof SFX !== 'undefined' && SFX.isMuted && SFX.isMuted()) return;

    const nowMs = Date.now();
    const minGapMs = combo >= 6 ? 340 : 210;
    if ((nowMs - lastComboSpokenAt) < minGapMs && combo < 10) {
      return;
    }
    lastComboSpokenKey = `${combo}`;
    lastComboSpokenAt = nowMs;

    playTaikoFestivalPercussion(combo);

    const clipIdx = Math.min(10, combo);
    const rate = combo <= 10 ? 1.0 : Math.min(1.08, 1.0 + (combo - 10) * 0.015);

    // 1) Primary: Low-latency WebAudio AudioBuffer playback (never drops or clips on mobile)
    const c = getSharedGameAudioCtx();
    if (c && !comboVoiceAudioBufCache[clipIdx] && comboVoiceArrayBufCache[clipIdx]) {
      decodeComboVoiceBuffer(clipIdx);
    }
    if (c && comboVoiceAudioBufCache[clipIdx]) {
      try {
        stopCurrentComboVoice();
        const src = c.createBufferSource();
        src.buffer = comboVoiceAudioBufCache[clipIdx];
        src.playbackRate.value = rate;
        const gain = c.createGain();
        gain.gain.value = 1.0;
        src.connect(gain);
        gain.connect(c.destination);
        src.start(0);
        activeComboWebAudioSrc = { src, gain };
        src.onended = () => {
          if (activeComboWebAudioSrc && activeComboWebAudioSrc.src === src) {
            activeComboWebAudioSrc = null;
          }
        };
        return;
      } catch (_) {}
    }

    // 2) Secondary: Preloaded Blob / WAV HTML5 Audio
    const cachedUrl = comboVoiceBlobCache[clipIdx] || (!comboVoiceMissing[clipIdx] ? getComboVoicePath(clipIdx) : null);
    if (cachedUrl) {
      try {
        stopCurrentComboVoice();
        const a = new Audio(cachedUrl);
        activeComboVoiceEl = a;
        a.volume = 1.0;
        a.playbackRate = rate;
        if ('preservesPitch' in a) a.preservesPitch = false;
        else if ('webkitPreservesPitch' in a) a.webkitPreservesPitch = false;
        a.play().catch(() => {});
        return;
      } catch (_) {}
    }

    // 2) Fallback Web Speech API
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        loadPreferredKoVoice();
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) window.speechSynthesis.cancel();
        const taikoPhrases = {
          3: '좋아! 쓰리 콤보!!',
          4: '앗싸! 포 콤보!!',
          5: '대박! 파이브 콤보!!',
          6: '신난다! 식스 콤보!!',
          7: '최고야! 세븐 콤보!!',
          8: '굉장해! 에잇 콤보!!',
          9: '멈출 수 없어! 나인 콤보!!',
          10: '판타스틱!!'
        };
        const text = taikoPhrases[clipIdx] || '판타스틱!!';
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ko-KR';
        utter.pitch = Math.min(1.98, 1.56 + (combo - 3) * 0.055);
        utter.rate  = Math.min(1.65, 1.32 + (combo - 3) * 0.045);
        utter.volume = 1.0;
        if (cachedKoFemaleVoice) utter.voice = cachedKoFemaleVoice;
        window._activeComboUtter = utter;
        window.speechSynthesis.speak(utter);
      }
    } catch (_) {}
  }

  let comboPopupHideTimer = null;
  function showBoardComboPopup(combo, mult = 1.0) {
    if (combo < 2) return;
    const containerEl = document.getElementById('boardContainer') || document.getElementById('puzzleGrid');
    if (!containerEl) return;

    if (combo >= 3) {
      speakCutePuyoCombo(combo);
      const isTargetComboVib = [3, 5, 7, 8, 9].includes(combo) || combo >= 10;
      if (isTargetComboVib) {
        triggerHaptic(combo >= 9 ? [60, 25, 95, 25, 110] : (combo >= 5 ? [45, 25, 75] : 35));
      }
    }

    const tierCls = combo >= 5 ? 'combo-tier-5' : (combo === 4 ? 'combo-tier-4' : (combo === 3 ? 'combo-tier-3' : 'combo-tier-2'));
    const imgIndex = Math.min(10, combo);
    const subTag = combo >= 10
      ? `FANTASTIC ${combo} CHAIN!!`
      : (combo >= 6 ? 'FEVER CHAIN!!' : (combo === 5 ? 'SUPER COMBO!' : (combo === 4 ? 'GREAT CHAIN!' : (combo === 3 ? 'CHAIN UP!' : 'COMBO'))));
    const useImg = !brokenComboImgs[imgIndex];

    let wrap = document.getElementById('persistentComboPopup');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'persistentComboPopup';
      wrap.innerHTML = `
        <img class="combo-puyo-img" decoding="async" alt="" />
        <div class="combo-puyo-art"></div>
        <div class="combo-puyo-mult"></div>
      `;
      containerEl.appendChild(wrap);
    }

    wrap.className = `combo-puyo-wrap ${tierCls}`;
    wrap.style.display = 'flex';
    const imgEl = wrap.querySelector('.combo-puyo-img');
    const txtEl = wrap.querySelector('.combo-puyo-art');
    const multEl = wrap.querySelector('.combo-puyo-mult');

    if (useImg) {
      const targetSrc = preloadedComboImgs[imgIndex];
      if (imgEl.getAttribute('src') !== targetSrc) {
        imgEl.src = targetSrc;
      }
      imgEl.style.display = 'block';
      imgEl.style.animation = 'none';
      txtEl.style.display = 'none';
      requestAnimationFrame(() => { imgEl.style.animation = ''; });
    } else {
      imgEl.style.display = 'none';
      txtEl.textContent = combo >= 10 ? `FANTASTIC COMBO! (${combo})` : `${combo} COMBO!`;
      txtEl.style.display = 'block';
    }
    multEl.textContent = `${subTag} · 배율 x${mult.toFixed(2)}`;

    clearTimeout(comboPopupHideTimer);
    comboPopupHideTimer = setTimeout(() => {
      if (wrap) wrap.style.display = 'none';
    }, 1050);
  }

  // =========================================================================
  // 0-E. CHARACTER MP3 VOICE ENGINE + BGM DUCKING (VER 1.59)
  // =========================================================================
  const VOICED_HERO_IDS = new Set([
    'lucifer', 'michael', 'uriel', 'zeus', 'athena', 'hades', 'poseidon',
    'raphael', 'apollo', 'artemis', 'hermes', 'hephaestus', 'heracles', 'medusa'
  ]);

  const GameVoice = (() => {
    let activeAudio = null;
    let activeBtnId = null;

    function clearPlayingUi() {
      if (activeBtnId) {
        const el = document.getElementById(activeBtnId);
        if (el) {
          el.classList.remove('playing');
          const lbl = el.querySelector('.voice-btn-lbl');
          if (lbl) lbl.textContent = '보이스 듣기';
        }
        activeBtnId = null;
      }
    }

    function stop() {
      if (activeAudio) {
        try {
          activeAudio.pause();
          activeAudio.currentTime = 0;
        } catch (e) {}
        activeAudio = null;
      }
      clearPlayingUi();
      if (typeof SFX !== 'undefined' && SFX.setBgmDuck) {
        SFX.setBgmDuck(false);
      }
    }

    function playFile(primaryPath, fallbackPath = null, btnDomId = null) {
      if (document.hidden) return false;
      if (typeof SFX !== 'undefined' && SFX.isMuted && SFX.isMuted()) {
        toast('전체 사운드가 음소거 상태입니다.');
        return false;
      }

      stop();

      const audio = new Audio(primaryPath);
      audio.volume = 1.0;
      activeAudio = audio;
      activeBtnId = btnDomId;

      if (btnDomId) {
        const btn = document.getElementById(btnDomId);
        if (btn) {
          btn.classList.add('playing');
          const lbl = btn.querySelector('.voice-btn-lbl');
          if (lbl) lbl.textContent = '재생 중...';
        }
      }

      if (typeof SFX !== 'undefined' && SFX.setBgmDuck) {
        SFX.setBgmDuck(true);
      }

      const onFinish = () => {
        if (activeAudio === audio) {
          activeAudio = null;
          clearPlayingUi();
          if (typeof SFX !== 'undefined' && SFX.setBgmDuck) {
            SFX.setBgmDuck(false);
          }
        }
      };

      audio.addEventListener('ended', onFinish, { once: true });
      audio.addEventListener('error', () => {
        if (fallbackPath && audio.src.indexOf(fallbackPath) === -1) {
          audio.src = fallbackPath;
          audio.play().catch(onFinish);
        } else {
          onFinish();
          if (btnDomId) {
            toast(`보이스 파일을 찾을 수 없습니다 (${primaryPath})`);
          }
        }
      }, { once: true });

      try {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            if (fallbackPath) {
              audio.src = fallbackPath;
              audio.play().catch(onFinish);
            } else {
              onFinish();
            }
          });
        }
      } catch (_) {
        onFinish();
      }

      return true;
    }

    const voiceBlobCache = {};

    async function preloadVoiceFile(path) {
      if (voiceBlobCache[path]) return true;
      try {
        const res = await fetch(path);
        if (!res.ok) return false;
        const blob = await res.blob();
        if (blob && blob.size > 100) {
          voiceBlobCache[path] = URL.createObjectURL(blob);
          return true;
        }
      } catch (_) {}
      return false;
    }

    function resolveVoiceSrc(path) {
      return voiceBlobCache[path] || path;
    }

    let queueToken = 0;

    function stopAll() {
      queueToken++;
      stop();
    }

    function isHeroTranscendedNow(heroId, explicitTr = null) {
      if (typeof explicitTr === 'boolean') return explicitTr;
      return !!(typeof save !== 'undefined' && save.owned && save.owned[heroId] && save.owned[heroId].transcended);
    }

    function playSinglePromise(heroId, isTranscended = null) {
      return new Promise((resolve) => {
        if (document.hidden || !VOICED_HERO_IDS.has(heroId)) return resolve(false);
        if (typeof SFX !== 'undefined' && SFX.isMuted && SFX.isMuted()) return resolve(false);

        stop();
        const isTr = isHeroTranscendedNow(heroId, isTranscended);
        const candidates = isTr
          ? [
              resolveVoiceSrc(`Audio/voice_${heroId}_transcend_lobby.mp3`),
              resolveVoiceSrc(`Audio/voice_${heroId}_lobby.mp3`),
              resolveVoiceSrc(`Audio/voice_${heroId}_lobby.mp3.mp3`),
              resolveVoiceSrc(`Audio/voice_${heroId}.mp3`)
            ]
          : [
              resolveVoiceSrc(`Audio/voice_${heroId}_lobby.mp3`),
              resolveVoiceSrc(`Audio/voice_${heroId}_lobby.mp3.mp3`),
              resolveVoiceSrc(`Audio/voice_${heroId}.mp3`)
            ];

        let idx = 0;
        const audio = new Audio(candidates[0]);
        audio.volume = 1.0;
        activeAudio = audio;

        if (typeof SFX !== 'undefined' && SFX.setBgmDuck) {
          SFX.setBgmDuck(true);
        }

        let settled = false;
        const done = (ok) => {
          if (settled) return;
          settled = true;
          if (activeAudio === audio) {
            activeAudio = null;
            clearPlayingUi();
            if (typeof SFX !== 'undefined' && SFX.setBgmDuck) {
              SFX.setBgmDuck(false);
            }
          }
          resolve(ok);
        };

        const tryNextCandidate = () => {
          idx++;
          if (idx < candidates.length) {
            audio.src = candidates[idx];
            audio.play().catch(tryNextCandidate);
          } else {
            done(false);
          }
        };

        audio.addEventListener('ended', () => done(true), { once: true });
        audio.addEventListener('error', tryNextCandidate, { once: true });

        audio.play().catch(tryNextCandidate);
      });
    }

    async function playLobbyQueue(heroIds, initialDelayMs = 450) {
      const validIds = (heroIds || []).filter(id => VOICED_HERO_IDS.has(id));
      if (validIds.length === 0) return;
      const myToken = ++queueToken;
      if (initialDelayMs > 0) {
        await new Promise(r => setTimeout(r, initialDelayMs));
      }
      for (let i = 0; i < validIds.length; i++) {
        if (myToken !== queueToken || document.hidden) return;
        await playSinglePromise(validIds[i], null);
        if (myToken !== queueToken || document.hidden) return;
        if (i + 1 < validIds.length) {
          await new Promise(r => setTimeout(r, 260));
        }
      }
    }

    return {
      stop: stopAll,
      preloadVoiceFile,
      playLobbyQueue,
      playUlt(heroId, isTranscended = null) {
        queueToken++;
        if (!VOICED_HERO_IDS.has(heroId)) return false;
        const isTr = isHeroTranscendedNow(heroId, isTranscended);
        const pTr = `Audio/voice_${heroId}_transcend.mp3`;
        const pBase = `Audio/voice_${heroId}.mp3`;
        return isTr
          ? playFile(resolveVoiceSrc(pTr), resolveVoiceSrc(pBase), null)
          : playFile(resolveVoiceSrc(pBase), null, null);
      },
      playLobby(heroId, btnDomId = null, isTranscended = null) {
        queueToken++;
        if (!VOICED_HERO_IDS.has(heroId)) return false;
        const isTr = isHeroTranscendedNow(heroId, isTranscended);
        const pTrLobby = `Audio/voice_${heroId}_transcend_lobby.mp3`;
        const pLobby = `Audio/voice_${heroId}_lobby.mp3`;
        const pUlt = `Audio/voice_${heroId}.mp3`;
        return isTr
          ? playFile(resolveVoiceSrc(pTrLobby), resolveVoiceSrc(pLobby), btnDomId)
          : playFile(resolveVoiceSrc(pLobby), resolveVoiceSrc(pUlt), btnDomId);
      }
    };
  })();

  window.playLobbyCharacterVoice = function(heroId, btnDomId) {
    GameVoice.playLobby(heroId, btnDomId);
  };

  // =========================================================================
  // 0-C. TITLE SPLASH: ANYWHERE TAP -> BGM + SPRITE & CUT-IN LOOP + REAL DATA CHECK -> BUTTON ENTRY
  // =========================================================================
  async function runTitleResourcePatcher() {
    const statusEl = document.getElementById('txtSplashStatus');
    const pctEl = document.getElementById('txtSplashPct');
    const barEl = document.getElementById('barSplashFill');
    const detailEl = document.getElementById('txtSplashDetail');
    const startBtn = document.getElementById('btnSplashStart');
    const splashEl = document.getElementById('titleSplashScreen');
    const deityImg = document.getElementById('splashDeityImg');
    const deityCap = document.getElementById('splashDeityCaption');
    const cutinWrap = document.getElementById('splashCutinWrap');
    const cutinImg = document.getElementById('splashCutinImg');
    const particleWrap = document.getElementById('splashParticles');
    const readyBadgeWrap = document.getElementById('splashReadyBadgeWrap');

    // Spawn floating golden ember particles
    if (particleWrap && particleWrap.children.length === 0) {
      for (let i = 0; i < 24; i++) {
        const dot = document.createElement('div');
        dot.className = 'splash-ember';
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.animationDuration = `${3.2 + Math.random() * 3.4}s`;
        dot.style.animationDelay = `${Math.random() * 3.0}s`;
        if (i % 3 === 1) dot.classList.add('stardust-pink');
        else if (i % 3 === 2) dot.classList.add('stardust-mint');
        dot.style.setProperty('--drift', `${(Math.random() - 0.5) * 70}px`);
        particleWrap.appendChild(dot);
      }
    }

    // Rich showcase sequence alternating full-body hero awakening & dramatic strike-shot cut-in art
    const showcaseSlides = [
      { type: 'sprite', id: 'uriel',    src: 'images/characters/uriel_sprite.webp',    title: 'SSR · 심판의 대천사 우리엘' },
      { type: 'cutin',  id: 'uriel',    src: 'images/cutins/uriel_cutin_2.webp',   title: 'OVERDRIVE · 태양의 심판검' },
      { type: 'sprite', id: 'zeus',     src: 'images/characters/zeus_sprite.webp',     title: 'SSR · 천공의 패왕 제우스' },
      { type: 'cutin',  id: 'zeus',     src: 'images/cutins/zeus_cutin_2.webp',    title: 'OVERDRIVE · 케라우노스 천벌' },
      { type: 'sprite', id: 'athena',   src: 'images/characters/athena_sprite.webp',   title: 'SSR · 전쟁의 여신 아테나' },
      { type: 'cutin',  id: 'athena',   src: 'images/cutins/athena_cutin_2.webp',  title: 'OVERDRIVE · 이지스의 성광' },
      { type: 'sprite', id: 'hades',    src: 'images/characters/hades_sprite.webp',    title: 'SSR · 명계의 지배자 하데스' },
      { type: 'cutin',  id: 'hades',    src: 'images/cutins/hades_cutin_2.webp',   title: 'OVERDRIVE · 타르타로스 심연' },
      { type: 'sprite', id: 'poseidon', src: 'images/characters/poseidon_sprite.webp', title: 'SSR · 대해의 지배자 포세이돈' },
      { type: 'cutin',  id: 'poseidon', src: 'images/cutins/poseidon_cutin_2.webp',title: 'OVERDRIVE · 트라이던트 대격류' },
      { type: 'sprite', id: 'apollo',   src: 'images/characters/apollo_sprite.webp',   title: 'SR · 태양의 신 아폴론' },
      { type: 'cutin',  id: 'apollo',   src: 'images/cutins/apollo_cutin.webp',    title: 'OVERDRIVE · 헬리오스 플레어' },
      { type: 'sprite', id: 'artemis',  src: 'images/characters/artemis_sprite.webp',  title: 'SR · 달빛 사냥꾼 아르테미스' },
      { type: 'cutin',  id: 'artemis',  src: 'images/cutins/artemis_cutin.webp',   title: 'OVERDRIVE · 은빛 유성우' },
      { type: 'sprite', id: 'lucifer',  src: 'images/characters/lucifer_sprite.webp',  title: 'SSR · 타락한 새벽별 루시퍼' },
      { type: 'cutin',  id: 'lucifer',  src: 'images/cutins/lucifer_cutin_2.webp', title: 'OVERDRIVE · 타락의 종언' },
      { type: 'sprite', id: 'michael',  src: 'images/characters/michael_sprite.webp',  title: 'SSR · 천상의 대천사 미카엘' },
      { type: 'cutin',  id: 'michael',  src: 'images/cutins/michael_cutin_2.webp', title: 'OVERDRIVE · 천상의 성창 심판' },
      { type: 'sprite', id: 'raphael',  src: 'images/characters/raphael_sprite.webp',  title: 'SR · 치유의 대천사 라파엘' },
      { type: 'cutin',  id: 'raphael',  src: 'images/cutins/raphael_cutin_2.webp', title: 'OVERDRIVE · 생명의 수룡 파동' },
      { type: 'sprite', id: 'medusa',   src: 'images/characters/medusa_sprite.webp',   title: 'SR · 저주받은 고르곤 메두사' },
      { type: 'cutin',  id: 'medusa',   src: 'images/cutins/medusa_cutin.webp',    title: 'OVERDRIVE · 빙결의 마안' }
    ];

    let loadingStarted = false;
    let loadingFinished = false;
    let showcaseLoopTimer = null;

    function startLoopingShowcaseAnimation() {
      if (showcaseLoopTimer) return;
      let idx = 0;
      let cutinHideTimeout = null;
      const showNextSlide = () => {
        if (cutinHideTimeout) {
          clearTimeout(cutinHideTimeout);
          cutinHideTimeout = null;
        }
        const slide = showcaseSlides[idx % showcaseSlides.length];
        idx++;
        if (slide.type === 'sprite') {
          if (cutinWrap) {
            cutinWrap.classList.add('hidden');
            cutinWrap.style.animation = 'none';
          }
          if (cutinImg) {
            cutinImg.removeAttribute('src');
          }
          if (deityImg) {
            deityImg.style.display = 'block';
            deityImg.src = slide.src;
            deityImg.classList.remove('silhouette', 'awaken-pop');
            void deityImg.offsetWidth;
            deityImg.classList.add('awaken-pop');
          }
        } else {
          if (deityImg) {
            deityImg.src = `images/characters/${slide.id}_sprite.webp`;
            deityImg.classList.remove('silhouette');
          }
          if (cutinWrap && cutinImg) {
            cutinWrap.classList.add('hidden');
            cutinWrap.style.animation = 'none';
            cutinImg.src = slide.src;
            const revealCutin = () => {
              if (!cutinWrap || cutinImg.getAttribute('src') !== slide.src) return;
              cutinWrap.classList.remove('hidden');
              void cutinWrap.offsetWidth;
              cutinWrap.style.animation = 'splashCutinWhip 0.52s cubic-bezier(0.16, 1, 0.3, 1) forwards';
              cutinHideTimeout = setTimeout(() => {
                if (cutinWrap) cutinWrap.classList.add('hidden');
              }, 1680);
            };
            if (cutinImg.complete) {
              revealCutin();
            } else {
              cutinImg.onload = revealCutin;
            }
          }
        }
        if (deityCap) {
          deityCap.textContent = slide.title;
        }
      };
      showNextSlide();
      showcaseLoopTimer = setInterval(showNextSlide, 2100);
    }

    function enterLobby() {
      if (showcaseLoopTimer) {
        clearInterval(showcaseLoopTimer);
        showcaseLoopTimer = null;
      }
      try { SFX.unlock(); } catch (_) {}
      try { SFX.setBgm('lobby'); } catch (_) {}
      const finishLobbyEntry = () => {
        try {
          if (typeof renderHomeLobby === 'function') renderHomeLobby();
        } catch (_) {}
        try {
          onEnterLobbyStoryAndTutorial();
        } catch (_) {}
      };
      if (splashEl) {
        splashEl.classList.add('fade-out');
        setTimeout(() => {
          splashEl.classList.add('hidden');
          splashEl.style.display = 'none';
          finishLobbyEntry();
        }, 380);
      } else {
        finishLobbyEntry();
      }
    }

    function preloadSingleImage(src, timeoutMs = 3000) {
      return new Promise((resolve) => {
        let settled = false;
        const done = (ok) => { if (!settled) { settled = true; resolve(ok); } };
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(() => done(true)).catch(() => done(true));
          } else {
            done(true);
          }
        };
        img.onerror = () => done(false);
        img.src = src;
        setTimeout(() => done(false), timeoutMs);
      });
    }

    async function beginRealDataVerification() {
      if (loadingStarted) return;
      loadingStarted = true;
      const startTimeMs = Date.now();
      const MIN_SHOWCASE_DURATION_MS = 3200;

      try { SFX.unlock(); } catch (_) {}
      try { SFX.setBgm('title'); } catch (_) {}
      try { SFX.gachaCharge(); } catch (_) {}
      startLoopingShowcaseAnimation();

      const tapOverlay = document.getElementById('splashTapPromptOverlay');
      if (tapOverlay) tapOverlay.classList.add('hidden');
      if (startBtn) {
        startBtn.classList.add('hidden');
        startBtn.style.display = 'none';
      }

      const uiImages = [
        'images/ui/arena_bg.webp', 'images/ui/gacha_altar.webp', 'images/ui/card_back.webp',
        'images/banners/victory_crest.webp', 'images/icons/rune_dice.webp',
        'images/icons/ico_gold.webp', 'images/icons/ico_gem.webp', 'images/icons/ico_stam.webp',
        'images/icons/ico_sword.webp', 'images/icons/ico_flame.webp', 'images/icons/ico_target.webp',
        'images/icons/ico_ticket.webp', 'images/icons/ico_stone.webp', 'images/icons/ico_crown.webp',
        'images/icons/orb_fire.webp', 'images/icons/orb_ice.webp', 'images/icons/orb_leaf.webp', 'images/icons/orb_bolt.webp', 'images/icons/orb_dark.webp',
        'images/ui/combo_2.webp', 'images/ui/combo_3.webp', 'images/ui/combo_4.webp', 'images/ui/combo_5.webp', 'images/ui/combo_6.webp', 'images/ui/combo_7.webp', 'images/ui/combo_8.webp', 'images/ui/combo_9.webp', 'images/ui/combo_fantastic.webp', 'images/banners/fever_banner.webp',
        'images/ui/map_ch1.webp?v=38', 'images/ui/map_ch2.webp?v=38', 'images/ui/map_ch3.webp?v=38',
        'images/ui/map_ch4.webp?v=38', 'images/ui/map_ch5.webp?v=38',
        'images/banners/banner_olympus.webp', 'images/banners/banner_archangel.webp?v=216', 'images/ui/ico_alchemy.webp', 'images/ui/ico_collection.webp', 'images/bg/bg_transcend.webp'
      ];

      const heroImageTasks = [];
      HEROES.forEach(h => {
        heroImageTasks.push({ label: `일러스트: ${h.name}`, src: `images/characters/${h.id}_sprite.webp` });
        if (h.id === 'lucifer') {
          heroImageTasks.push({ label: `6성 초월 스프라이트: ${h.name}`, src: `images/characters/lucifer_transcend.webp` });
          heroImageTasks.push({ label: `6성 초월 공격 포즈: ${h.name}`, src: `images/characters/lucifer_transcend_attack.webp` });
          heroImageTasks.push({ label: `6성 초월 일러스트: ${h.name}`, src: `images/characters/lucifer_transcend_illust.webp` });
          heroImageTasks.push({ label: `6성 초월 궁극기 컷신: ${h.name}`, src: `images/cutins/transcend_lucifer_cutin.webp` });
          heroImageTasks.push({ label: `6성 초월 블랙홀 VFX: ${h.name}`, src: `images/vfx/lucifer_transcend_blackhole.webp` });
          heroImageTasks.push({ label: `6성 초월 참격 VFX: ${h.name}`, src: `images/vfx/lucifer_transcend_slash.webp` });
        }
        if (h.id === 'zeus') {
          heroImageTasks.push({ label: `6성 초월 스프라이트: ${h.name}`, src: `images/characters/zeus_transcend.webp` });
          heroImageTasks.push({ label: `6성 초월 공격 포즈: ${h.name}`, src: `images/characters/zeus_transcend_attack.webp` });
          heroImageTasks.push({ label: `6성 초월 일러스트: ${h.name}`, src: `images/characters/zeus_transcend_illust.webp` });
          heroImageTasks.push({ label: `6성 초월 번개 투사체 VFX: ${h.name}`, src: `images/vfx/zeus_transcend_bolt.webp` });
          heroImageTasks.push({ label: `6성 초월 궁극기 컷신: ${h.name}`, src: `images/cutins/transcend_zeus_cutin.webp` });
        }
        // _transcend.webp 별도 파일 미사용 시 _sprite.webp 공유
        if (h.cutinFrames === 2) {
          heroImageTasks.push({ label: `오버드라이브 컷인 1: ${h.name}`, src: `images/cutins/${h.id}_cutin_1.webp` });
          heroImageTasks.push({ label: `오버드라이브 컷인 2: ${h.name}`, src: `images/cutins/${h.id}_cutin_2.webp` });
        } else if (h.cutinFrames === 1) {
          heroImageTasks.push({ label: `오버드라이브 컷인: ${h.name}`, src: `images/cutins/${h.id}_cutin.webp` });
        }
      });

      const voiceTasks = [];
      VOICED_HERO_IDS.forEach(vid => {
        voiceTasks.push({ label: `오버드라이브 보이스: voice_${vid}.mp3`, path: `Audio/voice_${vid}.mp3` });
        voiceTasks.push({ label: `보관함 보이스: voice_${vid}_lobby.mp3`, path: `Audio/voice_${vid}_lobby.mp3` });
      });

      const totalItems = uiImages.length + heroImageTasks.length + 15 + voiceTasks.length;
      let doneItems = 0;
      let visualPct = 2;

      function applyProgressUI(pctVal) {
        const clamped = Math.max(visualPct, Math.min(99, Math.round(pctVal)));
        visualPct = clamped;
        if (pctEl) pctEl.textContent = `${visualPct}%`;
        if (barEl) {
          barEl.style.transition = 'none';
          barEl.style.width = `${visualPct}%`;
        }
      }
      applyProgressUI(2);

      const smoothBarTimer = setInterval(() => {
        const elapsed = Date.now() - startTimeMs;
        const timePct = (elapsed / MIN_SHOWCASE_DURATION_MS) * 96;
        const assetPct = (doneItems / Math.max(1, totalItems)) * 98;
        const blendedPct = Math.max(assetPct * 0.85, Math.min(99, (timePct + assetPct) * 0.52));
        applyProgressUI(blendedPct);
      }, 45);

      function recordAssetStep(phaseTitle, itemDetail) {
        doneItems = Math.min(totalItems, doneItems + 1);
        if (statusEl) statusEl.textContent = phaseTitle;
        if (detailEl) detailEl.textContent = `${itemDetail} (${doneItems}/${totalItems})`;
        applyProgressUI((doneItems / Math.max(1, totalItems)) * 98);
      }

      for (let i = 0; i < uiImages.length; i += 4) {
        const batch = uiImages.slice(i, i + 4);
        await Promise.all(batch.map(async (src) => {
          await preloadSingleImage(src, 900);
          recordAssetStep('1/4 · UI 및 월드맵 리소스 확인 중...', src.split('/').pop().split('?')[0]);
        }));
      }

      for (let i = 0; i < heroImageTasks.length; i += 4) {
        const batch = heroImageTasks.slice(i, i + 4);
        await Promise.all(batch.map(async (item) => {
          await preloadSingleImage(item.src, 3000);
          recordAssetStep('2/4 · 영웅 일러스트 & 컷인 확인 중...', item.label);
        }));
      }

      if (SFX && SFX.preloadAllAudioAssets) {
        await SFX.preloadAllAudioAssets(async (audioLabel) => {
          recordAssetStep('3/4 · 오디오 리소스 동기화 중...', audioLabel);
        });
      }

      for (let i = 0; i < voiceTasks.length; i += 4) {
        const batch = voiceTasks.slice(i, i + 4);
        await Promise.all(batch.map(async (vt) => {
          if (GameVoice && GameVoice.preloadVoiceFile) {
            await GameVoice.preloadVoiceFile(vt.path).catch(() => {});
          }
          recordAssetStep('3/4 · 캐릭터 보이스 데이터 확인 중...', vt.label);
        }));
      }

      if (statusEl) statusEl.textContent = '4/4 · 유저 세이브 및 클라우드 데이터 확인 중...';
      if (detailEl) detailEl.textContent = '보유 영웅·덱 편성·아레나 데이터 무결성 검증 중...';
      try { syncStaminaRegen(); persist(false); } catch (_) {}

      const remainingWait = MIN_SHOWCASE_DURATION_MS - (Date.now() - startTimeMs);
      if (remainingWait > 0) {
        await sleep(remainingWait);
      }

      clearInterval(smoothBarTimer);

      loadingFinished = true;
      if (pctEl) pctEl.textContent = '100%';
      if (barEl) barEl.style.width = '100%';
      if (readyBadgeWrap) readyBadgeWrap.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = '#4ade80';
        statusEl.textContent = '데이터 확인 및 다운로드 완료!';
      }
      if (detailEl) {
        detailEl.style.color = '#fef08a';
        detailEl.textContent = '아래 버튼을 눌러 로비로 입장하세요';
      }

      if (startBtn) {
        startBtn.innerHTML = `<img src="images/icons/ico_sword.webp" class="rpg-ico" alt="" /> TOUCH TO START (로비 입장)`;
        startBtn.classList.remove('hidden', 'connect-mode');
        startBtn.classList.add('ready-pulse');
        startBtn.style.display = 'block';
        startBtn.onclick = (e) => {
          if (e) e.stopPropagation();
          if (loadingFinished) enterLobby();
        };
      }
    }

    const handleFirstSplashTouch = (e) => {
      if (e) e.stopPropagation();
      try { requestImmersiveModeSilent(); } catch (_) {}
      try { SFX.unlock(); SFX.setBgm('title'); } catch (_) {}
      if (!loadingStarted) {
        beginRealDataVerification();
      } else if (loadingFinished) {
        enterLobby();
      }
    };

    if (splashEl) {
      splashEl.onclick = handleFirstSplashTouch;
    }
    if (startBtn) {
      startBtn.onclick = handleFirstSplashTouch;
    }
  }

  // =========================================================================
  // 0-B. HARDWARE BACK BUTTON INTERCEPTOR (MULTI-BUFFER HISTORY TRAP)
  // =========================================================================
  let navGuardDepth = 0;

  function pushNavGuardState(force = false) {
    try {
      const targetDepth = 4;
      if (force || navGuardDepth < targetDepth) {
        while (navGuardDepth < targetDepth) {
          window.history.pushState({ mythicGuard: true, step: Date.now() + navGuardDepth }, '', window.location.pathname + window.location.search + '#mythic');
          navGuardDepth++;
        }
      }
    } catch (e) {}
  }

  pushNavGuardState(true);
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(evtName => {
    window.addEventListener(evtName, () => {
      pushNavGuardState(false);
    }, { passive: true });
  });

  function handleInAppBackNavigation() {
    const splashEl = document.getElementById('titleSplashScreen');
    if (splashEl && !splashEl.classList.contains('hidden')) return;

    if (typeof tutActive !== 'undefined' && tutActive) {
      const mbEl = document.getElementById('mailboxModal');
      if (mbEl && !mbEl.classList.contains('hidden')) {
        closeMailboxModal();
        SFX.click();
        return;
      }
      SFX.invalid();
      toast('💡 튜토리얼 진행 중에는 뒤로가기를 사용할 수 없습니다.');
      return;
    }

    const openModals = ['preBattlePartyModal', 'gachaStageModal', 'optionModal', 'waitingRoomModal', 'detailModal', 'mailboxModal', 'missionModal', 'gachaHistoryModal', 'accountModal', 'leaderboardModal', 'staminaModal', 'multiModal'];
    for (const mid of openModals) {
      const mEl = document.getElementById(mid);
      if (mEl && !mEl.classList.contains('hidden')) {
        if (mid === 'preBattlePartyModal') cancelPreBattlePartyModal();
        else if (mid === 'gachaStageModal') closeGachaStageModal();
        else if (mid === 'waitingRoomModal') leaveWaitingRoom(true);
        else if (mid === 'multiModal') cancelMultiAndClose();
        else closeModals();
        SFX.click();
        return;
      }
    }

    const endEl = document.getElementById('endModal');
    if (endEl && !endEl.classList.contains('hidden')) {
      finishBattleToHome();
      SFX.click();
      return;
    }

    if (inBattle) {
      const pauseNote = isMulti ? '' : ' [일시정지됨]';
      setSinglePlayerPause(true);
      showMythicConfirm(
        `전투 포기 확인${pauseNote}`,
        '전투를 포기하고 로비로 돌아가시겠습니까? (패배 처리됩니다)',
        () => {
          setSinglePlayerPause(false);
          if (isMulti) sendMultiRealtimePayload({ type: 'surrender' });
          finishBattle(false);
        },
        () => {
          setSinglePlayerPause(false);
        }
      );
      return;
    }

    const subScreens = ['campaignScreen', 'adventScreen', 'rosterScreen', 'transcendScreen', 'alchemyScreen', 'collectionScreen', 'shopScreen'];
    for (const sid of subScreens) {
      const sEl = document.getElementById(sid);
      if (sEl && !sEl.classList.contains('hidden')) {
        goHome();
        SFX.click();
        return;
      }
    }

    toast('메인 로비입니다. 앱을 닫으려면 홈 버튼이나 최근 앱에서 종료해 주세요.');
  }

  window.addEventListener('popstate', (e) => {
    navGuardDepth = Math.max(0, navGuardDepth - 1);
    setTimeout(() => pushNavGuardState(true), 0);
    handleInAppBackNavigation();
  });

  if (window.navigation && typeof window.navigation.addEventListener === 'function') {
    window.navigation.addEventListener('navigate', (event) => {
      if (event.navigationType === 'traverse' && event.canIntercept) {
        event.intercept({
          handler() {
            handleInAppBackNavigation();
          }
        });
      }
    });
  }

  window.addEventListener('beforeunload', (e) => {
    if (inBattle) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  // =========================================================================
  // 0-A. HYBRID AUDIO ENGINE (HTML5 AUDIO + WEBAUDIO SFX + BGM DUCKING)
  // =========================================================================
  const SFX = (() => {
    let ctx = null;
    let sfxEnabled = true;
    let bgmEnabled = true;
    let vibEnabled = true;
    let bgmDucked = false;
    try {
      const legacyMute = localStorage.getItem('mythic_sound_muted') === '1';
      const sfxRaw = localStorage.getItem('mythic_opt_sfx');
      const bgmRaw = localStorage.getItem('mythic_opt_bgm');
      const vibRaw = localStorage.getItem('mythic_opt_vib');
      sfxEnabled = sfxRaw !== null ? (sfxRaw === '1') : !legacyMute;
      bgmEnabled = bgmRaw !== null ? (bgmRaw === '1') : !legacyMute;
      vibEnabled = vibRaw !== null ? (vibRaw === '1') : true;
    } catch (e) {}

    let currentBgmMode = 'none';
    let activeBgmEl = null;

    const bgmUrls = {
      title: './Audio/bgm_title.mp3?v=41',
      lobby: './Audio/bgm_lobby.mp3?v=41',
      battle: './Audio/bgm_battle.mp3?v=41',
      gacha: './Audio/bgm_gacha.wav?v=42'
    };
    const bgmTracks = {
      title: new Audio(),
      lobby: new Audio(),
      battle: new Audio(),
      gacha: new Audio()
    };
    const bgmLoadState = { title: 'loading', lobby: 'loading', battle: 'loading', gacha: 'loading' };

    function applyBgmVolume() {
      const targetVol = bgmDucked ? 0.16 : 0.65;
      Object.values(bgmTracks).forEach(a => {
        try { a.volume = targetVol; } catch (e) {}
      });
    }

    Object.entries(bgmUrls).forEach(([mode, url]) => {
      const a = bgmTracks[mode];
      a.loop = true;
      a.volume = 0.65;
      a.preload = 'none';
      a.src = url;
      bgmLoadState[mode] = 'ready';
      a.addEventListener('error', () => {
        bgmLoadState[mode] = 'missing';
      }, { once: true });
    });

    const sfxPaths = {
      click:     'Audio/sfx_click.wav',
      swap:      'Audio/sfx_swap.wav',
      match:     'Audio/sfx_match.wav',
      bomb:      'Audio/sfx_bomb.wav',
      ice_break: 'Audio/sfx_ice_break.wav',
      hit:       'Audio/sfx_hit.wav',
      crit:      'Audio/sfx_crit.wav',
      ult:       'Audio/sfx_ult.wav',
      gacha:         'Audio/sfx_gacha.wav',
      gacha_tap:     'Audio/sfx_gacha_orb_tap.wav',
      gacha_sr:      'Audio/sfx_gacha_sr.wav',
      gacha_ssr_up:  'Audio/sfx_gacha_ssr_fakeout.wav',
      upgrade:       'Audio/sfx_upgrade.wav',
      victory:   'Audio/sfx_victory.wav',
      defeat:    'Audio/sfx_defeat.wav'
    };
    const sfxBuffers = {};
    const pendingDecodes = [];

    function decodeBufferFromArrayBuf(key, arrBuf) {
      const c = ensureCtx();
      if (!c || !arrBuf) return;
      c.decodeAudioData(arrBuf.slice(0), (decoded) => {
        sfxBuffers[key] = decoded;
      }, () => {});
    }

    Object.entries(sfxPaths).forEach(([key, src]) => {
      fetch(src)
        .then(r => r.ok ? r.arrayBuffer() : null)
        .then(ab => {
          if (!ab) return;
          if (ctx) {
            decodeBufferFromArrayBuf(key, ab);
          } else {
            pendingDecodes.push([key, ab]);
          }
        })
        .catch(() => {});
    });

    function flushPendingDecodes() {
      if (!ctx || pendingDecodes.length === 0) return;
      while (pendingDecodes.length > 0) {
        const [k, ab] = pendingDecodes.shift();
        decodeBufferFromArrayBuf(k, ab);
      }
    }

    let activeGachaSfxNode = null;
    function stopActiveGachaSfx() {
      if (activeGachaSfxNode && ctx) {
        try {
          const { src, gain } = activeGachaSfxNode;
          const now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.001, gain.gain.value), now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
          src.stop(now + 0.09);
        } catch (_) {}
      }
      activeGachaSfxNode = null;
    }

    function playClip(key, vol = 0.82, rate = 1.0) {
      if (!sfxEnabled || document.hidden) return false;
      const c = ensureCtx();
      if (!c) return false;
      flushPendingDecodes();
      const buf = sfxBuffers[key];
      if (!buf) return false;
      const isGachaCue = (key === 'gacha' || key === 'gacha_tap' || key === 'gacha_sr' || key === 'gacha_ssr_up');
      if (isGachaCue) stopActiveGachaSfx();
      try {
        const src = c.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = Math.min(1.65, Math.max(0.65, rate));
        const gain = c.createGain();
        gain.gain.value = Math.min(1.0, Math.max(0.0, vol));
        src.connect(gain);
        gain.connect(c.destination);
        src.start(0);
        if (isGachaCue) {
          activeGachaSfxNode = { src, gain };
          src.onended = () => {
            if (activeGachaSfxNode && activeGachaSfxNode.src === src) {
              activeGachaSfxNode = null;
            }
          };
        }
        return true;
      } catch (e) {
        return false;
      }
    }

    function ensureCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function updateMuteIcon() {}

    function playTone(freq, type, dur, vol = 0.12, delay = 0, slideTo = null) {
      if (!sfxEnabled || document.hidden) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    function playNoise(dur, vol = 0.14, delay = 0, filterFreq = 1200) {
      if (!sfxEnabled || document.hidden) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const bufSize = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, bufSize, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const src = c.createBufferSource();
      src.buffer = buf;
      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.setValueAtTime(3.2, now);
      const gain = c.createGain();
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start(now);
    }

    let bgmPlayLock = false;
    let bgmUnlockedOnce = false;

    function tryPlayActiveBgm() {
      if (!bgmEnabled || document.hidden || currentBgmMode === 'none' || !activeBgmEl) return;
      if (!activeBgmEl.src) return;
      applyBgmVolume();
      if (!activeBgmEl.paused || bgmPlayLock) return;
      bgmPlayLock = true;
      const p = activeBgmEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          bgmPlayLock = false;
          bgmUnlockedOnce = true;
        }).catch(() => {
          bgmPlayLock = false;
        });
      } else {
        bgmPlayLock = false;
      }
    }

    function setBgm(mode) {
      if (currentBgmMode === mode && activeBgmEl === bgmTracks[mode]) {
        if (activeBgmEl.paused) tryPlayActiveBgm();
        return;
      }
      currentBgmMode = mode;
      bgmPlayLock = false;

      Object.entries(bgmTracks).forEach(([k, a]) => {
        if (k !== mode) {
          try {
            a.pause();
            a.currentTime = 0;
          } catch (e) {}
        }
      });
      activeBgmEl = null;

      if (mode === 'none' || !bgmTracks[mode]) return;
      activeBgmEl = bgmTracks[mode];
      applyBgmVolume();
      try { activeBgmEl.currentTime = 0; } catch (e) {}
      tryPlayActiveBgm();
    }

    async function preloadAllAudioAssets(onAssetStep) {
      const bgmKeys = Object.keys(bgmUrls);
      await Promise.all(bgmKeys.map(async (bk) => {
        let waited = 0;
        while (bgmLoadState[bk] === 'loading' && waited < 500) {
          await new Promise(r => setTimeout(r, 50));
          waited += 50;
        }
        if (onAssetStep) await onAssetStep(`배경음 준비: bgm_${bk}.mp3`);
      }));
      const sfxEntries = Object.entries(sfxPaths);
      await Promise.all(sfxEntries.map(async ([sk, sPath]) => {
        if (!sfxBuffers[sk]) {
          try {
            const ctrl = new AbortController();
            const tid = setTimeout(() => ctrl.abort(), 700);
            const r = await fetch(sPath, { signal: ctrl.signal });
            clearTimeout(tid);
            if (r.ok) {
              const ab = await r.arrayBuffer();
              if (ctx) decodeBufferFromArrayBuf(sk, ab);
              else pendingDecodes.push([sk, ab]);
            }
          } catch (_) {}
        }
        if (onAssetStep) await onAssetStep(`효과음 준비: sfx_${sk}.wav`);
      }));
    }

    return {
      isMuted() { return !sfxEnabled; },
      isSfxEnabled() { return sfxEnabled; },
      isBgmEnabled() { return bgmEnabled; },
      isVibEnabled() { return vibEnabled; },
      setSfxEnabled(val) {
        sfxEnabled = !!val;
        try { localStorage.setItem('mythic_opt_sfx', sfxEnabled ? '1' : '0'); } catch (e) {}
        if (!sfxEnabled && typeof GameVoice !== 'undefined' && GameVoice.stop) GameVoice.stop();
        else if (sfxEnabled) { ensureCtx(); this.click(); }
      },
      setBgmEnabled(val) {
        bgmEnabled = !!val;
        try { localStorage.setItem('mythic_opt_bgm', bgmEnabled ? '1' : '0'); } catch (e) {}
        if (!bgmEnabled) {
          if (activeBgmEl) activeBgmEl.pause();
        } else {
          ensureCtx();
          if (currentBgmMode === 'none') setBgm('lobby');
          else tryPlayActiveBgm();
        }
      },
      setVibEnabled(val) {
        vibEnabled = !!val;
        try { localStorage.setItem('mythic_opt_vib', vibEnabled ? '1' : '0'); } catch (e) {}
        if (vibEnabled) {
          try { if (navigator.vibrate) navigator.vibrate(45); } catch (_) {}
        }
      },
      preloadAllAudioAssets,
      setBgmDuck(ducked) {
        bgmDucked = !!ducked;
        applyBgmVolume();
      },
      unlock() {
        ensureCtx();
        updateMuteIcon();
        if (typeof unlockWebComboSpeech === 'function') unlockWebComboSpeech();
        if (typeof decodeComboVoiceBuffer === 'function') { for (let ci = 3; ci <= 10; ci++) decodeComboVoiceBuffer(ci); }
        if (bgmUnlockedOnce && activeBgmEl && !activeBgmEl.paused) return;
        const splashEl = document.getElementById('titleSplashScreen');
        const isSplashVisible = splashEl && !splashEl.classList.contains('hidden');
        if (currentBgmMode === 'none') {
          setBgm(isSplashVisible ? 'title' : 'lobby');
        } else if (activeBgmEl && activeBgmEl.paused && bgmEnabled && !document.hidden) {
          tryPlayActiveBgm();
        }
      },
      toggleMute() {
        const next = !(sfxEnabled || bgmEnabled);
        this.setSfxEnabled(next);
        this.setBgmEnabled(next);
      },
      setBgm,
      suspendForBackground() {
        if (activeBgmEl && !activeBgmEl.paused) {
          activeBgmEl.pause();
        }
        if (typeof GameVoice !== 'undefined' && GameVoice.stop) GameVoice.stop();
        if (ctx && ctx.state === 'running') {
          ctx.suspend().catch(() => {});
        }
      },
      resumeFromBackground() {
        if (bgmEnabled && !document.hidden && currentBgmMode !== 'none') {
          if (ctx && ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
          }
          tryPlayActiveBgm();
        }
      },
      click() {
        if (!playClip('click', 0.62, 1.04)) {
          playTone(784, 'sine', 0.06, 0.07, 0, 1046.5);
        }
        playTone(1318.5, 'sine', 0.07, 0.032, 0.015, 1567.98);
      },
      select() {
        if (!playClip('click', 0.72, 1.12)) {
          playTone(620, 'sine', 0.07, 0.07, 0, 840);
        }
      },
      swap() {
        if (!playClip('swap', 0.68, 1.0)) {
          playTone(320, 'sine', 0.11, 0.07, 0, 520);
        }
      },
      invalid() {
        playTone(220, 'sine', 0.14, 0.08, 0, 165);
      },
      iceBreak() {
        if (!playClip('ice_break', 0.85, 1.0)) {
          playTone(1480, 'sine', 0.14, 0.09, 0, 2100);
        }
      },
      match(combo = 1) {
        const pitchRate = Math.min(1.52, 1.0 + (combo - 1) * 0.075);
        if (!playClip('match', 0.82, pitchRate)) {
          const base = 523.25 * Math.pow(1.08, Math.min(8, combo - 1));
          playTone(base, 'sine', 0.22, 0.11, 0, base * 1.15);
          playTone(base * 1.5, 'triangle', 0.24, 0.08, 0.04);
        }
        const bellFreq = 1046.5 * Math.pow(1.09, Math.min(8, combo - 1));
        playTone(bellFreq, 'sine', 0.16, 0.045, 0.02, bellFreq * 1.25);
      },
      specialBomb() {
        if (!playClip('bomb', 0.92, 1.0)) {
          playTone(130, 'sine', 0.35, 0.15, 0, 46);
        }
      },
      hit(isCrit = false) {
        if (isCrit) {
          if (!playClip('crit', 0.94, 1.0)) {
            playTone(110, 'sine', 0.28, 0.16, 0, 42);
          }
        } else {
          if (!playClip('hit', 0.84, 1.0)) {
            playTone(150, 'sine', 0.20, 0.13, 0, 58);
          }
        }
      },
      ult() {
        if (!playClip('ult', 0.85, 1.0)) {
          [261.63, 392.00, 523.25, 659.25].forEach((f, idx) => {
            playTone(f, 'triangle', 0.32, 0.09, idx * 0.07);
          });
        }
      },
      medusaSnakeFreeze() {
        playNoise(0.42, 0.16, 0.04, 3400);
        playNoise(0.32, 0.13, 0.26, 4200);
        playClip('ice_break', 0.78, 0.78);
        playTone(1320, 'sine', 0.25, 0.09, 0.18, 420);
      },
      ultElement(elem) {
        if (elem === 'fire') {
          playClip('bomb', 0.85, 0.88);
          [523.25, 659.25, 783.99].forEach((f, i) => playTone(f, 'triangle', 0.34, 0.09, 0.06 * i));
        } else if (elem === 'ice') {
          playClip('ice_break', 0.82, 0.85);
          [880, 1174.66, 1567.98].forEach((f, i) => playTone(f, 'sine', 0.28, 0.09, 0.08 + i * 0.06));
        } else if (elem === 'bolt') {
          playClip('crit', 0.88, 1.18);
          playClip('ult', 0.68, 1.12);
        } else if (elem === 'leaf') {
          playClip('match', 0.82, 1.15);
          [587.33, 880, 1174.66].forEach((f, i) => playTone(f, 'triangle', 0.24, 0.09, i * 0.06));
        } else {
          playClip('bomb', 0.85, 0.75);
          playTone(164.81, 'sine', 0.45, 0.10, 0.05, 55);
        }
      },
      dice() {
        for (let i = 0; i < 6; i++) {
          playClip('click', 0.55, 0.92 + (i % 3) * 0.12);
        }
      },
      gachaCharge() {
        playTone(196, 'sine', 0.90, 0.12, 0, 587.33);
        playTone(293.66, 'triangle', 0.90, 0.08, 0.06, 880);
      },
      gachaOrbTap() {
        if (!playClip('gacha_tap', 0.95, 1.0)) {
          playTone(180, 'sine', 0.25, 0.14, 0, 520);
          playTone(270, 'triangle', 0.55, 0.12, 0.12, 880);
        }
      },
      gachaSrOrb() {
        if (!playClip('gacha_sr', 0.92, 1.0)) {
          [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, i) => {
            playTone(f, 'triangle', 0.42, 0.12, i * 0.05);
          });
        }
      },
      gachaSsrFakeout() {
        if (!playClip('gacha_ssr_up', 0.98, 1.0)) {
          playTone(440, 'sawtooth', 0.32, 0.12, 0, 1760);
          [587.33, 739.99, 880, 1174.66, 1479.98, 1760, 2349.32].forEach((f, i) => {
            playTone(f, 'triangle', 0.55, 0.14, 0.32 + i * 0.06);
          });
        }
      },
      cardFlip(rarity) {
        if (rarity === 'SSR') {
          if (!playClip('gacha_ssr_up', 0.96, 1.04)) playClip('gacha', 0.95, 1.05);
        } else if (rarity === 'SR') {
          if (!playClip('gacha_sr', 0.88, 1.02)) playClip('gacha', 0.82, 0.96);
        } else {
          playClip('swap', 0.72, 1.25);
        }
      },
      gachaReveal(rarity) {
        if (!playClip('gacha', rarity === 'SSR' ? 0.95 : 0.82, rarity === 'SSR' ? 1.0 : 0.95)) {
          [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
            playTone(f, 'triangle', 0.34, 0.11, i * 0.07);
          });
        }
      },
      upgrade() {
        if (!playClip('upgrade', 0.86, 1.0)) {
          playTone(440, 'triangle', 0.15, 0.11, 0);
          playTone(659.25, 'triangle', 0.24, 0.12, 0.10);
        }
      },
      pauseBgmForRitual() {
        if (activeBgmEl && !activeBgmEl.paused) {
          try { activeBgmEl.pause(); } catch (_) {}
        }
      },
      resumeBgmAfterRitual() {
        if (bgmEnabled && !document.hidden && currentBgmMode !== 'none') {
          tryPlayActiveBgm();
        }
      },
      startTranscendSuspenseBgm() {
        if (!bgmEnabled || document.hidden) return () => {};
        const c = ensureCtx();
        if (!c) return () => {};
        let stopped = false;
        const timers = [];
        const activeNodes = [];

        // Deep ominous sub-bass drone rising in pitch & intensity over 2.6 seconds
        const now = c.currentTime;
        const droneOsc = c.createOscillator();
        const droneSub = c.createOscillator();
        const droneFilter = c.createBiquadFilter();
        const droneGain = c.createGain();

        droneOsc.type = 'sawtooth';
        droneSub.type = 'sine';
        droneOsc.frequency.setValueAtTime(55, now);
        droneOsc.frequency.exponentialRampToValueAtTime(110, now + 2.6);
        droneSub.frequency.setValueAtTime(41.2, now);
        droneSub.frequency.exponentialRampToValueAtTime(82.4, now + 2.6);

        droneFilter.type = 'lowpass';
        droneFilter.frequency.setValueAtTime(140, now);
        droneFilter.frequency.exponentialRampToValueAtTime(680, now + 2.6);

        droneGain.gain.setValueAtTime(0.001, now);
        droneGain.gain.linearRampToValueAtTime(0.16, now + 0.35);
        droneGain.gain.linearRampToValueAtTime(0.24, now + 2.4);

        droneOsc.connect(droneFilter);
        droneSub.connect(droneFilter);
        droneFilter.connect(droneGain);
        droneGain.connect(c.destination);
        droneOsc.start(now);
        droneSub.start(now);
        activeNodes.push(droneOsc, droneSub, droneGain);

        // Accelerating heartbeat + metallic tick-tock tension pulses
        const beatOffsets = [0.0, 0.48, 0.90, 1.26, 1.56, 1.82, 2.04, 2.22, 2.38, 2.50];
        beatOffsets.forEach((sec, idx) => {
          const tid = setTimeout(() => {
            if (stopped || document.hidden) return;
            const t = c.currentTime;
            // Heartbeat thump
            const hb = c.createOscillator();
            const hbG = c.createGain();
            hb.type = 'sine';
            const f0 = 78 + idx * 5;
            hb.frequency.setValueAtTime(f0, t);
            hb.frequency.exponentialRampToValueAtTime(32, t + 0.14);
            hbG.gain.setValueAtTime(0.26, t);
            hbG.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
            hb.connect(hbG);
            hbG.connect(c.destination);
            hb.start(t);
            hb.stop(t + 0.17);

            // High-tension clock/crystal chime
            const tk = c.createOscillator();
            const tkG = c.createGain();
            tk.type = 'triangle';
            const chimeFreq = 880 * Math.pow(1.06, idx);
            tk.frequency.setValueAtTime(chimeFreq, t + 0.04);
            tkG.gain.setValueAtTime(0.075, t + 0.04);
            tkG.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
            tk.connect(tkG);
            tkG.connect(c.destination);
            tk.start(t + 0.04);
            tk.stop(t + 0.14);
          }, Math.round(sec * 1000));
          timers.push(tid);
        });

        return () => {
          if (stopped) return;
          stopped = true;
          timers.forEach(clearTimeout);
          try {
            const tEnd = c.currentTime;
            droneGain.gain.cancelScheduledValues(tEnd);
            droneGain.gain.setValueAtTime(Math.max(0.001, droneGain.gain.value), tEnd);
            droneGain.gain.exponentialRampToValueAtTime(0.0001, tEnd + 0.08);
            droneOsc.stop(tEnd + 0.09);
            droneSub.stop(tEnd + 0.09);
          } catch (_) {}
        };
      },
      transcendFailDramatic() {
        if (!sfxEnabled || document.hidden) return;
        playNoise(0.45, 0.22, 0.0, 420);
        [293.66, 261.63, 220.00, 146.83].forEach((f, idx) => {
          playTone(f, 'sawtooth', 0.34, 0.11, idx * 0.13, f * 0.86);
        });
      },
      transcend() {
        if (!playClip('upgrade', 0.95, 0.90)) {}
        playClip('gacha', 0.92, 1.08);
      },
      victory() {
        if (!playClip('victory', 0.92, 1.0)) {
          [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
            playTone(f, 'triangle', 0.34, 0.12, i * 0.11);
          });
        }
      },
      defeat() {
        if (!playClip('defeat', 0.85, 1.0)) {
          [349.23, 329.63, 261.63].forEach((f, i) => {
            playTone(f, 'sine', 0.36, 0.10, i * 0.20);
          });
        }
      }
    };
  })();

  function requestImmersiveModeSilent() {
    try {
      const targets = [document.documentElement, document.body, document.getElementById('app')].filter(Boolean);
      const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
      // Note: Do not auto-call requestFullscreen() on mobile during touch/splash to avoid browser gesture errors
      if (navigator.virtualKeyboard && 'overlaysContent' in navigator.virtualKeyboard) {
        navigator.virtualKeyboard.overlaysContent = true;
      }
      // Android WebView / TWA / Capacitor / Cordova bridge hooks for sticky immersive mode
      if (window.Android) {
        if (typeof window.Android.hideSystemUI === 'function') window.Android.hideSystemUI();
        if (typeof window.Android.enableImmersiveMode === 'function') window.Android.enableImmersiveMode();
        if (typeof window.Android.setFullScreen === 'function') window.Android.setFullScreen(true);
      }
      if (window.StatusBar && typeof window.StatusBar.hide === 'function') {
        window.StatusBar.hide();
      }
      if (window.NavigationBar && typeof window.NavigationBar.hide === 'function') {
        window.NavigationBar.hide();
      }
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.hideSystemUI) {
        window.webkit.messageHandlers.hideSystemUI.postMessage(true);
      }
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('portrait').catch(() => {});
      }
      window.scrollTo(0, 1);
    } catch (_) {}
  }

  window.toggleImmersiveFullscreen = function() {
    const el = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      requestImmersiveModeSilent();
      toast('전체화면 몰입 모드 적용 (휴대폰 하단 네비게이션 숨김)');
    } else {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      toast('전체화면 해제');
    }
  };

  window.toggleGameSound = function() {
    SFX.toggleMute();
  };

  function syncOptionModalButtons() {
    const sfxBtn = document.getElementById('btnOptSfxToggle');
    const bgmBtn = document.getElementById('btnOptBgmToggle');
    const vibBtn = document.getElementById('btnOptVibToggle');
    if (sfxBtn) {
      const on = SFX.isSfxEnabled();
      sfxBtn.textContent = on ? 'ON' : 'OFF';
      sfxBtn.className = `opt-switch-btn ${on ? 'on' : 'off'}`;
    }
    if (bgmBtn) {
      const on = SFX.isBgmEnabled();
      bgmBtn.textContent = on ? 'ON' : 'OFF';
      bgmBtn.className = `opt-switch-btn ${on ? 'on' : 'off'}`;
    }
    if (vibBtn) {
      const on = SFX.isVibEnabled();
      vibBtn.textContent = on ? 'ON' : 'OFF';
      vibBtn.className = `opt-switch-btn ${on ? 'on' : 'off'}`;
    }
  }

  window.openOptionModal = function() {
    SFX.click();
    syncOptionModalButtons();
    document.getElementById('optionModal').classList.remove('hidden');
  };

  window.toggleOptionSetting = function(kind) {
    if (kind === 'sfx') SFX.setSfxEnabled(!SFX.isSfxEnabled());
    else if (kind === 'bgm') SFX.setBgmEnabled(!SFX.isBgmEnabled());
    else if (kind === 'vib') SFX.setVibEnabled(!SFX.isVibEnabled());
    syncOptionModalButtons();
  };

  function handleAppVisibilityAudio() {
    if (document.hidden) {
      SFX.suspendForBackground && SFX.suspendForBackground();
    } else {
      SFX.resumeFromBackground && SFX.resumeFromBackground();
    }
  }
  document.addEventListener('visibilitychange', handleAppVisibilityAudio);
  window.addEventListener('pagehide', () => {
    SFX.suspendForBackground && SFX.suspendForBackground();
  });
  window.addEventListener('pageshow', () => {
    if (!document.hidden) {
      SFX.resumeFromBackground && SFX.resumeFromBackground();
    }
  });

  // =========================================================================
  // 0. FIREBASE INITIALIZATION (CLOUD SAVE + REALTIME LEADERBOARD)
  // =========================================================================
  const firebaseConfig = {
    apiKey: "AIzaSyDpc44mIQZAGneAEnBu3iw22iPrLBCl26o",
    authDomain: "mythic-strike-puzzle.firebaseapp.com",
    databaseURL: "https://mythic-strike-puzzle-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "mythic-strike-puzzle",
    storageBucket: "mythic-strike-puzzle.firebasestorage.app",
    messagingSenderId: "1063537035148",
    appId: "1:1063537035148:web:6f29ee7a1b98fd314c38a9"
  };

  let fbAuth = null, fbDb = null, currentUser = null;
  let cachedCloudRivals = [];

  try {
    if (window.firebase && !firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
      fbAuth = firebase.auth();
      fbDb = firebase.database();
    }
  } catch (e) {
    console.warn('Firebase init fallback:', e);
  }

  // =========================================================================
  // 1. ALL 21 HEROES & MONSTERS DATABASE
  // =========================================================================
    const EMBEDDED_FALLBACK_IMGS = {
    goldRaidBg: "images/bg/bg_gold_raid.webp",
    transcendRaidBg: "images/bg/bg_transcend_raid.webp",
    goldenGolem: "images/characters/golden_golem_sprite.webp",
    luciferRaid: "images/characters/lucifer_transcend_raid.webp",
    raidCliff: "images/bg/bg_gold_raid.webp"
  };

  const HEROES = [
    // ==================== SSR 5성 (7 Heroes) ====================
    { id: 'lucifer', no: 'No.026', name: '타락한 새벽별 루시퍼', cat: '타락천사 / 암속·낙인흡혈형', rarity: 'SSR', theme: '천계', starsDisp: '5성', elem: 'dark', baseHp: 1470, baseAtk: 150,
      sub: '#4c1d95', trim: '#e11d48', hasUlt: true, cutinFrames: 2,
      leaderName: '타락의 낙인', leaderDesc: '적 보드 디버프 1칸당 내 공격력 +5% & 4콤보 이상 시 피해량 10% 흡혈',
      leaderMod: { atkPerEnemyDebuff: 0.05, lifestealCombo4: 0.10 },
      ult: '타락의 종언', ultDesc: '암흑 참격 + 적 공격력 25% 저하 + 암흑 3칸 부여 (적 제압·폭딜형)',
      transcendDesc: '새벽별의 패왕 각성: 암속 데미지 +35% & 전투 시작 오버드라이브 게이지 +15%', transcendMod: { elemBonus: { dark: 0.35 }, initUlt: 15 },
      subDesc: '암속 데미지 +16% & 4콤보 이상 시 피해량 5% 흡혈', subMod: { elemBonus: { dark: 0.16 }, lifestealCombo4: 0.05 } },

    { id: 'michael', no: 'No.027', name: '천상의 대천사 미카엘', cat: '천사 / 화염·화염폭탄형', rarity: 'SSR', theme: '천계', starsDisp: '5성', elem: 'fire', baseHp: 1510, baseAtk: 149,
      sub: '#b91c1c', trim: '#f59e0b', hasUlt: true, cutinFrames: 2,
      leaderName: '성창의 심판', leaderDesc: '전투 시작 시 적에게 화염폭탄 3개 생성 & 4콤보마다 적에게 화염폭탄 블록 1개 생성',
      leaderMod: { initEnemyBurnBombs: 3, enemyFireBombCombo4: 1 },
      ult: '천상의 성창 심판', ultDesc: '신성 화염 일격 + 적 보드 화염폭탄 3칸 투하 (적 제압·폭딜형)',
      transcendDesc: '천상 군주 각성: 화염 데미지 +35% & 팀 공격력 +12%', transcendMod: { elemBonus: { fire: 0.35 }, atkMult: 0.12 },
      subDesc: '화염 데미지 +16% & 4콤보마다 적 보드 화염폭탄 +1칸', subMod: { elemBonus: { fire: 0.16 }, enemyFireBombCombo4: 1 } },

    { id: 'uriel', no: 'No.021', name: '심판의 대천사 우리엘', cat: '천사 / 화염·정화연쇄형', rarity: 'SSR', theme: '천계', starsDisp: '5성', elem: 'fire', baseHp: 1490, baseAtk: 148,
      sub: '#d97706', trim: '#ef4444', hasUlt: true, cutinFrames: 2,
      leaderName: '태양의 정화불꽃', leaderDesc: '4콤보마다 내 보드 디버프 1칸 정화 & 적에게 화상 1턴',
      leaderMod: { purifyOnCombo4: 1, burnOnCombo4: 1 },
      ult: '태양의 심판검', ultDesc: '기본 화염 타격 + 적 화상(DoT) + 내 보드 화염 구슬 일괄 폭발 (보드·연쇄형)',
      transcendDesc: '태양의 대천사 각성: 화염 데미지 +35% & 턴 시작 디버프 정화', transcendMod: { elemBonus: { fire: 0.35 }, turnStartPurify: 1 },
      subDesc: '화염 데미지 +18% & 턴 시작 시 내 보드 디버프 1칸 자동 정화', subMod: { elemBonus: { fire: 0.18 }, turnStartPurify: 1 } },

    { id: 'zeus', no: 'No.001', name: '천공의 패왕 제우스', cat: '신 / 빛속·과전류연쇄형', rarity: 'SSR', theme: '그리스', starsDisp: '5성', elem: 'bolt', baseHp: 1380, baseAtk: 145,
      sub: '#0284c7', trim: '#f59e0b', hasUlt: true, cutinFrames: 2,
      leaderName: '천공의 과전류', leaderDesc: '4콤보마다 오버드라이브 게이지 +8% 충전 & 적 보드 전기 블록 +1칸',
      leaderMod: { combo4UltGain: 8, extraShockCombo4: 1 },
      ult: '케라우노스 천벌', ultDesc: '기본 뇌격 타격 + 적 전기 3칸 부여 (보드·지원형)',
      transcendDesc: '천공의 패왕 각성: 빛속 데미지 +35% & 전투 시작 오버드라이브 게이지 +20%', transcendMod: { elemBonus: { bolt: 0.35 }, initUlt: 20 },
      subDesc: '빛속 데미지 +16% & 4콤보 이상 시 오버드라이브 게이지 +5% 충전', subMod: { elemBonus: { bolt: 0.16 }, combo4UltGain: 5 } },

    { id: 'athena', no: 'No.002', name: '전쟁의 여신 아테나', cat: '신 / 수속·재생수호형', rarity: 'SSR', theme: '그리스', starsDisp: '5성', elem: 'ice', baseHp: 1520, baseAtk: 130,
      sub: '#ca8a04', trim: '#eab308', hasUlt: true, cutinFrames: 2,
      leaderName: '이지스의 수호', leaderDesc: '받는 피해 14% 경감 & 4콤보마다 적 보드 빙결 1칸',
      leaderMod: { dmgReduce: 0.14, extraFreezeCombo4: 1 },
      ult: '이지스의 성광', ultDesc: '기본 수속 타격 + 내 보드 방해 블록 최대 3칸 정화 + HP 10% 즉시 회복 + 적 빙결 1칸 (정화·수호형)',
      transcendDesc: '전쟁의 여신 각성: 팀 최대 HP +22% & 받는 피해 10% 경감', transcendMod: { hpMult: 0.22, dmgReduce: 0.10 },
      subDesc: '팀 최대 HP +12% & 받는 피해 7% 감소', subMod: { hpMult: 0.12, dmgReduce: 0.07 } },

    { id: 'hades', no: 'No.003', name: '명계의 지배자 하데스', cat: '마족 / 암속·처형약화형', rarity: 'SSR', theme: '그리스', starsDisp: '5성', elem: 'dark', baseHp: 1440, baseAtk: 142,
      sub: '#4c1d95', trim: '#c084fc', hasUlt: true, cutinFrames: 2,
      leaderName: '명계의 심판', leaderDesc: '적 HP 50% 이하 시 최종 데미지 +21% & 4콤보 시 1턴간 적 공격력 8% 약화',
      leaderMod: { executeDmgPct: 0.21, enemyAtkWeaken: 0.08 },
      ult: '타르타로스 심연', ultDesc: '심연 강타 + 적 보드 랜덤 디버프 블록 3칸 부여 (적 제압·폭딜형)',
      transcendDesc: '명계의 지배자 각성: 암속 데미지 +30% & 처형 데미지 +15%', transcendMod: { elemBonus: { dark: 0.30 }, executeDmgPct: 0.15 },
      subDesc: '암속 데미지 +16% & 적 HP 50% 이하 시 최종 데미지 +15%', subMod: { elemBonus: { dark: 0.16 }, executeDmgPct: 0.15 } },

    { id: 'poseidon', no: 'No.004', name: '대해의 지배자 포세이돈', cat: '신 / 수속·해일빙결형', rarity: 'SSR', theme: '그리스', starsDisp: '5성', elem: 'ice', baseHp: 1560, baseAtk: 135,
      sub: '#0369a1', trim: '#7dd3fc', hasUlt: true, cutinFrames: 2,
      leaderName: '심해의 격류', leaderDesc: '수속 구슬 4개 이상 동시 매칭 시 해일 추가타(ATK 65%) & 빙결 +1칸',
      leaderMod: { iceMatch4Tidal: true },
      ult: '트라이던트 대격류', ultDesc: '해일 강타 + 적 보드 빙결 1칸 봉쇄 (적 제압·폭딜형)',
      transcendDesc: '대해의 지배자 각성: 수속 데미지 +35% & 받는 피해 12% 감소', transcendMod: { elemBonus: { ice: 0.35 }, dmgReduce: 0.12 },
      subDesc: '수속 데미지 +16% & 4콤보 이상 시 적 보드 빙결 +1칸 추가', subMod: { elemBonus: { ice: 0.16 }, extraFreezeCombo4: 1 } },

    // ==================== SR 4성 (7 Heroes) ====================
    { id: 'raphael', no: 'No.028', name: '치유의 대천사 라파엘', cat: '천사 / 수속·치유정화형', rarity: 'SR', theme: '천계', starsDisp: '4성', elem: 'ice', baseHp: 1240, baseAtk: 118,
      sub: '#0d9488', trim: '#5eead4', hasUlt: true, cutinFrames: 2,
      leaderName: '치유의 물결', leaderDesc: '3콤보 달성 시 최대 HP 5% 즉시 회복 & 내 화상/독 도트 1종 해제',
      leaderMod: { combo3HealPct: 0.05, combo3ClearDot: 1 },
      ult: '생명의 수룡 파동', ultDesc: '기본 수속 타격 + 내 보드 모든 상태이상 완전 정화 + HP 즉시 회복 (보드·지원형)',
      transcendDesc: '생명의 대천사 각성: 팀 최대 HP +18% & 매 턴 HP 4% 재생', transcendMod: { hpMult: 0.18, regenPct: 0.04 },
      subDesc: '매 턴 종료 시 HP 3% 회복 & 3콤보 시 화상/독 도트 해제', subMod: { regenPct: 0.03, combo3ClearDot: 1 } },

    { id: 'apollo', no: 'No.005', name: '태양의 신 아폴론', cat: '신 / 화염·화상특화형', rarity: 'SR', theme: '그리스', starsDisp: '4성', elem: 'fire', baseHp: 1180, baseAtk: 122,
      sub: '#dc2626', trim: '#facc15', hasUlt: true, cutinFrames: 1,
      leaderName: '태양의 축복', leaderDesc: '매 턴 종료 시 HP 4% 재생 & 화상 상태 적 공격 시 데미지 +18%',
      leaderMod: { regenPct: 0.04, vsBurnDmgPct: 0.18 },
      ult: '헬리오스 플레어', ultDesc: '태양광선 일격 + 상대 고화력 화상(2턴 DoT) 부여 (적 제압·폭딜형)',
      transcendDesc: '태양신 각성: 화염 데미지 +28% & 턴 종료 HP 4% 회복', transcendMod: { elemBonus: { fire: 0.28 }, regenPct: 0.04 },
      subDesc: '화염 데미지 +14% & 화상 상태 적 공격 시 데미지 +10%', subMod: { elemBonus: { fire: 0.14 }, vsBurnDmgPct: 0.10 } },

    { id: 'artemis', no: 'No.006', name: '달빛 사냥꾼 아르테미스', cat: '신 / 목속·방어관통형', rarity: 'SR', theme: '그리스', starsDisp: '4성', elem: 'leaf', baseHp: 1160, baseAtk: 120,
      sub: '#059669', trim: '#fde047', hasUlt: true, cutinFrames: 1,
      leaderName: '달빛 사냥꾼', leaderDesc: '4콤보 이상 시 적 방어력 45% 관통 & 콤보 배율 +14%',
      leaderMod: { armorPierceCombo4: 0.45, comboBonus: 0.14 },
      ult: '은빛 맹독 유성우', ultDesc: '기본 목속 타격 + 내 보드 방해 블록 우선 무작위 6칸 관통 폭파 (보드·지원형)',
      transcendDesc: '달빛 사냥꾼 각성: 목속 데미지 +28% & 콤보 배율 +22%', transcendMod: { elemBonus: { leaf: 0.28 }, comboBonus: 0.22 },
      subDesc: '목속 데미지 +14% & 4콤보 이상 시 적 방어력 25% 관통', subMod: { elemBonus: { leaf: 0.14 }, armorPierceCombo4: 0.25 } },

    { id: 'hermes', no: 'No.007', name: '신속의 전령신 헤르메스', cat: '신 / 빛속·가속재배열형', rarity: 'SR', theme: '그리스', starsDisp: '4성', elem: 'bolt', baseHp: 1100, baseAtk: 122,
      sub: '#b45309', trim: '#fef08a', hasUlt: true, cutinFrames: 1,
      leaderName: '신속의 전령', leaderDesc: '조작 시간 +1.5초 연장 & 첫 매칭 성립 시 콤보 수 +1 보너스 시작',
      leaderMod: { extraTime: 1.5, firstMatchComboBonus: 1 },
      ult: '케리케이온 질주', ultDesc: '기본 뇌격 타격 + 내 보드를 2연쇄 이상 보장 황금 배열로 즉시 재정렬 (보드·지원형)',
      transcendDesc: '신속의 전령 각성: 빛속 데미지 +25% & 턴 제한시간 +1.2초', transcendMod: { elemBonus: { bolt: 0.25 }, extraTime: 1.2 },
      subDesc: '퍼즐 조작 시간 +1.0초 연장 & 콤보 배율 +8%', subMod: { extraTime: 1.0, comboBonus: 0.08 } },

    { id: 'hephaestus', no: 'No.008', name: '불꽃 대장장이 헤파이스토스', cat: '신 / 화염·특수블록형', rarity: 'SR', theme: '그리스', starsDisp: '4성', elem: 'fire', baseHp: 1220, baseAtk: 118,
      sub: '#7c2d12', trim: '#f97316', hasUlt: true, cutinFrames: 1,
      leaderName: '대장간의 불꽃', leaderDesc: '3콤보 시 특수 블록(라인/폭탄) 1개 생성 & 특수 블록 피해 +30%',
      leaderMod: { spawnSpecialOnCombo3: 1, specialTileDmgPct: 0.30 },
      ult: '신화 대장간 폭발', ultDesc: '기본 화염 타격 + 내 보드 가로 1줄 폭파 + 라인 블록 2개 생성 (보드·지원형)',
      transcendDesc: '대장장이 신 각성: 화염 데미지 +30% & 팀 공격력 +12%', transcendMod: { elemBonus: { fire: 0.30 }, atkMult: 0.12 },
      subDesc: '화염 데미지 +14% & 특수 블록 폭발 피해 +18%', subMod: { elemBonus: { fire: 0.14 }, specialTileDmgPct: 0.18 } },

    { id: 'heracles', no: 'No.009', name: '불굴의 반신 헤라클레스', cat: '성기사 / 화염·광폭분쇄형', rarity: 'SR', theme: '그리스', starsDisp: '4성', elem: 'fire', baseHp: 1280, baseAtk: 126,
      sub: '#78350f', trim: '#fde047', hasUlt: true, cutinFrames: 1,
      leaderName: '불굴의 투지', leaderDesc: '내 HP 50% 미만 시 공격력 +28% 광폭화 & 빙결 2칸 자동 파쇄',
      leaderMod: { lowHpBerserkAtk: 0.28, lowHpSmashBlocks: 2 },
      ult: '네메아 사자 파쇄격', ultDesc: '순수 단일 최고 계수 초강력 파쇄 일격 (부가효과 없음 · 극딜형)',
      transcendDesc: '불굴의 영웅 각성: 팀 최종 공격력 +22% & 최대 HP +12%', transcendMod: { atkMult: 0.22, hpMult: 0.12 },
      subDesc: '팀 최종 공격력 +11% 증가', subMod: { atkMult: 0.11 } },

    { id: 'medusa', no: 'No.010', name: '저주받은 고르곤 메두사', cat: '마족 / 목속·빙결맹독형', rarity: 'SR', theme: '그리스', starsDisp: '4성', elem: 'leaf', baseHp: 1120, baseAtk: 120,
      sub: '#15803d', trim: '#4ade80', hasUlt: true, cutinFrames: 1,
      leaderName: '고르곤의 사안', leaderDesc: '4콤보 이상 시 적 보드 1칸 빙결(이동 불가) & 맹독 블록 +1칸',
      leaderMod: { extraFreezeCombo4: 1, extraPoisonCombo4: 1 },
      ult: '빙결의 마안', ultDesc: '맹독 일격 + 적 보드 빙결 1칸 & 독 블록 2칸 부여 (적 제압·폭딜형)',
      transcendDesc: '빙결의 여왕 각성: 목속 데미지 +28% & 4콤보 시 독 블록 +1칸', transcendMod: { elemBonus: { leaf: 0.28 }, extraPoisonCombo4: 1 },
      subDesc: '목속 데미지 +14% & 4콤보 이상 시 적 보드 독 블록 +1칸', subMod: { elemBonus: { leaf: 0.14 }, extraPoisonCombo4: 1 } },

    // ==================== R+ 3성 (5 Heroes) ====================
    { id: 'centaur', no: 'No.015', name: '숲의 현자 켄타우로스', cat: '수인 / 목속·해동진화형', rarity: 'RP', theme: '환수', starsDisp: '3성', elem: 'leaf', baseHp: 1010, baseAtk: 102,
      sub: '#78350f', trim: '#fde047', hasUlt: true, cutinFrames: 1,
      ult: '생명의 독포자 화살', ultDesc: '정밀 사격 + 적 보드 독 블록 2칸 부여 (적 제압·폭딜형)',
      transcendDesc: '숲의 대현자 각성: 목속 데미지 +24% & 콤보 배율 +15%', transcendMod: { elemBonus: { leaf: 0.24 }, comboBonus: 0.15 },
      subDesc: '목속 데미지 +12% & 콤보 배율 +6%', subMod: { elemBonus: { leaf: 0.12 }, comboBonus: 0.06 } },

    { id: 'minotaur', no: 'No.011', name: '미궁의 괴수 미노타우로스', cat: '야수 / 화염·돌파형', rarity: 'RP', theme: '그리스', starsDisp: '3성', elem: 'fire', baseHp: 1050, baseAtk: 98,
      sub: '#451a03', trim: '#f59e0b', hasUlt: false, cutinFrames: 0,
      ult: '없음 (정예 패시브 특화)', ultDesc: '전용 오버드라이브 없음', transcendDesc: '미궁의 패자 각성: 팀 최대 HP +20% & 팀 공격력 +10%', transcendMod: { hpMult: 0.20, atkMult: 0.10 },
      subDesc: '팀 공격력 +8% & 팀 최대 HP +6%', subMod: { atkMult: 0.08, hpMult: 0.06 } },

    { id: 'cerberus', no: 'No.012', name: '지옥의 파수견 케르베로스', cat: '야수 / 암속·선제게이지형', rarity: 'RP', theme: '마계', starsDisp: '3성', elem: 'dark', baseHp: 1020, baseAtk: 104,
      sub: '#0f172a', trim: '#ef4444', hasUlt: false, cutinFrames: 0,
      ult: '없음 (정예 패시브 특화)', ultDesc: '전용 오버드라이브 없음', transcendDesc: '지옥의 파수견 각성: 암속 데미지 +24% & 전투 시작 오버드라이브 게이지 +15%', transcendMod: { elemBonus: { dark: 0.24 }, initUlt: 15 },
      subDesc: '전투 시작 오버드라이브 게이지 +12% & 암속 데미지 +8%', subMod: { initUlt: 12, elemBonus: { dark: 0.08 } } },

    { id: 'hydra', no: 'No.013', name: '아홉 머리의 히드라', cat: '드래곤 / 목속·재생형', rarity: 'RP', theme: '환수', starsDisp: '3성', elem: 'leaf', baseHp: 1090, baseAtk: 96,
      sub: '#14532d', trim: '#a3e635', hasUlt: false, cutinFrames: 0,
      ult: '없음 (정예 패시브 특화)', ultDesc: '전용 오버드라이브 없음', transcendDesc: '불사의 히드라 각성: 목속 데미지 +22% & 매 턴 HP 4% 재생', transcendMod: { elemBonus: { leaf: 0.22 }, regenPct: 0.04 },
      subDesc: '매 턴 종료 HP 3% 재생', subMod: { regenPct: 0.03 } },

    { id: 'griffin', no: 'No.014', name: '폭풍의 환수 그리폰', cat: '환수 / 빛속·시간연장형', rarity: 'RP', theme: '환수', starsDisp: '3성', elem: 'bolt', baseHp: 1000, baseAtk: 102,
      sub: '#d97706', trim: '#fde047', hasUlt: false, cutinFrames: 0,
      ult: '없음 (정예 패시브 특화)', ultDesc: '전용 오버드라이브 없음', transcendDesc: '폭풍의 환수 각성: 빛속 데미지 +22% & 턴 시간 +0.9초', transcendMod: { elemBonus: { bolt: 0.22 }, extraTime: 0.9 },
      subDesc: '퍼즐 조작 시간 +0.7초 연장', subMod: { extraTime: 0.7 } },

    // ==================== R 2성 (2 Heroes) ====================
    { id: 'orc', no: 'No.022', name: '오크', cat: '아인 / 화염·돌격형', rarity: 'R', theme: '몬스터', starsDisp: '2성', elem: 'fire', baseHp: 1060, baseAtk: 100,
      sub: '#9a3412', trim: '#f97316', hasUlt: false, cutinFrames: 0,
      ult: '없음 (정예 패시브 특화)', ultDesc: '전용 오버드라이브 없음', transcendDesc: '오크 전사장 각성: 팀 공격력 +14% & 화염 데미지 +20%', transcendMod: { atkMult: 0.14, elemBonus: { fire: 0.20 } },
      subDesc: '팀 공격력 +8%', subMod: { atkMult: 0.08 } },

    { id: 'ghoul', no: 'No.023', name: '구울', cat: '언데드 / 암속·침식형', rarity: 'R', theme: '언데드', starsDisp: '2성', elem: 'dark', baseHp: 1010, baseAtk: 105,
      sub: '#3f3f46', trim: '#a855f7', hasUlt: false, cutinFrames: 0,
      ult: '없음 (정예 패시브 특화)', ultDesc: '전용 오버드라이브 없음', transcendDesc: '혈귀 구울 각성: 암속 데미지 +24% & 콤보 배율 +14%', transcendMod: { elemBonus: { dark: 0.24 }, comboBonus: 0.14 },
      subDesc: '암속 데미지 +12%', subMod: { elemBonus: { dark: 0.12 } } },

    // ==================== N 1성 (7 Monsters) ====================
    { id: 'slime', no: 'No.016', name: '푸른 초원 슬라임', cat: '슬라임 / 수속·방어형', rarity: 'N', theme: '몬스터', starsDisp: '1성', elem: 'ice', baseHp: 880, baseAtk: 78,
      sub: '#0284c7', trim: '#bae6fd', hasUlt: false, cutinFrames: 0,
      ult: '없음 (하급 몬스터)', ultDesc: '오버드라이브 미보유', transcendDesc: '킹 슬라임 각성: 받는 피해 14% 감소', transcendMod: { dmgReduce: 0.14 },
      subDesc: '받는 피해 7% 감소', subMod: { dmgReduce: 0.07 } },

    { id: 'goblin', no: 'No.017', name: '숲속 약탈자 고블린', cat: '아인 / 목속·골드파밍형', rarity: 'N', theme: '몬스터', starsDisp: '1성', elem: 'leaf', baseHp: 830, baseAtk: 84,
      sub: '#15803d', trim: '#fde047', hasUlt: false, cutinFrames: 0,
      ult: '없음 (하급 몬스터)', ultDesc: '오버드라이브 미보유', transcendDesc: '고블린 로드 각성: 골드 획득 +35% & 팀 공격력 +12%', transcendMod: { goldBonus: 0.35, atkMult: 0.12 },
      subDesc: '전투 골드 획득 +20%', subMod: { goldBonus: 0.20 } },

    { id: 'skeleton', no: 'No.018', name: '고대 묘지 스켈레톤', cat: '언데드 / 암속·게이지형', rarity: 'N', theme: '언데드', starsDisp: '1성', elem: 'dark', baseHp: 850, baseAtk: 82,
      sub: '#64748b', trim: '#cbd5e1', hasUlt: false, cutinFrames: 0,
      ult: '없음 (하급 몬스터)', ultDesc: '오버드라이브 미보유', transcendDesc: '데스 나이트 각성: 암속 데미지 +20% & 전투 시작 오버드라이브 게이지 +12%', transcendMod: { elemBonus: { dark: 0.20 }, initUlt: 12 },
      subDesc: '전투 시작 오버드라이브 게이지 +7%', subMod: { initUlt: 7 } },

    { id: 'harpy', no: 'No.019', name: '절벽 새인간 하피', cat: '조인 / 빛속·시간형', rarity: 'N', theme: '환수', starsDisp: '1성', elem: 'bolt', baseHp: 820, baseAtk: 85,
      sub: '#be185d', trim: '#fbcfe8', hasUlt: false, cutinFrames: 0,
      ult: '없음 (하급 몬스터)', ultDesc: '오버드라이브 미보유', transcendDesc: '폭풍의 하피 각성: 빛속 데미지 +20% & 턴 시간 +0.8초', transcendMod: { elemBonus: { bolt: 0.20 }, extraTime: 0.8 },
      subDesc: '퍼즐 조작 시간 +0.5초 연장', subMod: { extraTime: 0.5 } },

    { id: 'golem', no: 'No.020', name: '이끼 낀 돌 골렘', cat: '광물 / 화염·체력형', rarity: 'N', theme: '몬스터', starsDisp: '1성', elem: 'fire', baseHp: 940, baseAtk: 76,
      sub: '#475569', trim: '#38bdf8', hasUlt: false, cutinFrames: 0,
      ult: '없음 (하급 몬스터)', ultDesc: '오버드라이브 미보유', transcendDesc: '고대 수호 골렘 각성: 팀 최대 HP +22% & 받는 피해 10% 감소', transcendMod: { hpMult: 0.22, dmgReduce: 0.10 },
      subDesc: '팀 최대 HP +8%', subMod: { hpMult: 0.08 } },

    { id: 'wolf', no: 'No.024', name: '늑대', cat: '야수 / 목속·연쇄형', rarity: 'N', theme: '몬스터', starsDisp: '1성', elem: 'leaf', baseHp: 840, baseAtk: 86,
      sub: '#166534', trim: '#4ade80', hasUlt: false, cutinFrames: 0,
      ult: '없음 (하급 몬스터)', ultDesc: '오버드라이브 미보유', transcendDesc: '무리 우두머리 늑대 각성: 콤보 배율 +18% & 목속 데미지 +18%', transcendMod: { comboBonus: 0.18, elemBonus: { leaf: 0.18 } },
      subDesc: '연쇄(콤보) 배율 +8%', subMod: { comboBonus: 0.08 } },

    { id: 'kobold', no: 'No.025', name: '코볼트', cat: '아인 / 빛속·약탈형', rarity: 'N', theme: '몬스터', starsDisp: '1성', elem: 'bolt', baseHp: 825, baseAtk: 84,
      sub: '#854d0e', trim: '#facc15', hasUlt: false, cutinFrames: 0,
      ult: '없음 (하급 몬스터)', ultDesc: '오버드라이브 미보유', transcendDesc: '코볼트 광부왕 각성: 골드 획득 +32% & 턴 시간 +0.8초', transcendMod: { goldBonus: 0.32, extraTime: 0.8 },
      subDesc: '전투 골드 획득 +18%', subMod: { goldBonus: 0.18 } }
  ];

  const HERO_ELEM_BACKDROPS = {
    fire: {
      img: 'images/ui/map_ch4.webp?v=38',
      grad: 'radial-gradient(circle at 50% 42%, rgba(254, 240, 138, 0.42) 0%, rgba(239, 68, 68, 0.48) 48%, rgba(69, 10, 10, 0.90) 100%)',
      stageOverlay: 'linear-gradient(180deg, rgba(239, 68, 68, 0.22) 0%, rgba(245, 158, 11, 0.16) 55%, rgba(28, 8, 8, 0.88) 100%)'
    },
    ice: {
      img: 'images/ui/map_ch2.webp?v=38',
      grad: 'radial-gradient(circle at 50% 42%, rgba(224, 242, 254, 0.44) 0%, rgba(14, 165, 233, 0.48) 48%, rgba(8, 47, 73, 0.92) 100%)',
      stageOverlay: 'linear-gradient(180deg, rgba(14, 165, 233, 0.22) 0%, rgba(56, 189, 248, 0.16) 55%, rgba(8, 30, 54, 0.88) 100%)'
    },
    leaf: {
      img: 'images/ui/map_ch1.webp?v=38',
      grad: 'radial-gradient(circle at 50% 42%, rgba(220, 252, 231, 0.42) 0%, rgba(22, 163, 74, 0.48) 48%, rgba(5, 46, 22, 0.92) 100%)',
      stageOverlay: 'linear-gradient(180deg, rgba(22, 163, 74, 0.22) 0%, rgba(74, 222, 128, 0.16) 55%, rgba(5, 36, 18, 0.88) 100%)'
    },
    bolt: {
      img: 'images/ui/map_ch5.webp?v=38',
      grad: 'radial-gradient(circle at 50% 42%, rgba(254, 249, 195, 0.48) 0%, rgba(234, 179, 8, 0.46) 48%, rgba(30, 27, 75, 0.92) 100%)',
      stageOverlay: 'linear-gradient(180deg, rgba(250, 204, 21, 0.22) 0%, rgba(99, 102, 241, 0.18) 55%, rgba(18, 16, 48, 0.88) 100%)'
    },
    dark: {
      img: 'images/ui/map_ch3.webp?v=38',
      grad: 'radial-gradient(circle at 50% 42%, rgba(216, 180, 254, 0.34) 0%, rgba(88, 28, 135, 0.52) 48%, rgba(9, 11, 16, 0.94) 100%)',
      stageOverlay: 'linear-gradient(180deg, rgba(147, 51, 234, 0.24) 0%, rgba(76, 29, 149, 0.20) 55%, rgba(9, 11, 18, 0.90) 100%)'
    }
  };

  function getHeroThemeBackdrop(h) {
    return HERO_ELEM_BACKDROPS[h && h.elem] || HERO_ELEM_BACKDROPS.fire;
  }

  const spriteCenterOffsetCache = {};

  window.calibrateSpriteCenter = function(imgEl, heroId, flipX) {
    if (!imgEl || !imgEl.naturalWidth || !imgEl.naturalHeight) return;
    const cacheKey = `${heroId}_${imgEl.src}`;
    let normShiftPct = spriteCenterOffsetCache[cacheKey];

    if (typeof normShiftPct !== 'number') {
      try {
        const w = Math.min(160, imgEl.naturalWidth);
        const h = Math.min(160, imgEl.naturalHeight);
        const cvs = document.createElement('canvas');
        cvs.width = w;
        cvs.height = h;
        const c2d = cvs.getContext('2d', { willReadFrequently: true });
        c2d.drawImage(imgEl, 0, 0, w, h);
        const data = c2d.getImageData(0, 0, w, h).data;
        let minX = w, maxX = 0, found = false;
        // Focus on lower/middle 75% (body & stance) so wide upper wing-tips don't skew center of gravity
        const yStart = Math.floor(h * 0.22);
        for (let y = yStart; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const alpha = data[(y * w + x) * 4 + 3];
            if (alpha > 28) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              found = true;
            }
          }
        }
        if (found && maxX >= minX) {
          const visualMid = (minX + maxX) / 2;
          const imgMid = w / 2;
          // Shift needed to bring visualMid to imgMid (clamped to +-14% so characters stay natural)
          const rawPct = ((imgMid - visualMid) / w) * 100;
          normShiftPct = Math.max(-14, Math.min(14, +rawPct.toFixed(2)));
        } else {
          normShiftPct = 0;
        }
      } catch (e) {
        normShiftPct = 0;
      }
      spriteCenterOffsetCache[cacheKey] = normShiftPct;
    }

    const signedShift = flipX ? -normShiftPct : normShiftPct;
    imgEl.style.transform = `${flipX ? 'scaleX(-1) ' : ''}translateX(${normShiftPct}%)`;
    imgEl.dataset.centerShift = String(signedShift);
  };

  const HERO_ART_SCALE = {
    michael: 1.24,
    lucifer: 1.22,
    wolf: 0.78
  };

  function renderCharacterArtSVG(h, heightPx = 150, flipX = false, silhouette = false) {
    const isTr = !!h.transcended;
    const scaleBoost = (h && h.id === 'zeus' && isTr) ? 1.10 : ((h && HERO_ART_SCALE[h.id]) ? HERO_ART_SCALE[h.id] : 1.0);
    const adjHeightPx = Math.round(heightPx * scaleBoost);
    const flipStyle = flipX ? 'transform: scaleX(-1);' : '';
    const auraFilter = silhouette
      ? 'brightness(0) contrast(1.2) drop-shadow(0 0 8px rgba(148,163,184,0.45))'
      : (isTr
        ? 'brightness(1.07) saturate(1.14) drop-shadow(0 0 14px rgba(250,204,21,0.88))'
        : 'drop-shadow(0 10px 16px rgba(0,0,0,0.88))');
    const primarySrc = isTr ? `images/characters/${h.id}_transcend.webp` : `images/characters/${h.id}_sprite.webp`;
    const fallbackSvg = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="${h.sub}" stroke="${h.trim}" stroke-width="5"/>
        <text x="60" y="68" font-size="34" font-weight="bold" fill="#fff" text-anchor="middle" font-family="sans-serif">${h.name.slice(-2)}</text>
      </svg>`
    );
    const onErr = isTr
      ? `this.onerror=function(){this.onerror=null;this.src='data:image/svg+xml;utf8,${fallbackSvg}';};this.src='images/characters/${h.id}_sprite.webp';`
      : `this.onerror=null;this.src='data:image/svg+xml;utf8,${fallbackSvg}';`;
    const imgTag = `<img src="${primarySrc}" onload="calibrateSpriteCenter(this, '${h.id}', ${!!flipX})" onerror="${onErr}" decoding="async" style="height: ${adjHeightPx}px; width: auto; max-width: 96vw; object-fit: contain; filter: ${auraFilter}; ${flipStyle}" alt="" />`;
    return (isTr && !silhouette) ? `<span class="transcend-art-stage-wrap">${imgTag}</span>` : imgTag;
  }

  function renderMSBoxPortraitSVG(h, locked = false) {
    const isTr = !!h.transcended;
    const primarySrc = isTr
      ? ((h.id === 'lucifer' || h.id === 'zeus') ? `images/characters/${h.id}_transcend_illust.webp` : `images/characters/${h.id}_transcend.webp`)
      : `images/characters/${h.id}_sprite.webp`;
    const fallbackSvg = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <rect width="100" height="100" fill="${h.sub}"/>
        <text x="50" y="60" font-size="30" font-weight="bold" fill="#fff" text-anchor="middle" font-family="sans-serif">${h.name.slice(-2)}</text>
      </svg>`
    );
    const onErr = isTr
      ? `this.onerror=function(){this.onerror=null;this.src='data:image/svg+xml;utf8,${fallbackSvg}';};this.src='images/characters/${h.id}_sprite.webp';`
      : `this.onerror=null;this.src='data:image/svg+xml;utf8,${fallbackSvg}';`;
    const isTrIllustHero = !!(h && (h.id === 'zeus' || h.id === 'lucifer') && isTr);
    const tb = getHeroThemeBackdrop(h);
    const bgStyle = locked
      ? `radial-gradient(circle at 50% 40%, #1e293b 0%, #090d16 80%), url('${tb.img}') center/cover no-repeat`
      : (isTrIllustHero
        ? 'linear-gradient(180deg, rgba(9,11,18,0.04) 0%, rgba(9,11,18,0.36) 100%)'
        : (isTr
          ? `radial-gradient(circle at 50% 35%, rgba(254,240,138,0.65), rgba(147,51,234,0.55) 60%, rgba(9,11,18,0.92) 100%), url('${tb.img}') center/cover no-repeat`
          : `${tb.grad}, url('${tb.img}') center/cover no-repeat`));
    const zoomPct = (h && h.id === 'zeus' && isTr)
      ? 148
      : ((h && HERO_ART_SCALE[h.id] && HERO_ART_SCALE[h.id] > 1) ? Math.round(132 * (1 + (HERO_ART_SCALE[h.id] - 1) * 0.65)) : 132);
    const imgFilter = locked ? 'brightness(0) contrast(1.2) opacity(0.82)' : (h && h.id === 'zeus' && isTr ? 'brightness(1.02)' : 'none');
    const objPos = (h && h.id === 'zeus' && isTr) ? 'center 18%' : 'center 14%';
    return `<div style="width:100%; height:100%; background:${bgStyle}; background-size:cover; background-position:center; display:flex; align-items:center; justify-content:center; overflow:hidden; position:relative;">
      <img src="${primarySrc}" onerror="${onErr}" decoding="async" style="width:${zoomPct}%; height:${zoomPct}%; object-fit:cover; object-position:${objPos}; filter:${imgFilter};" alt="" />
      ${locked ? `<div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size:1.15rem; font-weight:900; color:rgba(226,232,240,0.65); text-shadow:0 2px 6px #000; pointer-events:none;">?</div>` : ''}
    </div>`;
  }

  const PUYO_PALETTE = {
    fire: { top: '#ff8a80', mid: '#ef4444', bot: '#991b1b', stroke: '#7f1d1d', cheek: '#fca5a5', expr: 'happy' },
    ice:  { top: '#bae6fd', mid: '#0ea5e9', bot: '#0369a1', stroke: '#0c4a6e', cheek: '#7dd3fc', expr: 'smile' },
    leaf: { top: '#bbf7d0', mid: '#22c55e', bot: '#15803d', stroke: '#14532d', cheek: '#86efac', expr: 'wink'  },
    bolt: { top: '#fef9c3', mid: '#facc15', bot: '#ca8a04', stroke: '#854d0e', cheek: '#fde047', expr: 'grin'  },
    dark: { top: '#f3e8ff', mid: '#a855f7', bot: '#6b21a8', stroke: '#3b0764', cheek: '#d8b4fe', expr: 'smirk' }
  };

  function getSpecialTileSVG(spKind) {
    if (spKind === 'line') {
      return `<svg class="sp-universal-svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="spLineCore" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="42%" stop-color="#fde047"/>
            <stop offset="82%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </radialGradient>
          <linearGradient id="spBoltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="55%" stop-color="#fef9c3"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="27" fill="url(#spLineCore)" stroke="#fffbeb" stroke-width="2.2"/>
        <circle cx="32" cy="32" r="22" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.85"/>
        <!-- Cross beam arrows -->
        <path d="M5 32 L13 27 L13 37 Z" fill="#ffffff" opacity="0.95"/>
        <path d="M59 32 L51 27 L51 37 Z" fill="#ffffff" opacity="0.95"/>
        <path d="M32 5 L27 13 L37 13 Z" fill="#ffffff" opacity="0.95"/>
        <path d="M32 59 L27 51 L37 51 Z" fill="#ffffff" opacity="0.95"/>
        <!-- Center Thunderbolt Crystal -->
        <polygon points="35 11 19 33 31 33 28 53 45 30 33 30 35 11" fill="url(#spBoltGrad)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="23" cy="18" rx="6" ry="3" transform="rotate(-28 23 18)" fill="#ffffff" opacity="0.75"/>
      </svg>`;
    } else if (spKind === 'bomb') {
      return `<svg class="sp-universal-svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="spBombSphere" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#fda4af"/>
            <stop offset="32%" stop-color="#e11d48"/>
            <stop offset="75%" stop-color="#4c0519"/>
            <stop offset="100%" stop-color="#1e1b4b"/>
          </radialGradient>
          <radialGradient id="spBombCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="50%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#f97316"/>
          </radialGradient>
        </defs>
        <!-- Outer danger ring -->
        <circle cx="31" cy="35" r="22" fill="url(#spBombSphere)" stroke="#ffe4e6" stroke-width="2.4"/>
        <circle cx="31" cy="35" r="16" stroke="#fda4af" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8"/>
        <!-- Glowing magma core -->
        <circle cx="31" cy="35" r="8" fill="url(#spBombCore)" stroke="#fff" stroke-width="1.5"/>
        <!-- Glossy highlight -->
        <ellipse cx="23" cy="25" rx="6.5" ry="3.5" transform="rotate(-32 23 25)" fill="#ffffff" opacity="0.78"/>
        <!-- Fuse cap & burning spark -->
        <rect x="37" y="14" width="8" height="6" rx="2" transform="rotate(38 37 14)" fill="#fde047" stroke="#78350f" stroke-width="1.5"/>
        <path d="M43 16 Q49 11 52 8" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
        <polygon points="53 3 55 8 60 10 55 12 53 17 51 12 46 10 51 8" fill="#ffffff" stroke="#f59e0b" stroke-width="1"/>
      </svg>`;
    } else {
      return `<svg class="sp-universal-svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="spNovaOrb" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="#f472b6"/>
            <stop offset="70%" stop-color="#8b5cf6"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </radialGradient>
          <linearGradient id="spPrismStar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="50%" stop-color="#fef08a"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="27" fill="url(#spNovaOrb)" stroke="#ffffff" stroke-width="2.4"/>
        <circle cx="32" cy="32" r="21" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="5 3"/>
        <!-- 8-point prismatic star crystal -->
        <polygon points="32 6 38 24 58 32 38 40 32 58 26 40 6 32 26 24" fill="url(#spPrismStar)" stroke="#581c87" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="16 16 29 27 32 32 27 29" fill="#38bdf8" opacity="0.85"/>
        <polygon points="48 16 37 29 32 32 35 27" fill="#f472b6" opacity="0.85"/>
        <polygon points="48 48 35 37 32 32 37 35" fill="#4ade80" opacity="0.85"/>
        <polygon points="16 48 27 35 32 32 29 37" fill="#facc15" opacity="0.85"/>
        <circle cx="32" cy="32" r="7.5" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>
        <circle cx="30" cy="30" r="2.5" fill="#fde047"/>
      </svg>`;
    }
  }

  function renderCuteBlockSVG(type) {
    const validTypes = ['fire', 'ice', 'leaf', 'bolt', 'dark'];
    const t = validTypes.includes(type) ? type : 'fire';
    const p = PUYO_PALETTE[t] || PUYO_PALETTE.fire;
    const gid = 'pj_' + t;
    const fallbackSvg = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
        <defs><radialGradient id="${gid}" cx="35%" cy="28%" r="68%">
          <stop offset="0%" stop-color="${p.top}"/><stop offset="52%" stop-color="${p.mid}"/><stop offset="100%" stop-color="${p.bot}"/>
        </radialGradient></defs>
        <circle cx="32" cy="32" r="27" fill="url(#${gid})" stroke="${p.stroke}" stroke-width="2.5"/>
        <ellipse cx="22" cy="18" rx="8" ry="4.5" transform="rotate(-28 22 18)" fill="#fff" opacity="0.72"/>
      </svg>`
    );
    return `<img src="images/icons/orb_${t}.webp" class="orb-tile-img" decoding="async" onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,${fallbackSvg}';" alt="" />`;
  }

  // Chapters 1~5: Regular stages feature <=3-star (1★ N, 2★ R, 3★ R+) enemies; Boss stages feature 4-star (SR) bosses!
  const CHAPTER_META = [
    {
      title: '1장 · 잊혀진 숲의 입구', desc: '중간보스: 3성 켄타우로스 · 최종보스: 4성 아르테미스',
      pool: ['slime', 'goblin', 'wolf', 'kobold', 'harpy', 'skeleton', 'golem'],
      bossPool: ['centaur', 'artemis']
    },
    {
      title: '2장 · 고대 미궁의 심연', desc: '중간보스: 3성 미노타우로스 · 최종보스: 4성 헤르메스',
      pool: ['orc', 'ghoul', 'golem', 'skeleton', 'harpy'],
      bossPool: ['minotaur', 'hermes']
    },
    {
      title: '3장 · 저주받은 신전', desc: '중간보스: 3성 케르베로스 · 최종보스: 4성 메두사',
      pool: ['ghoul', 'hydra', 'skeleton', 'wolf', 'orc'],
      bossPool: ['cerberus', 'medusa']
    },
    {
      title: '4장 · 차원 교차의 성벽', desc: '중간보스: 4성 헤파이스토스 · 최종보스: 4성 헤라클레스',
      pool: ['griffin', 'hydra', 'minotaur', 'cerberus', 'centaur'],
      bossPool: ['hephaestus', 'heracles']
    },
    {
      title: '5장 · 신들의 왕좌 (최종장)', desc: '중간보스: 4성 아폴론 · 최종보스: 5성 천공의 패왕 제우스',
      pool: ['griffin', 'hydra', 'cerberus', 'minotaur', 'centaur'],
      bossPool: ['apollo', 'zeus']
    }
  ];

  const CHAPTER_DIFF_CURVE = [
    { hpMult: 1.00, atkMult: 0.90, armor: 0.00, hazardCnt: 0, ultCharge: 25, freezeBoss: 0 }, // 1장: 입문
    { hpMult: 1.18, atkMult: 1.02, armor: 0.05, hazardCnt: 1, ultCharge: 30, freezeBoss: 0 }, // 2장: 미궁 방벽
    { hpMult: 1.40, atkMult: 1.16, armor: 0.10, hazardCnt: 1, ultCharge: 34, freezeBoss: 1 }, // 3장: 저주 신전
    { hpMult: 1.68, atkMult: 1.32, armor: 0.15, hazardCnt: 2, ultCharge: 38, freezeBoss: 1 }, // 4장: 차원 성벽
    { hpMult: 2.05, atkMult: 1.52, armor: 0.20, hazardCnt: 2, ultCharge: 44, freezeBoss: 1 }  // 5장: 신들의 왕좌
  ];

  const ALL_STAGES = [];
  for (let i = 1; i <= 50; i++) {
    const chIdx = Math.floor((i - 1) / 10);
    const ch = CHAPTER_META[chIdx];
    const curve = CHAPTER_DIFF_CURVE[chIdx] || CHAPTER_DIFF_CURVE[0];
    const isBoss = i % 5 === 0;
    const bossIndexInCh = Math.floor((i - 1) / 5) % ch.bossPool.length;
    const bossId = isBoss
      ? ch.bossPool[bossIndexInCh]
      : ch.pool[(i - 1) % ch.pool.length];
    const heroRef = HEROES.find(h => h.id === bossId) || HEROES[0];
    const baseHpCurve = 2600 + i * 360 + Math.pow(i, 1.48) * 55;
    const baseAtkCurve = 260 + i * 22 + Math.pow(i, 1.35) * 4.8;
    const hp = Math.round(baseHpCurve * curve.hpMult * (isBoss ? 1.25 : 1.0));
    const atk = Math.round(baseAtkCurve * curve.atkMult * (isBoss ? 1.16 : 1.0));
    const dmgReduce = +(curve.armor + (isBoss ? 0.04 : 0)).toFixed(2);
    const shardChance = isBoss ? 0.08 : 0.04;
    const gems = isBoss ? 10 : 5;
    const gold = isBoss ? (480 + i * 36) : (180 + i * 20);
    const exp = isBoss ? (90 + i * 8) : (40 + i * 5);
    ALL_STAGES.push({
      stageNo: i, chIdx, isBoss, bossId, shardChance, dmgReduce,
      name: `${isBoss ? '[BOSS] ' : ''}${heroRef.name}`,
      hp, atk, gems, gold, exp, stamCost: 5
    });
  }

  // Advent Dungeons drop 5-star (SSR) hero shards — equal 5-star tier baseline across Athena, Zeus, and Hades!
  const ADVENT_DIFFS = {
    easy:   { key: 'easy',   label: 'EASY',   hpMult: 1.10, atkMult: 1.05, dmgReduce: 0.15, shardChance: 0.20, freezeBonus: 1, firstClearGems: 20, goldMult: 1.0 },
    normal: { key: 'normal', label: 'NORMAL', hpMult: 1.75, atkMult: 1.50, dmgReduce: 0.25, shardChance: 0.32, freezeBonus: 2, firstClearGems: 20, goldMult: 1.4 },
    hard:   { key: 'hard',   label: 'HARD',   hpMult: 3.16, atkMult: 2.47, dmgReduce: 0.35, shardChance: 0.55, freezeBonus: 3, firstClearGems: 20, goldMult: 2.2 }
  };

  const ALL_WEEKLY_ADVENT_POOL = [
    {
      id: 'adv_athena', heroId: 'athena', title: '전쟁의 여신 아테나',
      epithet: '주간 강림 · 5성 SSR 아테나 조각 던전',
      baseHp: 72000, baseAtk: 2850, dmgReduce: 0.20, shardChance: 0.40, needShards: 5, gold: 1800, exp: 150, stamCost: 8,
      gimmick: '성광 결계(난이도별 15/25/35% 경감) + 매 턴 강화 빙결 봉인'
    },
    {
      id: 'adv_zeus', heroId: 'zeus', title: '천공의 패왕 제우스',
      epithet: '주간 강림 · 5성 SSR 제우스 조각 던전',
      baseHp: 74000, baseAtk: 2900, dmgReduce: 0.20, shardChance: 0.40, needShards: 5, gold: 1800, exp: 150, stamCost: 8,
      gimmick: '천공 결계(난이도별 15/25/35% 경감) + 매 턴 고압 전기·빙결 압박'
    },
    {
      id: 'adv_hades', heroId: 'hades', title: '명계왕 하데스',
      epithet: '주간 강림 · 5성 SSR 하데스 조각 던전',
      baseHp: 74000, baseAtk: 2900, dmgReduce: 0.20, shardChance: 0.40, needShards: 5, gold: 1800, exp: 150, stamCost: 8,
      gimmick: '명계 결계(난이도별 15/25/35% 경감) + 매 턴 심연 암흑·빙결 봉인'
    },
    {
      id: 'adv_poseidon', heroId: 'poseidon', title: '대해의 지배자 포세이돈',
      epithet: '주간 강림 · 5성 SSR 포세이돈 조각 던전',
      baseHp: 120000, baseAtk: 4550, dmgReduce: 0.35, shardChance: 0.40, needShards: 5, gold: 1850, exp: 155, stamCost: 8,
      gimmick: '심해 결계(난이도별 25/35/45% 경감) + 매 턴 빙결 해일 봉쇄'
    },
    {
      id: 'adv_uriel', heroId: 'uriel', title: '심판의 대천사 우리엘',
      epithet: '주간 강림 · 5성 SSR 우리엘 조각 던전',
      baseHp: 118000, baseAtk: 4600, dmgReduce: 0.35, shardChance: 0.40, needShards: 5, gold: 1850, exp: 155, stamCost: 8,
      gimmick: '성화 결계(난이도별 25/35/45% 경감) + 매 턴 업화 폭탄 투하'
    },
    {
      id: 'adv_michael', heroId: 'michael', title: '천상의 대천사 미카엘',
      epithet: '주간 강림 · 5성 SSR 미카엘 조각 던전',
      baseHp: 122000, baseAtk: 4700, dmgReduce: 0.35, shardChance: 0.40, needShards: 5, gold: 1900, exp: 160, stamCost: 8,
      gimmick: '천상 성창 결계(난이도별 25/35/45% 경감) + 연쇄 화염폭탄 기폭'
    },
    {
      id: 'adv_lucifer', heroId: 'lucifer', title: '타락한 새벽별 루시퍼',
      epithet: '주간 강림 · 5성 SSR 루시퍼 조각 던전',
      baseHp: 125000, baseAtk: 4800, dmgReduce: 0.35, shardChance: 0.40, needShards: 5, gold: 1950, exp: 165, stamCost: 8,
      gimmick: '타락 낙인 결계(난이도별 25/35/45% 경감) + 암흑 & 공격력 약화'
    }
  ];

  function getCurrentWeekAdventRaids() {
    const weekIdx = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
    const len = ALL_WEEKLY_ADVENT_POOL.length;
    return [
      ALL_WEEKLY_ADVENT_POOL[(weekIdx * 2) % len],
      ALL_WEEKLY_ADVENT_POOL[(weekIdx * 2 + 1) % len]
    ];
  }
  const ADVENT_RAIDS = getCurrentWeekAdventRaids();

  const GOLD_DUNGEON_TIERS = [
    {
      key: 'easy', label: 'EASY', shortLabel: 'EASY · 황금 거신골렘',
      title: '황금 보물고 · EASY 황금 거신골렘',
      epithet: '황금 거신골렘 타임어택',
      maxHp: 45000, dmgReduce: 0.20, goldRatio: 0.10, stamCost: 10, firstClearGems: 20, firstClearGold: 2000,
      scale: 0.88, glowFilter: 'drop-shadow(0 0 18px rgba(250,204,21,0.75))',
      reqPrevKey: null
    },
    {
      key: 'normal', label: 'NORMAL', shortLabel: 'NORMAL · 중장갑 황금거신',
      title: '황금 보물고 · NORMAL 중장갑 황금거신',
      epithet: '중장갑 황금거신 타임어택',
      maxHp: 150000, dmgReduce: 0.40, goldRatio: 0.15, stamCost: 10, firstClearGems: 20, firstClearGold: 5000,
      scale: 0.94, glowFilter: 'saturate(1.18) brightness(1.06) drop-shadow(0 0 24px #f59e0b)',
      reqPrevKey: 'easy'
    },
    {
      key: 'hard', label: 'HARD', shortLabel: 'HARD · 태초 황금거신',
      title: '황금 보물고 · HARD 태초 황금거신',
      epithet: '태초 황금거신 타임어택',
      maxHp: 400000, dmgReduce: 0.60, goldRatio: 0.20, stamCost: 10, firstClearGems: 20, firstClearGold: 12000,
      scale: 1.00, glowFilter: 'saturate(1.32) brightness(1.12) drop-shadow(0 0 30px #fde047) drop-shadow(0 0 46px #ea580c)',
      reqPrevKey: 'normal'
    }
  ];

  const TRANSCEND_RAID_CONFIG = {
    id: 'tr_raid_lucifer',
    heroId: 'lucifer',
    title: '6성 초월 · 타락한 새벽별 루시퍼',
    epithet: '극악 1인칭 레이드 · LV.40 초월급 도전 콘텐츠',
    maxHp: 540000,
    atk: 18240,
    dmgReduce: 0.66,
    stamCost: 10,
    timeLimitSec: 120.0,
    firstClearGems: 300,
    firstClearStones: 1,
    repeatStoneChance: 0.50,
    luciferShardChance: 0.03,
    gimmickDesc: '5초마다 [💀 파멸의 블록] 2개 + 방해 블록 1개가 생성되며, 10초마다 루시퍼의 기본 공격이 발동합니다! 파멸의 블록이 5개 누적되면 3초 경고 후 초월 오버드라이브가 발동합니다!'
  };

  const ARENA_TIERS = [
    { id: 'bronze',  name: '브론즈',   icon: '<img src="images/icons/ico_crown.webp" class="rpg-ico" alt="" />', minRp: 0,    promoGems: 0 },
    { id: 'silver',  name: '실버',     icon: '<img src="images/icons/ico_crown.webp" class="rpg-ico" alt="" />', minRp: 1200, promoGems: 150 },
    { id: 'gold',    name: '골드',     icon: '<img src="images/icons/ico_crown.webp" class="rpg-ico" alt="" />', minRp: 1500, promoGems: 300 },
    { id: 'diamond', name: '다이아',   icon: '<img src="images/icons/ico_stone.webp" class="rpg-ico" alt="" />', minRp: 1900, promoGems: 500 },
    { id: 'olympus', name: '리프트(RIFT)', icon: '<img src="images/icons/ico_crown.webp" class="rpg-ico" alt="" />', minRp: 2400, promoGems: 1000 }
  ];

  const ASYNC_RIVAL_NAMES = [
    '아테네의수호자', '번개창제우스', '퍼즐마스터K', '달빛궁수', '올림포스패왕',
    '명계의그림자', '크로노스', '태양전차', '차원사냥꾼', '별빛스트라이커'
  ];

  function getTierByRp(rp) {
    let cur = ARENA_TIERS[0];
    for (const t of ARENA_TIERS) {
      if (rp >= t.minRp) cur = t;
    }
    return cur;
  }

  const SAVE_KEY = 'mythic_strike_puz_cloud_v18';
  const STAM_REGEN_SEC = 180;

  let save = {
    nickname: '차원지휘관',
    accountLv: 1,
    accountExp: 0,
    stamina: 30,
    lastStamTimestamp: Date.now(),
    gold: 1600,
    gems: 0,
    summonTickets: 0,
    transcendStones: 0,
    transcendPity: {},
    claimedMilestones: {},
    maxClearedStage: 0,
    arenaRp: 1000,
    arenaStreak: 0,
    highestTierIdx: 0,
    dailyPvpCount: 0,
    dailyPvpClaimed: false,
    dailyBattleWins: 0,
    dailyGachaCount: 0,
    dailyGoldDungeonCount: 0,
    goldDungeonTickets: 0,
    goldDungeonCleared: {},
    transcendRaidCleared: false,
    claimedMissions: {},
    claimedMails: {},
    lastDailyDate: new Date().toDateString(),
    updatedAt: Date.now(),
    owned: {
      slime:    { lv: 1, awakenLv: 0, shards: 0, isNew: false },
      goblin:   { lv: 1, awakenLv: 0, shards: 0, isNew: false },
      skeleton: { lv: 1, awakenLv: 0, shards: 0, isNew: false },
      harpy:    { lv: 1, awakenLv: 0, shards: 0, isNew: false },
      golem:    { lv: 1, awakenLv: 0, shards: 0, isNew: false }
    },
    unownedShards: {},
    gachaHistory: [],
    activePartyIdx: 0,
    parties: [
      ['goblin', 'slime', 'golem'],
      ['goblin', 'slime', 'golem'],
      ['goblin', 'slime', 'golem']
    ],
    squad: ['goblin', 'slime', 'golem']
  };

  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && p.owned && Array.isArray(p.squad)) {
        save = { ...save, ...p };
        if (!save.unownedShards) save.unownedShards = {};
        if (!Array.isArray(save.parties) || save.parties.length < 3) {
          const baseSq = Array.isArray(save.squad) && save.squad.length === 3 ? [...save.squad] : ['goblin', 'slime', 'golem'];
          save.parties = [
            [...baseSq],
            [...baseSq],
            [...baseSq]
          ];
        } else {
          save.parties = [0, 1, 2].map(idx => {
            const arr = Array.isArray(save.parties[idx]) && save.parties[idx].length === 3 ? [...save.parties[idx]] : [...save.squad];
            return arr.map(hid => (save.owned && save.owned[hid]) ? hid : (Object.keys(save.owned || {})[0] || 'goblin'));
          });
        }
        if (typeof save.activePartyIdx !== 'number' || save.activePartyIdx < 0 || save.activePartyIdx > 2) {
          save.activePartyIdx = 0;
        }
        save.squad = [...save.parties[save.activePartyIdx]];
        if (!save.accountLv) save.accountLv = 1;
        if (typeof save.accountExp !== 'number') save.accountExp = 0;
        if (typeof save.stamina !== 'number') save.stamina = getMaxStamina();
        if (!save.lastStamTimestamp) save.lastStamTimestamp = Date.now();
        if (typeof save.arenaRp !== 'number') save.arenaRp = 1000;
        if (typeof save.arenaStreak !== 'number') save.arenaStreak = 0;
        if (typeof save.highestTierIdx !== 'number') save.highestTierIdx = 0;
        if (!save.nickname) save.nickname = '차원지휘관';
        if (typeof save.summonTickets !== 'number') save.summonTickets = 0;
        if (typeof save.transcendStones !== 'number') save.transcendStones = 0;
        if (!save.transcendPity || typeof save.transcendPity !== 'object') save.transcendPity = {};
        if (!save.claimedMilestones || typeof save.claimedMilestones !== 'object') save.claimedMilestones = {};
        Object.keys(save.owned).forEach(hid => {
          const bRef = HEROES.find(x => x.id === hid);
          const stObj = save.owned[hid];
          if (!bRef || !stObj) return;
          const effR = stObj.rarity || bRef.rarity;
          const mSt = RARITY_BASE_STARS[effR] || 1;
          if (typeof stObj.awakenLv !== 'number' || Number.isNaN(stObj.awakenLv)) {
            stObj.awakenLv = stObj.transcended ? mSt : 0;
          } else {
            stObj.awakenLv = Math.max(0, Math.min(mSt, Math.floor(stObj.awakenLv)));
          }
        });
        if (!Array.isArray(save.gachaHistory)) save.gachaHistory = [];
      }
    }
  } catch (e) {}

  let cloudSyncDebounce = null;
  function scheduleCloudSync() {
    if (!currentUser || !fbDb) return;
    clearTimeout(cloudSyncDebounce);
    cloudSyncDebounce = setTimeout(() => {
      pushSaveToCloud(false);
    }, 900);
  }

  async function pushSaveToCloud(showToast = false) {
    if (!currentUser || !fbDb) return;
    try {
      save.updatedAt = Date.now();
      await fbDb.ref(`users/${currentUser.uid}/save`).set(save);

      const build = getSquadBuild();
      const tier = getTierByRp(save.arenaRp);
      await fbDb.ref(`leaderboard/${currentUser.uid}`).set({
        uid: currentUser.uid,
        nickname: save.nickname || '차원지휘관',
        rp: save.arenaRp,
        tierName: `${tier.icon} ${tier.name}`,
        streak: save.arenaStreak,
        heroId: build.main.id,
        transcended: !!build.main.transcended,
        maxHp: build.totalHp,
        atk: build.totalAtk,
        power: build.totalHp + build.totalAtk * 5,
        updatedAt: Date.now()
      });
      if (showToast) toast('클라우드 백업 및 랭킹 등록 완료!');
    } catch (err) {
      console.warn('Cloud push error:', err);
      if (showToast) toast('클라우드 동기화 실패 (네트워크/규칙 확인)');
    }
  }

  async function pullOrMergeCloudSave(user) {
    if (!user || !fbDb) return;
    try {
      const snap = await fbDb.ref(`users/${user.uid}/save`).once('value');
      const remote = snap.val();
      if (remote && remote.owned && Array.isArray(remote.squad)) {
        const localScore = (save.maxClearedStage * 100) + Object.keys(save.owned).length * 50 + save.arenaRp;
        const remoteScore = (remote.maxClearedStage * 100) + Object.keys(remote.owned).length * 50 + remote.arenaRp;
        if ((remote.updatedAt || 0) >= (save.updatedAt || 0) || remoteScore >= localScore) {
          save = { ...save, ...remote };
          localStorage.setItem(SAVE_KEY, JSON.stringify(save));
          syncStaminaRegen();
          persist(false);
          renderHomeLobby();
          toast('클라우드에서 기존 계정 데이터를 불러왔습니다!');
        } else {
          await pushSaveToCloud(true);
        }
      } else {
        if (user.displayName && save.nickname === '차원지휘관') {
          save.nickname = user.displayName.slice(0, 10);
        }
        await pushSaveToCloud(true);
      }
    } catch (err) {
      console.warn('Cloud pull error:', err);
    }
  }

  if (fbAuth) {
    fbAuth.onAuthStateChanged(async user => {
      currentUser = user;
      updateAccountLobbyBadge();
      if (user) {
        await pullOrMergeCloudSave(user);
      }
    });
  }

  function updateAccountLobbyBadge() {
    const badge = document.getElementById('btnAccountBadge');
    const stTxt = document.getElementById('txtAccountStatus');
    if (!badge) return;
    if (stTxt) {
      stTxt.style.fontFamily = "'Fredoka', 'Jua', 'Pretendard', sans-serif";
      stTxt.style.fontWeight = "900";
      stTxt.style.fontSize = "0.74rem";
      stTxt.style.letterSpacing = "0.3px";
    }
    if (currentUser) {
      badge.classList.remove('guest');
      stTxt.textContent = `${(save.nickname || '유저').slice(0, 5)}`;
    } else {
      badge.classList.add('guest');
      stTxt.textContent = `계정`;
    }
  }

  window.openAccountModal = function() {
    const outView = document.getElementById('accountLoggedOutView');
    const inView = document.getElementById('accountLoggedInView');
    const msgEl = document.getElementById('authStatusMsg');
    msgEl.textContent = '';

    if (currentUser) {
      outView.classList.add('hidden');
      inView.classList.remove('hidden');
      document.getElementById('txtLoggedEmail').textContent = `연동 계정: ${currentUser.email || currentUser.uid.slice(0, 10)}`;
      document.getElementById('inpNickname').value = save.nickname || '차원지휘관';
    } else {
      outView.classList.remove('hidden');
      inView.classList.add('hidden');
    }
    document.getElementById('accountModal').classList.remove('hidden');
  };

  document.getElementById('btnEmailSignUp').addEventListener('click', async () => {
    const email = document.getElementById('inpAuthEmail').value.trim();
    const pass = document.getElementById('inpAuthPass').value.trim();
    const msgEl = document.getElementById('authStatusMsg');
    if (!email || pass.length < 6) {
      msgEl.textContent = '이메일과 6자 이상의 비밀번호를 입력해 주세요.';
      return;
    }
    try {
      msgEl.textContent = '신규 계정 생성 중...';
      await fbAuth.createUserWithEmailAndPassword(email, pass);
      msgEl.textContent = '가입 완료! 클라우드 연동되었습니다.';
      setTimeout(closeModals, 800);
    } catch (e) {
      msgEl.textContent = `가입 오류: ${e.message}`;
    }
  });

  document.getElementById('btnEmailLogin').addEventListener('click', async () => {
    const email = document.getElementById('inpAuthEmail').value.trim();
    const pass = document.getElementById('inpAuthPass').value.trim();
    const msgEl = document.getElementById('authStatusMsg');
    if (!email || !pass) {
      msgEl.textContent = '이메일과 비밀번호를 입력해 주세요.';
      return;
    }
    try {
      msgEl.textContent = '로그인 중...';
      await fbAuth.signInWithEmailAndPassword(email, pass);
      msgEl.textContent = '로그인 성공!';
      setTimeout(closeModals, 800);
    } catch (e) {
      msgEl.textContent = `로그인 실패: ${e.message}`;
    }
  });

  document.getElementById('btnGoogleLogin').addEventListener('click', async () => {
    const msgEl = document.getElementById('authStatusMsg');
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      await fbAuth.signInWithPopup(provider);
      msgEl.textContent = 'Google 로그인 성공!';
      setTimeout(closeModals, 800);
    } catch (e) {
      msgEl.textContent = `Google 로그인 안내: 카톡 등 인앱 브라우저에서는 위 이메일 로그인을 이용해 주세요. (${e.code || ''})`;
    }
  });

  document.getElementById('btnSaveNickname').addEventListener('click', async () => {
    const nick = document.getElementById('inpNickname').value.trim();
    if (!nick) { toast('닉네임을 입력해 주세요!'); return; }
    save.nickname = nick.slice(0, 10);
    persist(false);
    updateAccountLobbyBadge();
    await pushSaveToCloud(true);
  });

  document.getElementById('btnForceCloudSync').addEventListener('click', () => pushSaveToCloud(true));

  document.getElementById('btnLogout').addEventListener('click', async () => {
    if (!fbAuth) return;
    await fbAuth.signOut();
    toast('로그아웃되었습니다.');
    closeModals();
  });

  window.openLeaderboardModal = async function() {
    document.getElementById('leaderboardModal').classList.remove('hidden');
    const listEl = document.getElementById('leaderboardList');
    listEl.innerHTML = `<div style="padding:20px; color:#94a3b8; font-size:0.78rem;">실시간 랭킹 집계 중...</div>`;

    if (!fbDb) {
      listEl.innerHTML = `<div style="padding:20px; color:#fb923c; font-size:0.78rem;">클라우드 연결을 확인할 수 없습니다.</div>`;
      return;
    }

    try {
      const snap = await fbDb.ref('leaderboard').orderByChild('rp').limitToLast(50).once('value');
      const items = [];
      snap.forEach(child => {
        items.push(child.val());
      });
      items.sort((a, b) => (b.rp || 0) - (a.rp || 0));
      cachedCloudRivals = items;

      if (items.length === 0) {
        listEl.innerHTML = `<div style="padding:20px; color:#94a3b8; font-size:0.78rem;">아직 등록된 랭커가 없습니다. 좌측 상단 계정 연동으로 첫 1위가 되어보세요!</div>`;
        return;
      }

      listEl.innerHTML = items.map((u, idx) => {
        const rank = idx + 1;
        const isMe = currentUser && u.uid === currentUser.uid;
        const baseH = HEROES.find(x => x.id === u.heroId) || HEROES[0];
        const h = { ...baseH, transcended: !!u.transcended };
        const topCls = rank === 1 ? 'top1' : (rank === 2 ? 'top2' : (rank === 3 ? 'top3' : ''));
        const rankDisp = rank === 1 ? '1위' : (rank === 2 ? '2위' : (rank === 3 ? '3위' : rank));
        return `
          <div class="lb-row ${isMe ? 'me' : ''}">
            <div class="lb-rank-num ${topCls}">${rankDisp}</div>
            <div style="width:36px; height:36px; border-radius:8px; overflow:hidden; flex-shrink:0; border:1.5px solid #eab308;">
              ${renderMSBoxPortraitSVG(h)}
            </div>
            <div style="flex:1; overflow:hidden;">
              <div style="font-size:0.78rem; font-weight:900; color:${isMe ? '#fde047' : '#fff'}; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">
                ${u.nickname || '차원지휘관'} ${isMe ? '(나)' : ''}
              </div>
              <div style="font-size:0.64rem; color:#94a3b8;">
                ${u.tierName || '브론즈'} · 전투력 ${(u.power || 1400).toLocaleString()}
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:0.82rem; font-weight:900; color:#38bdf8;">${u.rp || 1000} RP</div>
              <div style="font-size:0.60rem; color:#4ade80;">${u.streak > 0 ? `${u.streak}연승` : ''}</div>
            </div>
          </div>
        `;
      }).join('');
    } catch (e) {
      listEl.innerHTML = `<div style="padding:20px; color:#fb923c; font-size:0.76rem;">랭킹 불러오기 오류: ${e.message}</div>`;
    }
  };

  function checkDailyReset() {
    const today = new Date().toDateString();
    if (save.lastDailyDate !== today) {
      save.lastDailyDate = today;
      save.dailyPvpCount = 0;
      save.dailyPvpClaimed = false;
      save.dailyBattleWins = 0;
      save.dailyGachaCount = 0;
      save.dailyGoldDungeonCount = 0;
      if (save.claimedMissions) {
        Object.keys(save.claimedMissions).forEach(k => {
          if (k.startsWith('daily_')) delete save.claimedMissions[k];
        });
      }
    }
    if (!save.claimedMissions) save.claimedMissions = {};
    if (typeof save.dailyBattleWins !== 'number') save.dailyBattleWins = 0;
    if (typeof save.dailyGachaCount !== 'number') save.dailyGachaCount = 0;
  }

  function getMaxStamina() {
    return 30 + (save.accountLv - 1) * 2;
  }

  function getNextLevelExp() {
    return 100 + (save.accountLv - 1) * 45;
  }

  function syncStaminaRegen() {
    const maxStam = getMaxStamina();
    const now = Date.now();
    if (save.stamina >= maxStam) {
      save.lastStamTimestamp = now;
      return;
    }
    const elapsedSec = Math.floor((now - save.lastStamTimestamp) / 1000);
    if (elapsedSec >= STAM_REGEN_SEC) {
      const gained = Math.floor(elapsedSec / STAM_REGEN_SEC);
      save.stamina = Math.min(maxStam, save.stamina + gained);
      save.lastStamTimestamp += gained * STAM_REGEN_SEC * 1000;
      if (save.stamina >= maxStam) save.lastStamTimestamp = now;
      persist();
    }
  }

  function spendStamina(cost) {
    syncStaminaRegen();
    if (save.stamina < cost) {
      openStaminaRefillModal();
      toast(`스태미나가 부족합니다! (필요: ${cost})`);
      return false;
    }
    const wasMax = save.stamina >= getMaxStamina();
    save.stamina -= cost;
    if (wasMax) save.lastStamTimestamp = Date.now();
    persist();
    return true;
  }

  function grantAccountExp(expAmt) {
    save.accountExp += expAmt;
    let leveledUp = false;
    while (save.accountExp >= getNextLevelExp()) {
      save.accountExp -= getNextLevelExp();
      save.accountLv++;
      leveledUp = true;
    }
    if (leveledUp) {
      save.stamina = getMaxStamina();
      save.lastStamTimestamp = Date.now();
    }
    persist();
    return leveledUp;
  }

  window.openStaminaRefillModal = function() {
    syncStaminaRegen();
    const maxStam = getMaxStamina();
    const info = document.getElementById('stamModalInfo');
    info.innerHTML = `
      현재 보유 스태미나: <b style="color:#4ade80; font-size:0.95rem;">${ICO.stam} ${save.stamina} / ${maxStam}</b><br/>
      · 3분마다 자동으로 1씩 회복됩니다.<br/>
      · <b>계정 LV UP</b> 시 최대치까지 즉시 가득 충전됩니다!
    `;
    document.getElementById('staminaModal').classList.remove('hidden');
  };

  document.getElementById('btnRefillStamGems').addEventListener('click', () => {
    const maxStam = getMaxStamina();
    if (save.stamina >= maxStam) {
      toast('이미 스태미나가 가득 차 있습니다!');
      return;
    }
    if (save.gems < 20) {
      toast('차원석이 부족합니다! (20개 필요)');
      return;
    }
    save.gems -= 20;
    save.stamina = maxStam;
    save.lastStamTimestamp = Date.now();
    persist();
    closeModals();
    toast(`스태미나가 ${maxStam}/${maxStam}으로 가득 충전되었습니다!`);
  });

  setInterval(() => {
    syncStaminaRegen();
    const maxStam = getMaxStamina();
    const timerEl = document.getElementById('txtStamTimer');
    if (!timerEl) return;
    if (save.stamina >= maxStam) {
      timerEl.textContent = 'MAX';
    } else {
      const elapsed = Math.floor((Date.now() - save.lastStamTimestamp) / 1000);
      const rem = Math.max(0, STAM_REGEN_SEC - elapsed);
      const mm = String(Math.floor(rem / 60)).padStart(2, '0');
      const ss = String(rem % 60).padStart(2, '0');
      timerEl.textContent = `+1 (${mm}:${ss})`;
    }
  }, 1000);

  const RARITY_ORDER = ['N', 'R', 'RP', 'SR', 'SSR', 'USR'];
  const RARITY_BASE_STARS = { N: 1, R: 2, RP: 3, SR: 4, SSR: 5, USR: 6 };
  const RARITY_LABEL_KO = { N: '1성 N', R: '2성 R', RP: '3성 R+', SR: '4성 SR', SSR: '5성 SSR', USR: '6성 초월' };
  const TRANSCEND_STONE_COST = 1;
  const TRANSCEND_SUCCESS_RATE = 0.11;
  const TRANSCEND_PITY_MAX = 20;
  const SHARDS_PER_STAR = 1;

  const COLLECTION_MILESTONES = [
    { id: 'col_8',  needOwned: 8,  gems: 150, title: '초심자 도감 수집가 (8종 달성)' },
    { id: 'col_14', needOwned: 14, gems: 250, title: '숙련된 차원 기록자 (14종 달성)' },
    { id: 'col_20', needOwned: 20, gems: 450, title: '대영웅 수집가 (20종 달성)' },
    { id: 'col_25', needOwned: 25, gems: 700, title: '차원 현자 (25종 달성)' },
    { id: 'col_28', needOwned: 28, gems: 1200, title: '차원 완전체 컬렉터 (28종 전체 달성)' }
  ];

  const LORE_COLLECTIONS = [
    {
      id: 'lore_archangels',
      title: '천상의 삼대천사 서약',
      story: '태초의 빛에서 태어난 세 대천사 미카엘·우리엘·라파엘이 천계의 질서를 수호하기 위해 맺은 불멸의 결속입니다.',
      members: ['michael', 'uriel', 'raphael'],
      bonusLabel: '팀 HP +6% · 팀 ATK +6%',
      bonus: { hpPct: 0.06, atkPct: 0.06 },
      rewardGems: 200
    },
    {
      id: 'lore_dawn_fall',
      title: '새벽별의 타락과 숙명',
      story: '한때 가장 빛나던 새벽별 루시퍼와 그를 막아선 형제 미카엘·우리엘. 천계 대전쟁의 비극적 숙명이 공명합니다.',
      members: ['lucifer', 'michael', 'uriel'],
      bonusLabel: '암속·화염 데미지 +8%',
      bonus: { atkPct: 0.07, comboPct: 0.03 },
      rewardGems: 250
    },
    {
      id: 'lore_olympus_big3',
      title: '올림푸스 3주신 패권',
      story: '천공의 제우스, 대해의 포세이돈, 명계의 하데스. 세계를 삼분한 올림푸스 최고신들의 절대 권능입니다.',
      members: ['zeus', 'poseidon', 'hades'],
      bonusLabel: '팀 ATK +8% · 시작 게이지 +8%',
      bonus: { atkPct: 0.08, initUlt: 8 },
      rewardGems: 300
    },
    {
      id: 'lore_twin_sun_moon',
      title: '태양과 달의 쌍둥이 신격',
      story: '황금빛 태양 마차의 아폴론과 은빛 사냥의 여신 아르테미스. 낮과 밤을 관장하는 쌍둥이 남매의 조화입니다.',
      members: ['apollo', 'artemis'],
      bonusLabel: '콤보 배율 +5% · 팀 HP +4%',
      bonus: { hpPct: 0.04, comboPct: 0.05 },
      rewardGems: 120
    },
    {
      id: 'lore_olympus_vanguard',
      title: '아테나와 영웅들의 전선',
      story: '지혜의 전쟁여신 아테나의 인도 아래 헤라클레스와 전령신 헤르메스가 신화 시대의 시련을 돌파합니다.',
      members: ['athena', 'heracles', 'hermes'],
      bonusLabel: '팀 HP +7% · 팀 ATK +5%',
      bonus: { hpPct: 0.07, atkPct: 0.05 },
      rewardGems: 180
    },
    {
      id: 'lore_underworld_terror',
      title: '타르타로스 심연의 파수꾼',
      story: '명계왕 하데스의 부름을 받은 지옥견 케르베로스와 저주받은 고르곤 메두사, 불사의 히드라가 적을 공포에 빠뜨립니다.',
      members: ['hades', 'cerberus', 'medusa', 'hydra'],
      bonusLabel: '팀 ATK +7% · 콤보 배율 +4%',
      bonus: { atkPct: 0.07, comboPct: 0.04 },
      rewardGems: 180
    },
    {
      id: 'lore_forge_and_labyrinth',
      title: '대장간과 미궁의 전설',
      story: '신들의 무기를 벼려내는 헤파이스토스와 미궁의 괴수 미노타우로스, 바위 골렘이 강철 같은 방벽을 이룹니다.',
      members: ['hephaestus', 'minotaur', 'golem'],
      bonusLabel: '팀 HP +8%',
      bonus: { hpPct: 0.08 },
      rewardGems: 120
    },
    {
      id: 'lore_wild_beasts',
      title: '잊혀진 숲의 야수와 환수',
      story: '숲의 현자 켄타우로스와 폭풍의 그리폰, 초원 몬스터들이 자연의 생명력을 일깨웁니다.',
      members: ['centaur', 'griffin', 'wolf', 'slime', 'goblin'],
      bonusLabel: '팀 HP +5% · 팀 ATK +5%',
      bonus: { hpPct: 0.05, atkPct: 0.05 },
      rewardGems: 100
    }
  ];

  function getLoreCollectionBonus() {
    let hpPct = 0, atkPct = 0, comboPct = 0, initUlt = 0, completedCount = 0;
    LORE_COLLECTIONS.forEach(lc => {
      const done = lc.members.every(mid => !!save.owned[mid]);
      if (done) {
        completedCount++;
        if (lc.bonus.hpPct) hpPct += lc.bonus.hpPct;
        if (lc.bonus.atkPct) atkPct += lc.bonus.atkPct;
        if (lc.bonus.comboPct) comboPct += lc.bonus.comboPct;
        if (lc.bonus.initUlt) initUlt += lc.bonus.initUlt;
      }
    });
    return { hpPct, atkPct, comboPct, initUlt, completedCount, totalGroups: LORE_COLLECTIONS.length };
  }

  window.claimLoreCollectionReward = function(loreId) {
    const lc = LORE_COLLECTIONS.find(x => x.id === loreId);
    if (!lc) return;
    if (!save.claimedMilestones) save.claimedMilestones = {};
    if (save.claimedMilestones[loreId]) return;
    const done = lc.members.every(mid => !!save.owned[mid]);
    if (!done) { toast('아직 모든 인연 영웅을 수집하지 못했습니다!'); return; }
    save.claimedMilestones[loreId] = true;
    save.gems += lc.rewardGems;
    SFX.victory();
    persist();
    renderCollectionScreen();
    toast(`📖 [${lc.title}] 인연 완성 보상! 차원석 +${lc.rewardGems}개 획득!`);
  };

  function getCollectionResonanceStats() {
    const ownedIds = Object.keys(save.owned || {});
    const ownedCount = ownedIds.length;
    let fullAwakenedCount = 0;
    let transcendedCount = 0;
    ownedIds.forEach(id => {
      const h = getHeroStats(id);
      if (h.stars >= h.maxStars) fullAwakenedCount++;
      if (h.transcended) transcendedCount++;
    });
    const loreBonus = getLoreCollectionBonus();
    const hpBonusPct = +(ownedCount * 0.012 + fullAwakenedCount * 0.02 + transcendedCount * 0.035 + loreBonus.hpPct).toFixed(4);
    const atkBonusPct = +(ownedCount * 0.012 + fullAwakenedCount * 0.02 + transcendedCount * 0.035 + loreBonus.atkPct).toFixed(4);
    const comboBonusPct = +(Math.floor(fullAwakenedCount / 2) * 0.015 + transcendedCount * 0.02 + loreBonus.comboPct).toFixed(4);
    return {
      ownedCount,
      totalCount: HEROES.length,
      fullAwakenedCount,
      transcendedCount,
      loreCompleted: loreBonus.completedCount,
      loreTotal: loreBonus.totalGroups,
      loreInitUlt: loreBonus.initUlt,
      hpBonusPct,
      atkBonusPct,
      comboBonusPct
    };
  }

  function getNextRarity(curRar, baseRarity = null) {
    if (curRar === 'SR') return 'SSR';
    if (curRar === 'SSR' && baseRarity !== 'SR') return 'USR';
    return null;
  }

  function isPromotedSrHero(heroObjOrId) {
    const id = typeof heroObjOrId === 'string' ? heroObjOrId : (heroObjOrId && heroObjOrId.id);
    const base = id ? HEROES.find(x => x.id === id) : null;
    const st = id ? save.owned[id] : null;
    const effRar = (typeof heroObjOrId === 'object' && heroObjOrId && heroObjOrId.rarity)
      ? heroObjOrId.rarity
      : (st && st.rarity ? st.rarity : (base ? base.rarity : null));
    const baseRar = (typeof heroObjOrId === 'object' && heroObjOrId && heroObjOrId.baseRarity)
      ? heroObjOrId.baseRarity
      : (base ? base.rarity : null);
    return baseRar === 'SR' && effRar === 'SSR';
  }

  window.performSrToSsrTranscend = function(id) {
    const st = save.owned[id];
    if (!st) return;
    const h = getHeroStats(id);
    if (h.baseRarity !== 'SR') {
      toast('태생 4성(SR) 영웅만 5성 초월이 가능합니다!');
      return;
    }
    if (h.rarity !== 'SR') {
      toast('이미 5성(SSR)으로 초월된 영웅입니다!');
      return;
    }
    if (h.stars < h.maxStars) {
      toast('먼저 4성 풀각성을 완료해 주세요!');
      return;
    }
    const cost = 1;
    if ((save.transcendStones || 0) < cost) {
      toast(`초월석이 부족합니다! (필요: 초월석 ${cost}개)`);
      return;
    }
    save.transcendStones = (save.transcendStones || 0) - cost;
    st.rarity = 'SSR';
    st.transcended = false;
    st.awakenLv = 0;
    persist();
    renderRosterGrid();
    renderHomeLobby();
    openHeroDetail(id);
    SFX.transcend();
    toast(`✨ [${h.name}] 5성(SSR) 초월 완료! (5성 기준 5각성 가능 · 각성 재료: 초월석)`);
  };

  function formatStarBar(filledStars, totalStars) {
    const t = Math.max(1, Math.min(6, totalStars));
    const f = Math.max(0, Math.min(t, filledStars));
    const fullSvg = `<svg class="star-pip" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#facc15" stroke="#fef08a" stroke-width="1.5"/></svg>`;
    const emptySvg = `<svg class="star-pip" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="rgba(15,23,42,0.7)" stroke="#64748b" stroke-width="1.8"/></svg>`;
    return `<span class="star-pip-row">${fullSvg.repeat(f)}${emptySvg.repeat(t - f)}</span>`;
  }

  function getHeroMaxLevel(idOrHero) {
    const id = typeof idOrHero === 'string' ? idOrHero : (idOrHero && idOrHero.id);
    const st = id ? save.owned[id] : null;
    const isTr = !!(st && st.transcended) || !!(idOrHero && idOrHero.transcended);
    return isTr ? 40 : 30;
  }

  function getHeroStats(id) {
    const base = HEROES.find(x => x.id === id) || HEROES[0];
    const st = save.owned[id];
    const effRarity = (st && st.rarity) ? st.rarity : base.rarity;
    const isTranscended = !!(st && st.transcended);
    const maxStars = RARITY_BASE_STARS[effRarity] || 1;
    let filledStars = 0;
    if (st) {
      if (typeof st.awakenLv === 'number') {
        filledStars = Math.max(0, Math.min(maxStars, st.awakenLv));
      } else {
        filledStars = isTranscended ? maxStars : 0;
      }
    }
    const trKit = isTranscended ? TRANSCEND_OVERHAUL_KIT[id] : null;
    const trMult = isTranscended ? 1.38 : 1.0;
    const mult = (1 + (st ? st.lv - 1 : 0) * 0.14) * (1 + filledStars * 0.22) * trMult;
    const effName = (id === 'lucifer' && isTranscended) ? '패왕 각성: 새벽별의 지배자 루시퍼' : base.name;
    const effLeaderName = (trKit && trKit.transcendName) ? trKit.transcendName : base.leaderName;
    const effLeaderDesc = (trKit && trKit.transcendSummary) ? trKit.transcendSummary : base.leaderDesc;
    const effLeaderMod = (trKit && trKit.mod) ? trKit.mod : base.leaderMod;
    return {
      ...base,
      name: effName,
      leaderName: effLeaderName,
      leaderDesc: effLeaderDesc,
      leaderMod: effLeaderMod,
      rarity: effRarity,
      baseRarity: base.rarity,
      transcended: isTranscended,
      ult: trKit ? trKit.ultTitle : base.ult,
      transcendDesc: trKit ? `${trKit.transcendName}: ${trKit.transcendSummary}` : base.transcendDesc,
      transcendMod: trKit ? trKit.mod : base.transcendMod,
      subDesc: (trKit && trKit.subTranscendDesc) ? trKit.subTranscendDesc : base.subDesc,
      subMod: (trKit && trKit.subTranscendMod) ? trKit.subTranscendMod : base.subMod,
      lv: st ? Math.min(getHeroMaxLevel(id), st.lv) : 1,
      maxLv: getHeroMaxLevel(id),
      stars: filledStars,
      maxStars: maxStars,
      shards: st ? (st.shards || 0) : (save.unownedShards[id] || 0),
      starsVisual: formatStarBar(filledStars, maxStars),
      hp: Math.round(base.baseHp * mult * 1.35),
      atk: Math.max(1, Math.round(base.baseAtk * mult) - (isTranscended ? Math.round(200 * ((st ? Math.min(40, st.lv) : 1) / 40)) : 0))
    };
  }

  function getSquadBuild() {
    const main = getHeroStats(save.squad[0]);
    const sub1 = getHeroStats(save.squad[1]);
    const sub2 = getHeroStats(save.squad[2]);

    let rawHp = main.hp + Math.round((sub1.hp + sub2.hp) * 0.35);
    let rawAtk = main.atk + Math.round((sub1.atk + sub2.atk) * 0.35);

    const links = {
      extraTime: 0,
      initUlt: 0,
      regenPct: 0,
      extraDebuff: 0,
      comboBonus: 0,
      dmgReduce: 0,
      goldBonus: 0,
      hpMult: 0,
      atkMult: 0,
      purifyList: [],
      hotOnComboPct: 0,
      comboHealPct: 0,
      lifestealOnCombo: 0,
      lifestealCombo4: 0,
      atkPerEnemyDebuff: 0,
      enemyFireBombCombo3: 0,
      enemyFireBombCombo4: 0,
      turnStartPurify: 0,
      combo3UltGain: 0,
      combo4UltGain: 0,
      extraShockCombo3: 0,
      extraShockCombo4: 0,
      purifyOnCombo3: 0,
      burnOnCombo3: 0,
      purifyOnCombo4: 0,
      burnOnCombo4: 0,
      initHotTurns: 0,
      initHotPct: 0,
      executeDmgPct: 0,
      enemyAtkWeaken: 0,
      iceMatch4Tidal: false,
      extraFreezeCombo3: 0,
      combo3HealPct: 0,
      combo3ClearDot: 0,
      vsBurnDmgPct: 0,
      armorPierceCombo4: 0,
      firstMatchComboBonus: 0,
      spawnSpecialOnCombo3: 0,
      specialTileDmgPct: 0,
      lowHpBerserkAtk: 0,
      lowHpSmashBlocks: 0,
      extraFreezeCombo4: 0,
      extraPoisonCombo4: 0,
      initEnemyBurnBombs: 0,
      initEnemyFrozen: 0,
      preEnemyTurnBlind: 0,
      elemBonus: { fire: 0, ice: 0, leaf: 0, bolt: 0, dark: 0 }
    };

    function applyMod(m) {
      if (!m) return;
      if (m.extraTime) links.extraTime += m.extraTime;
      if (m.initUlt) links.initUlt += m.initUlt;
      if (m.regenPct) links.regenPct += m.regenPct;
      if (m.extraFreeze) links.extraDebuff += m.extraFreeze;
      if (m.extraDebuff) links.extraDebuff += m.extraDebuff;
      if (m.comboBonus) links.comboBonus += m.comboBonus;
      if (m.dmgReduce) links.dmgReduce += m.dmgReduce;
      if (m.goldBonus) links.goldBonus += m.goldBonus;
      if (m.hpMult) links.hpMult += m.hpMult;
      if (m.atkMult) links.atkMult += m.atkMult;
      if (m.purifyOnCombo && !links.purifyList.includes(m.purifyOnCombo)) links.purifyList.push(m.purifyOnCombo);
      if (m.hotOnComboPct) links.hotOnComboPct = Math.max(links.hotOnComboPct, m.hotOnComboPct);
      if (m.comboHealPct) links.comboHealPct += m.comboHealPct;
      if (m.lifestealOnCombo) links.lifestealOnCombo = Math.max(links.lifestealOnCombo, m.lifestealOnCombo);
      if (m.lifestealCombo4) links.lifestealCombo4 = Math.max(links.lifestealCombo4, m.lifestealCombo4);
      if (m.atkPerEnemyDebuff) links.atkPerEnemyDebuff += m.atkPerEnemyDebuff;
      if (m.enemyFireBombCombo3) links.enemyFireBombCombo3 += m.enemyFireBombCombo3;
      if (m.enemyFireBombCombo4) links.enemyFireBombCombo4 += m.enemyFireBombCombo4;
      if (m.turnStartPurify) links.turnStartPurify += m.turnStartPurify;
      if (m.combo3UltGain) links.combo3UltGain += m.combo3UltGain;
      if (m.combo4UltGain) links.combo4UltGain += m.combo4UltGain;
      if (m.extraShockCombo3) links.extraShockCombo3 += m.extraShockCombo3;
      if (m.extraShockCombo4) links.extraShockCombo4 += m.extraShockCombo4;
      if (m.purifyOnCombo3) links.purifyOnCombo3 += m.purifyOnCombo3;
      if (m.burnOnCombo3) links.burnOnCombo3 += m.burnOnCombo3;
      if (m.purifyOnCombo4) links.purifyOnCombo4 += m.purifyOnCombo4;
      if (m.burnOnCombo4) links.burnOnCombo4 += m.burnOnCombo4;
      if (m.initHotTurns) links.initHotTurns = Math.max(links.initHotTurns, m.initHotTurns);
      if (m.initHotPct) links.initHotPct = Math.max(links.initHotPct, m.initHotPct);
      if (m.executeDmgPct) links.executeDmgPct += m.executeDmgPct;
      if (m.enemyAtkWeaken) links.enemyAtkWeaken = Math.max(links.enemyAtkWeaken, m.enemyAtkWeaken);
      if (m.iceMatch4Tidal) links.iceMatch4Tidal = true;
      if (m.extraFreezeCombo3) links.extraFreezeCombo3 += m.extraFreezeCombo3;
      if (m.combo3HealPct) links.combo3HealPct = Math.max(links.combo3HealPct, m.combo3HealPct);
      if (m.combo3ClearDot) links.combo3ClearDot += m.combo3ClearDot;
      if (m.vsBurnDmgPct) links.vsBurnDmgPct += m.vsBurnDmgPct;
      if (m.armorPierceCombo4) links.armorPierceCombo4 = Math.max(links.armorPierceCombo4, m.armorPierceCombo4);
      if (m.firstMatchComboBonus) links.firstMatchComboBonus += m.firstMatchComboBonus;
      if (m.spawnSpecialOnCombo3) links.spawnSpecialOnCombo3 += m.spawnSpecialOnCombo3;
      if (m.specialTileDmgPct) links.specialTileDmgPct += m.specialTileDmgPct;
      if (m.lowHpBerserkAtk) links.lowHpBerserkAtk = Math.max(links.lowHpBerserkAtk, m.lowHpBerserkAtk);
      if (m.lowHpSmashBlocks) links.lowHpSmashBlocks = Math.max(links.lowHpSmashBlocks, m.lowHpSmashBlocks);

      if (m.extraPoisonCombo4) links.extraPoisonCombo4 += m.extraPoisonCombo4;
      if (m.initEnemyBurnBombs) links.initEnemyBurnBombs = Math.max(links.initEnemyBurnBombs, m.initEnemyBurnBombs);
      if (m.initEnemyFrozen) links.initEnemyFrozen += m.initEnemyFrozen;
      if (m.preEnemyTurnBlind) links.preEnemyTurnBlind = Math.max(links.preEnemyTurnBlind, m.preEnemyTurnBlind);
      if (m.elemBonus) {
        Object.keys(m.elemBonus).forEach(el => {
          links.elemBonus[el] = (links.elemBonus[el] || 0) + m.elemBonus[el];
        });
      }
    }

    // Leader signature passive: 6-star Transcended replaces 5-star leaderMod (no double stacking!)
    if (main.transcended && main.transcendMod) {
      applyMod(main.transcendMod);
    } else if (main.leaderMod) {
      applyMod(main.leaderMod);
    }

    [sub1, sub2].forEach(s => {
      if (!s || !s.subMod) return;
      const awSubBoost = 1 + Math.max(0, s.stars || 0) * 0.05;
      const scaledSubMod = {};
      Object.entries(s.subMod).forEach(([k, v]) => {
        const intKeys = new Set([
          'enemyFireBombCombo3', 'enemyFireBombCombo4', 'extraShockCombo3', 'extraShockCombo4',
          'extraFreezeCombo3', 'extraFreezeCombo4', 'extraPoisonCombo4', 'purifyOnCombo3',
          'purifyOnCombo4', 'burnOnCombo3', 'burnOnCombo4', 'turnStartPurify',
          'initEnemyBurnBombs', 'initEnemyFrozen', 'preEnemyTurnBlind', 'spawnSpecialOnCombo3',
          'combo3ClearDot', 'firstMatchComboBonus', 'lowHpSmashBlocks', 'extraDebuff', 'extraFreeze'
        ]);
        if (typeof v === 'number') {
          scaledSubMod[k] = intKeys.has(k) ? Math.floor(v) : +(v * awSubBoost).toFixed(4);
        } else if (v && typeof v === 'object' && !Array.isArray(v)) {
          const inner = {};
          Object.entries(v).forEach(([ik, iv]) => {
            inner[ik] = typeof iv === 'number' ? +(iv * awSubBoost).toFixed(4) : iv;
          });
          scaledSubMod[k] = inner;
        } else {
          scaledSubMod[k] = v;
        }
      });
      applyMod(scaledSubMod);
    });

    links.dmgReduce = Math.min(0.70, links.dmgReduce || 0);
    const colRes = getCollectionResonanceStats();
    links.comboBonus += colRes.comboBonusPct;
    links.initUlt += (colRes.loreInitUlt || 0);
    const totalHp = Math.round(rawHp * (1 + links.hpMult + colRes.hpBonusPct));
    const totalAtk = Math.round(rawAtk * (1 + links.atkMult + colRes.atkBonusPct));
    return { main, sub1, sub2, totalHp, totalAtk, links, colRes };
  }

  let activeMissionTab = 'daily';

  function getDailyMissionList() {
    checkDailyReset();
    const dailyBaseIds = ['daily_login', 'daily_win3', 'daily_gold_dungeon', 'daily_gacha1', 'daily_pvp1'];
    const dailyCompleteCount = dailyBaseIds.filter(id => !!save.claimedMissions[id]).length;
    return [
      {
        id: 'daily_login',
        cat: 'daily',
        title: '차원 제단 일일 출석',
        desc: '오늘 차원 제단에 접속하기',
        cur: 1, max: 1,
        rewardGems: 50, rewardTickets: 1, rewardGold: 300
      },
      {
        id: 'daily_win3',
        cat: 'daily',
        title: '오늘의 전투 3회 승리',
        desc: '퀘스트·강림·골드·아레나 어떤 전투든 3승 달성',
        cur: save.dailyBattleWins || 0, max: 3,
        rewardGems: 80, rewardTickets: 1, rewardGold: 600
      },
      {
        id: 'daily_gold_dungeon',
        cat: 'daily',
        title: '황금 보물고 탐험 (골드 던전 1회)',
        desc: '이벤트 던전 - 골드 던전 1회 완료하기',
        cur: save.dailyGoldDungeonCount || 0, max: 1,
        rewardGems: 0, rewardTickets: 2, rewardGold: 0
      },
      {
        id: 'daily_gacha1',
        cat: 'daily',
        title: '영웅 소환 1회 진행',
        desc: '소환 제단에서 영웅/몬스터 소환하기',
        cur: save.dailyGachaCount || 0, max: 1,
        rewardGems: 40, rewardTickets: 0, rewardGold: 400
      },
      {
        id: 'daily_pvp1',
        cat: 'daily',
        title: '1:1 아레나 1회 출전',
        desc: '차원 1:1 아레나 대전 1회 참여하기',
        cur: save.dailyPvpCount || 0, max: 1,
        rewardGems: 50, rewardTickets: 0, rewardGold: 500
      },
      {
        id: 'daily_all_bonus',
        cat: 'daily',
        title: '★ 일일 미션 올클리어 보너스',
        desc: '위 일일 미션 5종 보상 모두 수령하기',
        cur: dailyCompleteCount, max: 5,
        rewardGems: 150, rewardTickets: 2, rewardGold: 1500
      }
    ];
  }

  function getAchievementList() {
    const ownedCount = Object.keys(save.owned).length;
    const totalAwakenStars = Object.keys(save.owned).reduce((acc, k) => acc + (save.owned[k].awakenLv || 0), 0);
    const adventClearedArr = Array.isArray(save.adventCleared) ? save.adventCleared : [];
    const goldClearedObj = save.goldDungeonCleared || {};
    const goldAllDone = (goldClearedObj.easy && goldClearedObj.normal && goldClearedObj.hard) ? 3 :
      ((goldClearedObj.easy ? 1 : 0) + (goldClearedObj.normal ? 1 : 0) + (goldClearedObj.hard ? 1 : 0));
    const trRaidClears = save.totalTranscendRaidClears || (save.transcendRaidCleared ? 1 : 0);

    const adventHardAchs = ALL_WEEKLY_ADVENT_POOL.map(adv => {
      const h = HEROES.find(x => x.id === adv.heroId) || HEROES[0];
      const shortName = h.name.split(' ').pop();
      const clearedHard = adventClearedArr.includes(`${adv.id}__hard`) ? 1 : 0;
      return {
        id: `ach_advent_hard_${adv.heroId}`,
        cat: 'ach',
        title: `강림 HARD 정복 · ${shortName}`,
        desc: `주간 강림 던전 [${shortName}] HARD 난이도 클리어`,
        cur: clearedHard, max: 1,
        rewardGems: 0, rewardTickets: 5, rewardGold: 0
      };
    });

    return [
      {
        id: 'ach_stage10',
        cat: 'ach',
        title: '1장 · 잊혀진 숲 정복',
        desc: '싱글 퀘스트 STAGE 10 클리어',
        cur: save.maxClearedStage, max: 10,
        rewardGems: 200, rewardTickets: 3, rewardGold: 1500
      },
      {
        id: 'ach_stage25',
        cat: 'ach',
        title: '차원 개척자 (STAGE 25)',
        desc: '싱글 퀘스트 STAGE 25 클리어',
        cur: save.maxClearedStage, max: 25,
        rewardGems: 350, rewardTickets: 5, rewardGold: 3000
      },
      {
        id: 'ach_stage50',
        cat: 'ach',
        title: '신들의 왕좌 정복자 (STAGE 50)',
        desc: '싱글 퀘스트 최종 STAGE 50 클리어',
        cur: save.maxClearedStage, max: 50,
        rewardGems: 800, rewardTickets: 10, rewardGold: 8000
      },
      ...adventHardAchs,
      {
        id: 'ach_gold_all',
        cat: 'ach',
        title: '황금 보물고 정복자',
        desc: '골드 던전 EASY / NORMAL / HARD 모두 격파 클리어',
        cur: goldAllDone, max: 3,
        rewardGems: 0, rewardTickets: 5, rewardGold: 0
      },
      {
        id: 'ach_transcend_raid_5',
        cat: 'ach',
        title: '초월의 시련 돌파 (5회 토벌)',
        desc: '이벤트 던전 - 극악 초월 레이드 누적 5회 토벌',
        cur: trRaidClears, max: 5,
        rewardGems: 400, rewardTickets: 5, rewardGold: 15000
      },
      {
        id: 'ach_transcend_raid_10',
        cat: 'ach',
        title: '타락의 지배자 (초월 레이드 10회)',
        desc: '이벤트 던전 - 극악 초월 레이드 누적 10회 토벌',
        cur: trRaidClears, max: 10,
        rewardGems: 700, rewardTickets: 5, rewardGold: 30000
      },
      {
        id: 'ach_collect10',
        cat: 'ach',
        title: '차원 도감 수집가 (10종)',
        desc: '서로 다른 영웅/몬스터 10종 보유',
        cur: ownedCount, max: 10,
        rewardGems: 250, rewardTickets: 3, rewardGold: 2000
      },
      {
        id: 'ach_collect20',
        cat: 'ach',
        title: '대영웅 컬렉터 (20종)',
        desc: '서로 다른 영웅/몬스터 20종 보유',
        cur: ownedCount, max: 20,
        rewardGems: 500, rewardTickets: 5, rewardGold: 4000
      },
      {
        id: 'ach_awaken10',
        cat: 'ach',
        title: '별의 계승자 (누적 각성 10성)',
        desc: '보유 캐릭터들의 별 각성 합계 10성 달성',
        cur: totalAwakenStars, max: 10,
        rewardGems: 300, rewardTickets: 3, rewardGold: 2500
      },
      {
        id: 'ach_arena_silver',
        cat: 'ach',
        title: '아레나 실버 티어 승급',
        desc: '1:1 아레나 레이팅 1,200 RP 달성',
        cur: save.arenaRp || 1000, max: 1200,
        rewardGems: 250, rewardTickets: 3, rewardGold: 2000
      }
    ];
  }

  function getMissionList() {
    return [...getDailyMissionList(), ...getAchievementList()];
  }

  function updateMissionRedDot() {
    const dot = document.getElementById('missionRedDot');
    if (!dot) return;
    const hasClaimable = getMissionList().some(m => !save.claimedMissions[m.id] && m.cur >= m.max);
    dot.classList.toggle('hidden', !hasClaimable);
  }

  window.switchMissionTab = function(tabKey) {
    activeMissionTab = (tabKey === 'ach') ? 'ach' : 'daily';
    SFX.click();
    openMissionModal();
  };

  window.openMissionModal = function() {
    const dailyList = getDailyMissionList();
    const achList = getAchievementList();
    const dailyReady = dailyList.filter(m => !save.claimedMissions[m.id] && m.cur >= m.max).length;
    const achReady = achList.filter(m => !save.claimedMissions[m.id] && m.cur >= m.max).length;

    const tabD = document.getElementById('tabMissionDaily');
    const tabA = document.getElementById('tabMissionAch');
    const bD = document.getElementById('badgeDailyCnt');
    const bA = document.getElementById('badgeAchCnt');
    const descEl = document.getElementById('txtMissionTabDesc');
    const claimAllBtn = document.getElementById('btnClaimAllMissions');

    if (tabD) tabD.classList.toggle('active', activeMissionTab === 'daily');
    if (tabA) tabA.classList.toggle('active', activeMissionTab === 'ach');
    if (bD) {
      bD.textContent = dailyReady;
      bD.style.display = dailyReady > 0 ? 'inline-block' : 'none';
    }
    if (bA) {
      bA.textContent = achReady;
      bA.style.display = achReady > 0 ? 'inline-block' : 'none';
    }
    if (descEl) {
      descEl.textContent = activeMissionTab === 'daily'
        ? '매일 자정 초기화되는 일일 미션 보상'
        : '계정 누적 달성도에 따른 영구 업적 보상';
    }

    const list = activeMissionTab === 'daily' ? dailyList : achList;
    const curReadyCount = list.filter(m => !save.claimedMissions[m.id] && m.cur >= m.max).length;
    if (claimAllBtn) {
      claimAllBtn.disabled = curReadyCount === 0;
      claimAllBtn.textContent = curReadyCount > 0 ? `일괄 수령 (${curReadyCount})` : '수령 가능 없음';
    }

    const box = document.getElementById('missionList');
    box.innerHTML = list.map(m => {
      const done = !!save.claimedMissions[m.id];
      const canClaim = !done && m.cur >= m.max;
      const pct = Math.min(100, Math.round((Math.min(m.cur, m.max) / m.max) * 100));
      const rewParts = [];
      if (m.rewardGems > 0) rewParts.push(`${ICO.gem} +${m.rewardGems}`);
      if (m.rewardTickets > 0) rewParts.push(`${ICO.ticket} +${m.rewardTickets}장`);
      if (m.rewardGold > 0) rewParts.push(`${ICO.gold} +${m.rewardGold.toLocaleString()}`);
      return `
        <div class="mission-row-card ${canClaim ? 'claimable' : ''} ${done ? 'done' : ''}">
          <div style="flex:1;">
            <div style="font-size:0.78rem; font-weight:900; color:${canClaim ? '#fde047' : '#ffffff'};">${m.title}</div>
            <div style="font-size:0.65rem; color:#e2e8f0; margin-top:2px;">${m.desc} (${Math.min(m.cur, m.max)}/${m.max})</div>
            <div class="shard-bar" style="margin-top:5px;"><div class="shard-fill" style="width:${pct}%; background:linear-gradient(90deg,${activeMissionTab === 'daily' ? '#38bdf8,#818cf8' : '#f59e0b,#fde047'});"></div></div>
            <div style="font-size:0.66rem; color:#7dd3fc; font-weight:900; margin-top:3px;">보상: ${rewParts.join(' · ')}</div>
          </div>
          <div>
            ${done
              ? `<button class="c-btn" disabled style="padding:7px 10px; opacity:1; color:#86efac; border-color:#34d399; background:rgba(6,78,59,0.75);">${ICO.check} 완료</button>`
              : (canClaim
                  ? `<button class="c-btn deck" style="padding:8px 12px;" onclick="claimMissionReward('${m.id}')">수령하기</button>`
                  : `<button class="c-btn" disabled style="padding:7px 10px; opacity:1; color:#f1f5f9; border-color:#64748b; background:rgba(30,41,59,0.92);">진행중</button>`)}
          </div>
        </div>
      `;
    }).join('');
    document.getElementById('missionModal').classList.remove('hidden');
  };

  window.claimMissionReward = function(missionId) {
    const m = getMissionList().find(x => x.id === missionId);
    if (!m || save.claimedMissions[missionId] || m.cur < m.max) return;
    save.claimedMissions[missionId] = true;
    save.gems += (m.rewardGems || 0);
    save.summonTickets = (save.summonTickets || 0) + (m.rewardTickets || 0);
    save.gold += (m.rewardGold || 0);
    SFX.victory();
    persist();
    openMissionModal();
    toast(`[${m.title}] 보상 수령 완료!`);
  };

  window.claimAllCurrentTabMissions = function() {
    const list = activeMissionTab === 'daily' ? getDailyMissionList() : getAchievementList();
    let count = 0;
    let gSum = 0, tSum = 0, goldSum = 0;
    list.forEach(m => {
      if (!save.claimedMissions[m.id] && m.cur >= m.max) {
        save.claimedMissions[m.id] = true;
        save.gems += (m.rewardGems || 0);
        save.summonTickets = (save.summonTickets || 0) + (m.rewardTickets || 0);
        save.gold += (m.rewardGold || 0);
        gSum += (m.rewardGems || 0);
        tSum += (m.rewardTickets || 0);
        goldSum += (m.rewardGold || 0);
        count++;
      }
    });
    if (count === 0) return;
    SFX.victory();
    persist();
    openMissionModal();
    const tParts = [];
    if (gSum > 0) tParts.push(`차원석 +${gSum}`);
    if (tSum > 0) tParts.push(`소환권 +${tSum}장`);
    if (goldSum > 0) tParts.push(`골드 +${goldSum.toLocaleString()}`);
    toast(`${count}개 보상 일괄 수령! (${tParts.join(', ')})`);
  };

  function persist(triggerCloud = true) {
    checkDailyReset();
    save.updatedAt = Date.now();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {}
    document.getElementById('txtAccountRank').textContent = `LV.${save.accountLv}`;
    const expPct = Math.min(100, (save.accountExp / getNextLevelExp()) * 100);
    document.getElementById('barAccountExp').style.width = `${expPct}%`;

    const tier = getTierByRp(save.arenaRp);
    document.getElementById('txtTierMini').innerHTML = `${tier.icon} ${tier.name}`;

    const maxStam = getMaxStamina();
    document.getElementById('txtStamina').textContent = `${save.stamina}/${maxStam}`;

    document.getElementById('txtGold').textContent = save.gold.toLocaleString();
    document.getElementById('txtGems').textContent = save.gems.toLocaleString();
    const owCnt = Object.keys(save.owned).length;
    document.getElementById('txtOwnedCount').textContent = `${owCnt}/${HEROES.length}`;
    const bh = document.getElementById('txtBoxHeaderCnt');
    if (bh) bh.textContent = `${owCnt}/${HEROES.length}`;

    const nextSt = Math.min(50, save.maxClearedStage + 1);
    document.getElementById('txtStageProgress').textContent = save.maxClearedStage >= 50
      ? `ALL CLEAR`
      : `STAGE ${nextSt} / 50`;
    document.getElementById('txtClearBadge').textContent = `${save.maxClearedStage}/50`;

    checkDailyReset();
    const remArena = Math.max(0, 5 - (save.dailyPvpCount || 0));
    const tb = document.getElementById('txtLobbyTierBadge');
    if (tb) tb.textContent = `일일 ${remArena}/5회`;

    const tBar = document.getElementById('txtSummonTicketBar');
    const gBar = document.getElementById('txtSummonGemBar');
    const lbl1 = document.getElementById('lblGacha1Cost');
    const lbl10 = document.getElementById('lblGacha10Cost');
    const tk = save.summonTickets || 0;
    if (tBar) tBar.innerHTML = `${ICO.ticket} 소환권: ${tk}장`;
    if (gBar) gBar.innerHTML = `${ICO.gem} 차원석: ${save.gems.toLocaleString()}개`;
    if (lbl1) lbl1.innerHTML = tk >= 1 ? `${ICO.ticket} 소환권 1장 소모` : `${ICO.gem} 차원석 30개 소모`;
    if (lbl10) lbl10.innerHTML = tk >= 10 ? `${ICO.ticket} 소환권 10장 소모` : `${ICO.gem} 차원석 270개 (10%할인)`;

    const stEl = document.getElementById('txtAdventStoneCount');
    if (stEl) stEl.innerHTML = `${ICO.stone} 보유 초월석: ${save.transcendStones || 0}개`;

    updateAccountLobbyBadge();
    updateMissionRedDot();
    if (triggerCloud) scheduleCloudSync();
  }

  function addSpecialDungeonShards(heroId, count = 2) {
    if (save.owned[heroId]) {
      save.owned[heroId].shards += count;
    } else {
      save.unownedShards[heroId] = (save.unownedShards[heroId] || 0) + count;
    }
  }

  window.unlockHeroWithShards = function(heroId, needShards) {
    const cur = save.unownedShards[heroId] || 0;
    const hRef = HEROES.find(x => x.id === heroId);
    const req = needShards || (RARITY_BASE_STARS[hRef?.rarity] || 1);
    if (cur < req) { toast(`해금 조각이 부족합니다! (${cur}/${req}개)`); return; }
    save.unownedShards[heroId] = cur - req;
    save.owned[heroId] = { lv: 1, awakenLv: 0, shards: save.unownedShards[heroId], isNew: true };
    delete save.unownedShards[heroId];
    persist();
    renderAdventList();
    renderRosterGrid();
    toast(`[${hRef.name}] 조각 ${req}개로 해금 완료!`);
  };

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    if (typeof inBattle !== 'undefined' && inBattle) {
      el.style.top = 'auto';
      el.style.bottom = '50%';
      el.style.fontSize = '0.72rem';
      el.style.padding = '5px 12px';
      el.style.maxWidth = '92%';
      el.style.whiteSpace = 'nowrap';
      el.style.overflow = 'hidden';
      el.style.textOverflow = 'ellipsis';
    } else {
      el.style.top = '';
      el.style.bottom = '';
      el.style.fontSize = '';
      el.style.padding = '';
      el.style.maxWidth = '';
      el.style.whiteSpace = '';
      el.style.overflow = '';
      el.style.textOverflow = '';
    }
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.opacity = '0'; }, 2000);
  }

  const ELEM_META = {
    fire: { icon: ICO.elemFire, bg: '#dc2626', frame: 'frame-fire' },
    ice:  { icon: ICO.elemIce,  bg: '#0284c7', frame: 'frame-ice'  },
    leaf: { icon: ICO.elemLeaf, bg: '#16a34a', frame: 'frame-leaf' },
    bolt: { icon: ICO.elemBolt, bg: '#eab308', frame: 'frame-bolt' },
    dark: { icon: ICO.elemDark, bg: '#9333ea', frame: 'frame-dark' }
  };

  const HERO_LOBBY_QUOTES = {
    lucifer:    '진정한 힘이란… 어둠 속에서 피어나는 법이지.. 자 꿇어라~',
    michael:    '어떤 어둠이 밀려와도 상관없어. 내 불꽃이 전부 재로 만들어 버릴 테니까.',
    uriel:      '빛의 심판이 그대와 함께하리라!',
    zeus:       '하늘의 패왕 제우스가 강림했다!',
    athena:     '지혜와 승리의 방패로 그대를 지키겠노라.',
    hades:      '명계의 그림자조차 내 명령을 따른다.',
    poseidon:   '거친 파도처럼 모든 적을 집어삼키자!',
    raphael:    '생명의 물결은 언제나 당신 편이에요. 제가 곁에 있는 한 당신은 쓰러지지 않아요.',
    apollo:     '태양의 찬란한 빛으로 어둠을 불태우마!',
    artemis:    '달빛 아래 내 화살을 피할 자는 없다.',
    hermes:     '바람보다 빠르게 승리를 가져오지!',
    hephaestus: '신화의 불꽃으로 최강의 무기를 벼려주마!',
    heracles:   '어떤 시련이든 이 주먹으로 부숴버리겠다!',
    medusa:     '내 눈을 똑바로 바라볼 용기가 있느냐...?'
  };

  let lobbyBubbleTimer = null;
  let lobbyCarouselIdx = 0;
  let lobbyCarouselBound = false;

  function speakLobbyFocusHero(heroObj, slotIdx) {
    SFX.unlock();
    const talkEl = document.getElementById(`lobbyCarouselTalk_${slotIdx}`);
    if (talkEl) {
      talkEl.classList.remove('voice-bounce');
      void talkEl.offsetWidth;
      talkEl.classList.add('voice-bounce');
    }
    if (VOICED_HERO_IDS.has(heroObj.id)) {
      GameVoice.playLobby(heroObj.id, null);
    } else {
      SFX.click();
    }
    const bubble = document.getElementById('lobbySpeechBubble');
    if (bubble) {
      const quote = HERO_LOBBY_QUOTES[heroObj.id] || `${heroObj.name}: 출격 준비 완료!`;
      bubble.textContent = `“${quote}”`;
      bubble.classList.remove('hidden');
      clearTimeout(lobbyBubbleTimer);
      lobbyBubbleTimer = setTimeout(() => {
        bubble.classList.add('hidden');
      }, 2800);
    }
  }

  window.rotateLobbyCarouselTo = function(targetIdx, playSound = true) {
    lobbyCarouselIdx = ((targetIdx % 3) + 3) % 3;
    if (playSound) SFX.swap();
    updateLobbyCarouselPositions(0);
  };

  window.onLobbyCarouselSlotTap = function(slotIdx) {
    if (slotIdx !== lobbyCarouselIdx) {
      rotateLobbyCarouselTo(slotIdx, true);
      return;
    }
    const heroObj = getHeroStats(save.squad[slotIdx]);
    speakLobbyFocusHero(heroObj, slotIdx);
  };

  function updateLobbyCarouselPositions(dragDeltaX = 0) {
    const squadHeroes = [
      getHeroStats(save.squad[0]),
      getHeroStats(save.squad[1]),
      getHeroStats(save.squad[2])
    ];
    const roleTags = ['메인 리더', '서브 1', '서브 2'];
    const focusHero = squadHeroes[lobbyCarouselIdx] || squadHeroes[0];

    const turnPhase = Math.max(-1.15, Math.min(1.15, -dragDeltaX / 155));
    const twoPiThird = (Math.PI * 2) / 3;

    for (let i = 0; i < 3; i++) {
      const itemEl = document.getElementById(`lobbyCarouselItem_${i}`);
      if (!itemEl) continue;

      if (Math.abs(dragDeltaX) < 0.5) {
        itemEl.classList.remove('is-dragging');
        itemEl.style.transform = '';
        itemEl.style.opacity = '';
        itemEl.style.filter = '';
        itemEl.style.zIndex = '';
        const rel = (i - lobbyCarouselIdx + 3) % 3;
        itemEl.classList.remove('pos-center', 'pos-left', 'pos-right');
        if (rel === 0) itemEl.classList.add('pos-center');
        else if (rel === 1) itemEl.classList.add('pos-right');
        else itemEl.classList.add('pos-left');
      } else {
        itemEl.classList.add('is-dragging');
        itemEl.classList.remove('pos-center', 'pos-left', 'pos-right');
        const rel = (i - lobbyCarouselIdx + 3) % 3;
        const baseAngle = rel === 0 ? 0 : (rel === 1 ? twoPiThird : -twoPiThird);
        const theta = baseAngle - turnPhase * twoPiThird;

        const depth = (Math.cos(theta) + 1) * 0.5;
        const x = Math.sin(theta) * 136;
        const y = -14 * (1 - depth);
        const scale = 0.66 + 0.34 * depth;
        const opacity = 0.78 + 0.22 * depth;
        const bright = 0.76 + 0.27 * depth;

        itemEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        itemEl.style.opacity = opacity.toFixed(3);
        itemEl.style.filter = `brightness(${bright.toFixed(3)}) saturate(${(0.9 + 0.1 * depth).toFixed(2)})`;
        itemEl.style.zIndex = String(Math.round(4 + depth * 4));
      }
    }

    const bannerEl = document.getElementById('lobbyLeaderBanner');
    if (bannerEl) {
      const roleBadge = lobbyCarouselIdx === 0
        ? `<span style="background:#eab308; color:#1c1917; font-size:0.60rem; padding:1px 6px; border-radius:5px; font-weight:900;">메인</span>`
        : `<span style="background:#0284c7; color:#fff; font-size:0.60rem; padding:1px 6px; border-radius:5px; font-weight:900;">${roleTags[lobbyCarouselIdx]}</span>`;
      bannerEl.innerHTML = `
        <strong>${roleBadge} ${focusHero.starsVisual} ${focusHero.name} <span style="color:#fde68a; font-size:0.78rem;">Lv.${focusHero.lv}</span></strong>
      `;
    }

    const dotsEl = document.getElementById('lobbyCarouselDots');
    if (dotsEl) {
      dotsEl.innerHTML = [0, 1, 2].map(i =>
        `<span class="lobby-dot ${i === lobbyCarouselIdx ? 'active' : ''}" onclick="rotateLobbyCarouselTo(${i}, true)"></span>`
      ).join('');
    }
  }

  function bindLobbyCarouselSwipe() {
    if (lobbyCarouselBound) return;
    const stage = document.getElementById('lobbyMainIllust');
    if (!stage) return;
    lobbyCarouselBound = true;

    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let isPointerDown = false;
    let didDrag = false;
    let pressedSlot = null;

    stage.addEventListener('pointerdown', (e) => {
      if (e.isPrimary === false) return;
      isPointerDown = true;
      didDrag = false;
      startX = e.clientX;
      startY = e.clientY;
      currentX = e.clientX;
      const rect = stage.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width * 0.5);
      if (Math.abs(relX) <= 72) {
        pressedSlot = lobbyCarouselIdx;
      } else if (relX > 72) {
        pressedSlot = (lobbyCarouselIdx + 1) % 3;
      } else {
        pressedSlot = (lobbyCarouselIdx + 2) % 3;
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!isPointerDown || e.isPrimary === false) return;
      currentX = e.clientX;
      const dx = currentX - startX;
      const dy = e.clientY - startY;
      if (!didDrag && Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        didDrag = true;
      }
      if (didDrag) {
        updateLobbyCarouselPositions(Math.max(-165, Math.min(165, dx)));
      }
    });

    const finishSwipe = (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      const endX = (e && typeof e.clientX === 'number') ? e.clientX : currentX;
      const dx = endX - startX;

      if (didDrag && Math.abs(dx) >= 48) {
        if (dx < 0) {
          rotateLobbyCarouselTo(lobbyCarouselIdx + 1, true);
        } else {
          rotateLobbyCarouselTo(lobbyCarouselIdx - 1, true);
        }
      } else {
        updateLobbyCarouselPositions(0);
        if (!didDrag && pressedSlot !== null) {
          onLobbyCarouselSlotTap(pressedSlot);
        }
      }
      didDrag = false;
      pressedSlot = null;
    };

    window.addEventListener('pointerup', finishSwipe);
    window.addEventListener('pointercancel', finishSwipe);
  }

  function renderHomeLobby() {
    const stageEl = document.getElementById('lobbyMainIllust');
    const roleLabels = ['메인', '서브1', '서브2'];
    const roleFull = ['메인 리더', '서브 1', '서브 2'];

    if (stageEl) {
      stageEl.innerHTML = [0, 1, 2].map(i => {
        const heroObj = getHeroStats(save.squad[i]);
        const isMain = i === 0;
        return `
          <div class="lobby-carousel-item" id="lobbyCarouselItem_${i}" data-slot="${i}">
            <div class="carousel-talk-inner" id="lobbyCarouselTalk_${i}">
              <div class="carousel-breath-inner">
                ${renderCharacterArtSVG(heroObj, 345, false)}
              </div>
            </div>
            <div class="carousel-role-chip ${isMain ? 'is-main' : ''}">${roleFull[i]}</div>
          </div>
        `;
      }).join('');
      bindLobbyCarouselSwipe();
      updateLobbyCarouselPositions(0);
    }

    for (let i = 0; i < 3; i++) {
      const el = document.getElementById('sideSlot' + i);
      if (!el) continue;
      const sub = getHeroStats(save.squad[i]);
      const em = ELEM_META[sub.elem] || ELEM_META.fire;
      el.className = `ms-thumb-mini ${em.frame}`;
      el.innerHTML = `${renderMSBoxPortraitSVG(sub)}<div class="ms-thumb-role ${i > 0 ? 'sub' : ''}">${roleLabels[i]}</div>`;
    }
    syncFeatureLockBadges();
    if (typeof syncMailboxBadge === 'function') syncMailboxBadge();
    const dustWrap = document.getElementById('arcadeLobbyStardust');
    if (dustWrap && dustWrap.children.length === 0) {
      const dustColors = [
        'radial-gradient(circle, #fff 0%, #f472b6 60%, transparent 100%)',
        'radial-gradient(circle, #fff 0%, #67e8f9 60%, transparent 100%)',
        'radial-gradient(circle, #fff 0%, #fde047 60%, transparent 100%)'
      ];
      for (let i = 0; i < 18; i++) {
        const orb = document.createElement('div');
        orb.className = 'lobby-spark-orb';
        const sz = 4 + (i % 3) * 2;
        orb.style.width = `${sz}px`;
        orb.style.height = `${sz}px`;
        orb.style.left = `${8 + Math.random() * 84}%`;
        orb.style.background = dustColors[i % dustColors.length];
        orb.style.boxShadow = '0 0 10px rgba(244, 114, 182, 0.85)';
        orb.style.animationDuration = `${4.2 + Math.random() * 4.0}s`;
        orb.style.animationDelay = `${Math.random() * 3.5}s`;
        orb.style.setProperty('--ldrift', `${(Math.random() - 0.5) * 60}px`);
        dustWrap.appendChild(orb);
      }
    }
  }

  function syncInGameBackButtons() {
    if (typeof inBattle !== 'undefined' && inBattle) {
      const fb = document.getElementById('btnFloatingInGameBack');
      if (fb && !fb.classList.contains('hidden')) {
        fb.classList.add('hidden');
        fb.style.display = 'none';
      }
      return;
    }
    const splashEl = document.getElementById('titleSplashScreen');
    const isSplash = !splashEl || !splashEl.classList.contains('hidden');
    const storyEl = document.getElementById('storySceneOverlay');
    const isStory = storyEl && !storyEl.classList.contains('hidden');
    const homeEl = document.getElementById('homeScreen');
    const isHome = homeEl && !homeEl.classList.contains('hidden');
    const battleEl = document.getElementById('battleScreen');
    const isBattleScreen = battleEl && !battleEl.classList.contains('hidden');

    const preBattleEl = document.getElementById('preBattlePartyModal');
    const isPreBattleOpen = preBattleEl && !preBattleEl.classList.contains('hidden');

    const modalIds = ['gachaStageModal', 'optionModal', 'waitingRoomModal', 'detailModal', 'mailboxModal', 'missionModal', 'gachaHistoryModal', 'gachaRatesModal', 'accountModal', 'leaderboardModal', 'staminaModal', 'multiModal', 'endModal', 'mythicConfirmModal'];
    const anyModalOpen = modalIds.some(id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });

    const showBack = !isSplash && !isStory && !isBattleScreen && !isPreBattleOpen && (!isHome || anyModalOpen);
    const topBack = document.getElementById('btnGlobalInGameBack');
    const floatBack = document.getElementById('btnFloatingInGameBack');
    if (topBack) topBack.classList.toggle('hidden', !showBack);
    if (floatBack) {
      if (isPreBattleOpen) {
        floatBack.classList.add('hidden');
        floatBack.style.display = 'none';
      } else {
        floatBack.classList.toggle('hidden', !showBack);
        floatBack.style.display = showBack ? 'inline-flex' : 'none';
      }
    }
  }
  setInterval(syncInGameBackButtons, 250);

  const floatBackBtnEl = document.getElementById('btnFloatingInGameBack');
  if (floatBackBtnEl) {
    let lastBackTapTs = 0;
    const triggerBackOnce = (ev) => {
      if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      const now = Date.now();
      if (now - lastBackTapTs < 260) return;
      lastBackTapTs = now;
      handleInAppBackNavigation();
    };
    floatBackBtnEl.addEventListener('pointerup', triggerBackOnce);
    floatBackBtnEl.addEventListener('click', triggerBackOnce);
  }

  window.openSubScreen = function(id) {
    if (!checkFeatureUnlockGate(id)) return;
    setTimeout(syncInGameBackButtons, 0);
    if (typeof GameVoice !== 'undefined' && GameVoice.stop) GameVoice.stop();
    ['homeScreen', 'campaignScreen', 'adventScreen', 'rosterScreen', 'transcendScreen', 'alchemyScreen', 'collectionScreen', 'shopScreen', 'battleScreen'].forEach(s => {
      const el = document.getElementById(s);
      if (el) el.classList.toggle('hidden', s !== id);
    });
    const backBtn = document.getElementById('btnGlobalInGameBack');
    if (backBtn) {
      backBtn.classList.toggle('hidden', id === 'homeScreen' || id === 'battleScreen');
    }
    if (id === 'battleScreen') SFX.setBgm('battle');
    else SFX.setBgm('lobby');
    if (id === 'campaignScreen') {
      selectedChapter = Math.min(4, Math.floor(save.maxClearedStage / 10));
      renderCampaignScreen();
    }
    if (id === 'adventScreen') renderAdventList();
    if (id === 'rosterScreen') { rosterTargetSlot = null; renderRosterGrid(); }
    if (id === 'transcendScreen') renderTranscendScreen();
    if (id === 'alchemyScreen') renderAlchemyScreen();
    if (id === 'collectionScreen') renderCollectionScreen();
    if (id === 'shopScreen') renderGachaThemeUI();
    if (id === 'homeScreen') renderHomeLobby();
    if (typeof onTutorialScreenChanged === 'function') onTutorialScreenChanged(id);
  };
  window.goHome = () => {
    if (typeof tutActive !== 'undefined' && tutActive) {
      SFX.invalid();
      toast('💡 빛나는 대상 버튼만 터치해 주세요!');
      return;
    }
    openSubScreen('homeScreen');
  };
  window.closeModals = () => {
    if (typeof GameVoice !== 'undefined' && GameVoice.stop) GameVoice.stop();
    document.getElementById('multiModal').classList.add('hidden');
    document.getElementById('waitingRoomModal').classList.add('hidden');
    document.getElementById('detailModal').classList.add('hidden');
    document.getElementById('staminaModal').classList.add('hidden');
    document.getElementById('accountModal').classList.add('hidden');
    document.getElementById('leaderboardModal').classList.add('hidden');
    document.getElementById('gachaHistoryModal').classList.add('hidden');
    document.getElementById('missionModal').classList.add('hidden');
    document.getElementById('optionModal').classList.add('hidden');
    const mbEl = document.getElementById('mailboxModal');
    if (mbEl) mbEl.classList.add('hidden');
  };

  let selectedChapter = 0;
  document.querySelectorAll('#chapterTabs .f-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedChapter = parseInt(btn.dataset.ch, 10);
      renderCampaignScreen();
    });
  });

  function renderCampaignScreen() {
    document.querySelectorAll('#chapterTabs .f-chip').forEach(b => {
      b.classList.toggle('active', parseInt(b.dataset.ch, 10) === selectedChapter);
    });
    const ch = CHAPTER_META[selectedChapter];
    const chStages = ALL_STAGES.filter(s => s.chIdx === selectedChapter);
    const remainGems = chStages.reduce((acc, s) => acc + (s.stageNo > save.maxClearedStage ? s.gems : 0), 0);
    document.getElementById('chapterInfoBox').innerHTML = `
      <div>
        <strong style="font-size:0.84rem; color:#fde047; display:block;">${ch.title}</strong>
        <span style="font-size:0.68rem; color:#94a3b8;">${ch.desc}</span>
      </div>
      <div style="text-align:right;">
        <span style="font-size:0.74rem; font-weight:900; color:#38bdf8; display:block;">STAGE ${selectedChapter * 10 + 1}~${(selectedChapter + 1) * 10}</span>
        <span style="font-size:0.68rem; font-weight:900; color:${remainGems > 0 ? '#fde047' : '#4ade80'};">
          ${remainGems > 0 ? `${ICO.gem} +${remainGems}` : `${ICO.check} ${ICO.gem}`}
        </span>
      </div>
    `;

    const grid = document.getElementById('stageGrid');
    grid.className = `map-canvas-wrap map-theme-${selectedChapter}`;
    const stList = ALL_STAGES.filter(s => s.chIdx === selectedChapter);

    const xOffsets = [14, 46, 70, 44, 16, 44, 68, 46, 18, 44];
    const chPalette = [
      { bg1: '#14532d', bg2: '#052e16', road: '#d6b88d', deco: '' },
      { bg1: '#1e3a8a', bg2: '#0f172a', road: '#94a3b8', deco: '' },
      { bg1: '#581c87', bg2: '#1e1b4b', road: '#c084fc', deco: '' },
      { bg1: '#9a3412', bg2: '#431407', road: '#fdba74', deco: '' },
      { bg1: '#a16207', bg2: '#422006', road: '#fde047', deco: '' }
    ][selectedChapter] || { bg1: '#14532d', bg2: '#052e16', road: '#d6b88d', deco: '' };

    // Bottom-to-Top Progression: render Stage 10 (Boss) at the top down to Stage 1 at the bottom!
    const reversedStList = [...stList].reverse();
    const pts = reversedStList.map((st) => {
      const origIdx = (st.stageNo - 1) % 10;
      const revIdx = 9 - origIdx;
      const cx = xOffsets[origIdx % xOffsets.length] + 13;
      const cy = 5 + revIdx * 9.8;
      return `${cx},${cy}`;
    });
    const roadPathD = pts.reduce((acc, pt, idx) => {
      if (idx === 0) return `M ${pt}`;
      const [px, py] = pts[idx - 1].split(',').map(Number);
      const [nx, ny] = pt.split(',').map(Number);
      const midY = (py + ny) / 2;
      return `${acc} C ${px},${midY} ${nx},${midY} ${nx},${ny}`;
    }, '');

    const mapBgSvg = `
      <svg class="map-bg-svg-layer" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="${roadPathD}" fill="none" stroke="rgba(0,0,0,0.65)" stroke-width="2.8" stroke-linecap="round"/>
        <path d="${roadPathD}" fill="none" stroke="${chPalette.road}" stroke-width="1.5" stroke-dasharray="2.2,1.8" stroke-linecap="round"/>
      </svg>
    `;

    const nodesHtml = reversedStList.map((st) => {
      const origIdx = (st.stageNo - 1) % 10;
      const chStageNum = origIdx + 1;
      const cleared = st.stageNo <= save.maxClearedStage;
      const isCurrent = st.stageNo === Math.min(50, save.maxClearedStage + 1);
      const unlocked = st.stageNo <= save.maxClearedStage + 1;
      const bossHero = HEROES.find(h => h.id === st.bossId) || HEROES[0];
      const leftPct = xOffsets[origIdx % xOffsets.length];

      const dropPctVal = Math.round((st.shardChance || (st.isBoss ? 0.08 : 0.04)) * 100);
      return `
        <div class="map-node-row" ${isCurrent ? 'id="activeCampaignStageNode"' : ''} style="justify-content:flex-start; padding-left:${leftPct}%;">
          <div class="map-node-btn ${cleared ? 'cleared' : ''} ${isCurrent ? 'current' : ''} ${st.isBoss ? 'boss' : ''} ${!unlocked ? 'locked' : ''}"
            onclick="${unlocked ? `startSingleStage(${st.stageNo})` : `toast('이전 스테이지를 먼저 클리어하세요!')`}">
            ${!cleared ? `<div class="map-first-gem-tag">${ICO.gem} +${st.gems}</div>` : ''}
            ${st.isBoss ? `<div class="map-boss-crown" style="${!cleared ? 'top:-24px;' : ''}">${ICO.crown} BOSS</div>` : (isCurrent ? `<div class="map-here-tag" style="${!cleared ? 'top:-24px;' : ''}">${ICO.sword}</div>` : '')}
            <div class="map-circle">
              ${renderCharacterArtSVG(bossHero, st.isBoss ? 66 : 52, true)}
              ${cleared ? `<div class="map-cleared-stamp">CLEAR</div>` : ''}
            </div>
            <div class="map-stage-pill">
              ${cleared ? ICO.check + ' ' : (!unlocked ? ICO.lock + ' ' : '')}${selectedChapter + 1}-${chStageNum} (ST.${st.stageNo})
            </div>
            <div class="stage-loot-strip" title="획득 가능 보상">
              <span class="stage-loot-chip"><img src="images/icons/ico_gold.webp" alt="" /><span>+${st.gold}</span></span>
              <span class="stage-loot-chip" style="border-color:#f472b6;"><img src="images/characters/${bossHero.id}_sprite.webp" style="border-radius:4px;" alt="" /><span style="color:#f9a8d4;">${dropPctVal}%</span></span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    grid.innerHTML = `${mapBgSvg}<div class="map-path-list">${nodesHtml}</div>`;

    // Center the active/current stage in the viewport
    requestAnimationFrame(() => {
      const scrollWrap = document.querySelector('#campaignScreen .scroll-area');
      const curNode = document.getElementById('activeCampaignStageNode');
      if (scrollWrap && curNode) {
        const targetTop = curNode.offsetTop - (scrollWrap.clientHeight / 2) + (curNode.offsetHeight / 2);
        scrollWrap.scrollTop = Math.max(0, targetTop);
      } else if (scrollWrap) {
        // Default to bottom (start of chapter) if current stage isn't in this chapter
        scrollWrap.scrollTop = scrollWrap.scrollHeight;
      }
    });
  }

  let selectedAdventIdx = 0;
  let selectedAdventDiff = 'normal';
  let adventStageView = 'list'; // 'list' (배너 목록 선택) | 'detail' (난이도 선택 및 입장)

  function getAdventClearKey(adventId, diffKey) {
    return `${adventId}__${diffKey}`;
  }

  let selectedEventDungeonTab = 'advent'; // 'advent' | 'gold' | 'transcend'
  let selectedGoldDungeonIdx = 0;

  window.selectEventDungeonTab = function(tabKey) {
    const lv = save.accountLv || 1;
    if (tabKey === 'gold' && lv < 5) {
      SFX.invalid();
      toast(`🔒 골드 던전은 계정 LV.5 달성 시 해금됩니다! (현재 LV.${lv})`);
      return;
    }
    if (tabKey === 'transcend' && lv < 10) {
      SFX.invalid();
      toast(`🔒 초월 던전은 계정 LV.10 달성 시 해금됩니다! (현재 LV.${lv})`);
      return;
    }
    SFX.click();
    selectedEventDungeonTab = tabKey;
    if (tabKey === 'advent') adventStageView = 'list';
    renderAdventList();

    if (tabKey === 'gold' && !save.unlockGuideSeen.first_enter_gold_dungeon) {
      save.unlockGuideSeen.first_enter_gold_dungeon = true;
      persist(false);
      playCustomStoryLines('GUIDE · 황금 보물고', [
        {
          speaker: '오퍼레이터 루나', side: 'left', leftAnim: 'story-anim-slide-left',
          bg: 'images/bg/bg_gold_raid.webp',
          text: '지휘관님, [골드 던전]에 처음 오셨네요! 이곳의 황금 거신골렘은 공격하지 않으니 60초 동안 모든 화력을 쏟아부어 주세요!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', leftAnim: 'story-anim-bounce',
          bg: 'images/bg/bg_gold_raid.webp',
          text: '입힌 누적 데미지에 비례해 대량의 골드를 정산받으며, 제한시간 내 골렘을 완전히 격파하면 다음 난이도가 해금됩니다!'
        }
      ]);
    }
  };

    const selectedAdventDiffByIdx = {};
  window.selectAdventBannerDiff = function(ev, idx, dk) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    SFX.click();
    selectedAdventDiffByIdx[idx] = dk;
    selectedAdventIdx = idx;
    selectedAdventDiff = dk;
    renderAdventList();
  };
  window.enterAdventFromBanner = function(ev, idx, adventId) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    const dk = selectedAdventDiffByIdx[idx] || selectedAdventDiff || 'normal';
    selectedAdventIdx = idx;
    selectedAdventDiff = dk;
    startAdventRaid(adventId, dk);
  };

  window.enterAdventBossDetail = function(idx) {
    SFX.click();
    selectedAdventIdx = idx;
    adventStageView = 'detail';
    renderAdventList();
  };

  window.backToAdventBannerList = function() {
    SFX.click();
    adventStageView = 'list';
    renderAdventList();
  };

  window.selectGoldDungeonTier = function(idx) {
    SFX.click();
    selectedGoldDungeonIdx = idx;
    renderAdventList();
  };

  function renderAdventList() {
    checkDailyReset();
    if (!Array.isArray(save.adventCleared)) save.adventCleared = [];
    if (!save.goldDungeonCleared) save.goldDungeonCleared = {};

    const curAccLv = save.accountLv || 1;
    const isGoldUnlocked = curAccLv >= 5;
    const isTrUnlocked = curAccLv >= 10;
    if (selectedEventDungeonTab === 'gold' && !isGoldUnlocked) selectedEventDungeonTab = 'advent';
    if (selectedEventDungeonTab === 'transcend' && !isTrUnlocked) selectedEventDungeonTab = 'advent';

    const titleEl = document.getElementById('txtEventHubTitle');
    const subBadgeEl = document.getElementById('txtEventHubSubBadge');
    const tabsEl = document.getElementById('adventBossTabs');
    const stageEl = document.getElementById('adventBossStage');
    const dockEl = document.getElementById('adventActionDock');
    const tabAdvBtn = document.getElementById('evTabAdvent');
    const tabGoldBtn = document.getElementById('evTabGold');
    const tabTrBtn = document.getElementById('evTabTranscend');
    if (tabAdvBtn) tabAdvBtn.classList.toggle('active', selectedEventDungeonTab === 'advent');
    if (tabGoldBtn) tabGoldBtn.classList.toggle('active', selectedEventDungeonTab === 'gold');
    if (tabTrBtn) tabTrBtn.classList.toggle('active', selectedEventDungeonTab === 'transcend');

    const usedGold = save.dailyGoldDungeonCount || 0;
    const remGold = Math.max(0, 3 - usedGold);
    const goldTix = save.goldDungeonTickets || 0;
    const goldTabTitleEl = document.getElementById('txtEvTabGoldTitle');
    const goldTabCntEl = document.getElementById('txtEvTabGoldCount');
    if (goldTabTitleEl) goldTabTitleEl.textContent = isGoldUnlocked ? '💰 골드 던전' : '🔒 골드 던전';
    if (goldTabCntEl) {
      goldTabCntEl.textContent = !isGoldUnlocked
        ? 'LV.5 해금'
        : (goldTix > 0 ? `일일 ${remGold}/3 · 티켓 ${goldTix}` : `일일 ${remGold}/3회`);
    }

    const trTabTitleEl = document.getElementById('txtEvTabTranscendTitle');
    const trTabSubEl = document.getElementById('txtEvTabTranscendSub');
    if (trTabTitleEl) trTabTitleEl.textContent = isTrUnlocked ? '💀 초월 던전' : '🔒 초월 던전';
    if (trTabSubEl) trTabSubEl.textContent = isTrUnlocked ? '극악 · 초월석' : 'LV.10 해금';

    ['advent', 'gold', 'transcend'].forEach(tk => {
      const btnId = tk === 'advent' ? 'evTabAdvent' : (tk === 'gold' ? 'evTabGold' : 'evTabTranscend');
      const bEl = document.getElementById(btnId);
      if (bEl) {
        bEl.classList.toggle('active', selectedEventDungeonTab === tk);
        const locked = (tk === 'gold' && !isGoldUnlocked) || (tk === 'transcend' && !isTrUnlocked);
        bEl.style.opacity = locked ? '0.62' : '1';
      }
    });

    const showcaseBodyEl = document.getElementById('adventShowcaseBody');
    const hubBgEl = showcaseBodyEl ? showcaseBodyEl.querySelector('.temple-stage-bg') : null;
    if (hubBgEl) {
      if (selectedEventDungeonTab === 'transcend') {
        hubBgEl.style.opacity = '0.94';
        hubBgEl.style.background = `linear-gradient(180deg, rgba(12, 6, 24, 0.35) 0%, rgba(16, 8, 32, 0.12) 48%, rgba(8, 5, 16, 0.85) 100%), url('images/bg/bg_transcend_raid.webp') center 34% / cover no-repeat, url('images/bg/bg_transcend_raid.webp') center 34% / cover no-repeat, url('images/bg/bg_transcend.webp') center 34% / cover no-repeat`;
      } else {
        hubBgEl.style.opacity = '0.68';
        hubBgEl.style.background = '';
      }
    }

    if (selectedEventDungeonTab === 'gold') {
      if (titleEl) titleEl.innerHTML = `${ICO.gold} 황금 골렘의 보물고`;
      if (subBadgeEl) subBadgeEl.textContent = `일일 ${remGold}/3회 · 입장권 ${goldTix}장`;

      const tier = GOLD_DUNGEON_TIERS[selectedGoldDungeonIdx] || GOLD_DUNGEON_TIERS[0];
      const isTierUnlocked = !tier.reqPrevKey || !!save.goldDungeonCleared[tier.reqPrevKey];
      const isTierCleared = !!save.goldDungeonCleared[tier.key];

      tabsEl.style.display = 'grid';
      tabsEl.style.gridTemplateColumns = 'repeat(3, 1fr)';
      tabsEl.innerHTML = GOLD_DUNGEON_TIERS.map((gt, idx) => {
        const unlocked = !gt.reqPrevKey || !!save.goldDungeonCleared[gt.reqPrevKey];
        const cleared = !!save.goldDungeonCleared[gt.key];
        const active = idx === selectedGoldDungeonIdx;
        return `
          <button onclick="selectGoldDungeonTier(${idx})" style="
            display:flex; flex-direction:column; align-items:center; justify-content:center; padding:6px 4px; border-radius:12px; cursor:pointer;
            background:${active ? 'linear-gradient(135deg, rgba(180,83,9,0.95), rgba(120,53,15,0.95))' : 'rgba(15,23,42,0.82)'};
            border:${active ? '2px solid #fde047' : '1.5px solid #475569'};
            opacity:${unlocked ? '1' : '0.55'};
            color:#fff; text-align:center;
          ">
            <div style="font-size:0.74rem; font-weight:900; color:${active ? '#fef08a' : '#e2e8f0'};">
              ${!unlocked ? '🔒 ' : ''}${gt.label} ${cleared ? ICO.check : ''}
            </div>
          </button>
        `;
      }).join('');

      stageEl.style.justifyContent = 'center';
      stageEl.innerHTML = `
        <div style="text-align:center; margin-bottom:2px; background:rgba(9,13,24,0.82); border:1px solid #facc15; border-radius:99px; padding:3px 14px;">
          <span style="font-size:0.64rem; color:#fde047; font-weight:900;">${tier.epithet}</span>
        </div>
        <div style="font-size:1.00rem; font-weight:900; color:#fff; text-shadow:0 2px 8px #000, 0 0 16px rgba(250,204,21,0.75); margin-bottom:2px;">
          ${tier.title}
        </div>
        <div class="hero-float-box" style="margin-bottom:0; transform:scale(${tier.scale}); filter:${tier.glowFilter};">
          <img src="images/characters/golden_golem_sprite.webp"
            onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='images/characters/golden_golem_sprite.webp';}else{this.onerror=null;this.src=EMBEDDED_FALLBACK_IMGS.goldenGolem;}"
            style="height:212px; width:auto; max-width:92vw; object-fit:contain;" alt="황금 거신골렘" />
        </div>
        <div style="font-size:0.70rem; font-weight:900; color:#fde68a; background:rgba(15,23,42,0.88); border:1px solid rgba(250,204,21,0.45); padding:4px 12px; border-radius:99px; margin-top:4px;">
          MAX HP ${tier.maxHp.toLocaleString()} · 피해 경감 ${Math.round(tier.dmgReduce * 100)}% · 완파 시 다음 난이도 해금
        </div>
      `;

      const canEnterGold = remGold > 0 || goldTix > 0;
      dockEl.style.display = 'block';
      dockEl.innerHTML = `
        <div class="loot-visual-strip" style="margin-bottom:8px;">
          ${!isTierCleared ? `<div class="loot-ico-pill tier-gold"><img class="loot-item-img" src="images/icons/ico_gem.webp" alt="" /><span class="loot-qty-num">+${tier.firstClearGems}</span></div>` : ''}
          ${!isTierCleared ? `<div class="loot-ico-pill tier-gold"><img class="loot-item-img" src="images/icons/ico_gold.webp" alt="" /><span class="loot-qty-num">+${tier.firstClearGold.toLocaleString()}</span></div>` : ''}
        </div>
        ${!isTierUnlocked
          ? `<button class="c-btn" disabled style="width:100%; padding:11px; opacity:0.6;">🔒 이전 단계(${tier.reqPrevKey === 'easy' ? 'EASY' : 'NORMAL'}) 완파 후 해금됩니다</button>`
          : (canEnterGold
              ? `<button class="s-btn x5" style="width:100%; padding:11px; font-size:0.84rem;" onclick="startGoldDungeon('${tier.key}')">
                   ${ICO.gold} ${tier.label} 입장 (${goldTix > 0 ? `입장권 1장 사용 · 보유 ${goldTix}장` : `행동력 ${tier.stamCost} · 오늘 ${remGold}/3회 남음`})
                 </button>`
              : `<button class="s-btn" style="width:100%; padding:11px; font-size:0.84rem;" onclick="rechargeGoldDungeonEntry('${tier.key}')">
                   ${ICO.gem} 차원석 30개로 1회 충전 후 ${tier.label} 입장 (오늘 횟수 소진)
                 </button>`
            )
        }
      `;
      return;
    }

    if (selectedEventDungeonTab === 'transcend') {
      if (titleEl) titleEl.innerHTML = `${ICO.stone} 초월 극악 레이드`;
      if (subBadgeEl) subBadgeEl.textContent = `초월석 ${save.transcendStones || 0}개 보유`;

      const cfg = TRANSCEND_RAID_CONFIG;

      tabsEl.style.display = 'grid';
      tabsEl.style.gridTemplateColumns = '1fr';
      tabsEl.innerHTML = `
        <div style="grid-column:1 / -1; background:linear-gradient(90deg, rgba(136,19,55,0.9), rgba(76,29,149,0.9)); border:1.5px solid #f43f5e; border-radius:11px; padding:6px 10px; text-align:center; font-size:0.72rem; font-weight:900; color:#fecdd3;">
          ⚠️ 1인칭 초월 보스 레이드 · 보스 참격 패턴 &amp; 파멸 낙인 기믹 던전
        </div>
      `;

      stageEl.style.justifyContent = 'center';
      stageEl.innerHTML = `
        <div style="text-align:center; margin-bottom:2px; background:rgba(9,13,24,0.82); border:1px solid #f43f5e; border-radius:99px; padding:3px 14px;">
          <span style="font-size:0.64rem; color:#fda4af; font-weight:900;">${cfg.epithet}</span>
        </div>
        <div style="font-size:1.00rem; font-weight:900; color:#fff; text-shadow:0 2px 8px #000, 0 0 18px #f43f5e; margin-bottom:4px;">
          ${cfg.title} <span style="font-size:0.74rem; color:#fde047;">(LV.40 · 6성 초월)</span>
        </div>
        <div style="position:relative; display:flex; align-items:center; justify-content:center; width:340px; height:296px; margin-bottom:2px;">
          <div class="transcend-magic-ring" style="top:50%; width:292px; height:292px; margin-left:-146px; margin-top:-146px; border-color:rgba(244,63,94,0.92); box-shadow:0 0 42px rgba(244,63,94,0.85), inset 0 0 32px rgba(168,85,247,0.65);"></div>
          <div style="position:absolute; bottom:4px; left:50%; transform:translateX(-50%); width:276px; height:44px; border-radius:50%; background:radial-gradient(ellipse, rgba(244,63,94,0.68) 0%, rgba(168,85,247,0.32) 60%, transparent 80%); pointer-events:none;"></div>
          <div class="hero-float-box" style="margin-bottom:0; position:relative; z-index:4;">
            <span class="transcend-art-stage-wrap" style="filter:drop-shadow(0 0 22px rgba(244,63,94,0.92)) drop-shadow(0 0 38px rgba(168,85,247,0.75));">
              <img src="images/characters/lucifer_transcend.webp"
                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='images/characters/lucifer_sprite.webp';}else{this.onerror=null;this.src=EMBEDDED_FALLBACK_IMGS.luciferRaid;}"
                style="height:294px; width:auto; max-width:345px; object-fit:contain;" alt="6성 초월 루시퍼" />
            </span>
          </div>
        </div>
        <div style="font-size:0.72rem; font-weight:900; color:#fecdd3; background:rgba(15,23,42,0.86); border:1px solid rgba(244,63,94,0.55); padding:4px 12px; border-radius:99px; margin-top:4px;">
          HP ${cfg.maxHp.toLocaleString()} · ATK ${cfg.atk.toLocaleString()} · 제한시간 ${cfg.timeLimitSec}초
        </div>
      `;

      dockEl.style.display = 'block';
      dockEl.innerHTML = `
        <div class="loot-visual-strip" style="margin-bottom:8px;">
          ${!save.transcendRaidCleared ? `<div class="loot-ico-pill tier-gold"><img class="loot-item-img" src="images/icons/ico_gem.webp" alt="" /><span class="loot-qty-num">+${cfg.firstClearGems}</span></div>` : ''}
          <div class="loot-ico-pill tier-prism"><img class="loot-item-img" src="images/icons/ico_stone.webp" alt="" /><span class="loot-qty-num">1~3개 (50%)</span></div>
          <div class="loot-ico-pill tier-prism">
            <div class="loot-shard-thumb"><img src="images/characters/lucifer_transcend_illust.webp" onerror="this.src='images/characters/lucifer_sprite.webp'" alt="" /></div>
            <span class="loot-qty-num">+1~3 (${Math.round(cfg.luciferShardChance * 100)}%)</span>
          </div>
          <div class="loot-ico-pill"><img class="loot-item-img" src="images/icons/ico_gold.webp" alt="" /><span class="loot-qty-num">+6,500</span></div>
        </div>
        <button class="s-btn x5" style="width:100%; padding:11px; font-size:0.84rem;" onclick="startTranscendRaid()">
          ${ICO.flame} 초월 던전 도전 (행동력 ${cfg.stamCost})
        </button>
      `;
      return;
    }

    // Default Tab 1: Weekly Advent Dungeons (Inline Difficulty & Loot on Banner - Old Detail Page Removed)
    if (titleEl) titleEl.innerHTML = `${ICO.flame} 주간 강림 조각 던전`;
    if (subBadgeEl) subBadgeEl.textContent = '주간 로테이션 2종';

    tabsEl.style.display = 'none';
    dockEl.style.display = 'none';
    stageEl.style.justifyContent = 'flex-start';
    stageEl.innerHTML = `
      <div style="width:100%; display:flex; flex-direction:column; gap:10px; overflow-y:auto; padding:2px 2px 10px 2px;">
        <div style="background:rgba(15,23,42,0.86); border:1px solid rgba(250,204,21,0.45); border-radius:10px; padding:6px 10px; font-size:0.70rem; color:#fde68a; font-weight:900; text-align:center;">
          🔥 배너에서 난이도를 선택하면 획득 가능한 보상이 표시됩니다!
        </div>
        ${ADVENT_RAIDS.map((item, idx) => {
          const bh = HEROES.find(x => x.id === item.heroId) || HEROES[0];
          const itemOwned = !!save.owned[item.heroId];
          const reqUnlock = RARITY_BASE_STARS[bh.rarity] || item.needShards;
          const itemSh = itemOwned ? (save.owned[item.heroId].shards || 0) : (save.unownedShards[item.heroId] || 0);
          const hardDone = save.adventCleared.includes(getAdventClearKey(item.id, 'hard'));
          const normDone = save.adventCleared.includes(getAdventClearKey(item.id, 'normal'));
          const easyDone = save.adventCleared.includes(getAdventClearKey(item.id, 'easy'));
          const curDk = selectedAdventDiffByIdx[idx] || 'normal';
          const curDiff = ADVENT_DIFFS[curDk] || ADVENT_DIFFS.normal;
          const curDropPct = Math.round(curDiff.shardChance * 100);
          const curGold = Math.round(item.gold * curDiff.goldMult);
          const curFirstCleared = save.adventCleared.includes(getAdventClearKey(item.id, curDk));
          return `
            <div style="
              position:relative; width:100%; aspect-ratio:16 / 9; border-radius:16px; overflow:hidden;
              border:2px solid ${hardDone ? '#4ade80' : '#facc15'};
              box-shadow:0 8px 22px rgba(0,0,0,0.88), 0 0 16px rgba(250,204,21,0.28);
              background:#0f172a; flex-shrink:0;
            ">
              <img src="images/banners/advent_${item.heroId}.webp" style="width:100%; height:100%; object-fit:cover; display:block;" alt="${item.title}" />
              <div style="position:absolute; inset:0; background:linear-gradient(90deg, rgba(6,8,18,0.94) 0%, rgba(6,8,18,0.72) 52%, rgba(6,8,18,0.12) 100%);"></div>
              <div style="position:absolute; inset:0; padding:10px 12px; display:flex; flex-direction:column; justify-content:space-between; text-align:left;">
                <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                  <span style="background:rgba(190,24,93,0.92); border:1px solid #f9a8d4; color:#fff; font-size:0.58rem; font-weight:900; padding:2px 7px; border-radius:99px;">
                    WEEKLY ADVENT · ${bh.starsDisp}
                  </span>
                  ${hardDone ? `<span style="background:rgba(6,78,59,0.92); border:1px solid #4ade80; color:#86efac; font-size:0.56rem; font-weight:900; padding:2px 7px; border-radius:99px;">HARD 정복완료</span>` : ''}
                </div>
                <div style="max-width:68%;">
                  <div style="font-size:1.02rem; font-weight:900; color:#fde047; text-shadow:0 2px 6px #000; line-height:1.2;">${item.title}</div>
                  <div style="display:flex; align-items:center; gap:5px; margin-top:3px; flex-wrap:wrap;">
                    <span style="font-size:0.62rem; color:#e2e8f0; font-weight:800;">보유 조각:</span>
                    <img src="images/characters/${item.heroId}_sprite.webp" style="width:16px; height:16px; border-radius:4px; object-fit:cover; border:1px solid #f472b6;" alt="" />
                    <span style="font-size:0.64rem; color:#fde047; font-weight:900;">${itemOwned ? `${itemSh}개` : `${itemSh}/${reqUnlock}`}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:5px; margin-top:5px; flex-wrap:wrap;">
                    ${!curFirstCleared ? `<span style="display:inline-flex; align-items:center; gap:3px; background:rgba(15,23,42,0.88); border:1px solid #facc15; border-radius:6px; padding:1px 6px; font-size:0.60rem; font-weight:900; color:#fef08a;"><img src="images/icons/ico_gem.webp" style="width:13px; height:13px; object-fit:contain;" alt="" />+${curDiff.firstClearGems}</span>` : ''}
                    <span style="display:inline-flex; align-items:center; gap:3px; background:rgba(15,23,42,0.88); border:1px solid #f472b6; border-radius:6px; padding:1px 6px; font-size:0.60rem; font-weight:900; color:#fbcfe8;"><img src="images/characters/${item.heroId}_sprite.webp" style="width:13px; height:13px; border-radius:3px; object-fit:cover;" alt="" />조각 +1 (${curDropPct}%)</span>
                    <span style="display:inline-flex; align-items:center; gap:3px; background:rgba(15,23,42,0.88); border:1px solid #94a3b8; border-radius:6px; padding:1px 6px; font-size:0.60rem; font-weight:900; color:#e2e8f0;"><img src="images/icons/ico_gold.webp" style="width:13px; height:13px; object-fit:contain;" alt="" />+${curGold.toLocaleString()}</span>
                  </div>
                  <div style="display:flex; gap:5px; margin-top:6px;">
                    ${['easy', 'normal', 'hard'].map(dk => {
                      const isSel = curDk === dk;
                      const dDone = dk === 'easy' ? easyDone : (dk === 'normal' ? normDone : hardDone);
                      const activeBg = dk === 'easy' ? 'rgba(22,163,74,0.95)' : (dk === 'normal' ? 'rgba(2,132,199,0.95)' : 'rgba(225,29,72,0.95)');
                      const activeBd = dk === 'easy' ? '#86efac' : (dk === 'normal' ? '#7dd3fc' : '#fda4af');
                      const lbl = dk.toUpperCase();
                      return `<button type="button" onclick="selectAdventBannerDiff(event, ${idx}, '${dk}')" style="font-size:0.60rem; font-weight:900; padding:3px 8px; border-radius:7px; cursor:pointer; background:${isSel ? activeBg : 'rgba(15,23,42,0.84)'}; border:${isSel ? '2px solid #fef08a' : `1px solid ${dDone ? activeBd : '#475569'}`}; color:${isSel ? '#fff' : '#cbd5e1'}; box-shadow:${isSel ? '0 0 8px rgba(254,240,138,0.65)' : 'none'};">${lbl}${dDone ? ' ✔' : ''}</button>`;
                    }).join('')}
                  </div>
                </div>
                <div>
                  <button type="button" onclick="enterAdventFromBanner(event, ${idx}, '${item.id}')" style="display:inline-flex; align-items:center; gap:4px; background:linear-gradient(90deg,#f59e0b,#ea580c); border:1.5px solid #fef08a; color:#fff; font-size:0.70rem; font-weight:900; padding:5px 14px; border-radius:99px; box-shadow:0 3px 10px rgba(0,0,0,0.85); cursor:pointer;">
                    ${curDk.toUpperCase()} 던전 입장 ▶
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  window.selectAdventBoss = function(idx) {
    selectedAdventIdx = idx;
    renderAdventList();
  };
  window.selectAdventDiff = function(dk) {
    selectedAdventDiff = dk;
    renderAdventList();
  };

  let currentFilter = 'ALL';
  document.querySelectorAll('#rosterFilters .f-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#rosterFilters .f-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.f;
      renderRosterGrid();
    });
  });

  let rosterTargetSlot = null; // null = normal detail view mode, 0 = main, 1 = sub1, 2 = sub2

  window.togglePartyFormationMode = function(initialSlot = 0) {
    SFX.click();
    if (rosterTargetSlot !== null) {
      rosterTargetSlot = null;
      toast('파티 편성 모드를 종료했습니다.');
    } else {
      rosterTargetSlot = initialSlot;
      toast('파티 편성 모드 ON! 배치할 슬롯과 캐릭터를 선택하세요.');
    }
    renderRosterGrid();
    if (typeof onTutorialPartyModeToggled === 'function') onTutorialPartyModeToggled();
  };

  window.selectRosterTargetSlot = function(slotIdx) {
    SFX.click();
    rosterTargetSlot = slotIdx;
    renderRosterGrid();
  };

  window.onRosterTileClick = function(heroId) {
    // Default mode: ALWAYS open character detail sheet cleanly!
    if (rosterTargetSlot === null) {
      openHeroDetail(heroId);
      return;
    }

    // Party Formation Mode: assign selected owned hero into active slot
    if (!save.owned[heroId]) {
      toast('미보유 캐릭터는 편성할 수 없습니다!');
      return;
    }
    const target = rosterTargetSlot;
    const existingIdx = save.squad.indexOf(heroId);
    if (existingIdx !== -1) {
      const temp = save.squad[target];
      save.squad[target] = heroId;
      save.squad[existingIdx] = temp;
    } else {
      save.squad[target] = heroId;
    }
    const slotNames = ['메인 출격', '서브 1 서포트', '서브 2 서포트'];
    const hObj = getHeroStats(heroId);
    ensurePartyPresetsSynced();
    save.parties[save.activePartyIdx] = [...save.squad];
    SFX.upgrade();
    persist();
    renderHomeLobby();
    toast(`[${slotNames[target]}]에 [${hObj.name.split(' ').pop()}] 편성 완료!`);
    // Automatically advance to the next slot (메인 -> 서브1 -> 서브2) for effortless 3-hero setup
    if (target < 2) {
      rosterTargetSlot = target + 1;
    }
    renderRosterGrid();
  };

  function ensurePartyPresetsSynced() {
    if (!Array.isArray(save.parties) || save.parties.length < 3) {
      const baseSq = Array.isArray(save.squad) && save.squad.length === 3 ? [...save.squad] : ['goblin', 'slime', 'golem'];
      save.parties = [[...baseSq], [...baseSq], [...baseSq]];
    }
    if (typeof save.activePartyIdx !== 'number' || save.activePartyIdx < 0 || save.activePartyIdx > 2) {
      save.activePartyIdx = 0;
    }
    if (!Array.isArray(save.squad) || save.squad.length < 3) {
      save.squad = [...save.parties[save.activePartyIdx]];
    }
    save.parties[save.activePartyIdx] = [...save.squad];
  }

  window.switchActivePartyPreset = function(presetIdx, fromPreBattle = false) {
    ensurePartyPresetsSynced();
    const idx = Math.max(0, Math.min(2, Number(presetIdx) || 0));
    save.activePartyIdx = idx;
    save.squad = [...save.parties[idx]];
    persist();
    SFX.click();
    if (typeof renderHomeLobby === 'function') renderHomeLobby();
    if (document.getElementById('rosterScreen') && !document.getElementById('rosterScreen').classList.contains('hidden')) {
      renderRosterGrid();
    }
    if (fromPreBattle) {
      preBattleSwapSlot = null;
      renderPreBattlePartyModal();
    }
    toast(`파티 ${idx + 1} 프리셋으로 변경되었습니다!`);
  };

  let pendingBattleLaunchSpec = null;
  let preBattleSwapSlot = null;

  function renderPreBattlePartyModal() {
    const modal = document.getElementById('preBattlePartyModal');
    const box = document.getElementById('preBattlePartyBox');
    if (!modal || !box || !pendingBattleLaunchSpec) return;

    ensurePartyPresetsSynced();
    const build = getSquadBuild();
    const slotMeta = [
      { idx: 0, role: '리더', badge: '👑 리더', cls: 'is-leader', hero: build.main },
      { idx: 1, role: '서브 1', badge: '🔗 서브', cls: 'is-sub', hero: build.sub1 },
      { idx: 2, role: '서브 2', badge: '🔗 서브', cls: 'is-sub', hero: build.sub2 }
    ];

    const presetTabsHtml = [0, 1, 2].map(pIdx => {
      const pSquad = save.parties[pIdx] || save.squad;
      const pLeader = getHeroStats(pSquad[0]);
      return `
        <button type="button" class="party-preset-tab ${save.activePartyIdx === pIdx ? 'active' : ''}" onclick="switchActivePartyPreset(${pIdx}, true)">
          <div>파티 ${pIdx + 1}</div>
          <div style="font-size:0.56rem; opacity:0.88; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${pLeader.name.split(' ').pop()}</div>
        </button>
      `;
    }).join('');

    const slotsHtml = slotMeta.map(sm => {
      const isPicking = preBattleSwapSlot === sm.idx;
      return `
        <div class="prebattle-slot-card ${sm.cls} ${isPicking ? 'is-selected-swap' : ''}" onclick="selectPreBattleSlot(${sm.idx})">
          <span style="font-size:0.60rem; font-weight:900; color:${sm.idx === 0 ? '#fde047' : '#7dd3fc'};">${sm.badge}</span>
          <div style="width:52px; height:52px; border-radius:10px; overflow:hidden; border:1.5px solid ${isPicking ? '#f472b6' : (sm.idx === 0 ? '#fde047' : '#38bdf8')};">
            ${renderMSBoxPortraitSVG(sm.hero)}
          </div>
          <div style="font-size:0.68rem; font-weight:900; color:#fff; width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${sm.hero.name.split(' ').pop()}
          </div>
          <div style="font-size:0.56rem; color:#94a3b8; font-weight:800;">
            ${isPicking ? '변경 대상 선택중' : '터치해 변경'}
          </div>
        </div>
      `;
    }).join('');

    let pickerHtml = '';
    if (preBattleSwapSlot !== null) {
      const ownedIds = Object.keys(save.owned || {}).filter(id => !!HEROES.find(x => x.id === id));
      const targetRoleLabel = slotMeta[preBattleSwapSlot].role;
      const candTiles = ownedIds.map(hid => {
        const hStat = getHeroStats(hid);
        const curSlotIdx = save.squad.indexOf(hid);
        const isCurInSlot = curSlotIdx === preBattleSwapSlot;
        return `
          <div onclick="assignPreBattleSlotHero('${hid}')" style="
            aspect-ratio:1/1; border-radius:9px; overflow:hidden; position:relative; cursor:pointer;
            border:2px solid ${isCurInSlot ? '#fde047' : '#475569'}; background:#141824;
          ">
            ${renderMSBoxPortraitSVG(hStat, false)}
            <div style="position:absolute; bottom:0; left:0; right:0; background:rgba(0,0,0,0.82); color:#fff; font-size:0.52rem; font-weight:900; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:1px;">
              ${hStat.name.split(' ').pop()}
            </div>
          </div>
        `;
      }).join('');

      pickerHtml = `
        <div style="margin-top:6px; text-align:left; font-size:0.68rem; font-weight:900; color:#f9a8d4;">
          ✨ [${targetRoleLabel}] 칸에 배치할 보유 캐릭터를 선택하세요:
        </div>
        <div class="prebattle-picker-grid">${candTiles}</div>
      `;
    }

    box.innerHTML = `
      <div style="font-size:1.02rem; font-weight:900; color:#fde047;">⚔️ 출격 파티 확인</div>
      <div style="font-size:0.68rem; color:#bae6fd; font-weight:800; margin-top:2px;">
        ${pendingBattleLaunchSpec.label} · 전투력 HP ${build.totalHp.toLocaleString()} / ATK ${build.totalAtk.toLocaleString()}
      </div>

      <div class="party-preset-bar">${presetTabsHtml}</div>
      <div class="prebattle-slots-grid">${slotsHtml}</div>
      ${pickerHtml}

      <div class="prebattle-footer-row">
        <button type="button" class="back-btn" style="padding:10px 14px; font-size:0.78rem; background:#334155; border-color:#64748b;" onclick="cancelPreBattlePartyModal()">취소</button>
        <button type="button" class="s-btn x5" id="btnConfirmStartBattle" style="flex:1; padding:11px 14px; font-size:0.90rem;" onclick="confirmAndExecuteBattleStart()">▶ 시작</button>
      </div>
    `;
    modal.classList.remove('hidden');
    const fb = document.getElementById('btnFloatingInGameBack');
    if (fb) {
      fb.classList.add('hidden');
      fb.style.display = 'none';
    }
  }

  window.selectPreBattleSlot = function(slotIdx) {
    SFX.click();
    preBattleSwapSlot = (preBattleSwapSlot === slotIdx) ? null : slotIdx;
    renderPreBattlePartyModal();
  };

  window.assignPreBattleSlotHero = function(heroId) {
    if (preBattleSwapSlot === null || !save.owned[heroId]) return;
    ensurePartyPresetsSynced();
    const target = preBattleSwapSlot;
    const existingIdx = save.squad.indexOf(heroId);
    if (existingIdx !== -1) {
      const temp = save.squad[target];
      save.squad[target] = heroId;
      save.squad[existingIdx] = temp;
    } else {
      save.squad[target] = heroId;
    }
    save.parties[save.activePartyIdx] = [...save.squad];
    preBattleSwapSlot = null;
    persist();
    SFX.upgrade();
    if (typeof renderHomeLobby === 'function') renderHomeLobby();
    renderPreBattlePartyModal();
  };

  window.cancelPreBattlePartyModal = function() {
    SFX.click();
    pendingBattleLaunchSpec = null;
    preBattleSwapSlot = null;
    const modal = document.getElementById('preBattlePartyModal');
    if (modal) modal.classList.add('hidden');
  };

  function openPreBattlePartyPopup(label, launchFn) {
    pendingBattleLaunchSpec = { label, launchFn };
    preBattleSwapSlot = null;
    renderPreBattlePartyModal();
  }

  window.confirmAndExecuteBattleStart = function() {
    if (!pendingBattleLaunchSpec) return;
    const fn = pendingBattleLaunchSpec.launchFn;
    pendingBattleLaunchSpec = null;
    preBattleSwapSlot = null;
    const modal = document.getElementById('preBattlePartyModal');
    if (modal) modal.classList.add('hidden');
    if (typeof fn === 'function') fn();
  };

  function renderRosterGrid() {
    const build = getSquadBuild();
    const sqBox = document.getElementById('squadOverviewBox');
    const slotNames = ['메인 출격', '서브 1', '서브 2'];
    const isEditing = rosterTargetSlot !== null;

    ensurePartyPresetsSynced();
    const curPartyNum = (save.activePartyIdx || 0) + 1;
    const presetTabsRosterHtml = [0, 1, 2].map(pIdx => {
      const pSquad = save.parties[pIdx] || save.squad;
      const pLeader = getHeroStats(pSquad[0]);
      return `
        <button type="button" class="party-preset-tab ${save.activePartyIdx === pIdx ? 'active' : ''}" onclick="switchActivePartyPreset(${pIdx}, false)">
          <div>파티 ${pIdx + 1}</div>
          <div style="font-size:0.56rem; opacity:0.88; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${pLeader.name.split(' ').pop()}</div>
        </button>
      `;
    }).join('');
    sqBox.classList.toggle('is-editing-party', isEditing);
    sqBox.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.74rem; font-weight:900; gap:6px;">
        <div>
          <span style="color:#fde047; display:block;">${ICO.sword} 파티 ${curPartyNum} · 현재 출전 파티</span>
          <span style="color:#4ade80; font-size:0.66rem;">HP ${build.totalHp.toLocaleString()} · ATK ${build.totalAtk.toLocaleString()}</span>
        </div>
        <button type="button" class="c-btn ${isEditing ? 'deck' : 'subslot'} party-mode-toggle-btn" onclick="togglePartyFormationMode(0)">
          ${isEditing ? '✔ 편성 완료' : '⚔️ 파티 편성'}
        </button>
      </div>
      <div class="party-preset-bar">${presetTabsRosterHtml}</div>
      <div class="squad-slots-row">
        <div class="sq-slot-pill main ${rosterTargetSlot === 0 ? 'is-picking' : ''}" onclick="${isEditing ? 'selectRosterTargetSlot(0)' : `openHeroDetail('${build.main.id}')`}">
          ${isEditing ? `<span class="sq-slot-edit-tag">${rosterTargetSlot === 0 ? '배치중' : '선택'}</span>` : ''}
          <div style="width:32px; height:32px; border-radius:7px; overflow:hidden; flex-shrink:0;">${renderMSBoxPortraitSVG(build.main)}</div>
          <div style="overflow:hidden;">
            <div style="font-size:0.60rem; color:#fde047; font-weight:900;">${ICO.crown} 메인 출격</div>
            <div style="font-size:0.68rem; color:#fff; font-weight:900; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${build.main.name.split(' ').pop()}</div>
          </div>
        </div>
        <div class="sq-slot-pill sub ${rosterTargetSlot === 1 ? 'is-picking' : ''}" onclick="${isEditing ? 'selectRosterTargetSlot(1)' : `openHeroDetail('${build.sub1.id}')`}">
          ${isEditing ? `<span class="sq-slot-edit-tag">${rosterTargetSlot === 1 ? '배치중' : '선택'}</span>` : ''}
          <div style="width:32px; height:32px; border-radius:7px; overflow:hidden; flex-shrink:0;">${renderMSBoxPortraitSVG(build.sub1)}</div>
          <div style="overflow:hidden;">
            <div style="font-size:0.60rem; color:#38bdf8; font-weight:900;">${ICO.link} 서브 1</div>
            <div style="font-size:0.68rem; color:#fff; font-weight:900; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${build.sub1.name.split(' ').pop()}</div>
          </div>
        </div>
        <div class="sq-slot-pill sub ${rosterTargetSlot === 2 ? 'is-picking' : ''}" onclick="${isEditing ? 'selectRosterTargetSlot(2)' : `openHeroDetail('${build.sub2.id}')`}">
          ${isEditing ? `<span class="sq-slot-edit-tag">${rosterTargetSlot === 2 ? '배치중' : '선택'}</span>` : ''}
          <div style="width:32px; height:32px; border-radius:7px; overflow:hidden; flex-shrink:0;">${renderMSBoxPortraitSVG(build.sub2)}</div>
          <div style="overflow:hidden;">
            <div style="font-size:0.60rem; color:#38bdf8; font-weight:900;">${ICO.link} 서브 2</div>
            <div style="font-size:0.68rem; color:#fff; font-weight:900; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${build.sub2.name.split(' ').pop()}</div>
          </div>
        </div>
      </div>
      ${isEditing ? `
        <div class="party-step-tabs">
          <button type="button" class="party-step-tab ${rosterTargetSlot === 0 ? 'active' : ''}" onclick="selectRosterTargetSlot(0)">1. 메인 출격</button>
          <button type="button" class="party-step-tab ${rosterTargetSlot === 1 ? 'active' : ''}" onclick="selectRosterTargetSlot(1)">2. 서브 1</button>
          <button type="button" class="party-step-tab ${rosterTargetSlot === 2 ? 'active' : ''}" onclick="selectRosterTargetSlot(2)">3. 서브 2</button>
        </div>
        <div class="roster-pick-banner">
          <span>✨ [${slotNames[rosterTargetSlot]}]에 넣을 영웅을 아래에서 선택하세요!</span>
          <button type="button" class="c-btn deck" style="flex:none; padding:3px 9px; font-size:0.64rem;" onclick="togglePartyFormationMode(0)">완료</button>
        </div>
      ` : `
        <div style="margin-top:6px; font-size:0.64rem; color:#93c5fd; text-align:left;">
          💡 캐릭터를 터치하면 <b>상세·강화·각성</b>을 확인하고, 우측 상단 <b>[⚔️ 파티 편성]</b> 버튼으로 출전 덱을 구성합니다.
        </div>
      `}
    `;

    const grid = document.getElementById('rosterGrid');
    const list = currentFilter === 'ALL' ? HEROES : HEROES.filter(h => getHeroStats(h.id).rarity === currentFilter);
    grid.innerHTML = list.map(base => {
      const owned = save.owned[base.id];
      const h = getHeroStats(base.id);
      const em = ELEM_META[base.elem] || ELEM_META.fire;
      const sqIdx = save.squad.indexOf(base.id);
      const isPickCand = (isEditing && !!owned && sqIdx !== rosterTargetSlot);

      const canAwaken = !!owned && (h.stars < h.maxStars) && ((h.shards || 0) >= SHARDS_PER_STAR);
      let ribbonHTML = '';
      if (sqIdx === 0) ribbonHTML = `<div class="ms-tile-ribbon rib-main">메인중</div>`;
      else if (sqIdx > 0) ribbonHTML = `<div class="ms-tile-ribbon rib-sub">서브${sqIdx}</div>`;
      else if (h.transcended) ribbonHTML = `<div class="ms-tile-ribbon rib-main">6성초월</div>`;
      else if (owned && owned.isNew) ribbonHTML = `<div class="ms-tile-ribbon rib-new">NEW</div>`;

      return `<div class="ms-icon-tile ${em.frame} ${h.transcended ? 'is-transcended-tile' : ''} ${canAwaken ? 'has-awaken-dot' : ''} ${isPickCand ? 'pick-candidate' : ''}" style="opacity:${owned ? 1 : (isEditing ? 0.32 : 0.72)}" onclick="onRosterTileClick('${base.id}')">
        <div class="ms-tile-elem" style="background:${em.bg};">${em.icon}</div>
        ${ribbonHTML}
        ${renderMSBoxPortraitSVG(h, !owned)}
        ${owned ? `<div class="ms-tile-luck" style="width:auto; padding:0 3px; border-radius:4px;">${h.stars}/${h.maxStars}성</div>` : ''}
        <div class="ms-tile-lv ${owned && h.lv >= h.maxLv ? 'max-kiwami' : ''}">
          ${owned ? (h.lv >= h.maxLv ? `MAX ${h.lv}` : 'LV' + h.lv) : '미해금'}
        </div>
        ${canAwaken ? `<div class="ms-tile-awaken-dot" title="별 각성 가능!"></div>` : ''}
      </div>`;
    }).join('');
  }

  window.openHeroDetail = function(id) {
    if (typeof GameVoice !== 'undefined' && GameVoice.stop) GameVoice.stop();
    if (save.owned[id] && save.owned[id].isNew) {
      save.owned[id].isNew = false;
      persist();
      renderRosterGrid();
    }
    const h = getHeroStats(id);
    const owned = save.owned[id];
    const em = ELEM_META[h.elem] || ELEM_META.fire;
    const sqIdx = save.squad.indexOf(id);
    const lvCost = getHeroLevelUpCost(h.lv);
    const isMaxStar = h.stars >= h.maxStars;
    const isPromotedSr = isPromotedSrHero(h);
    const shNeed = isPromotedSr ? 1 : SHARDS_PER_STAR;
    const curAwakenMat = isPromotedSr ? (save.transcendStones || 0) : (h.shards || 0);
    const unownedSh = save.unownedShards[id] || 0;
    const unlockNeed = RARITY_BASE_STARS[h.baseRarity] || 1;
    const isTranscendableHero = (h.baseRarity === 'SSR');
    const canSrToSsrTranscend = !!owned && h.baseRarity === 'SR' && h.rarity === 'SR' && isMaxStar;
    const nextRar = getNextRarity(h.rarity, h.baseRarity);
    const stoneCost = TRANSCEND_STONE_COST || 1;
    const canTranscend = !!owned && isTranscendableHero && isMaxStar && !!nextRar && (save.transcendStones || 0) >= stoneCost;

    const hpPct = Math.min(100, (h.hp / 16000) * 100);
    const atkPct = Math.min(100, (h.atk / 1800) * 100);

    const cutinBadge = h.cutinFrames === 2
      ? `<span style="background:#be185d; color:#fff; font-size:0.60rem; padding:1px 6px; border-radius:4px; margin-left:6px;">2프레임 컷인</span>`
      : (h.cutinFrames === 1 ? `<span style="background:#b45309; color:#fef08a; font-size:0.60rem; padding:1px 6px; border-radius:4px; margin-left:6px;">전용 컷인</span>` : '');

    const hasVoice = VOICED_HERO_IDS.has(id);
    const voiceBtnHtml = hasVoice
      ? `<button id="btnHeroLobbyVoice_${id}" class="ms-voice-btn" onclick="playLobbyCharacterVoice('${id}', 'btnHeroLobbyVoice_${id}')">
          ${ICO.speaker} <span class="voice-btn-lbl">보이스 듣기</span>
         </button>`
      : '';

    const modal = document.getElementById('detailModal');
    modal.innerHTML = `
      <div class="ms-sheet-header">
        <button class="back-btn" onclick="closeModals()">◀</button>
        <div style="text-align:left; flex:1;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.66rem; color:#cbd5e1; font-weight:800;">${h.no} · [${h.rarity}] · <span style="color:#7dd3fc;">${h.theme || '신화'}</span></span>
            <span style="font-size:0.84rem; color:#fde047; letter-spacing:1px;">${owned ? h.starsVisual : h.starsDisp}</span>
          </div>
          <div style="font-size:0.96rem; font-weight:900; color:#fff; text-shadow:0 2px 3px #000;">${h.name}</div>
        </div>
      </div>

      <div class="ms-sheet-stage" style="${((h.id === 'lucifer' || h.id === 'zeus') && h.transcended) ? 'background:#090b12; height: 295px;' : `background: ${getHeroThemeBackdrop(h).stageOverlay}, url('${getHeroThemeBackdrop(h).img}') center/cover no-repeat;`}">
        ${((h.id === 'lucifer' || h.id === 'zeus') && h.transcended)
          ? `<img src="images/characters/${h.id}_transcend_illust.webp" onerror="this.style.display='none'" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center 24%; z-index:2; filter:brightness(1.03); ${h.id === 'zeus' ? 'transform: scale(1.10); transform-origin: center 30%;' : ''}" alt="" />
             <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(9,11,18,0.10) 0%, rgba(9,11,18,0.02) 55%, rgba(9,11,18,0.78) 100%); z-index:3; pointer-events:none;"></div>`
          : `<div class="temple-pedestal-disc" style="bottom:14px; width:290px; height:74px;"></div>
             <div style="z-index:5;">${renderCharacterArtSVG(h, 210, false, !owned)}</div>`
        }
        <div style="position:absolute; top:10px; right:12px; z-index:8;">${owned ? voiceBtnHtml : ''}</div>
        ${!owned ? `<div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); z-index:7; background:rgba(9,13,24,0.82); border:1.5px solid #64748b; color:#e2e8f0; font-size:0.76rem; font-weight:900; padding:5px 14px; border-radius:99px; pointer-events:none;">🔒 미해금 영웅</div>` : ''}
        <div style="position:absolute; bottom:8px; left:12px; z-index:6; display:flex; align-items:center; gap:6px; background:rgba(0,0,0,0.65); padding:3px 8px; border-radius:99px;">
          <span style="background:${em.bg}; border:1.5px solid #fff; border-radius:50%; width:22px; height:22px; display:inline-flex; align-items:center; justify-content:center; font-size:0.74rem;">${em.icon}</span>
          <span style="font-size:0.84rem; font-weight:900; color:${owned && h.lv >= h.maxLv ? '#fde047' : '#fff'};">${owned ? (h.lv >= h.maxLv ? `MAX LV.${h.lv}` : `LV ${h.lv}/${h.maxLv}`) : '미해금'}</span>
          <span style="font-size:0.74rem; font-weight:900; color:#fde047;">${owned ? h.starsVisual : h.starsDisp}</span>
        </div>
      </div>

      <div class="ms-stat-bars">
        <div class="ms-srow">
          <span class="ms-slabel" style="background:#16a34a;">HP</span>
          <div class="ms-sbar-bg">
            <div class="ms-sbar-fill" style="width:${hpPct}%; background:linear-gradient(90deg,#22c55e,#86efac);"></div>
            <span class="ms-sbar-val">${h.hp.toLocaleString()} (서포트 시 +${Math.round(h.hp * 0.35).toLocaleString()})</span>
          </div>
        </div>
        <div class="ms-srow">
          <span class="ms-slabel" style="background:#ea580c;">공격력</span>
          <div class="ms-sbar-bg">
            <div class="ms-sbar-fill" style="width:${atkPct}%; background:linear-gradient(90deg,#f97316,#fde047);"></div>
            <span class="ms-sbar-val">${h.atk.toLocaleString()} (서포트 시 +${Math.round(h.atk * 0.35).toLocaleString()})</span>
          </div>
        </div>
      </div>

      <div class="ms-ability-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.72rem; color:#fde047; font-weight:900; gap:6px;">
          <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">[${h.theme || '신화'}] ${h.cat}</span>
          <span style="white-space:nowrap; flex-shrink:0;">${owned ? (isMaxStar ? `각성 완료 · 조각 ${h.shards}개` : `각성 조각 ${h.shards}/${shNeed}개`) : `해금 조각 ${unownedSh}/${unlockNeed}개`}</span>
        </div>

        ${h.leaderName ? `
        <div class="ms-ab-box" style="border-color:#f59e0b; background:linear-gradient(160deg, #271a0c, #0d1018);">
          <div style="margin-bottom:2px;"><span class="ms-ab-tag" style="background:linear-gradient(90deg,#d97706,#b45309);">리더 고유 패시브</span><strong style="font-size:0.78rem; color:#fde047;">${h.leaderName}</strong></div>
          <div style="font-size:0.71rem; color:#fef3c7;">${h.leaderDesc}</div>
        </div>` : ''}

        <div class="ms-ab-box support-box">
          <div><span class="ms-ab-tag" style="background:${h.transcended ? '#9333ea' : '#0284c7'};">${h.transcended ? '초월 서브 스킬' : '서브 편성 스킬'}</span><strong style="font-size:0.76rem; color:#7dd3fc;">${h.subDesc}</strong></div>
        </div>

        <div class="ms-ab-box">
          <div style="margin-bottom:3px;">
            <span class="ms-ab-tag" style="background:${h.hasUlt ? '#be185d' : '#475569'};">${h.transcended ? '초월 스트라이크 샷' : '스트라이크 샷'}</span>
            <strong style="font-size:0.78rem; color:${h.hasUlt ? '#fde047' : '#94a3b8'};">${h.ult}</strong>
            ${cutinBadge}
          </div>
          ${h.hasUlt ? `
            <div style="font-size:0.72rem; color:${h.transcended ? '#fde047' : '#cbd5e1'}; font-weight:${h.transcended ? '800' : '600'}; line-height:1.45;">
              ${h.transcended ? getScaledUltSummaryText(h) : `${h.ultDesc}<div style="font-size:0.68rem; color:#38bdf8; font-weight:900; margin-top:4px; background:rgba(2,132,199,0.16); border:1px solid rgba(56,189,248,0.35); border-radius:6px; padding:3px 7px;">★ 현재 효과: ${getScaledUltSummaryText(h)}</div>`}
            </div>
          ` : `<div style="font-size:0.72rem; color:#94a3b8;">${h.ultDesc}</div>`}
        </div>

        <div style="display:flex; gap:5px; margin-top:2px;">
          ${owned && h.lv >= h.maxLv
            ? `<button class="c-btn" disabled style="color:#fde047;">★ 최대 레벨 달성 (LV.${h.maxLv})</button>`
            : `<button class="c-btn" onclick="doLevelUp('${id}')" ${!owned || save.gold < lvCost ? 'disabled' : ''}>강화 (${lvCost.toLocaleString()}G)</button>`}
          ${!owned
            ? `<button class="c-btn deck" onclick="unlockHeroWithShards('${id}', ${unlockNeed}); openHeroDetail('${id}');" ${unownedSh < unlockNeed ? 'disabled' : ''}>조각 해금 (${unownedSh}/${unlockNeed}개)</button>`
            : (!isMaxStar
                ? `<button class="c-btn awaken" onclick="doAwaken('${id}')" ${curAwakenMat < shNeed ? 'disabled' : ''}>각성 (${isPromotedSr ? `초월석 ${shNeed}개` : `${shNeed}조각`} → ${h.stars + 1}/${h.maxStars}성)</button>`
                : (canSrToSsrTranscend
                    ? `<button class="c-btn awaken" onclick="performSrToSsrTranscend('${id}')" ${(save.transcendStones || 0) < 1 ? 'disabled' : ''}>✨ 5성 초월 (초월석 1개)</button>`
                    : `<button class="c-btn awaken" disabled>${isPromotedSr ? `${h.maxStars}성 각성 완료 (5성 상한)` : `${h.maxStars}성 각성 완료`}</button>`))}
        </div>
        ${owned && isMaxStar ? `
          <div style="background:rgba(15,23,42,0.9); border:1.5px solid #f59e0b; border-radius:10px; padding:7px 9px; margin-top:3px; text-align:left;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span style="font-size:0.68rem; font-weight:900; color:#fde047;">♻ 잉여 조각 연성 (보유: ${h.shards}개)</span>
              <button class="c-btn subslot" style="flex:none; font-size:0.62rem; padding:2px 8px;" onclick="closeModals(); openSubScreen('alchemyScreen');">연성소 이동 ▶</button>
            </div>
            <div style="display:flex; gap:5px;">
              ${h.baseRarity === 'N' ? `
                <button class="c-btn deck" style="font-size:0.66rem; padding:6px 4px;" onclick="exchangeSurplusShards('${id}', 'up_R')" ${h.shards < 5 ? 'disabled' : ''}>5조각 → 2성 조각 +1</button>
              ` : (h.baseRarity === 'R' ? `
                <button class="c-btn deck" style="font-size:0.66rem; padding:6px 4px;" onclick="exchangeSurplusShards('${id}', 'up_RP')" ${h.shards < 5 ? 'disabled' : ''}>5조각 → 3성 조각 +1</button>
              ` : (h.baseRarity === 'RP' ? `
                <button class="c-btn deck" style="font-size:0.66rem; padding:6px 4px;" onclick="exchangeSurplusShards('${id}', 'up_SR')" ${h.shards < 5 ? 'disabled' : ''}>5조각 → 4성 조각 +1</button>
              ` : (h.baseRarity === 'SR' ? `
                <button class="c-btn awaken" style="font-size:0.66rem; padding:6px 4px;" onclick="exchangeSurplusShards('${id}', 'stone_sr')" ${h.shards < 5 ? 'disabled' : ''}>5조각 → 초월석 +1</button>
              ` : `
                <button class="c-btn awaken" style="font-size:0.66rem; padding:6px 4px;" onclick="exchangeSurplusShards('${id}', 'stone_ssr')" ${h.shards < 1 ? 'disabled' : ''}>1조각 → 초월석 +1</button>
              `)))}
            </div>
          </div>
        ` : ''}
        ${owned && isTranscendableHero && isMaxStar && !h.transcended ? `
          <div style="background:linear-gradient(90deg,rgba(131,24,67,0.88),rgba(49,46,129,0.92)); border:1.5px solid #f472b6; border-radius:10px; padding:7px 9px; margin-top:3px; text-align:left;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span style="font-size:0.68rem; font-weight:900; color:#fbcfe8;">🔥 6성 초월 가능 (천장 ${save.transcendPity[id] || 0}/20)</span>
              <span style="font-size:0.64rem; color:#fde047; font-weight:900;">보유 초월석: ${save.transcendStones || 0}개</span>
            </div>
            <button class="c-btn awaken" style="width:100%; font-size:0.72rem; padding:7px;" onclick="selectedTranscendHeroId='${id}'; closeModals(); openSubScreen('transcendScreen');">
              🔥 차원 초월 제단으로 이동 ▶
            </button>
          </div>
        ` : ''}
        <div style="display:flex; gap:5px; margin-top:2px;">
          <button class="c-btn deck" onclick="assignSquadSlot('${id}', 0)" ${!owned || sqIdx === 0 ? 'disabled' : ''}>
            ${sqIdx === 0 ? '메인 출격중' : '메인으로 지정'}
          </button>
          <button class="c-btn subslot" onclick="assignSquadSlot('${id}', 1)" ${!owned || sqIdx === 1 ? 'disabled' : ''}>
            ${sqIdx === 1 ? '서브1 장착중' : '서브1 등록'}
          </button>
          <button class="c-btn subslot" onclick="assignSquadSlot('${id}', 2)" ${!owned || sqIdx === 2 ? 'disabled' : ''}>
            ${sqIdx === 2 ? '서브2 장착중' : '서브2 등록'}
          </button>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
  };

  function getHeroLevelUpCost(lv) {
    return lv >= 30 ? lv * 450 : lv * 300;
  }

  window.doLevelUp = function(id) {
    const st = save.owned[id];
    if (!st) return;
    const maxLv = getHeroMaxLevel(id);
    if (st.lv >= maxLv) {
      toast(`최대 레벨(LV.${maxLv})에 도달했습니다!`);
      return;
    }
    const cost = getHeroLevelUpCost(st.lv);
    if (save.gold < cost) { toast('골드가 부족합니다!'); return; }
    save.gold -= cost;
    st.lv = Math.min(maxLv, st.lv + 1);
    persist();
    renderRosterGrid();
    renderHomeLobby();
    openHeroDetail(id);
    SFX.upgrade();
    toast(st.lv >= maxLv ? `🎉 최대 레벨 달성! MAX LV.${st.lv}` : `강화 성공! LV ${st.lv}/${maxLv}`);
  };

  function getTotalSurplusShardsByRarity(baseRarity) {
    let total = 0;
    HEROES.forEach(base => {
      if (base.rarity !== baseRarity) return;
      const st = save.owned[base.id];
      if (!st) return;
      const h = getHeroStats(base.id);
      if (h.stars >= h.maxStars && (st.shards || 0) > 0) {
        total += st.shards;
      }
    });
    return total;
  }

  function consumeSurplusShardsByRarity(baseRarity, amount) {
    let rem = amount;
    for (const base of HEROES) {
      if (rem <= 0) break;
      if (base.rarity !== baseRarity) continue;
      const st = save.owned[base.id];
      if (!st) continue;
      const h = getHeroStats(base.id);
      if (h.stars >= h.maxStars && (st.shards || 0) > 0) {
        const take = Math.min(rem, st.shards);
        st.shards -= take;
        rem -= take;
      }
    }
    return rem === 0;
  }

  window.transmutePooledShards = function(fromRarity, times = 1) {
    const costPer = (fromRarity === 'SSR') ? 1 : 5;
    const avail = getTotalSurplusShardsByRarity(fromRarity);
    const actualTimes = Math.min(times, Math.floor(avail / costPer));
    if (actualTimes <= 0) {
      toast(`연성 가능한 잉여 조각이 부족합니다! (필요: ${costPer}개)`);
      return;
    }
    consumeSurplusShardsByRarity(fromRarity, actualTimes * costPer);

    if (fromRarity === 'N' || fromRarity === 'R' || fromRarity === 'RP') {
      const targetRar = fromRarity === 'N' ? 'R' : (fromRarity === 'R' ? 'RP' : 'SR');
      const targetLabel = targetRar === 'R' ? '2성(R)' : (targetRar === 'RP' ? '3성(R+)' : '4성(SR)');
      const pool = HEROES.filter(x => x.rarity === targetRar);
      const gainedNames = [];
      for (let i = 0; i < actualTimes; i++) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        addSpecialDungeonShards(pick.id, 1);
        gainedNames.push(pick.name.split(' ').pop());
      }
      SFX.upgrade();
      persist();
      renderAlchemyScreen();
      renderRosterGrid();
      toast(`연성 완료! ${targetLabel} 조각 +${actualTimes}개 (${gainedNames.slice(0, 3).join(', ')}${gainedNames.length > 3 ? ' 외' : ''})`);
    } else {
      save.transcendStones = (save.transcendStones || 0) + actualTimes;
      SFX.transcend();
      persist();
      renderAlchemyScreen();
      renderRosterGrid();
      toast(`초월석 연성 완료! 초월석 +${actualTimes}개 획득!`);
    }
  };

  window.exchangeSurplusShards = function(id, mode) {
    const st = save.owned[id];
    if (!st) return;
    const h = getHeroStats(id);
    if (h.stars < h.maxStars) {
      toast('먼저 해당 영웅의 별 각성을 모두 완료해 주세요!');
      return;
    }
    if (mode === 'up_R') {
      if ((st.shards || 0) < 5) return;
      st.shards -= 5;
      const rPool = HEROES.filter(x => x.rarity === 'R');
      const pick = rPool[Math.floor(Math.random() * rPool.length)];
      addSpecialDungeonShards(pick.id, 1);
      SFX.upgrade();
      persist();
      openHeroDetail(id);
      toast(`연성 성공! [2성] ${pick.name} 조각 +1개 획득!`);
    } else if (mode === 'up_RP') {
      if ((st.shards || 0) < 5) return;
      st.shards -= 5;
      const rpPool = HEROES.filter(x => x.rarity === 'RP');
      const pick = rpPool[Math.floor(Math.random() * rpPool.length)];
      addSpecialDungeonShards(pick.id, 1);
      SFX.upgrade();
      persist();
      openHeroDetail(id);
      toast(`연성 성공! [3성] ${pick.name} 조각 +1개 획득!`);
    } else if (mode === 'up_SR') {
      if ((st.shards || 0) < 5) return;
      st.shards -= 5;
      const srPool = HEROES.filter(x => x.rarity === 'SR');
      const pick = srPool[Math.floor(Math.random() * srPool.length)];
      addSpecialDungeonShards(pick.id, 1);
      SFX.upgrade();
      persist();
      openHeroDetail(id);
      toast(`상위 연성 성공! [4성] ${pick.name} 조각 +1개 획득!`);
    } else if (mode === 'stone_sr') {
      if ((st.shards || 0) < 5) return;
      st.shards -= 5;
      save.transcendStones = (save.transcendStones || 0) + 1;
      SFX.transcend();
      persist();
      openHeroDetail(id);
      toast('4성 조각 5개 연성! 초월석 +1개 획득!');
    } else if (mode === 'stone_ssr') {
      if ((st.shards || 0) < 1) return;
      st.shards -= 1;
      save.transcendStones = (save.transcendStones || 0) + 1;
      SFX.transcend();
      persist();
      openHeroDetail(id);
      toast('5성 조각 1개 연성! 초월석 +1개 획득!');
    }
  };

  window.doAwaken = function(id) {
    const st = save.owned[id];
    if (!st) return;
    const h = getHeroStats(id);
    if (h.stars >= h.maxStars) {
      toast('이미 모든 별 각성을 완료했습니다!');
      return;
    }
    const useStoneAwaken = isPromotedSrHero(h);
    const need = useStoneAwaken ? 1 : SHARDS_PER_STAR;
    if (useStoneAwaken) {
      if ((save.transcendStones || 0) < need) {
        toast(`초월석이 부족합니다! (5성 각성 필요: 초월석 ${need}개)`);
        return;
      }
      save.transcendStones -= need;
    } else {
      if ((st.shards || 0) < need) {
        toast(`각성 조각이 부족합니다! (필요: ${need}개)`);
        return;
      }
      st.shards -= need;
    }
    st.awakenLv = h.stars + 1;
    persist();
    renderRosterGrid();
    renderHomeLobby();
    openHeroDetail(id);
    SFX.upgrade();
    toast(`★ 별 각성 성공! (${st.awakenLv}/${h.maxStars}성 달성)`);
  };

  let selectedTranscendHeroId = null;
  let transcendRitualBusy = false;

  window.selectTranscendHero = function(id) {
    if (transcendRitualBusy) return;
    selectedTranscendHeroId = id;
    SFX.click();
    renderTranscendScreen();
  };

  window.performTranscendRitual = async function(id) {
    if (transcendRitualBusy) return;
    const st = save.owned[id];
    if (!st) return;
    const h = getHeroStats(id);
    if (h.baseRarity !== 'SSR') { toast('초월은 5성(SSR) 등급 영웅만 가능합니다!'); return; }
    if (h.stars < h.maxStars) { toast('먼저 5성까지 모든 별 각성을 완료해 주세요!'); return; }
    const nextRar = getNextRarity(h.rarity);
    if (!nextRar) { toast('이미 최고 등급(6성 초월)입니다!'); return; }
    const stoneCost = TRANSCEND_STONE_COST;
    if ((save.transcendStones || 0) < stoneCost) {
      toast(`초월석이 부족합니다! 연성소에서 조각을 연성해 획득하세요 (필요: ${stoneCost}개)`);
      return;
    }

    transcendRitualBusy = true;
    const btn = document.getElementById('btnStartTranscendRitual');
    if (btn) btn.disabled = true;

    const appEl = document.getElementById('app');
    let fsOverlay = null;
    let stopSuspense = () => {};

    try {
      // 1. Pause normal BGM & start suspense tension audio
      if (typeof GameVoice !== 'undefined' && GameVoice.stop) GameVoice.stop();
      if (SFX.pauseBgmForRitual) SFX.pauseBgmForRitual();
      stopSuspense = SFX.startTranscendSuspenseBgm ? SFX.startTranscendSuspenseBgm() : () => {};

      // 2. Build Fullscreen Transcendence Ritual Stage
      fsOverlay = document.createElement('div');
      fsOverlay.id = 'transcendFullscreenRitual';
      fsOverlay.innerHTML = `
        <div class="tr-fs-bg-aurora"></div>
        <div class="tr-fs-energy-pillar"></div>
        <div class="tr-fs-magic-circle-outer"></div>
        <div class="tr-fs-magic-circle-inner"></div>
        <div style="position:relative; z-index:10; text-align:center;">
          <div style="display:inline-block; background:rgba(15,23,42,0.85); border:1.5px solid #f472b6; color:#fbcfe8; font-size:0.70rem; font-weight:900; padding:4px 14px; border-radius:99px; letter-spacing:1.2px;">
            DIMENSIONAL TRANSCENDENCE RITUAL
          </div>
          <div style="font-size:1.22rem; font-weight:900; color:#fde047; margin-top:6px; text-shadow:0 2px 10px #000;">
            ${h.name}
          </div>
        </div>
        <div class="tr-fs-hero-stage">
          <div id="trFsHeroWrap" class="tr-fs-hero-wrap is-charging">
            ${renderCharacterArtSVG(h, 310, false, false)}
          </div>
        </div>
        <div id="trFsBottomArea" style="position:relative; z-index:12; width:100%; max-width:390px;">
          <div id="trFsStatusBanner" style="background:rgba(9,13,24,0.88); border:1.5px solid #fde047; border-radius:99px; padding:9px 18px; font-size:0.86rem; font-weight:900; color:#fef08a; box-shadow:0 0 22px rgba(250,204,21,0.45);">
            ⏳ 차원의 경계가 흔들립니다... (초월 마력 동기화 중)
          </div>
        </div>
      `;
      if (appEl) appEl.appendChild(fsOverlay);

      triggerHaptic([40, 80, 45, 70, 55, 60, 75]);
      await sleep(1300);

      const statusBanner = document.getElementById('trFsStatusBanner');
      if (statusBanner) {
        statusBanner.style.borderColor = '#f43f5e';
        statusBanner.style.color = '#ffffff';
        statusBanner.textContent = '🔥 한계 돌파 임계점 도달! 운명의 봉인이 열립니다...';
      }
      triggerFullAppShake(false, false);
      await sleep(1300);

      // 3. Roll outcome & stop suspense track
      stopSuspense();

      if (!save.transcendPity) save.transcendPity = {};
      const curPity = save.transcendPity[id] || 0;
      const isPityGuaranteed = (curPity + 1) >= TRANSCEND_PITY_MAX;
      const success = isPityGuaranteed || (Math.random() < TRANSCEND_SUCCESS_RATE);

      save.transcendStones -= stoneCost;
      const heroWrap = document.getElementById('trFsHeroWrap');
      const bottomArea = document.getElementById('trFsBottomArea');

      if (success) {
        save.transcendPity[id] = 0;
        st.rarity = nextRar;
        st.transcended = true;
        st.awakenLv = RARITY_BASE_STARS[nextRar] || 6;
        persist();

        const awakenedHero = getHeroStats(id);
        SFX.transcend();
        SFX.victory();
        if (VOICED_HERO_IDS.has(id)) GameVoice.playUlt(id, true);
        triggerHaptic([90, 40, 140, 40, 180]);
        triggerFullAppShake(true, false);

        if (fsOverlay) {
          const whiteout = document.createElement('div');
          whiteout.className = 'tr-fs-whiteout';
          fsOverlay.appendChild(whiteout);

          const ring1 = document.createElement('div');
          ring1.className = 'tr-fs-shockwave-ring';
          fsOverlay.appendChild(ring1);
          setTimeout(() => {
            if (!fsOverlay) return;
            const ring2 = document.createElement('div');
            ring2.className = 'tr-fs-shockwave-ring';
            fsOverlay.appendChild(ring2);
          }, 180);
        }

        if (heroWrap) {
          heroWrap.className = 'tr-fs-hero-wrap is-success';
          heroWrap.innerHTML = renderCharacterArtSVG(awakenedHero, 330, false, false);
        }

        if (bottomArea) {
          bottomArea.innerHTML = `
            <div class="tr-fs-result-card win">
              <div style="font-size:0.72rem; font-weight:900; color:#fde047; letter-spacing:1px;">
                ${isPityGuaranteed ? '★ 천장 확정 돌파 ★' : '✨ 6★ TRANSCENDENCE AWAKENED ✨'}
              </div>
              <div style="font-size:1.18rem; font-weight:900; color:#ffffff; margin:4px 0;">
                🎉 6성 차원 초월 대성공! 🎉
              </div>
              <div style="font-size:0.74rem; color:#fbcfe8; font-weight:800; line-height:1.4;">
                ${awakenedHero.transcendDesc}
              </div>
            </div>
          `;
        }

        await sleep(2300);
        if (fsOverlay) fsOverlay.remove();
        if (SFX.resumeBgmAfterRitual) SFX.resumeBgmAfterRitual();
        renderRosterGrid();
        renderHomeLobby();
        renderTranscendScreen();
        toast(`🎉 [${awakenedHero.name}] 6성 차원 초월 달성! 스탯 대폭 상승 & 초월 패시브 개방!`);
      } else {
        save.transcendPity[id] = curPity + 1;
        persist();

        if (SFX.transcendFailDramatic) SFX.transcendFailDramatic();
        else SFX.invalid();
        triggerHaptic([60, 50, 90]);
        triggerFullAppShake(false, true);

        if (fsOverlay) {
          const darkcrack = document.createElement('div');
          darkcrack.className = 'tr-fs-darkcrack';
          fsOverlay.appendChild(darkcrack);
        }

        if (heroWrap) {
          heroWrap.className = 'tr-fs-hero-wrap is-fail';
        }

        if (bottomArea) {
          bottomArea.innerHTML = `
            <div class="tr-fs-result-card lose">
              <div style="font-size:0.72rem; font-weight:900; color:#f87171; letter-spacing:1px;">
                RITUAL DISRUPTED · 공명 붕괴
              </div>
              <div style="font-size:1.12rem; font-weight:900; color:#fca5a5; margin:4px 0;">
                💥 초월 의식 실패...
              </div>
              <div style="font-size:0.74rem; color:#cbd5e1; font-weight:800;">
                초월 기운 누적: <b style="color:#fde047;">${save.transcendPity[id]} / ${TRANSCEND_PITY_MAX}회</b> (20회 도달 시 100% 확정)
              </div>
            </div>
          `;
        }

        await sleep(1850);
        if (fsOverlay) fsOverlay.remove();
        if (SFX.resumeBgmAfterRitual) SFX.resumeBgmAfterRitual();
        renderTranscendScreen();
        toast(`초월 실패... (${save.transcendPity[id]}/${TRANSCEND_PITY_MAX}회 천장 누적 · 20회 시 100% 확정)`);
      }
    } finally {
      stopSuspense();
      if (fsOverlay && fsOverlay.parentNode) fsOverlay.remove();
      if (SFX.resumeBgmAfterRitual) SFX.resumeBgmAfterRitual();
      transcendRitualBusy = false;
    }
  };

  window.renderTranscendScreen = function() {
    const body = document.getElementById('transcendScreenBody');
    const hdrStone = document.getElementById('txtTranscendStoneHeader');
    const stones = save.transcendStones || 0;
    if (hdrStone) hdrStone.textContent = `초월석 ${stones}개`;
    if (!body) return;

    const ssrList = HEROES.filter(b => b.rarity === 'SSR').map(b => ({
      owned: !!save.owned[b.id],
      hero: getHeroStats(b.id)
    }));

    const ownedSsr = ssrList.filter(x => x.owned).map(x => x.hero);
    if (!selectedTranscendHeroId || !save.owned[selectedTranscendHeroId] || getHeroStats(selectedTranscendHeroId).baseRarity !== 'SSR') {
      if (ownedSsr.length > 0) {
        const cand = ownedSsr.find(x => !x.transcended && x.stars >= x.maxStars) || ownedSsr[0];
        selectedTranscendHeroId = cand.id;
      } else {
        selectedTranscendHeroId = ssrList[0].hero.id;
      }
    }

    const selHero = getHeroStats(selectedTranscendHeroId);
    const selOwned = !!save.owned[selHero.id];
    const pityCnt = (save.transcendPity && save.transcendPity[selHero.id]) || 0;
    const isGuaranteed = (pityCnt + 1) >= TRANSCEND_PITY_MAX;
    const canTry = selOwned && !selHero.transcended && (selHero.stars >= selHero.maxStars) && stones >= 1;

    const nextHp = Math.round(selHero.hp * 1.28 * (1.22 / 1.0));
    const nextAtk = Math.round(selHero.atk * 1.28 * (1.22 / 1.0));

    const rosterSelectorHtml = ssrList.map(item => {
      const h = item.hero;
      const active = h.id === selHero.id;
      const badgeTxt = !item.owned ? '미보유' : (h.transcended ? '6성완료' : (h.stars >= h.maxStars ? '초월가능' : `${h.stars}/5성`));
      const badgeBg = !item.owned ? 'rgba(15,23,42,0.85)' : (h.transcended ? '#be185d' : (h.stars >= h.maxStars ? '#16a34a' : 'rgba(0,0,0,0.78)'));
      return `
        <div onclick="selectTranscendHero('${h.id}')" style="aspect-ratio:1/1; border-radius:12px; overflow:hidden; cursor:pointer; position:relative; opacity:${item.owned ? 1 : 0.45}; border:${active ? '2.5px solid #fde047' : '1.5px solid #475569'}; box-shadow:${active ? '0 0 14px #facc15' : 'none'};">
          ${renderMSBoxPortraitSVG(h, !item.owned)}
          <div style="position:absolute; bottom:0; left:0; right:0; background:${badgeBg}; color:#fff; font-size:0.54rem; font-weight:900; text-align:center; padding:1px 0;">${badgeTxt}</div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="transcend-sanctuary-stage" id="transcendSanctuaryStage">
        <div class="transcend-magic-ring" id="transcendMagicRing"></div>
        <div style="position:relative; z-index:5; display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <span style="background:rgba(9,13,24,0.82); border:1px solid #f472b6; color:#fbcfe8; font-size:0.64rem; font-weight:900; padding:2px 9px; border-radius:99px;">
            5성(SSR) 풀각성 → 6성(USR) 초월
          </span>
          <span style="background:rgba(9,13,24,0.82); border:1px solid #fde047; color:#fde047; font-size:0.64rem; font-weight:900; padding:2px 9px; border-radius:99px;">
            성공률: ${selHero.transcended ? '달성완료' : (isGuaranteed ? '100% 천장 확정!' : '11%')}
          </span>
        </div>

        <div class="transcend-hero-pedestal" id="transcendHeroPedestal">
          ${renderCharacterArtSVG(selHero, 195, false, !selOwned)}
        </div>

        <div style="position:relative; z-index:5; background:rgba(9,13,24,0.86); border:1.5px solid rgba(250,204,21,0.55); border-radius:12px; padding:8px 10px;">
          <div style="font-size:0.92rem; font-weight:900; color:#fde047;">${selHero.name} <span style="font-size:0.74rem; color:#fff;">(${selOwned ? selHero.starsVisual : selHero.starsDisp})</span></div>
          <div id="txtTranscendRitualStatus" style="font-size:0.68rem; color:#bae6fd; font-weight:800; margin-top:2px;">
            ${selHero.transcended ? '★ 이미 6성 차원 초월을 완료한 영웅입니다!' : selHero.transcendDesc}
          </div>
          ${!selHero.transcended ? (() => {
            const kit = TRANSCEND_OVERHAUL_KIT[selHero.id];
            const realNextHp = Math.round(selHero.hp * 1.38);
            const realNextAtk = Math.round(selHero.atk * 1.38);
            return `
              <div style="display:flex; justify-content:center; gap:12px; font-size:0.68rem; color:#86efac; font-weight:900; margin-top:4px;">
                <span>HP ${selHero.hp.toLocaleString()} → ${realNextHp.toLocaleString()} (+38%)</span>
                <span>ATK ${selHero.atk.toLocaleString()} → ${realNextAtk.toLocaleString()} (+38%)</span>
              </div>
              ${kit ? `<div style="margin-top:4px; font-size:0.63rem; color:#fde047; font-weight:800;">
                ⚡ 6성 오버드라이브 진화: <b>[${kit.ultTitle}]</b> (${Math.round(kit.ultMult * 100)}% 위력 + 광역/특수효과 강화)
              </div>` : ''}
            `;
          })() : ''}
        </div>
      </div>

      <div style="background:#0f172a; border:1.5px solid #f472b6; border-radius:14px; padding:10px 12px; margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.72rem; font-weight:900; margin-bottom:5px;">
          <span style="color:#fbcfe8;">🔥 초월 천장 게이지 (20회 시 100% 확정)</span>
          <span style="color:#fde047;">${pityCnt} / ${TRANSCEND_PITY_MAX}회</span>
        </div>
        <div class="shard-bar" style="height:9px; margin-bottom:9px;">
          <div class="shard-fill" style="width:${Math.min(100, (pityCnt / TRANSCEND_PITY_MAX) * 100)}%; background:linear-gradient(90deg,#ec4899,#fde047);"></div>
        </div>

        ${!selOwned
          ? `<button class="c-btn" disabled style="width:100%; padding:11px;">🔒 미보유 영웅 (소환 또는 강림에서 획득)</button>`
          : (selHero.transcended
              ? `<button class="c-btn" disabled style="width:100%; padding:11px;">★ 6성(USR) 초월 완료</button>`
              : (selHero.stars < selHero.maxStars
                  ? `<button class="c-btn" disabled style="width:100%; padding:11px;">먼저 5성 별 각성 완료 필요 (현재 ${selHero.stars}/5성)</button>`
                  : `<button id="btnStartTranscendRitual" class="s-btn x5" style="width:100%; padding:12px; font-size:0.88rem;" onclick="performTranscendRitual('${selHero.id}')" ${!canTry ? 'disabled' : ''}>
                      ${ICO.stone} 초월석 1개 소모 → 차원 초월 의식 거행! (${isGuaranteed ? '100% 확정' : '11%'})
                    </button>`))}
        ${stones < 1 ? `<div style="margin-top:6px; font-size:0.66rem; color:#93c5fd;">💡 초월석이 부족하다면 <b style="color:#fde047; cursor:pointer; text-decoration:underline;" onclick="openSubScreen('alchemyScreen')">조각 연성소</b>에서 잉여 조각으로 연성하세요!</div>` : ''}
      </div>

      <div style="text-align:left; font-size:0.74rem; font-weight:900; color:#fde047; margin-bottom:6px;">초월 대상 5성(SSR) 영웅 선택</div>
      <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:5px;">
        ${rosterSelectorHtml}
      </div>
    `;
  };

  window.renderAlchemyScreen = function() {
    const body = document.getElementById('alchemyScreenBody');
    const hdrStone = document.getElementById('txtAlchemyStoneHeader');
    const stones = save.transcendStones || 0;
    if (hdrStone) hdrStone.textContent = `초월석 ${stones}개`;
    if (!body) return;

    const recipes = [
      { from: 'N',  cost: 5, title: '1성 잉여 조각 → 2성(R) 조각',  desc: '1성 풀각성 잉여 조각 5개 → 2성 랜덤 조각 +1개', badge: '5 : 1 연성' },
      { from: 'R',  cost: 5, title: '2성 잉여 조각 → 3성(R+) 조각', desc: '2성 풀각성 잉여 조각 5개 → 3성 랜덤 조각 +1개', badge: '5 : 1 연성' },
      { from: 'RP', cost: 5, title: '3성 잉여 조각 → 4성(SR) 조각', desc: '3성 풀각성 잉여 조각 5개 → 4성 랜덤 조각 +1개', badge: '5 : 1 연성' },
      { from: 'SR', cost: 5, title: '4성 잉여 조각 → 초월석',       desc: '4성 풀각성 잉여 조각 5개 → 초월석 +1개',       badge: '5 : 1 연성' },
      { from: 'SSR',cost: 1, title: '5성 잉여 조각 → 초월석',       desc: '5성 풀각성 잉여 조각 1개 → 초월석 +1개',       badge: '1 : 1 확정' }
    ];

    const recipeHtml = recipes.map(r => {
      const avail = Math.max(0, getTotalSurplusShardsByRarity(r.from) || 0);
      const times = avail >= r.cost ? Math.floor(avail / r.cost) : 0;
      const canCraft = times >= 1;
      return `
        <div class="alchemy-recipe-card ${canCraft ? 'can-craft' : ''}" data-craftable="${canCraft ? '1' : '0'}">
          <div style="text-align:left; flex:1;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="background:${canCraft ? '#eab308' : '#334155'}; color:${canCraft ? '#1c1917' : '#cbd5e1'}; font-size:0.58rem; font-weight:900; padding:1px 6px; border-radius:5px;">${r.badge}</span>
              <strong style="font-size:0.80rem; color:#fff;">${r.title}</strong>
            </div>
            <div style="font-size:0.65rem; color:#94a3b8; margin-top:2px;">${r.desc}</div>
            <div style="font-size:0.68rem; color:${canCraft ? '#4ade80' : '#64748b'}; font-weight:900; margin-top:2px;">
              보유 잉여 조각: ${avail}개 (연성 가능: ${times}회)
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:4px; min-width:78px;">
            <button class="c-btn deck" style="padding:6px 8px; font-size:0.68rem;" onclick="transmutePooledShards('${r.from}', 1)" ${!canCraft ? 'disabled' : ''}>1회 연성</button>
            <button class="c-btn awaken" style="padding:5px 8px; font-size:0.64rem;" onclick="transmutePooledShards('${r.from}', 99)" ${times < 2 ? 'disabled' : ''}>일괄 (${times}회)</button>
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="alchemy-hero-banner">
        <img src="images/ui/ico_alchemy.webp" style="width:68px; height:68px; border-radius:14px; border:2px solid #fde047; flex-shrink:0;" alt="" />
        <div style="text-align:left; flex:1;">
          <div style="font-size:0.92rem; font-weight:900; color:#fde047;">차원 잉여 조각 연성소</div>
          <div style="font-size:0.68rem; color:#cbd5e1; line-height:1.4; margin-top:2px;">
            풀각성(★MAX)을 마친 캐릭터의 남는 조각을 상위 등급 조각이나 <b style="color:#f472b6;">초월석</b>으로 연성하세요!
          </div>
        </div>
      </div>
      ${recipeHtml}
      <div style="margin-top:10px; background:rgba(15,23,42,0.88); border:1.5px solid #f472b6; border-radius:14px; padding:10px 12px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <div style="text-align:left;">
          <div style="font-size:0.78rem; font-weight:900; color:#fbcfe8;">🔥 연성한 초월석으로 6성 초월 도전</div>
          <div style="font-size:0.64rem; color:#94a3b8;">보유 초월석: <b style="color:#fde047;">${stones}개</b> · 캐릭터 보관함 [🔥 초월]에서도 입장 가능</div>
        </div>
        <button class="c-btn awaken" style="flex:none; padding:8px 12px; font-size:0.74rem;" onclick="openSubScreen('transcendScreen')">초월 제단 ▶</button>
      </div>
    `;
  };

  window.claimCollectionMilestone = function(msId) {
    const ms = COLLECTION_MILESTONES.find(x => x.id === msId);
    if (!ms) return;
    if (!save.claimedMilestones) save.claimedMilestones = {};
    if (save.claimedMilestones[msId]) return;
    const stats = getCollectionResonanceStats();
    if (stats.ownedCount < ms.needOwned) return;
    save.claimedMilestones[msId] = true;
    save.gems += ms.gems;
    SFX.victory();
    persist();
    renderCollectionScreen();
    toast(`🎉 컬렉션 달성 보상! 차원석 +${ms.gems}개 획득!`);
  };

  window.renderCollectionScreen = function() {
    const body = document.getElementById('collectionScreenBody');
    const hdr = document.getElementById('txtCollectionHeaderCnt');
    const stats = getCollectionResonanceStats();
    if (hdr) hdr.textContent = `${stats.ownedCount}/${stats.totalCount}`;
    if (!body) return;
    if (!save.claimedMilestones) save.claimedMilestones = {};

    const hpPctStr = (stats.hpBonusPct * 100).toFixed(1);
    const atkPctStr = (stats.atkBonusPct * 100).toFixed(1);
    const cmbPctStr = (stats.comboBonusPct * 100).toFixed(1);

    const msHtml = COLLECTION_MILESTONES.map(ms => {
      const claimed = !!save.claimedMilestones[ms.id];
      const ready = !claimed && stats.ownedCount >= ms.needOwned;
      return `
        <div class="milestone-card ${ready ? 'ready' : ''} ${claimed ? 'claimed' : ''}">
          <div style="text-align:left;">
            <div style="font-size:0.74rem; font-weight:900; color:${ready ? '#fde047' : '#fff'};">${ms.title}</div>
            <div style="font-size:0.65rem; color:#38bdf8; font-weight:800;">보상: ${ICO.gem} 차원석 +${ms.gems}개 (${Math.min(stats.ownedCount, ms.needOwned)}/${ms.needOwned})</div>
          </div>
          <div>
            ${claimed
              ? `<button class="c-btn" disabled style="padding:6px 10px;">${ICO.check} 수령완료</button>`
              : (ready
                  ? `<button class="c-btn deck" style="padding:7px 12px;" onclick="claimCollectionMilestone('${ms.id}')">차원석 받기</button>`
                  : `<button class="c-btn" disabled style="padding:6px 10px;">미달성</button>`)}
          </div>
        </div>
      `;
    }).join('');

    const tiers = [
      { key: 'SSR', label: '★ 5성 차원 영웅 (SSR / 6성 초월)', color: '#f472b6' },
      { key: 'SR',  label: '★ 4성 상급 영웅 (SR)', color: '#fde047' },
      { key: 'RP',  label: '★ 3성 정예 환수 (R+)', color: '#38bdf8' },
      { key: 'R',   label: '★ 2성 정예 몬스터 (R)', color: '#4ade80' },
      { key: 'N',   label: '★ 1성 하급 몬스터 (N)', color: '#94a3b8' }
    ];

    const codexHtml = tiers.map(t => {
      const list = HEROES.filter(b => b.rarity === t.key);
      const ownedInTier = list.filter(b => !!save.owned[b.id]).length;
      const cards = list.map(b => {
        const owned = !!save.owned[b.id];
        const h = getHeroStats(b.id);
        const em = ELEM_META[b.elem] || ELEM_META.fire;
        const statusLbl = !owned ? '미보유' : (h.transcended ? '6성초월' : (h.stars >= h.maxStars ? '풀각성' : '보유중'));
        return `
          <div class="ms-icon-tile ${em.frame}" style="opacity:${owned ? 1 : 0.45};" onclick="openHeroDetail('${b.id}')">
            <div class="ms-tile-elem" style="background:${em.bg};">${em.icon}</div>
            ${h.transcended ? `<div class="ms-tile-ribbon rib-main">6성초월</div>` : (owned && h.stars >= h.maxStars ? `<div class="ms-tile-ribbon rib-sub">MAX</div>` : '')}
            ${renderMSBoxPortraitSVG(h, !owned)}
            <div class="ms-tile-lv">${statusLbl}</div>
          </div>
        `;
      }).join('');
      return `
        <div class="codex-tier-section">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.74rem; font-weight:900;">
            <span style="color:${t.color};">${t.label}</span>
            <span style="color:#cbd5e1;">${ownedInTier} / ${list.length}</span>
          </div>
          <div class="codex-grid">${cards}</div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="collection-banner-card">
        <img src="images/ui/ico_collection.webp" style="width:68px; height:68px; border-radius:14px; border:2px solid #38bdf8; flex-shrink:0;" alt="" />
        <div style="text-align:left; flex:1;">
          <div style="font-size:0.92rem; font-weight:900; color:#7dd3fc;">도감 공명 영구 스탯 보너스</div>
          <div style="font-size:0.68rem; color:#e2e8f0; margin-top:2px;">수집: <b>${stats.ownedCount}/${stats.totalCount}종</b> · 풀각성: <b>${stats.fullAwakenedCount}종</b> · 6성초월: <b>${stats.transcendedCount}종</b></div>
          <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:5px;">
            <span style="background:rgba(22,163,74,0.28); border:1px solid #4ade80; color:#86efac; font-size:0.64rem; font-weight:900; padding:2px 7px; border-radius:6px;">팀 HP +${hpPctStr}%</span>
            <span style="background:rgba(234,88,12,0.28); border:1px solid #fb923c; color:#fed7aa; font-size:0.64rem; font-weight:900; padding:2px 7px; border-radius:6px;">팀 ATK +${atkPctStr}%</span>
            <span style="background:rgba(147,51,234,0.28); border:1px solid #c084fc; color:#f3e8ff; font-size:0.64rem; font-weight:900; padding:2px 7px; border-radius:6px;">콤보 배율 +${cmbPctStr}%</span>
          </div>
        </div>
      </div>

      <div class="codex-tier-section" style="margin-top:0; margin-bottom:10px; border-color:#38bdf8;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.78rem; font-weight:900; margin-bottom:7px;">
          <span style="color:#7dd3fc;">🎬 차원 기록관 · 메인 스토리 다시보기</span>
          <span style="font-size:0.64rem; color:#94a3b8;">해금된 에피소드 재생</span>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
          ${[
            { id: 'prologue',  label: '프롤로그 · 차원 균열', unlock: true },
            { id: 'ch0_intro', label: '1장 시작 · 잊혀진 숲', unlock: true },
            { id: 'ch0_clear', label: '1장 클리어 · 슬라임의 착각', unlock: (save.maxClearedStage || 0) >= 10 || !!(save.storySeen && save.storySeen.ch0_clear) },
            { id: 'ch1_intro', label: '2장 시작 · 고대 미궁', unlock: (save.maxClearedStage || 0) >= 10 || !!(save.storySeen && save.storySeen.ch1_intro) },
            { id: 'ch1_clear', label: '2장 클리어 · 날개 신발 탈출', unlock: (save.maxClearedStage || 0) >= 20 || !!(save.storySeen && save.storySeen.ch1_clear) },
            { id: 'ch2_intro', label: '3장 시작 · 지옥의 댕댕이', unlock: (save.maxClearedStage || 0) >= 20 || !!(save.storySeen && save.storySeen.ch2_intro) },
            { id: 'ch2_clear', label: '3장 클리어 · 빙결 마안 파훼', unlock: (save.maxClearedStage || 0) >= 30 || !!(save.storySeen && save.storySeen.ch2_clear) },
            { id: 'ch3_intro', label: '4장 시작 · 상성 찌르기', unlock: (save.maxClearedStage || 0) >= 30 || !!(save.storySeen && save.storySeen.ch3_intro) },
            { id: 'ch3_clear', label: '4장 클리어 · 물속성 전직?!', unlock: (save.maxClearedStage || 0) >= 40 || !!(save.storySeen && save.storySeen.ch3_clear) },
            { id: 'ch4_intro', label: '5장 시작 · 제우스 대사 컷', unlock: (save.maxClearedStage || 0) >= 40 || !!(save.storySeen && save.storySeen.ch4_intro) },
            { id: 'ch4_clear', label: '5장 클리어 · 차원 완전 봉인', unlock: (save.maxClearedStage || 0) >= 50 || !!(save.storySeen && save.storySeen.ch4_clear) }
          ].map(ep => ep.unlock
            ? `<button type="button" class="c-btn subslot" style="padding:7px 6px; font-size:0.66rem; text-align:left; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" onclick="playStoryById('${ep.id}', true)">▶ ${ep.label}</button>`
            : `<button type="button" class="c-btn" disabled style="padding:7px 6px; font-size:0.66rem; text-align:left; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">🔒 ${ep.label}</button>`
          ).join('')}
        </div>
      </div>

      <div style="font-size:0.80rem; font-weight:900; color:#f472b6; text-align:left; margin:8px 0 6px 0;">
        📖 차원 오리지널 인연 스토리 (${stats.loreCompleted}/${stats.loreTotal} 완성)
      </div>
      ${LORE_COLLECTIONS.map(lc => {
        const ownedCnt = lc.members.filter(mid => !!save.owned[mid]).length;
        const isDone = ownedCnt === lc.members.length;
        const claimed = !!(save.claimedMilestones && save.claimedMilestones[lc.id]);
        const thumbs = lc.members.map(mid => {
          const mOwned = !!save.owned[mid];
          const mh = getHeroStats(mid);
          return `
            <div class="lore-member-chip" onclick="openHeroDetail('${mid}')">
              <div class="lore-member-thumb ${mOwned ? (mh.transcended ? 'tr' : 'owned') : ''}" style="opacity:${mOwned ? 1 : 0.42};">
                ${renderMSBoxPortraitSVG(mh, !mOwned)}
              </div>
              <span style="font-size:0.56rem; font-weight:800; color:${mOwned ? '#e2e8f0' : '#64748b'}; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:54px;">
                ${mh.name.split(' ').pop()}
              </span>
            </div>
          `;
        }).join('');
        return `
          <div class="lore-group-card ${isDone ? 'is-complete' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
              <div>
                <div style="font-size:0.80rem; font-weight:900; color:${isDone ? '#fde047' : '#fff'};">
                  ${isDone ? '✨ ' : ''}${lc.title} <span style="font-size:0.66rem; color:#38bdf8;">(${ownedCnt}/${lc.members.length})</span>
                </div>
                <div style="font-size:0.64rem; color:#cbd5e1; line-height:1.38; margin-top:2px;">${lc.story}</div>
              </div>
              <div style="flex-shrink:0;">
                ${claimed
                  ? `<span style="font-size:0.62rem; font-weight:900; color:#4ade80;">${ICO.check} 수령완료</span>`
                  : (isDone
                      ? `<button class="c-btn deck" style="padding:5px 10px; font-size:0.66rem;" onclick="claimLoreCollectionReward('${lc.id}')">${ICO.gem}+${lc.rewardGems}</button>`
                      : `<span style="font-size:0.62rem; font-weight:800; color:#94a3b8;">보상 ${ICO.gem}${lc.rewardGems}</span>`)}
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:6px; margin-top:4px;">
              <div class="lore-member-row">${thumbs}</div>
              <span style="font-size:0.64rem; font-weight:900; color:${isDone ? '#4ade80' : '#64748b'}; background:rgba(15,23,42,0.85); border:1px solid ${isDone ? '#4ade80' : '#334155'}; padding:2px 8px; border-radius:99px;">
                ${isDone ? '✔ 활성: ' : '완성 효과: '}${lc.bonusLabel}
              </span>
            </div>
          </div>
        `;
      }).join('')}

      <div style="font-size:0.78rem; font-weight:900; color:#fde047; text-align:left; margin:10px 0 6px 0;">💎 컬렉션 누적 수집 차원석 보상</div>
      ${msHtml}
      ${codexHtml}
    `;
  };

  window.assignSquadSlot = function(id, targetSlot) {
    if (!save.owned[id]) return;
    const existingIdx = save.squad.indexOf(id);
    if (existingIdx !== -1) {
      const temp = save.squad[targetSlot];
      save.squad[targetSlot] = id;
      save.squad[existingIdx] = temp;
    } else {
      save.squad[targetSlot] = id;
    }
    ensurePartyPresetsSynced();
    save.parties[save.activePartyIdx] = [...save.squad];
    persist();
    renderRosterGrid();
    renderHomeLobby();
    openHeroDetail(id);
    const slotNames = ['메인 출격', '서브 1 서포트', '서브 2 서포트'];
    toast(`[${slotNames[targetSlot]}] 슬롯에 편성되었습니다!`);
  };

  let currentGachaTheme = 'olympus';

  const GACHA_THEMES = {
    olympus: {
      key: 'olympus',
      name: '올림푸스 신전 소환',
      badge: 'PICK UP · 올림푸스 주신',
      bannerImg: 'images/banners/banner_olympus.webp',
      title: '올림푸스 주신 격돌 소환',
      desc: '5성 SSR 제우스·아테나·하데스·포세이돈 & 4성 올림푸스 영웅 확률 UP!',
      ssrPickupIds: ['zeus', 'athena', 'hades', 'poseidon'],
      ssrPickupShare: 0.80,
      srPickupIds: ['apollo', 'artemis', 'hermes', 'hephaestus', 'heracles', 'medusa'],
      srPickupShare: 0.90
    },
    archangel: {
      key: 'archangel',
      name: '천상의 대천사 & 타락천사',
      badge: 'PICK UP · 대천사 강림',
      bannerImg: 'images/banners/banner_archangel.webp?v=216',
      title: '천계와 심연의 대천사 소환',
      desc: '5성 SSR 루시퍼·미카엘·우리엘(각 1%) & 4성 대천사 라파엘(4%) 확률 UP!',
      ssrPickupIds: ['lucifer', 'michael', 'uriel'],
      ssrPickupShare: 0.60,
      srPickupIds: ['raphael'],
      srPickupShare: 0.40
    }
  };

  function getThemeCharacterRates(themeKey) {
    const th = GACHA_THEMES[themeKey] || GACHA_THEMES.olympus;
    const baseTierRates = { SSR: 5.0, SR: 10.0, RP: 20.0, R: 30.0, N: 35.0 };
    const rows = [];

    ['SSR', 'SR', 'RP', 'R', 'N'].forEach(rar => {
      const pool = HEROES.filter(h => h.rarity === rar);
      const tierPct = baseTierRates[rar];
      if (rar === 'SSR') {
        const pIds = th.ssrPickupIds;
        const pickups = pool.filter(h => pIds.includes(h.id));
        const others = pool.filter(h => !pIds.includes(h.id));
        const pTotal = tierPct * th.ssrPickupShare;
        const oTotal = tierPct - pTotal;
        pickups.forEach(h => rows.push({ h, rate: +(pTotal / Math.max(1, pickups.length)).toFixed(3), isPickup: true }));
        others.forEach(h => rows.push({ h, rate: +(oTotal / Math.max(1, others.length)).toFixed(3), isPickup: false }));
      } else if (rar === 'SR') {
        const pIds = th.srPickupIds;
        const pickups = pool.filter(h => pIds.includes(h.id));
        const others = pool.filter(h => !pIds.includes(h.id));
        const pTotal = tierPct * th.srPickupShare;
        const oTotal = tierPct - pTotal;
        pickups.forEach(h => rows.push({ h, rate: +(pTotal / Math.max(1, pickups.length)).toFixed(3), isPickup: true }));
        others.forEach(h => rows.push({ h, rate: +(oTotal / Math.max(1, others.length)).toFixed(3), isPickup: false }));
      } else {
        pool.forEach(h => rows.push({ h, rate: +(tierPct / Math.max(1, pool.length)).toFixed(3), isPickup: false }));
      }
    });
    return rows;
  }

  window.selectGachaTheme = function(themeKey) {
    currentGachaTheme = GACHA_THEMES[themeKey] ? themeKey : 'olympus';
    SFX.click();
    renderGachaThemeUI();
  };

  function renderGachaThemeUI() {
    const th = GACHA_THEMES[currentGachaTheme] || GACHA_THEMES.olympus;
    const tOly = document.getElementById('tabGachaOlympus');
    const tArc = document.getElementById('tabGachaArchangel');
    if (tOly) tOly.classList.toggle('active', th.key === 'olympus');
    if (tArc) tArc.classList.toggle('active', th.key === 'archangel');

    const imgEl = document.getElementById('imgGachaThemeBanner');
    const badgeEl = document.getElementById('txtGachaThemeBadge');
    const titleEl = document.getElementById('txtGachaThemeTitle');
    const descEl = document.getElementById('txtGachaThemeDesc');
    const sumEl = document.getElementById('gachaThemeRateSummary');
    if (imgEl) imgEl.src = th.bannerImg;
    if (badgeEl) badgeEl.textContent = th.badge;
    if (titleEl) titleEl.textContent = th.title;
    if (descEl) descEl.textContent = th.desc;

    if (sumEl) {
      const rates = getThemeCharacterRates(th.key);
      const ssrPick = rates.filter(r => r.h.rarity === 'SSR' && r.isPickup);
      const ssrOff = rates.filter(r => r.h.rarity === 'SSR' && !r.isPickup);
      const srPick = rates.filter(r => r.h.rarity === 'SR' && r.isPickup);
      sumEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <span style="color:#fde047;">확률: <b style="color:#f472b6;">5성 5%</b> · <b style="color:#facc15;">4성 10%</b> · <b style="color:#38bdf8;">3성 20%</b> · 2성 30% · 1성 35%</span>
        </div>
        <div style="font-size:0.65rem; color:#93c5fd;">
          · 5성 픽업 (${ssrPick.map(x => x.h.name.split(' ').pop()).join('·')}): <b style="color:#fef08a;">각 ${ssrPick[0]?.rate.toFixed(2)}%</b> (비픽업 5성 각 ${ssrOff[0]?.rate.toFixed(2)}%)
        </div>
        <div style="font-size:0.65rem; color:#fbcfe8;">
          · 4성 픽업 (${srPick.map(x => x.h.name.split(' ').pop()).join('·')}): <b style="color:#fef08a;">각 ${srPick[0]?.rate.toFixed(2)}%</b>
        </div>
      `;
    }
  }

  window.openGachaRatesModal = function() {
    SFX.click();
    const th = GACHA_THEMES[currentGachaTheme] || GACHA_THEMES.olympus;
    const rates = getThemeCharacterRates(th.key);
    document.getElementById('gachaRatesModalTitle').textContent = `📊 [${th.name}] 상세 확률표`;
    const listEl = document.getElementById('gachaRatesList');
    listEl.innerHTML = rates.map(item => {
      const { h, rate, isPickup } = item;
      const rarCol = h.rarity === 'SSR' ? '#f472b6' : (h.rarity === 'SR' ? '#fde047' : (h.rarity === 'R' ? '#38bdf8' : '#94a3b8'));
      return `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 8px; margin-bottom:5px; background:${isPickup ? 'rgba(250,204,21,0.10)' : '#0b0e17'}; border:1px solid ${isPickup ? '#eab308' : '#1e293b'}; border-radius:9px;">
          <div style="display:flex; align-items:center; gap:7px; overflow:hidden;">
            <div style="width:28px; height:28px; border-radius:6px; overflow:hidden; flex-shrink:0;">${renderMSBoxPortraitSVG(h)}</div>
            <div style="overflow:hidden;">
              <div style="font-size:0.74rem; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                <span style="color:${rarCol};">[${h.starsDisp}]</span> ${h.name}
                ${isPickup ? `<span style="background:#dc2626; color:#fff; font-size:0.54rem; padding:1px 5px; border-radius:4px; margin-left:4px;">PICK UP</span>` : ''}
              </div>
              <div style="font-size:0.60rem; color:#94a3b8;">${h.cat}</div>
            </div>
          </div>
          <div style="font-size:0.78rem; font-weight:900; color:${isPickup ? '#fde047' : '#cbd5e1'}; white-space:nowrap;">${rate.toFixed(2)}%</div>
        </div>
      `;
    }).join('');
    document.getElementById('gachaRatesModal').classList.remove('hidden');
  };

  function rollHero() {
    const rates = getThemeCharacterRates(currentGachaTheme);
    const totalWeight = rates.reduce((acc, item) => acc + item.rate, 0);
    let roll = Math.random() * totalWeight;
    for (const item of rates) {
      roll -= item.rate;
      if (roll <= 0) return item.h;
    }
    return rates[rates.length - 1].h;
  }

  let gachaSkipRequested = false;
  let resolveOrbTouchWait = null;
  document.getElementById('btnSkipGacha').addEventListener('click', (e) => {
    e.stopPropagation();
    gachaSkipRequested = true;
    if (resolveOrbTouchWait) {
      const fn = resolveOrbTouchWait;
      resolveOrbTouchWait = null;
      fn('skip');
    }
  });

  function waitForOrbTouch() {
    return new Promise((resolve) => {
      if (gachaSkipRequested) return resolve('skip');
      const touchZone = document.getElementById('altarOrbTouchZone');
      const animOv = document.getElementById('gachaAnimOverlay');
      if (touchZone) touchZone.classList.add('is-waiting');

      const onTap = (ev) => {
        if (ev && ev.target && ev.target.id === 'btnSkipGacha') return;
        cleanup();
        resolve('tap');
      };
      const cleanup = () => {
        resolveOrbTouchWait = null;
        if (touchZone) {
          touchZone.classList.remove('is-waiting');
          touchZone.removeEventListener('pointerup', onTap);
          touchZone.removeEventListener('click', onTap);
        }
        if (animOv) {
          animOv.removeEventListener('pointerup', onTap);
          animOv.removeEventListener('click', onTap);
        }
      };
      resolveOrbTouchWait = (reason) => {
        cleanup();
        resolve(reason);
      };
      if (touchZone) {
        touchZone.addEventListener('pointerup', onTap);
        touchZone.addEventListener('click', onTap);
      }
      if (animOv) {
        animOv.addEventListener('pointerup', onTap);
        animOv.addEventListener('click', onTap);
      }
    });
  }

  async function waitGachaStep(ms) {
    const step = 40;
    let elapsed = 0;
    while (elapsed < ms) {
      if (gachaSkipRequested) return;
      await sleep(step);
      elapsed += step;
    }
  }

  async function summonHeroes(cnt, gemCost) {
    const curTickets = save.summonTickets || 0;
    if (curTickets >= cnt) {
      save.summonTickets -= cnt;
      toast(`소환권 ${cnt}장 사용! (남은 소환권: ${save.summonTickets}장)`);
    } else {
      if (save.gems < gemCost) {
        toast(`차원석(${gemCost}개) 또는 소환권(${cnt}장)이 부족합니다!`);
        return;
      }
      save.gems -= gemCost;
    }
    gachaSkipRequested = false;
    save.dailyGachaCount = (save.dailyGachaCount || 0) + cnt;
    save.tutGachaCompleted = true;
    if ((save.mainTutSavedStep || 0) < 3) {
      save.mainTutSavedStep = 3;
    }

    const pulled = [];
    let bestTier = 'N';
    for (let i = 0; i < cnt; i++) {
      const h = rollHero();
      if (h.rarity === 'SSR') bestTier = 'SSR';
      else if (h.rarity === 'SR' && bestTier !== 'SSR') bestTier = 'SR';

      const isNew = !save.owned[h.id];
      const maxSt = RARITY_BASE_STARS[h.rarity] || 1;
      if (isNew) {
        const carryShards = save.unownedShards[h.id] || 0;
        delete save.unownedShards[h.id];
        save.owned[h.id] = { lv: 1, awakenLv: 0, shards: carryShards, isNew: true };
        pulled.push({ h, statusText: `신규 획득! (${formatStarBar(0, maxSt)})`, isNew: true });
      } else {
        save.owned[h.id].shards = (save.owned[h.id].shards || 0) + 1;
        save.gold += 200;
        pulled.push({ h, statusText: `중복! 각성 조각 +1개 (보유 ${save.owned[h.id].shards}개)`, isNew: false });
      }
      if (!Array.isArray(save.gachaHistory)) save.gachaHistory = [];
      save.gachaHistory.unshift({
        heroId: h.id,
        rarity: h.rarity,
        isNew,
        ts: Date.now()
      });
      if (save.gachaHistory.length > 100) {
        save.gachaHistory.length = 100;
      }
    }
    persist();

    const animOv = document.getElementById('gachaAnimOverlay');
    const core = document.getElementById('altarEnergyCore');
    const hdr = document.getElementById('gachaBannerHeader');
    const rarBan = document.getElementById('gachaRarityBanner');
    const subMsg = document.getElementById('gachaSubMsg');
    const ring = document.getElementById('gachaLightningRing');

    // Pause tutorial spotlight overlay while gacha animation & card reveal stage are active
    if (typeof tutActive !== 'undefined' && tutActive) {
      const tutLayer = document.getElementById('tutorialGuideLayer');
      if (tutLayer) tutLayer.classList.add('hidden');
    }

    // Switch from lobby BGM to high-tension mystic altar gacha BGM!
    try { SFX.setBgm('gacha'); } catch (_) {}

    animOv.classList.remove('stage-zoom');
    core.className = 'altar-energy-core core-normal';
    hdr.textContent = 'RIFT ALTAR';
    rarBan.classList.add('hidden');
    ring.classList.add('hidden');
    subMsg.classList.add('is-prompt-pulse');
    subMsg.textContent = '✨ 수정구를 클릭하세요! ✨';
    animOv.classList.remove('hidden');

    // Wait for player to tap the glowing crystal orb!
    const tapOutcome = await waitForOrbTouch();
    subMsg.classList.remove('is-prompt-pulse');

    if (tapOutcome === 'tap' && !gachaSkipRequested) {
      // Tactile touch hit-stop, shockwave, haptic & rising heartbeat sound!
      SFX.gachaOrbTap();
      triggerHaptic([45, 35, 70]);
      triggerGachaShockwave(animOv);
      animOv.classList.add('stage-zoom');
      hdr.textContent = '두근... 두근...!!';
      subMsg.textContent = '수정구 내부의 마력이 격렬하게 공명합니다...!';
      await waitGachaStep(880);
    }

    if (!gachaSkipRequested) {
      if (bestTier === 'SSR') {
        // Stage 1: First looks like SR Golden Awakening!
        triggerGachaFlash(animOv);
        triggerGachaShockwave(animOv);
        animOv.classList.add('stage-zoom');
        core.className = 'altar-energy-core core-sr';
        hdr.textContent = 'SR 등급 각성...?!';
        ring.classList.remove('hidden');
        rarBan.textContent = 'SR 등급 수정구 공명!!';
        rarBan.style.background = 'linear-gradient(90deg, #d97706, #facc15)';
        rarBan.style.color = '#1c1917';
        rarBan.classList.remove('hidden');
        subMsg.textContent = '수정구가 황금빛으로 폭발합니다... 잠깐, 이 기운은?!';
        SFX.gachaSrOrb();
        triggerHaptic([40, 30, 60]);
        await waitGachaStep(1100);

        if (!gachaSkipRequested) {
          // Stage 2: Fake-Out Crack -> Spectacular Rainbow SSR Promotion Explosion!
          triggerGachaFlash(animOv);
          triggerGachaShockwave(animOv);
          setTimeout(() => { if (!gachaSkipRequested) triggerGachaShockwave(animOv); }, 220);
          spawnSsrSpectacularEffects(animOv);
          core.className = 'altar-energy-core core-ssr';
          hdr.textContent = '승격 돌파!! SSR 강림!!';
          rarBan.textContent = '★ SSR 차원 등급 승격 확정 ★';
          rarBan.style.background = 'linear-gradient(90deg, #ec4899, #eab308, #38bdf8, #a855f7)';
          rarBan.style.color = '#fff';
          rarBan.style.boxShadow = '0 0 28px rgba(244,114,182,0.95), 0 0 48px rgba(250,204,21,0.85)';
          rarBan.classList.remove('hidden');
          subMsg.textContent = '황금 봉인을 깨고 무지갯빛 SSR 영웅이 강림합니다!!';
          SFX.gachaSsrFakeout();
          triggerHaptic([70, 25, 100, 25, 150]);
          await waitGachaStep(1550);
        }
      } else if (bestTier === 'SR') {
        triggerGachaFlash(animOv);
        triggerGachaShockwave(animOv);
        animOv.classList.add('stage-zoom');
        core.className = 'altar-energy-core core-sr';
        hdr.textContent = 'SR 등급 확정!!';
        ring.classList.remove('hidden');
        rarBan.textContent = '★ SR 등급 확정 연출 ★';
        rarBan.style.background = 'linear-gradient(90deg, #d97706, #facc15)';
        rarBan.style.color = '#1c1917';
        rarBan.classList.remove('hidden');
        subMsg.textContent = '수정구에서 황금빛 SR 영웅이 강림합니다!!';
        SFX.gachaSrOrb();
        triggerHaptic([45, 30, 75]);
        await waitGachaStep(1250);
      } else {
        triggerGachaFlash(animOv);
        subMsg.textContent = '수정구에서 차원의 빛이 흘러나옵니다...';
        await waitGachaStep(750);
      }
    }

    if (!gachaSkipRequested) {
      triggerGachaFlash(animOv);
      await waitGachaStep(320);
    }
    animOv.classList.remove('stage-zoom');
    animOv.classList.add('hidden');
    SFX.gachaReveal(bestTier === 'SSR' ? 'SR' : 'N');

    renderInteractiveGachaDeck(pulled);
  }

  let currentGachaDeck = [];
  let gachaSingleIndex = 0;
  let gachaStageMode = 'single';

  function renderInteractiveGachaDeck(pulled) {
    currentGachaDeck = pulled.map((item, idx) => ({
      ...item,
      idx,
      revealed: false,
      flipping: false
    }));
    gachaSingleIndex = 0;
    gachaStageMode = 'single';

    const oldBar = document.getElementById('gachaRevealToolbar');
    const oldGrid = document.getElementById('gachaResultGrid');
    if (oldBar) oldBar.classList.add('hidden');
    if (oldGrid) oldGrid.innerHTML = '';

    const modal = document.getElementById('gachaStageModal');
    const singleArea = document.getElementById('gachaSingleStageArea');
    const batchArea = document.getElementById('gachaBatchGridArea');
    const batchBtn = document.getElementById('btnGachaStageBatch');
    const doneBtn = document.getElementById('btnGachaStageDone');

    const gDust = document.getElementById('gachaStageParticles');
    if (gDust && gDust.children.length === 0) {
      for (let i = 0; i < 20; i++) {
        const dot = document.createElement('div');
        dot.className = 'splash-ember';
        if (i % 3 === 1) dot.classList.add('stardust-pink');
        else if (i % 3 === 2) dot.classList.add('stardust-mint');
        dot.style.left = `${8 + Math.random() * 84}%`;
        dot.style.animationDuration = `${3.0 + Math.random() * 3.2}s`;
        dot.style.animationDelay = `${Math.random() * 2.5}s`;
        dot.style.setProperty('--drift', `${(Math.random() - 0.5) * 60}px`);
        gDust.appendChild(dot);
      }
    }
    singleArea.classList.remove('hidden');
    batchArea.classList.add('hidden');
    if (doneBtn) {
      doneBtn.remove();
    }
    if (batchBtn) {
      batchBtn.classList.remove('hidden');
      batchBtn.style.display = '';
      if (currentGachaDeck.length > 1) {
        batchBtn.textContent = '일괄 확인';
        batchBtn.onclick = revealAllGachaStage;
      } else {
        batchBtn.textContent = '닫기';
        batchBtn.onclick = closeGachaStageModal;
      }
    }
    modal.classList.remove('hidden');

    renderCurrentSingleGachaCard();
  }

  function renderCurrentSingleGachaCard() {
    const total = currentGachaDeck.length;
    const card = currentGachaDeck[gachaSingleIndex];
    if (!card) return;

    const titleEl = document.getElementById('txtGachaStageTitle');
    const subEl = document.getElementById('txtGachaStageSub');
    const holder = document.getElementById('gachaSingleCardHolder');
    const hintEl = document.getElementById('gachaSingleActionHint');
    const batchBtn = document.getElementById('btnGachaStageBatch');
    const doneBtn = document.getElementById('btnGachaStageDone');

    titleEl.textContent = total > 1
      ? `차원 소환 (${gachaSingleIndex + 1} / ${total})`
      : `차원 단차 소환 (1 / 1)`;
    subEl.textContent = card.revealed
      ? (gachaSingleIndex + 1 < total ? '터치하면 다음 카드를 확인합니다' : '모든 소환 카드 확인 완료!')
      : '봉인된 카드를 터치하여 개봉하세요!';

    const { h, statusText, isNew } = card;
    const em = ELEM_META[h.elem] || ELEM_META.fire;
    const rarKey = (h.rarity === 'SSR' || h.rarity === 'SR' || h.rarity === 'R') ? h.rarity : 'N';
    const tierCls = `card-${rarKey}`;
    const backCls = `back-${rarKey}`;
    const sealLabel = rarKey === 'SSR' ? 'PRISM SEAL' : (rarKey === 'SR' ? 'GOLDEN SEAL' : '터치하여 개봉');
    const showRing = (rarKey === 'SSR' || rarKey === 'SR') ? '<div class="seal-crest-ring"></div>' : '';
    const newBadge = isNew ? '<div class="gacha-new-ribbon">NEW</div>' : '';

    holder.innerHTML = `
      <div class="gacha-flip-slot ${card.revealed ? 'is-flipped' : ''}" id="singleFocusSlot" style="width:100%; height:100%; min-height:300px;">
        <div class="gacha-flip-inner">
          <div class="gacha-face-back ${backCls}">
            ${showRing}
            <div class="seal-tap-badge" style="font-size:0.76rem; padding:5px 14px;">${sealLabel}</div>
          </div>
          <div class="gacha-face-front">
            <div class="gacha-full-card ${tierCls}" style="padding:12px 10px;">
              <div class="gacha-card-art-bg tier-bg-${rarKey}"></div>
              <div class="gacha-card-godrays"></div>
              <div class="gacha-card-rune-halo"></div>
              <div class="gacha-card-pedestal"></div>
              ${newBadge}
              <div style="position:relative; z-index:3; display:flex; justify-content:space-between; align-items:center;">
                <span style="background:${em.bg}; border:1.5px solid #fff; border-radius:50%; width:24px; height:24px; display:inline-flex; align-items:center; justify-content:center; box-shadow:0 2px 6px #000;">${em.icon}</span>
                <span style="font-size:0.88rem; color:${h.rarity === 'SSR' ? '#f9a8d4' : '#fde047'}; font-weight:900; text-shadow:0 2px 5px #000;">${h.rarity}</span>
              </div>
              <div style="position:relative; z-index:3; display:flex; justify-content:center; align-items:center; flex:1;">
                ${renderCharacterArtSVG(h, 178, false)}
              </div>
              <div style="position:relative; z-index:3; background:rgba(9,11,16,0.78); border:1px solid rgba(255,255,255,0.16); border-radius:10px; padding:5px 6px; backdrop-filter:blur(2px);">
                <div style="font-size:0.94rem; font-weight:900; color:#fff; text-shadow:0 1px 4px #000;">${h.name}</div>
                <div style="font-size:0.68rem; color:${isNew ? '#4ade80' : '#bae6fd'}; font-weight:800; margin-top:2px; line-height:1.3;">
                  ${statusText}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (doneBtn) {
      doneBtn.remove();
    }
    if (!card.revealed) {
      hintEl.textContent = '카드를 터치하여 개봉하세요!';
      if (batchBtn) {
        batchBtn.classList.remove('hidden');
        batchBtn.style.display = '';
        if (total > 1) {
          batchBtn.textContent = '일괄 확인';
          batchBtn.onclick = revealAllGachaStage;
        } else {
          batchBtn.textContent = '닫기';
          batchBtn.onclick = closeGachaStageModal;
        }
      }
    } else if (gachaSingleIndex + 1 < total) {
      hintEl.textContent = `터치하여 다음 카드 (${gachaSingleIndex + 2}/${total}) 보기 ▶`;
      if (batchBtn) {
        batchBtn.classList.remove('hidden');
        batchBtn.style.display = '';
        batchBtn.textContent = '일괄 확인';
        batchBtn.onclick = revealAllGachaStage;
      }
    } else {
      hintEl.textContent = total > 1 ? '터치하면 전체 10장 요약을 한눈에 봅니다!' : '소환이 완료되었습니다!';
      if (batchBtn) {
        batchBtn.classList.remove('hidden');
        batchBtn.style.display = '';
        batchBtn.textContent = '닫기';
        batchBtn.onclick = closeGachaStageModal;
      }
    }
  }

  function spawnCardSealBurst(slotEl, rar) {
    if (!slotEl) return;
    try {
      const flash = document.createElement('div');
      flash.className = 'seal-break-flash';
      slotEl.appendChild(flash);
      setTimeout(() => { if (flash.parentNode) flash.remove(); }, 540);

      const colors = rar === 'SSR'
        ? ['#ffffff', '#fde047', '#f472b6', '#38bdf8', '#c084fc']
        : (rar === 'SR' ? ['#ffffff', '#fde047', '#f59e0b'] : ['#bae6fd', '#e2e8f0']);
      const count = rar === 'SSR' ? 16 : (rar === 'SR' ? 10 : 6);
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('div');
        spark.className = 'seal-spark-dot';
        const ang = (Math.PI * 2 * i) / count + (Math.random() * 0.3);
        const dist = (rar === 'SSR' ? 75 : 52) + Math.random() * 48;
        spark.style.setProperty('--tx', `${Math.round(Math.cos(ang) * dist)}px`);
        spark.style.setProperty('--ty', `${Math.round(Math.sin(ang) * dist)}px`);
        spark.style.background = colors[i % colors.length];
        spark.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
        slotEl.appendChild(spark);
        setTimeout(() => { if (spark.parentNode) spark.remove(); }, 680);
      }
    } catch (_) {}
  }

  window.onSingleGachaCardTap = async function() {
    const total = currentGachaDeck.length;
    const card = currentGachaDeck[gachaSingleIndex];
    if (!card) return;

    if (!card.revealed) {
      if (card.flipping) return;
      card.flipping = true;
      const slotEl = document.getElementById('singleFocusSlot');
      const rar = card.h.rarity;
      if (SFX && SFX.cardFlip) SFX.cardFlip(rar);

      if (rar === 'SSR' || rar === 'SR') {
        if (slotEl) slotEl.classList.add('seal-shaking');
        await sleep(rar === 'SSR' ? 280 : 170);
        if (slotEl) slotEl.classList.remove('seal-shaking');
      }
      if (slotEl) {
        spawnCardSealBurst(slotEl, rar);
        slotEl.classList.add('is-flipped');
      }
      card.revealed = true;
      card.flipping = false;

      if (rar === 'SSR') {
        triggerHaptic([60, 30, 110]);
        if (VOICED_HERO_IDS.has(card.h.id)) {
          GameVoice.playLobbyQueue([card.h.id], 480);
        }
        toast(`SSR 차원 영웅 [${card.h.name}] 강림!!`);
      }

      const hintEl = document.getElementById('gachaSingleActionHint');
      const batchBtn = document.getElementById('btnGachaStageBatch');
      const doneBtn = document.getElementById('btnGachaStageDone');
      if (gachaSingleIndex + 1 < total) {
        hintEl.textContent = `터치하여 다음 카드 (${gachaSingleIndex + 2}/${total}) 보기 ▶`;
      } else {
        hintEl.textContent = total > 1 ? '터치하면 전체 10장 요약을 한눈에 봅니다!' : '소환이 완료되었습니다!';
        if (doneBtn) {
          doneBtn.classList.add('hidden');
          doneBtn.style.display = 'none';
        }
        if (batchBtn) {
          batchBtn.classList.remove('hidden');
          batchBtn.style.display = '';
          batchBtn.textContent = '닫기';
          batchBtn.onclick = closeGachaStageModal;
        }
      }
      return;
    }

    if (gachaSingleIndex + 1 < total) {
      gachaSingleIndex++;
      renderCurrentSingleGachaCard();
    } else if (total > 1) {
      revealAllGachaStage();
    } else {
      closeGachaStageModal();
    }
  };

  window.revealAllGachaStage = async function() {
    gachaStageMode = 'batch';
    const singleArea = document.getElementById('gachaSingleStageArea');
    const batchArea = document.getElementById('gachaBatchGridArea');
    const batchBtn = document.getElementById('btnGachaStageBatch');
    const doneBtn = document.getElementById('btnGachaStageDone');
    const titleEl = document.getElementById('txtGachaStageTitle');
    const subEl = document.getElementById('txtGachaStageSub');

    singleArea.classList.add('hidden');
    batchArea.classList.remove('hidden');
    if (doneBtn) {
      doneBtn.remove();
    }
    if (batchBtn) {
      batchBtn.classList.remove('hidden');
      batchBtn.style.display = '';
      batchBtn.textContent = '닫기';
      batchBtn.onclick = closeGachaStageModal;
    }

    titleEl.textContent = `차원 소환 결과 (${currentGachaDeck.length}장 일괄 확인)`;
    const isTutGachaStep = (typeof tutActive !== 'undefined' && tutActive && tutTrackKey === 'main');
    subEl.textContent = isTutGachaStep
      ? '우측 상단 [닫기] 버튼을 터치해 튜토리얼을 계속하세요!'
      : '카드를 터치하면 영웅 상세 정보를 확인할 수 있습니다';

    batchArea.innerHTML = currentGachaDeck.map((card, idx) => {
      const { h, isNew, revealed } = card;
      const em = ELEM_META[h.elem] || ELEM_META.fire;
      const rarKey = (h.rarity === 'SSR' || h.rarity === 'SR' || h.rarity === 'R') ? h.rarity : 'N';
      const tierCls = `card-${rarKey}`;
      const backCls = `back-${rarKey}`;
      const newBadge = isNew ? `<div style="position:absolute; top:3px; left:3px; background:#16a34a; color:#fff; font-size:0.46rem; font-weight:900; padding:1px 4px; border-radius:4px; z-index:4;">NEW</div>` : '';
      return `
        <div class="gacha-mini-slot ${revealed ? 'is-flipped' : ''}" id="miniGachaSlot_${idx}" onclick="onBatchGachaCardTap('${h.id}')">
          <div class="gacha-mini-inner">
            <div class="gacha-face-back ${backCls}" style="border-radius:10px; padding:4px;">
              <div style="font-size:0.50rem; font-weight:900; color:#fde047; background:rgba(0,0,0,0.75); padding:2px 5px; border-radius:6px;">${h.rarity}</div>
            </div>
            <div class="gacha-face-front" style="border-radius:10px;">
              <div class="gacha-mini-card ${tierCls}">
                <div class="gacha-card-art-bg tier-bg-${rarKey}"></div>
                <div class="gacha-card-godrays"></div>
                ${newBadge}
                <div style="position:relative; z-index:3; width:100%; display:flex; justify-content:space-between; align-items:center; padding:0 2px;">
                  <span style="background:${em.bg}; border:1px solid #fff; border-radius:50%; width:13px; height:13px; display:inline-flex; align-items:center; justify-content:center; transform:scale(0.8);">${em.icon}</span>
                  <span style="font-size:0.56rem; font-weight:900; color:${h.rarity === 'SSR' ? '#f9a8d4' : '#fde047'}; text-shadow:0 1px 3px #000;">${h.rarity}</span>
                </div>
                <div style="position:relative; z-index:3; flex:1; display:flex; align-items:center; justify-content:center; overflow:hidden;">
                  ${renderCharacterArtSVG(h, 72, false)}
                </div>
                <div style="position:relative; z-index:3; width:100%; background:rgba(9,11,16,0.75); border-radius:5px; padding:1px 0;">
                  <div style="font-size:0.58rem; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${h.name.split(' ').pop()}</div>
                  <div style="font-size:0.50rem; color:${isNew ? '#4ade80' : '#93c5fd'}; font-weight:800;">${isNew ? '신규 획득' : '조각 +1'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const unrevealedSsrList = [];
    const seenSsrIds = new Set();
    let anyUnrevealedSr = false;

    for (let i = 0; i < currentGachaDeck.length; i++) {
      const card = currentGachaDeck[i];
      if (!card.revealed) {
        if (card.h.rarity === 'SSR') {
          if (!seenSsrIds.has(card.h.id)) {
            seenSsrIds.add(card.h.id);
            unrevealedSsrList.push({ idx: i, hero: card.h, isNew: card.isNew });
          }
        } else if (card.h.rarity === 'SR') {
          anyUnrevealedSr = true;
        }
        setTimeout(() => {
          const el = document.getElementById(`miniGachaSlot_${i}`);
          if (el) {
            if (card.h.rarity === 'SSR' || card.h.rarity === 'SR') {
              spawnCardSealBurst(el, card.h.rarity);
            }
            el.classList.add('is-flipped');
          }
          card.revealed = true;
        }, i * 65);
      }
    }

    // Play single unified reveal fanfare (SSR fanfare > SR fanfare > standard reveal)
    if (unrevealedSsrList.length > 0) {
      SFX.gachaSsrFakeout();
      triggerHaptic([60, 30, 110]);
    } else if (anyUnrevealedSr) {
      SFX.gachaSrOrb();
      triggerHaptic([35, 25, 55]);
    } else {
      SFX.gachaReveal('N');
    }

    // Prioritize NEW SSRs first, then play each unique SSR hero's voice sequentially without overlapping!
    if (unrevealedSsrList.length > 0) {
      const orderedSsr = [
        ...unrevealedSsrList.filter(x => x.isNew),
        ...unrevealedSsrList.filter(x => !x.isNew)
      ];
      const namesTxt = orderedSsr.map(x => x.hero.name).join(', ');
      toast(orderedSsr.length > 1
        ? `SSR 차원 영웅 ${orderedSsr.length}명 동시 강림!! (${namesTxt})`
        : `SSR 차원 영웅 [${orderedSsr[0].hero.name}] 강림!!`
      );
      const voiceIds = orderedSsr.map(x => x.hero.id).filter(id => VOICED_HERO_IDS.has(id));
      if (voiceIds.length > 0) {
        GameVoice.playLobbyQueue(voiceIds, 550);
      }
    }
  };

  window.onBatchGachaCardTap = function(heroId) {
    if (typeof tutActive !== 'undefined' && tutActive && tutTrackKey === 'main') {
      SFX.invalid();
      toast('💡 튜토리얼 중에는 우측 상단 [닫기] 버튼을 터치해 주세요!');
      return;
    }
    openHeroDetail(heroId);
  };

  window.closeGachaStageModal = function() {
    if (typeof GameVoice !== 'undefined' && GameVoice.stop) GameVoice.stop();
    document.getElementById('gachaStageModal').classList.add('hidden');
    const detModal = document.getElementById('detailModal');
    if (detModal) detModal.classList.add('hidden');
    try { SFX.setBgm('lobby'); } catch (_) {}
    if (typeof tutActive !== 'undefined' && tutActive) {
      const steps = getActiveTutorialSteps();
      const curStep = steps[tutStepIdx];
      if (curStep && (curStep.screen === 'shopScreen' || curStep.waitAction === 'gachaDone')) {
        advanceTutorialStepManual();
      } else {
        renderTutorialStep();
      }
    }
  };

  function triggerGachaFlash(parent) {
    const f = document.createElement('div');
    f.className = 'flash-burst';
    parent.appendChild(f);
    setTimeout(() => f.remove(), 550);
  }
  function triggerGachaShockwave(parent) {
    const s = document.createElement('div');
    s.className = 'gacha-shockwave';
    parent.appendChild(s);
    setTimeout(() => s.remove(), 860);
  }

  function spawnSsrSpectacularEffects(parent) {
    if (!parent) return;
    // 1) Rainbow prism edge aura
    const border = document.createElement('div');
    border.className = 'ssr-prism-screen-border';
    parent.appendChild(border);
    setTimeout(() => { if (border.parentNode) border.remove(); }, 1650);

    // 2) Orbiting celestial magic ring around the orb
    const halo = document.createElement('div');
    halo.className = 'ssr-orbit-halo-ring';
    parent.appendChild(halo);
    setTimeout(() => { if (halo.parentNode) halo.remove(); }, 1650);

    // 3) 12 radial light beams shooting out from the orb center
    for (let i = 0; i < 12; i++) {
      const beam = document.createElement('div');
      beam.className = 'ssr-shooting-beam';
      beam.style.setProperty('--deg', `${i * 30}deg`);
      beam.style.animationDelay = `${(i % 3) * 0.08}s`;
      parent.appendChild(beam);
      setTimeout(() => { if (beam.parentNode) beam.remove(); }, 950);
    }

    // 4) 28 prism starlight burst particles
    const palette = ['#ffffff', '#fde047', '#f472b6', '#38bdf8', '#c084fc', '#4ade80'];
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div');
      p.className = 'ssr-star-burst-particle';
      const ang = (Math.PI * 2 * i) / 28 + (Math.random() * 0.2);
      const dist = 115 + Math.random() * 145;
      const col = palette[i % palette.length];
      p.style.setProperty('--bx', `${Math.round(Math.cos(ang) * dist)}px`);
      p.style.setProperty('--by', `${Math.round(Math.sin(ang) * dist)}px`);
      p.style.background = `radial-gradient(circle, #fff 0%, ${col} 65%, transparent 100%)`;
      p.style.boxShadow = `0 0 12px ${col}, 0 0 20px #fff`;
      p.style.animationDelay = `${Math.random() * 0.18}s`;
      parent.appendChild(p);
      setTimeout(() => { if (p.parentNode) p.remove(); }, 1250);
    }
  }

  window.openGachaHistoryModal = function() {
    const hist = Array.isArray(save.gachaHistory) ? save.gachaHistory : [];
    const counts = { SSR: 0, SR: 0, R: 0, N: 0, USR: 0 };
    hist.forEach(item => {
      if (counts[item.rarity] !== undefined) counts[item.rarity]++;
    });
    const sumEl = document.getElementById('gachaHistorySummary');
    sumEl.innerHTML = `최근 기록 <b>${hist.length}회</b> · <span style="color:#f472b6; font-weight:900;">SSR ${counts.SSR}</span> · <span style="color:#fde047; font-weight:900;">SR ${counts.SR}</span> · <span style="color:#38bdf8;">R ${counts.R}</span> · N ${counts.N}`;

    const listEl = document.getElementById('gachaHistoryList');
    if (hist.length === 0) {
      listEl.innerHTML = `<div style="padding:24px; color:#94a3b8; font-size:0.78rem;">아직 소환한 기록이 없습니다. 소환 제단에서 카드를 소환해 보세요!</div>`;
    } else {
      listEl.innerHTML = hist.map((item, idx) => {
        const h = HEROES.find(x => x.id === item.heroId) || HEROES[0];
        const em = ELEM_META[h.elem] || ELEM_META.fire;
        const rarColor = item.rarity === 'SSR' ? '#f472b6' : (item.rarity === 'SR' ? '#fde047' : (item.rarity === 'R' ? '#38bdf8' : '#94a3b8'));
        const borderCol = item.rarity === 'SSR' ? '#f472b6' : (item.rarity === 'SR' ? '#eab308' : '#334155');
        const dt = new Date(item.ts || Date.now());
        const timeStr = `${String(dt.getMonth() + 1).padStart(2, '0')}/${String(dt.getDate()).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
        return `
          <div class="lb-row" style="border-color:${borderCol}; cursor:pointer;" onclick="openHeroDetail('${h.id}')">
            <div style="width:22px; font-size:0.68rem; font-weight:900; color:#64748b; text-align:center;">#${idx + 1}</div>
            <div style="width:36px; height:36px; border-radius:8px; overflow:hidden; flex-shrink:0; border:1.5px solid ${rarColor};">
              ${renderMSBoxPortraitSVG(h)}
            </div>
            <div style="flex:1; overflow:hidden;">
              <div style="display:flex; align-items:center; gap:4px;">
                <span style="font-size:0.66rem; font-weight:900; color:${rarColor};">[${item.rarity}]</span>
                <span style="font-size:0.76rem; font-weight:900; color:#fff; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${h.name}</span>
              </div>
              <div style="font-size:0.62rem; color:${item.isNew ? '#4ade80' : '#94a3b8'}; font-weight:800; margin-top:2px;">
                ${item.isNew ? '신규 획득' : '중복 (조각 +1)'} · ${em.icon} ${h.theme || '신화'}
              </div>
            </div>
            <div style="font-size:0.62rem; color:#94a3b8; text-align:right; white-space:nowrap;">${timeStr}</div>
          </div>
        `;
      }).join('');
    }
    document.getElementById('gachaHistoryModal').classList.remove('hidden');
  };

  document.getElementById('btnGacha1').addEventListener('click', () => summonHeroes(1, 30));
  document.getElementById('btnGacha10').addEventListener('click', () => summonHeroes(10, 270));

  // =========================================================================
  // 7. SERVER-SYNCED MULTIPLAYER WAITING ROOM & REALTIME BATTLE ENGINE (FIREBASE RTDB)
  // =========================================================================
  let isMulti = false, isMultiHost = false;
  let activeBattleContext = { mode: 'stage', stageNo: 1, adventId: null, isAsyncRival: false, isGuestSlot: false };

  const sessionPlayerId = (() => {
    const gen = () => 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
    try {
      let sid = sessionStorage.getItem('mythic_mp_sid');
      if (!sid) {
        sid = gen();
        try { sessionStorage.setItem('mythic_mp_sid', sid); } catch (_) {}
      }
      return sid;
    } catch (_) {
      return gen();
    }
  })();

  let mpRoomRef = null;
  let mpRoomId = null;
  let mpRoomRole = null;
  let mpRoomState = null;
  let mpCountdownTimer = null;
  let mpHeartbeatTimer = null;
  let mpProcessedTurns = new Set();
  let mpQuickMatchTimeout = null;
  let mpMatchStartedLock = false;

  function sanitizeDisplayNickname(rawName) {
    if (!rawName || typeof rawName !== 'string') return '차원지휘관';
    const cleaned = rawName.replace(/[\u0000-\u001F\uFFFD<>]/g, '').trim();
    return cleaned.length > 0 ? cleaned.slice(0, 12) : '차원지휘관';
  }

  function buildMyRoomProfile() {
    const build = getSquadBuild();
    const tier = getTierByRp(save.arenaRp);
    return {
      sid: sessionPlayerId,
      uid: currentUser ? currentUser.uid : sessionPlayerId,
      nickname: sanitizeDisplayNickname(save.nickname),
      heroId: build.main.id,
      transcended: !!build.main.transcended,
      maxHp: build.totalHp,
      atk: build.totalAtk,
      rp: save.arenaRp,
      tierName: tier.name,
      ready: false,
      lastSeen: Date.now()
    };
  }

  window.randomizeRoomCode = function() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'M';
    for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
    const inp = document.getElementById('inpMultiCode');
    if (inp) inp.value = code;
    SFX.click();
  };

  window.copyWaitingRoomCode = function() {
    const code = document.getElementById('wrRoomCodeDisplay')?.textContent || '';
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => toast(`방 코드 [${code}] 복사 완료!`)).catch(() => toast(`방 코드: ${code}`));
    } else {
      toast(`방 코드: ${code}`);
    }
  };

  function cleanupMultiplayerRoom(removeFromServer = false) {
    clearInterval(mpCountdownTimer);
    mpCountdownTimer = null;
    clearInterval(mpHeartbeatTimer);
    mpHeartbeatTimer = null;
    clearTimeout(mpQuickMatchTimeout);
    mpQuickMatchTimeout = null;
    if (typeof pendingBoardTimer !== 'undefined' && pendingBoardTimer) {
      clearTimeout(pendingBoardTimer);
      pendingBoardTimer = null;
    }
    if (typeof latestPendingBoardArgs !== 'undefined') {
      latestPendingBoardArgs = null;
    }

    if (mpRoomRef) {
      try { mpRoomRef.off(); } catch (_) {}
      if (removeFromServer) {
        try {
          if (mpRoomRole === 'host') {
            mpRoomRef.remove();
          } else if (mpRoomRole === 'guest') {
            mpRoomRef.child('guest').remove();
            mpRoomRef.child('status').set('waiting');
            mpRoomRef.child('countdownStart').remove();
          }
        } catch (_) {}
      }
      mpRoomRef = null;
    }
    mpRoomId = null;
    mpRoomRole = null;
    mpRoomState = null;
    mpProcessedTurns.clear();
    mpMatchStartedLock = false;
  }

  function sendMultiRealtimePayload(payload) {
    if (!isMulti || !mpRoomRef || !mpRoomRole) return;
    const turnKey = 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    mpRoomRef.child('actions').child(turnKey).set({
      ...payload,
      senderRole: mpRoomRole,
      senderSid: sessionPlayerId,
      ts: Date.now()
    }).catch(() => {});
  }

  let openRoomsRef = null;
  let cachedOpenRooms = [];

  function stopOpenRoomsBrowserListener() {
    if (openRoomsRef) {
      try { openRoomsRef.off(); } catch (_) {}
      openRoomsRef = null;
    }
  }

  function renderOpenRoomsList(rooms) {
    const listEl = document.getElementById('liveRoomBrowserList');
    if (!listEl) return;

    if (!rooms || rooms.length === 0) {
      listEl.innerHTML = `
        <div style="padding:14px 8px; text-align:center; color:#94a3b8; font-size:0.72rem; line-height:1.5;">
          현재 대기 중인 방이 없습니다.<br/>
          아래 <b style="color:#7dd3fc;">[방 만들기]</b>를 누르면 다른 유저 목록에 바로 표시됩니다!
        </div>
      `;
      return;
    }

    listEl.innerHTML = rooms.map(r => {
      const baseH = HEROES.find(x => x.id === r.host.heroId) || HEROES[0];
      const h = { ...baseH, transcended: !!r.host.transcended };
      const rpDiff = Math.abs((r.host.rp || 1000) - save.arenaRp);
      const matchBadge = rpDiff <= 150
        ? `<span style="background:#065f46; border:1px solid #34d399; color:#6ee7b7; font-size:0.56rem; font-weight:900; padding:1px 5px; border-radius:4px;">비슷한 랭크</span>`
        : `<span style="background:#1e293b; border:1px solid #64748b; color:#cbd5e1; font-size:0.56rem; font-weight:800; padding:1px 5px; border-radius:4px;">RP차 ${rpDiff}</span>`;

      return `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; background:#141824; border:1.5px solid #334155; border-radius:10px; padding:6px 8px;">
          <div style="display:flex; align-items:center; gap:7px; flex:1; overflow:hidden;">
            <div style="width:36px; height:36px; border-radius:8px; overflow:hidden; flex-shrink:0; border:1.5px solid #eab308;">
              ${renderMSBoxPortraitSVG(h)}
            </div>
            <div style="overflow:hidden; flex:1;">
              <div style="display:flex; align-items:center; gap:4px;">
                <span style="font-size:0.76rem; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${sanitizeDisplayNickname(r.host.nickname)}</span>
                ${matchBadge}
              </div>
              <div style="font-size:0.62rem; color:#7dd3fc; font-weight:800; margin-top:1px;">
                [${r.roomId}] · ${sanitizeDisplayNickname(r.host.tierName || '브론즈')} (${r.host.rp || 1000} RP)
              </div>
            </div>
          </div>
          <button type="button" class="c-btn deck" style="flex:none; padding:6px 11px; font-size:0.72rem;" onclick="joinSpecificRoomByCode('${r.roomId}')">입장 ▶</button>
        </div>
      `;
    }).join('');
  }

  function extractValidOpenRooms(snapVal) {
    const now = Date.now();
    const list = [];
    if (!snapVal || typeof snapVal !== 'object') return list;

    Object.entries(snapVal).forEach(([key, r]) => {
      if (!r || r.status !== 'waiting' || !r.host || r.guest) return;
      if (r.host.sid === sessionPlayerId) return;
      const age = now - (r.host.lastSeen || r.createdAt || 0);
      if (age > 12000) return;
      list.push({
        roomId: r.roomId || key,
        host: r.host,
        createdAt: r.createdAt || 0
      });
    });

    list.sort((a, b) => {
      const diffA = Math.abs((a.host.rp || 1000) - save.arenaRp);
      const diffB = Math.abs((b.host.rp || 1000) - save.arenaRp);
      if (diffA !== diffB) return diffA - diffB;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    return list;
  }

  window.refreshOpenRoomsList = async function() {
    if (!fbDb) return;
    SFX.click();
    try {
      const snap = await fbDb.ref('pvp_rooms').once('value');
      cachedOpenRooms = extractValidOpenRooms(snap.val());
      renderOpenRoomsList(cachedOpenRooms);
    } catch (_) {}
  };

  function startOpenRoomsBrowserListener() {
    stopOpenRoomsBrowserListener();
    if (!fbDb) {
      renderOpenRoomsList([]);
      return;
    }
    openRoomsRef = fbDb.ref('pvp_rooms');
    openRoomsRef.on('value', snap => {
      cachedOpenRooms = extractValidOpenRooms(snap.val());
      renderOpenRoomsList(cachedOpenRooms);
    });
  }

  function ensureArenaEntryAvailableOrPromptRecharge(onReadyAction) {
    checkDailyReset();
    const usedArena = save.dailyPvpCount || 0;
    const remArena = Math.max(0, 5 - usedArena);
    if (remArena > 0) {
      if (typeof onReadyAction === 'function') onReadyAction();
      return;
    }
    const rechargeGemCost = 30;
    showMythicConfirm(
      '1:1 아레나 입장횟수 충전',
      `오늘 1:1 아레나 입장 횟수(5/5)를 모두 사용했습니다. 차원석 ${rechargeGemCost}개를 사용하여 일일 입장 횟수(5회)를 충전하시겠습니까?`,
      () => {
        if ((save.gems || 0) < rechargeGemCost) {
          SFX.invalid();
          toast(`💎 차원석이 부족합니다! (필요: ${rechargeGemCost}개)`);
          return;
        }
        save.gems -= rechargeGemCost;
        save.dailyPvpCount = 0;
        persist();
            SFX.upgrade();
        toast('⚡ 1:1 아레나 일일 입장 횟수(5/5)가 충전되었습니다!');
        if (typeof onReadyAction === 'function') onReadyAction();
      }
    );
  }

  window.openMultiArenaModal = function() {
    checkDailyReset();
    const tier = getTierByRp(save.arenaRp);
    const tierIdx = ARENA_TIERS.findIndex(t => t.id === tier.id);
    const nextTier = ARENA_TIERS[tierIdx + 1];

    const summaryEl = document.getElementById('arenaTierSummary');
    summaryEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <span style="font-size:1.05rem; font-weight:900; color:#fde047;">${tier.icon} ${tier.name} 티어</span>
          <span style="font-size:0.74rem; color:#38bdf8; font-weight:900; margin-left:6px;">${save.arenaRp} RP</span>
        </div>
        <span style="font-size:0.70rem; color:#4ade80; font-weight:900;">${save.arenaStreak > 0 ? `${ICO.flame} ${save.arenaStreak}연승 중!` : '연승 도전!'}</span>
      </div>
      <div style="font-size:0.65rem; color:#94a3b8; margin-top:3px;">
        ${nextTier ? `다음 승급 [${nextTier.icon} ${nextTier.name}]: ${nextTier.minRp} RP (승급 보상 ${ICO.gem}+${nextTier.promoGems})` : `${ICO.crown} 최고 등급 리프트(RIFT) 달성!`}
      </div>
      <div class="arena-mission-bar">
        <span>일일 아레나 3판 참여 (${Math.min(3, save.dailyPvpCount)}/3)</span>
        ${save.dailyPvpClaimed
          ? `<span style="color:#4ade80; font-weight:900;">${ICO.check} 수령 완료</span>`
          : (save.dailyPvpCount >= 3
              ? `<button class="c-btn deck" style="flex:none; padding:4px 10px;" onclick="claimDailyPvpReward()">${ICO.gem} 30개 받기!</button>`
              : `<span style="color:#fde047; font-weight:900;">보상: ${ICO.gem} 30개</span>`)}
      </div>
    `;
    document.getElementById('multiStatusTxt').textContent = '목록에서 방을 선택하거나 새 방을 만들어 보세요';
    document.getElementById('multiModal').classList.remove('hidden');
    startOpenRoomsBrowserListener();
  };

  window.claimDailyPvpReward = function() {
    if (save.dailyPvpCount < 3 || save.dailyPvpClaimed) return;
    save.dailyPvpClaimed = true;
    save.gems += 30;
    persist();
    openMultiArenaModal();
    toast('일일 1:1 아레나 미션 보상: 차원석 +30개 획득!');
  };

  document.getElementById('btnOpenMulti').addEventListener('click', openMultiArenaModal);

  window.cancelMultiAndClose = function() {
    stopOpenRoomsBrowserListener();
    if (!inBattle) cleanupMultiplayerRoom(true);
    closeModals();
  };

  window.leaveWaitingRoom = function(notifyUser = true) {
    cleanupMultiplayerRoom(true);
    document.getElementById('waitingRoomModal').classList.add('hidden');
    openMultiArenaModal();
    if (notifyUser) toast('대기방에서 퇴장했습니다.');
  };

  function renderWaitingRoomCard(slotEl, playerObj, roleNum, isMe) {
    if (!slotEl) return;
    if (!playerObj) {
      slotEl.className = 'wait-player-card is-empty';
      slotEl.innerHTML = `
        <div class="wait-role-tag ${roleNum === 1 ? 'p1' : 'p2'}">${roleNum}P (${roleNum === 1 ? '방장' : '도전자'})</div>
        <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding-top:10px;">
          <div style="width:54px; height:54px; border-radius:50%; border:2px dashed #64748b; display:flex; align-items:center; justify-content:center; color:#64748b; font-size:1.3rem; font-weight:900;">?</div>
          <div style="font-size:0.74rem; font-weight:900; color:#94a3b8; margin-top:8px;">입장 대기 중...</div>
        </div>
        <div class="wait-ready-stamp off">WAITING</div>
      `;
      return;
    }

    const baseH = HEROES.find(x => x.id === playerObj.heroId) || HEROES[0];
    const h = { ...baseH, transcended: !!playerObj.transcended };
    const isReady = !!playerObj.ready;
    slotEl.className = `wait-player-card ${isReady ? 'is-ready' : ''}`;
    slotEl.innerHTML = `
      <div class="wait-role-tag ${roleNum === 1 ? 'p1' : 'p2'}">${roleNum}P ${roleNum === 1 ? '방장' : '도전자'}${isMe ? ' (나)' : ''}</div>
      <div style="margin-top:6px; display:flex; justify-content:center;">
        ${renderCharacterArtSVG(h, 88, roleNum === 2)}
      </div>
      <div>
        <div style="font-size:0.78rem; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
          ${sanitizeDisplayNickname(playerObj.nickname)}
        </div>
        <div style="font-size:0.62rem; color:#7dd3fc; font-weight:800;">
          ${sanitizeDisplayNickname(playerObj.tierName || '브론즈')} · ${playerObj.rp || 1000} RP
        </div>
        <div style="font-size:0.58rem; color:#cbd5e1; margin-top:1px;">
          HP ${(playerObj.maxHp || 2000).toLocaleString()} · ATK ${(playerObj.atk || 200).toLocaleString()}
        </div>
        <div class="wait-ready-stamp ${isReady ? 'on' : 'off'}">
          ${isReady ? '✔ READY 완료!' : '준비 대기 중'}
        </div>
      </div>
    `;
  }

  function updateWaitingRoomUI(roomData) {
    if (!roomData) return;
    const hostObj = roomData.host || null;
    const guestObj = roomData.guest || null;
    const iAmHost = (mpRoomRole === 'host');

    renderWaitingRoomCard(document.getElementById('wrSlot1Card'), hostObj, 1, iAmHost);
    renderWaitingRoomCard(document.getElementById('wrSlot2Card'), guestObj, 2, !iAmHost);

    const myObj = iAmHost ? hostObj : guestObj;
    const myReady = !!(myObj && myObj.ready);
    const readyBtn = document.getElementById('btnToggleRoomReady');
    if (readyBtn) {
      if (myReady) {
        readyBtn.textContent = 'READY 취소';
        readyBtn.style.background = 'linear-gradient(135deg, #475569, #1e293b)';
        readyBtn.style.borderColor = '#94a3b8';
      } else {
        readyBtn.textContent = 'READY 준비완료';
        readyBtn.style.background = 'linear-gradient(135deg, #16a34a, #065f46)';
        readyBtn.style.borderColor = '#86efac';
      }
    }

    const hintEl = document.getElementById('wrStatusHint');
    const cdBox = document.getElementById('wrCountdownBanner');
    const cdNumEl = document.getElementById('wrCountdownNum');

    if (!hostObj || !guestObj) {
      cdBox.classList.add('hidden');
      clearInterval(mpCountdownTimer);
      mpCountdownTimer = null;
      hintEl.textContent = `대기방 목록에 [${mpRoomId}] 방이 공개되었습니다! 상대방 입장을 기다리는 중...`;
      return;
    }

    const bothReady = !!(hostObj.ready && guestObj.ready);
    if (!bothReady) {
      cdBox.classList.add('hidden');
      clearInterval(mpCountdownTimer);
      mpCountdownTimer = null;
      if (iAmHost && roomData.countdownStart) {
        mpRoomRef.child('countdownStart').remove().catch(() => {});
        mpRoomRef.child('status').set('waiting').catch(() => {});
      }
      hintEl.textContent = myReady
        ? '상대방이 READY 버튼을 누르기를 기다리는 중입니다...'
        : '양쪽 모두 입장했습니다! [READY 준비완료] 버튼을 눌러주세요!';
      return;
    }

    if (iAmHost && !roomData.countdownStart) {
      const hostDice = Math.floor(Math.random() * 6) + 1;
      let guestDice = Math.floor(Math.random() * 6) + 1;
      if (hostDice === guestDice) guestDice = (hostDice % 6) + 1;
      mpRoomRef.update({
        status: 'countdown',
        countdownStart: Date.now(),
        dice: { hostDice, guestDice, hostFirst: hostDice > guestDice }
      }).catch(() => {});
      return;
    }

    if (roomData.countdownStart && roomData.dice) {
      cdBox.classList.remove('hidden');
      hintEl.textContent = '양쪽 READY 확인! 카운트다운 종료 후 1:1 아레나에 동시 입장합니다!';
      if (!mpCountdownTimer) {
        const startTs = roomData.countdownStart;
        const tickCountdown = () => {
          const elapsed = (Date.now() - startTs) / 1000;
          const rem = Math.max(0, Math.ceil(3.2 - elapsed));
          if (cdNumEl) cdNumEl.textContent = rem > 0 ? String(rem) : 'FIGHT!';
          if (elapsed >= 3.2 && !mpMatchStartedLock) {
            mpMatchStartedLock = true;
            clearInterval(mpCountdownTimer);
            mpCountdownTimer = null;
            launchServerSyncedMatch(roomData);
          }
        };
        tickCountdown();
        mpCountdownTimer = setInterval(tickCountdown, 120);
      }
    }
  }

  function launchServerSyncedMatch(roomData) {
    if (inBattle) return;
    const iAmHost = (mpRoomRole === 'host');
    const opp = iAmHost ? roomData.guest : roomData.host;
    if (!opp) {
      mpMatchStartedLock = false;
      toast('상대방이 퇴장하여 전투 시작이 취소되었습니다.');
      return;
    }

    if (iAmHost && mpRoomRef) {
      mpRoomRef.child('status').set('playing').catch(() => {});
    }

    const oppSlotTag = iAmHost ? '[2P]' : '[1P 방장]';
    const oppLabel = `${oppSlotTag} ${sanitizeDisplayNickname(opp.tierName || '브론즈')} · ${sanitizeDisplayNickname(opp.nickname)}`;
    const d = roomData.dice || { hostDice: 6, guestDice: 2, hostFirst: true };
    const myD = iAmHost ? d.hostDice : d.guestDice;
    const enD = iAmHost ? d.guestDice : d.hostDice;
    const iGoFirst = iAmHost ? d.hostFirst : !d.hostFirst;

    stopOpenRoomsBrowserListener();
    document.getElementById('waitingRoomModal').classList.add('hidden');
    document.getElementById('multiModal').classList.add('hidden');

    checkDailyReset();
    save.dailyPvpCount = (save.dailyPvpCount || 0) + 1;
    persist();
    beginMatch(
      { mode: 'multi', isAsyncRival: false, isGuestSlot: !iAmHost },
      { heroId: opp.heroId, transcended: !!opp.transcended, maxHp: opp.maxHp, atk: opp.atk, label: oppLabel },
      { myD, enD, iGoFirst }
    );
  }

  function attachWaitingRoomListeners(roomRef, roomId, role, modeTitle) {
    stopOpenRoomsBrowserListener();
    mpRoomRef = roomRef;
    mpRoomId = roomId;
    mpRoomRole = role;
    isMultiHost = (role === 'host');
    mpProcessedTurns.clear();
    mpMatchStartedLock = false;

    document.getElementById('multiModal').classList.add('hidden');
    document.getElementById('wrModeLabel').textContent = modeTitle;
    document.getElementById('wrRoomCodeDisplay').textContent = roomId;
    document.getElementById('wrCountdownBanner').classList.add('hidden');
    document.getElementById('waitingRoomModal').classList.remove('hidden');

    if (role === 'host') {
      roomRef.onDisconnect().remove();
    } else {
      roomRef.child('guest').onDisconnect().remove();
    }

    clearInterval(mpHeartbeatTimer);
    mpHeartbeatTimer = setInterval(() => {
      if (mpRoomRef && mpRoomRole) {
        mpRoomRef.child(mpRoomRole).child('lastSeen').set(Date.now()).catch(() => {});
      }
    }, 3000);

    roomRef.on('value', snap => {
      const val = snap.val();
      if (!val) {
        if (mpMatchStartedLock && !inBattle) {
          // Ignore transient null snapshot while transitioning from waiting room into battle
          return;
        }
        if (inBattle && isMulti) {
          if (enemy && enemy.hp <= 0) {
            finishBattle(true);
          } else {
            toast('대전 방 연결이 종료되었습니다.');
            finishBattle(false);
          }
        } else if (!document.getElementById('waitingRoomModal').classList.contains('hidden')) {
          toast('방장이 대기방을 종료했습니다.');
          leaveWaitingRoom(false);
        }
        return;
      }

      if (!val.host && role === 'guest') {
        if (mpMatchStartedLock && !inBattle) return;
        if (inBattle && isMulti) {
          if (enemy && enemy.hp <= 0) {
            finishBattle(true);
          } else {
            toast('방장 연결이 종료되었습니다.');
            finishBattle(false);
          }
        } else {
          toast('방장이 대기방을 나갔습니다.');
          leaveWaitingRoom(false);
        }
        return;
      }

      if (!val.guest && role === 'host' && inBattle && isMulti) {
        if (enemy && enemy.hp <= 0) {
          finishBattle(true);
        } else {
          toast('상대 플레이어 연결이 끊어졌습니다.');
          finishBattle(false);
        }
        return;
      }

      if (!inBattle && !mpMatchStartedLock) {
        mpRoomState = val;
        updateWaitingRoomUI(val);
      }
    });

    roomRef.child('liveBoard').on('value', snap => {
      const lb = snap.val();
      if (!lb || lb.senderSid === sessionPlayerId) return;
      if (!inBattle || !isMulti || isMyTurn) return;
      if (typeof lb.turnEpoch === 'number' && lb.turnEpoch < mpTurnEpoch) return;
      if (typeof lb.seq === 'number') {
        if (lb.seq <= lastEnemyBoardSyncSeq) return;
        lastEnemyBoardSyncSeq = lb.seq;
      }
      if (typeof lb.boardStr !== 'string' || lb.boardStr.length < ROWS * COLS) return;
      if (typeof lb.feverCharge === 'number') enemyFeverCharge = lb.feverCharge;
      if (typeof lb.isFever === 'boolean') isEnemyFeverActive = lb.isFever;
      updateFeverHUD();
      const dbList = [];
      if (typeof lb.debuffStr === 'string') {
        for (let i = 0; i < lb.debuffStr.length; i++) {
          dbList.push(CODE_TO_DEBUFF[lb.debuffStr[i]] || '');
        }
      }
      if (enemy) {
        const realCounts = {};
        for (let i = 0; i < dbList.length; i++) {
          const dk = dbList[i];
          if (dk) realCounts[dk] = (realCounts[dk] || 0) + 1;
        }
        enemy.boardDebuffs = realCounts;
        renderStatusPills('bEnemyStatusRow', enemy);
      }
      renderEnemySpectatorBoard(lb.boardStr, lb.popKeys || [], lb.combo || 1, lb.scoreDmg || 0, dbList, lb.specStr || '');
    });

    roomRef.child('actions').on('child_added', snap => {
      const act = snap.val();
      const key = snap.key;
      if (!act || !key || mpProcessedTurns.has(key)) return;
      mpProcessedTurns.add(key);

      if (act.senderSid === sessionPlayerId) return;

      if (act.type === 'board_sync' && inBattle && isMulti && !isMyTurn) {
        renderEnemySpectatorBoard(act.boardStr, act.popKeys || [], act.combo || 1, act.scoreDmg || 0);
      } else if (act.type === 'ult_cast' && inBattle && isMulti) {
        onEnemyUltImmediate(act.dmg, act.freeze || 0, act.debuffType || null, act.freezeExtra || 0, act.dotType, act.ultName, act.atkDownPct || 0, act.silenceTurns || 0, !!act.detonateEnemyBombs);
      } else if (act.type === 'opening_debuff' && inBattle && isMulti) {
        if (act.debuffType && act.count > 0) {
          const applied = applyDebuffToBoard(act.count, act.debuffType);
          renderPuzzleBoard();
          if (applied > 0) {
            const lbl = DEBUFF_LABELS[act.debuffType] || act.debuffType;
            toast(`⚡ 상대 6성 초월 개막 기믹! 내 보드에 ${lbl} ${applied}칸 투하!`);
          }
        }
      } else if (act.type === 'turn_attack' && inBattle && isMulti) {
        onEnemyTurnComplete(act.dmg, act.freeze, act.isUlt, act.ultName, act.debuffType, act.dotType, act.atkDownPct || 0, act.extraDebuffs || null);
      } else if (act.type === 'surrender' && inBattle && isMulti) {
        toast('상대방이 항복했습니다!');
        finishBattle(true);
      }
    });
  }

  window.toggleWaitingRoomReady = function() {
    if (!mpRoomRef || !mpRoomRole || !mpRoomState) return;
    const myNode = mpRoomState[mpRoomRole];
    if (!myNode) return;
    const nextReady = !myNode.ready;
    SFX.click();
    mpRoomRef.child(mpRoomRole).child('ready').set(nextReady).catch(() => {
      toast('서버 상태 동기화 중 오류가 발생했습니다.');
    });
  };

  window.joinSpecificRoomByCode = async function(targetCode) {
    if (!fbDb) {
      toast('서버 연결을 확인할 수 없습니다.');
      return;
    }
    cleanupMultiplayerRoom(true);
    const code = (targetCode || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!code) return;

    const statusEl = document.getElementById('multiStatusTxt');
    if (statusEl) statusEl.textContent = `대기방 [${code}] 입장 중...`;

    const roomRef = fbDb.ref(`pvp_rooms/${code}`);
    try {
      const snap = await roomRef.once('value');
      const room = snap.val();
      const isStale = room && room.host && (Date.now() - (room.host.lastSeen || room.createdAt || 0) > 12000);

      if (!room || !room.host || isStale) {
        if (statusEl) statusEl.textContent = `대기방 [${code}]이 이미 종료되었거나 존재하지 않습니다.`;
        toast(`입장할 수 없는 방 [${code}]입니다.`);
        refreshOpenRoomsList();
        return;
      }
      if (room.guest && room.guest.sid !== sessionPlayerId) {
        if (statusEl) statusEl.textContent = `방 [${code}]은 이미 정원(2/2명)이 가득 찼습니다!`;
        toast('이미 다른 유저가 먼저 입장했습니다!');
        refreshOpenRoomsList();
        return;
      }
      if (room.status === 'playing') {
        if (statusEl) statusEl.textContent = `방 [${code}]은 이미 전투가 진행 중입니다!`;
        refreshOpenRoomsList();
        return;
      }

      const myProf = buildMyRoomProfile();
      await roomRef.update({
        guest: myProf,
        status: 'waiting',
        countdownStart: null
      });

      SFX.upgrade();
      attachWaitingRoomListeners(roomRef, code, 'guest', `1:1 대전 대기방 (2P 도전자)`);
    } catch (err) {
      if (statusEl) statusEl.textContent = `방 입장 오류: ${err.message}`;
    }
  };

  document.getElementById('btnHostMulti').addEventListener('click', async () => {
    if (!fbDb) {
      toast('서버 연결을 확인할 수 없습니다.');
      return;
    }
    cleanupMultiplayerRoom(true);
    const rawCode = (document.getElementById('inpMultiCode').value.trim() || 'MYTH77').toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    const code = rawCode || 'MYTH77';
    document.getElementById('inpMultiCode').value = code;

    const statusEl = document.getElementById('multiStatusTxt');
    statusEl.textContent = `서버에 대기방 [${code}] 생성 중...`;

    const roomRef = fbDb.ref(`pvp_rooms/${code}`);
    try {
      const snap = await roomRef.once('value');
      const existing = snap.val();
      const isStale = existing && existing.host && (Date.now() - (existing.host.lastSeen || existing.createdAt || 0) > 12000);

      if (existing && existing.host && !isStale) {
        statusEl.textContent = `이미 활성화된 방 코드 [${code}]입니다! 목록에서 입장하거나 새 코드를 생성하세요.`;
        toast(`방 [${code}]이 이미 존재합니다!`);
        return;
      }

      const myProf = buildMyRoomProfile();
      await roomRef.set({
        roomId: code,
        isPublic: true,
        status: 'waiting',
        createdAt: Date.now(),
        host: myProf,
        guest: null,
        dice: null,
        countdownStart: null,
        actions: null
      });

      SFX.upgrade();
      attachWaitingRoomListeners(roomRef, code, 'host', '1:1 대전 대기방 (1P 방장)');
    } catch (err) {
      statusEl.textContent = `방 생성 오류: ${err.message}`;
    }
  });

  document.getElementById('btnJoinMulti').addEventListener('click', () => {
    const rawCode = (document.getElementById('inpMultiCode').value.trim() || 'MYTH77').toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    const code = rawCode || 'MYTH77';
    document.getElementById('inpMultiCode').value = code;
    joinSpecificRoomByCode(code);
  });

  document.getElementById('btnQuickJoinRoom').addEventListener('click', () => ensureArenaEntryAvailableOrPromptRecharge(async () => {
    if (!fbDb) {
      startAsyncRankRivalBattle();
      return;
    }
    const statusEl = document.getElementById('multiStatusTxt');
    statusEl.textContent = '비슷한 랭크의 빈 대기방을 찾는 중...';

    try {
      const snap = await fbDb.ref('pvp_rooms').once('value');
      const openList = extractValidOpenRooms(snap.val());

      if (openList.length > 0) {
        const bestRoom = openList[0];
        toast(`[${bestRoom.host.nickname}] (${bestRoom.host.rp} RP) 방에 빠른 입장!`);
        await joinSpecificRoomByCode(bestRoom.roomId);
        return;
      }

      statusEl.innerHTML = `현재 열린 대기방이 없습니다. <button type="button" class="c-btn deck" style="padding:3px 9px; margin-left:4px;" onclick="window.triggerAsyncRivalNow()">동급 라이벌 즉시 대전 ▶</button>`;
      toast('현재 열린 대기방이 없습니다. 방을 만들거나 라이벌과 즉시 대전하세요!');
    } catch (_) {
      startAsyncRankRivalBattle();
    }
  }));

  window.triggerAsyncRivalNow = startAsyncRankRivalBattle;
  async function startAsyncRankRivalBattle() {
    cleanupMultiplayerRoom(true);
    document.getElementById('waitingRoomModal').classList.add('hidden');
    const build = getSquadBuild();
    const tier = getTierByRp(save.arenaRp);

    let chosenCloudRival = null;
    if (fbDb) {
      try {
        const snap = await fbDb.ref('leaderboard').orderByChild('rp').limitToLast(40).once('value');
        const candidates = [];
        snap.forEach(c => {
          const v = c.val();
          if (v && (!currentUser || v.uid !== currentUser.uid)) {
            candidates.push(v);
          }
        });
        const closeOnes = candidates.filter(v => Math.abs((v.rp || 1000) - save.arenaRp) <= 280);
        const pool = closeOnes.length > 0 ? closeOnes : candidates;
        if (pool.length > 0) {
          chosenCloudRival = pool[Math.floor(Math.random() * pool.length)];
        }
      } catch (e) {}
    }

    if (chosenCloudRival) {
      const rHero = HEROES.find(h => h.id === chosenCloudRival.heroId) || HEROES[0];
      const rHp = chosenCloudRival.maxHp || build.totalHp;
      const rAtk = chosenCloudRival.atk || build.totalAtk;
      const rName = chosenCloudRival.nickname || '랭커유저';
      const rTier = chosenCloudRival.tierName || `${tier.icon} ${tier.name}`;
      toast(`실제 유저 [${rTier} ${rName}] 덱과 비동기 매칭!`);
      beginMatch(
        { mode: 'async_pvp', isAsyncRival: true },
        { heroId: rHero.id, transcended: !!chosenCloudRival.transcended, maxHp: rHp, atk: rAtk, label: `${rTier} ${rName}` }
      );
      return;
    }

    let pool = HEROES.filter(h => h.rarity === 'SR' || h.rarity === 'R');
    if (tier.id === 'gold' || tier.id === 'diamond' || tier.id === 'olympus') {
      pool = HEROES.filter(h => h.rarity === 'SSR' || h.rarity === 'SR');
    } else if (tier.id === 'bronze' && save.arenaRp < 1080) {
      pool = HEROES.filter(h => h.rarity === 'R' || h.rarity === 'SR');
    }
    const rivalHero = pool[Math.floor(Math.random() * pool.length)];
    const rivalName = ASYNC_RIVAL_NAMES[Math.floor(Math.random() * ASYNC_RIVAL_NAMES.length)];

    const scaleFactor = 0.92 + Math.random() * 0.16;
    const rivalHp = Math.round(build.totalHp * scaleFactor);
    const rivalAtk = Math.round(build.totalAtk * scaleFactor);
    const rivalRp = Math.max(800, save.arenaRp + Math.round((Math.random() - 0.45) * 90));

    toast(`[${tier.icon} ${tier.name}] ${rivalName} (${rivalRp} RP) 매칭 완료!`);
    checkDailyReset();
    save.dailyPvpCount = (save.dailyPvpCount || 0) + 1;
    persist();
    beginMatch(
      { mode: 'async_pvp', isAsyncRival: true },
      { heroId: rivalHero.id, maxHp: rivalHp, atk: rivalAtk, label: `${tier.icon} ${rivalName}` }
    );
  }

  window.startSingleStage = function(stageNo) {
    if (typeof tutActive !== 'undefined' && tutActive && tutTrackKey === 'main') {
      completeInteractiveTutorial(false);
    }
    const st = ALL_STAGES[stageNo - 1] || ALL_STAGES[0];
    const chIntroKey = (stageNo % 10 === 1) ? `ch${Math.floor((stageNo - 1) / 10)}_intro` : null;
    const doStageLaunch = () => {
      if (chIntroKey && save.storySeen && !save.storySeen[chIntroKey]) {
        playStoryById(chIntroKey, false, () => {
          if (!spendStamina(st.stamCost)) return;
          beginMatch({ mode: 'stage', stageNo });
        });
        return;
      }
      if (!spendStamina(st.stamCost)) return;
      beginMatch({ mode: 'stage', stageNo });
    };
    openPreBattlePartyPopup(`STAGE ${stageNo}`, doStageLaunch);
  };
  window.startAdventRaid = function(adventId, diffKey) {
    const adv = ADVENT_RAIDS.find(a => a.id === adventId) || ADVENT_RAIDS[0];
    const dk = diffKey || selectedAdventDiff || 'normal';
    const dObj = ADVENT_DIFFS[dk] || ADVENT_DIFFS.normal;
    const hObj = HEROES.find(x => x.id === adv.heroId);
    const label = `${hObj ? hObj.name.split(' ').pop() : adv.title} 강림 (${dObj.label})`;
    openPreBattlePartyPopup(label, () => {
      if (!spendStamina(adv.stamCost)) return;
      beginMatch({ mode: 'advent', adventId, diffKey: dObj.key });
    });
  };

  window.startGoldDungeon = function(tierKey) {
    if ((save.accountLv || 1) < 5) {
      SFX.invalid();
      toast('🔒 골드 던전은 계정 LV.5 달성 시 해금됩니다!');
      return;
    }
    checkDailyReset();
    const hasTicket = (save.goldDungeonTickets || 0) > 0;
    if (!hasTicket && (save.dailyGoldDungeonCount || 0) >= 3) {
      toast('오늘 골드 던전 입장 횟수(3회) 및 입장권을 모두 사용했습니다!');
      return;
    }
    const tier = GOLD_DUNGEON_TIERS.find(t => t.key === tierKey) || GOLD_DUNGEON_TIERS[0];
    if (tier.reqPrevKey && !save.goldDungeonCleared[tier.reqPrevKey]) {
      toast('이전 난이도를 먼저 클리어해야 해금됩니다!');
      return;
    }
    openPreBattlePartyPopup(`골드 던전 · ${tier.label}`, () => {
      const curHasTix = (save.goldDungeonTickets || 0) > 0;
      if (!curHasTix && (save.dailyGoldDungeonCount || 0) >= 3) {
        toast('오늘 골드 던전 입장 횟수(3회) 및 입장권을 모두 사용했습니다!');
        return;
      }
      if (curHasTix) {
        save.goldDungeonTickets = Math.max(0, (save.goldDungeonTickets || 0) - 1);
        toast(`🎫 골드 던전 입장권 1장 사용! (남은 입장권: ${save.goldDungeonTickets}장)`);
      } else {
        if (!spendStamina(tier.stamCost)) return;
        save.dailyGoldDungeonCount = (save.dailyGoldDungeonCount || 0) + 1;
      }
      persist();
      beginMatch({ mode: 'gold_dungeon', tierKey: tier.key });
    });
  };

    window.rechargeGoldDungeonEntry = function(tierKey = null) {
    if ((save.accountLv || 1) < 5) {
      SFX.invalid();
      toast('🔒 골드 던전은 계정 LV.5 달성 시 해금됩니다!');
      return;
    }
    checkDailyReset();
    const rechargeGemCost = 30;
    if ((save.gems || 0) < rechargeGemCost) {
      SFX.invalid();
      toast(`💎 차원석이 부족합니다! (필요: ${rechargeGemCost}개)`);
      return;
    }
    const tier = GOLD_DUNGEON_TIERS.find(t => t.key === tierKey) || GOLD_DUNGEON_TIERS[selectedGoldDungeonIdx] || GOLD_DUNGEON_TIERS[0];
    showMythicConfirm(
      '골드 던전 1회 충전',
      `차원석 ${rechargeGemCost}개를 사용하여 골드 던전 입장 횟수 1회를 충전하시겠습니까?`,
      () => {
        if ((save.gems || 0) < rechargeGemCost) {
          SFX.invalid();
          toast('💎 차원석이 부족합니다!');
          return;
        }
        save.gems -= rechargeGemCost;
        save.dailyGoldDungeonCount = Math.max(0, (save.dailyGoldDungeonCount || 3) - 1);
        if (!spendStamina(tier.stamCost)) {
          save.gems += rechargeGemCost;
          save.dailyGoldDungeonCount = Math.min(3, (save.dailyGoldDungeonCount || 0) + 1);
          return;
        }
        save.dailyGoldDungeonCount = (save.dailyGoldDungeonCount || 0) + 1;
        persist();
            SFX.upgrade();
        toast('⚡ 골드 던전 충전 완료! 바로 입장합니다.');
        beginMatch({ mode: 'gold_dungeon', tierKey: tier.key });
      }
    );
  };

window.startTranscendRaid = function() {
    if ((save.accountLv || 1) < 10) {
      SFX.invalid();
      toast('🔒 초월 던전은 계정 LV.10 달성 시 해금됩니다!');
      return;
    }
    openPreBattlePartyPopup('초월 던전 · 6성 루시퍼', () => {
      if (!spendStamina(TRANSCEND_RAID_CONFIG.stamCost)) return;
      beginMatch({ mode: 'transcend_raid' });
    });
  };

  // =========================================================================
  // 8. 6x6 PUZZLE ENGINE & SUPPORT LINK INTEGRATION
  // =========================================================================
  const TILES = [
    { id: 'fire', name: '화염' },
    { id: 'ice',  name: '수속' },
    { id: 'leaf', name: '목속' },
    { id: 'bolt', name: '광속' },
    { id: 'dark', name: '암속' }
  ];

  const ROWS = 6, COLS = 6;
  const BASE_TURN_SEC = 10.0;
  let grid = [];
  let sel = null;
  let inBattle = false;
  let isMyTurn = false;
  let turnTimeLeft = 10.0;
  let turnInterval = null;
  let resolving = false;
  let isCutscenePlaying = false;
  let pendingUltCast = false;
  let isBattlePaused = false;
  let pauseStartedAtMs = 0;

  function setSinglePlayerPause(paused) {
    if (!inBattle || isMulti) {
      isBattlePaused = false;
      pauseStartedAtMs = 0;
      return;
    }
    if (paused && !isBattlePaused) {
      isBattlePaused = true;
      pauseStartedAtMs = Date.now();
      cleanupDragState();
    } else if (!paused && isBattlePaused) {
      const pausedDur = pauseStartedAtMs > 0 ? Math.max(0, Date.now() - pauseStartedAtMs) : 0;
      if (pausedDur > 0 && typeof soloDoomDeadlineMs === 'number' && soloDoomDeadlineMs > 0) {
        soloDoomDeadlineMs += pausedDur;
      }
      isBattlePaused = false;
      pauseStartedAtMs = 0;
    }
  }

  let turnScoreDmg = 0;
  let enemyTurnScoreDmg = 0;
  let swipeChainCount = 0;
  let maxTurnChain = 0;
  let turnFreezeSend = 0;
  let turnDebuffType = 'frozen';
  let turnDotType = null;
  let turnLifestealPct = 0;
  let turnAtkDownPct = 0;
  let turnComboTriggered = false;
  let feverChainCharge = 0;
  let isFeverActive = false;
  let enemyFeverCharge = 0;
  let isEnemyFeverActive = false;

  // =========================================================================
  // 8-B. COMMERCIAL-GRADE CANVAS PARTICLE, SHOCKWAVE & RAINBOW CHAIN TRAIL VFX
  // =========================================================================
  const PuzzleVFX = (() => {
    let canvas = null;
    let ctx = null;
    let rafId = null;
    let lastAnchor = null;
    let cachedGeom = null;
    let geomDirty = true;
    window.addEventListener('resize', () => { geomDirty = true; }, { passive: true });

    const particles = [];
    const rings = [];
    const trails = [];
    const beams = [];

    const ELEM_PALETTE = {
      fire: ['#ffffff', '#fef08a', '#fb7185', '#f97316'],
      ice:  ['#ffffff', '#e0f2fe', '#67e8f9', '#38bdf8'],
      leaf: ['#ffffff', '#dcfce7', '#86efac', '#34d399'],
      bolt: ['#ffffff', '#fef9c3', '#fde047', '#f472b6'],
      dark: ['#ffffff', '#fae8ff', '#e879f9', '#f472b6'],
      rainbow: ['#fde047', '#f472b6', '#67e8f9', '#86efac', '#e879f9', '#ffffff']
    };

    function refreshGeometry() {
      if (!canvas) canvas = document.getElementById('puzzleVfxCanvas');
      const container = document.getElementById('boardContainer');
      const gridEl = document.getElementById('puzzleGrid');
      if (!canvas || !container || !gridEl) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const cRect = container.getBoundingClientRect();
      const gRect = gridEl.getBoundingClientRect();
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      if (!ctx) ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cachedGeom = {
        width: rect.width,
        height: rect.height,
        dpr,
        offX: gRect.left - cRect.left,
        offY: gRect.top - cRect.top,
        cellW: gRect.width / COLS,
        cellH: gRect.height / ROWS
      };
      geomDirty = false;
      return cachedGeom;
    }

    function ensureCanvas() {
      if (!geomDirty && cachedGeom && ctx) return cachedGeom;
      return refreshGeometry();
    }

    function getTileCenter(r, c) {
      const g = (!geomDirty && cachedGeom) ? cachedGeom : refreshGeometry();
      if (!g) return null;
      return {
        x: g.offX + (c + 0.5) * g.cellW,
        y: g.offY + (r + 0.5) * g.cellH
      };
    }

    function startLoop() {
      if (rafId) return;
      const tick = () => {
        const dims = ensureCanvas();
        if (!dims || !ctx) {
          rafId = null;
          return;
        }
        ctx.clearRect(0, 0, dims.width, dims.height);
        ctx.globalCompositeOperation = 'lighter';

        for (let i = trails.length - 1; i >= 0; i--) {
          const tr = trails[i];
          tr.life -= 0.032;
          if (tr.life <= 0) {
            trails.splice(i, 1);
            continue;
          }
          const alpha = Math.max(0, tr.life);
          const grad = ctx.createLinearGradient(tr.x1, tr.y1, tr.x2, tr.y2);
          grad.addColorStop(0, `rgba(56, 189, 248, ${alpha})`);
          grad.addColorStop(0.35, `rgba(74, 222, 128, ${alpha})`);
          grad.addColorStop(0.7, `rgba(250, 204, 21, ${alpha})`);
          grad.addColorStop(1, `rgba(244, 114, 182, ${alpha})`);

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = tr.width * alpha;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tr.x1, tr.y1);
          ctx.quadraticCurveTo(tr.cx, tr.cy, tr.x2, tr.y2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
          ctx.lineWidth = Math.max(1.5, tr.width * 0.32 * alpha);
          ctx.stroke();
          ctx.restore();
        }

        for (let i = rings.length - 1; i >= 0; i--) {
          const rg = rings[i];
          rg.r += rg.vr;
          rg.life -= rg.decay;
          if (rg.life <= 0) {
            rings.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = rg.color;
          ctx.globalAlpha = Math.max(0, rg.life);
          ctx.lineWidth = rg.lw * rg.life;
          ctx.beginPath();
          ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
          ctx.stroke();
        }

        for (let i = beams.length - 1; i >= 0; i--) {
          const bm = beams[i];
          bm.life -= 0.065;
          if (bm.life <= 0) {
            beams.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = Math.max(0, bm.life);
          ctx.fillStyle = bm.color;
          const thick = bm.thick * bm.life;
          ctx.fillRect(bm.x - bm.len / 2, bm.y - thick / 2, bm.len, thick);
          ctx.fillRect(bm.x - thick / 2, bm.y - bm.len / 2, thick, bm.len);
        }

        if (particles.length > 36) particles.splice(0, particles.length - 36);
        if (rings.length > 10) rings.splice(0, rings.length - 10);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.93;
          p.vy = p.vy * 0.93 + p.gravity;
          p.rot += p.vrot;
          p.life -= p.decay;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;

          if (p.heart) {
            const s = p.size * (0.5 + p.life * 0.65);
            ctx.beginPath();
            ctx.moveTo(0, s * 0.65);
            ctx.bezierCurveTo(-s * 1.25, -s * 0.35, -s * 0.65, -s * 1.35, 0, -s * 0.45);
            ctx.bezierCurveTo(s * 0.65, -s * 1.35, s * 1.25, -s * 0.35, 0, s * 0.65);
            ctx.fill();
          } else if (p.star) {
            const s = p.size * (0.45 + p.life * 0.65);
            ctx.beginPath();
            ctx.moveTo(0, -s * 1.5);
            ctx.quadraticCurveTo(0, 0, s * 1.5, 0);
            ctx.quadraticCurveTo(0, 0, 0, s * 1.5);
            ctx.quadraticCurveTo(0, 0, -s * 1.5, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s * 1.5);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * p.life, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (particles.length > 0 || rings.length > 0 || trails.length > 0 || beams.length > 0) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };
      rafId = requestAnimationFrame(tick);
    }

    function resetChainAnchor() {
      lastAnchor = null;
    }

    function burstMatch(matchedSet, combo, feverOn) {
      if (!matchedSet || matchedSet.size === 0) return;
      ensureCanvas();
      let sumX = 0, sumY = 0, cnt = 0;

      matchedSet.forEach(key => {
        const [r, c] = key.split(',').map(Number);
        const cell = grid[r] && grid[r][c];
        const pt = getTileCenter(r, c);
        if (!pt) return;
        sumX += pt.x;
        sumY += pt.y;
        cnt++;

        const elem = (cell && cell.type) ? cell.type : 'fire';
        const pal = (feverOn || combo >= 4) ? ELEM_PALETTE.rainbow : (ELEM_PALETTE[elem] || ELEM_PALETTE.fire);

        if (matchedSet.size <= 8 || cnt % 2 === 1) {
          rings.push({
            x: pt.x, y: pt.y,
            r: 6, vr: feverOn ? 3.4 : 2.5,
            life: 0.95, decay: 0.075,
            lw: feverOn ? 4.0 : 2.5,
            color: pal[1]
          });
        }

        if ((cell && cell.special) || combo >= 5) {
          beams.push({
            x: pt.x, y: pt.y,
            len: feverOn ? 140 : 95,
            thick: feverOn ? 8 : 5,
            life: 1.0,
            color: pal[0]
          });
        }

        const burstScale = matchedSet.size >= 10 ? 0.45 : (matchedSet.size >= 6 ? 0.7 : 1.0);
        const pCount = Math.max(1, Math.min(4, Math.round(((feverOn ? 3 : 2) + Math.floor(combo * 0.25)) * burstScale)));
        for (let k = 0; k < pCount; k++) {
          const ang = (Math.PI * 2 * k) / pCount + (Math.random() * 0.45);
          const spd = (feverOn ? 3.2 : 2.2) + Math.random() * 3.8;
          particles.push({
            x: pt.x, y: pt.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 0.6,
            gravity: 0.06,
            size: (feverOn ? 5.2 : 3.8) + Math.random() * 2.5,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 0.25,
            life: 1.0,
            decay: 0.032 + Math.random() * 0.02,
            star: k % 3 === 0,
            heart: k % 3 === 1,
            color: pal[k % pal.length]
          });
        }
      });

      if (cnt > 0) {
        const curCenter = { x: sumX / cnt, y: sumY / cnt };
        if (lastAnchor && combo >= 2) {
          const midX = (lastAnchor.x + curCenter.x) / 2 + (Math.random() - 0.5) * 48;
          const midY = (lastAnchor.y + curCenter.y) / 2 - 26;
          trails.push({
            x1: lastAnchor.x, y1: lastAnchor.y,
            cx: midX, cy: midY,
            x2: curCenter.x, y2: curCenter.y,
            width: Math.min(18, 7 + combo * 1.4),
            life: 1.0
          });
          for (let s = 0; s < 10; s++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 1.5 + Math.random() * 3.0;
            particles.push({
              x: midX, y: midY,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              gravity: 0.03,
              size: 4.5 + Math.random() * 2,
              rot: Math.random() * Math.PI,
              vrot: 0.18,
              life: 1.0,
              decay: 0.035,
              star: true,
              color: ELEM_PALETTE.rainbow[s % ELEM_PALETTE.rainbow.length]
            });
          }
        }
        lastAnchor = curCenter;
      }

      startLoop();
    }

    function burstFeverSupernova() {
      const dims = ensureCanvas();
      if (!dims) return;
      const cx = dims.width / 2;
      const cy = dims.height / 2;

      for (let w = 0; w < 3; w++) {
        rings.push({
          x: cx, y: cy,
          r: 14 + w * 22,
          vr: 7.5 + w * 2.2,
          life: 1.0,
          decay: 0.028,
          lw: 7 - w * 1.5,
          color: ELEM_PALETTE.rainbow[w % ELEM_PALETTE.rainbow.length]
        });
      }

      for (let i = 0; i < 48; i++) {
        const ang = (Math.PI * 2 * i) / 48;
        const spd = 3.5 + Math.random() * 6.5;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          gravity: 0.02,
          size: 6.5 + Math.random() * 3.5,
          rot: ang,
          vrot: 0.22,
          life: 1.15,
          decay: 0.024,
          star: true,
          color: ELEM_PALETTE.rainbow[i % ELEM_PALETTE.rainbow.length]
        });
      }
      startLoop();
    }

    function spawnSpecialVfx(r, c, kind = 'line') {
      ensureCanvas();
      const pt = getTileCenter(r, c);
      if (!pt) return;

      const SPECIAL_PALETTES = {
        line:   ['#ffffff', '#fef08a', '#facc15', '#38bdf8'],
        bomb:   ['#ffffff', '#ffe4e6', '#fb7185', '#f43f5e'],
        nova:   ['#ffffff', '#fde047', '#f472b6', '#38bdf8', '#4ade80', '#c084fc'],
        debuff: ['#ffffff', '#fca5a5', '#c084fc', '#fb923c']
      };
      const pal = SPECIAL_PALETTES[kind] || SPECIAL_PALETTES.line;

      // 1) Energy Condensation: 2 contracting magic rings pulling inward toward tile center
      rings.push({
        x: pt.x, y: pt.y,
        r: 44, vr: -2.45,
        life: 0.95, decay: 0.055,
        lw: 3.4,
        color: pal[1]
      });
      rings.push({
        x: pt.x, y: pt.y,
        r: 28, vr: -1.55,
        life: 0.90, decay: 0.055,
        lw: 2.6,
        color: pal[2]
      });

      // 2) Impact Burst: Expanding dual shockwave rings + horizontal/vertical cross beams
      rings.push({
        x: pt.x, y: pt.y,
        r: 5, vr: kind === 'nova' ? 4.4 : 3.5,
        life: 1.0, decay: 0.044,
        lw: kind === 'nova' ? 5.2 : 4.0,
        color: pal[0]
      });
      rings.push({
        x: pt.x, y: pt.y,
        r: 10, vr: kind === 'nova' ? 3.1 : 2.3,
        life: 0.95, decay: 0.040,
        lw: 3.0,
        color: pal[2]
      });

      beams.push({
        x: pt.x, y: pt.y,
        len: kind === 'nova' ? 175 : (kind === 'bomb' ? 140 : 125),
        thick: kind === 'nova' ? 9 : 6.5,
        life: 1.0,
        color: pal[0]
      });
      beams.push({
        x: pt.x, y: pt.y,
        len: kind === 'nova' ? 120 : 90,
        thick: 4,
        life: 0.92,
        color: pal[2]
      });

      // 3) High-density Star & Heart Crystal Particles
      const pCount = kind === 'nova' ? 24 : 16;
      for (let k = 0; k < pCount; k++) {
        const ang = (Math.PI * 2 * k) / pCount + (Math.random() * 0.25);
        const spd = 2.0 + Math.random() * (kind === 'nova' ? 4.8 : 3.6);
        particles.push({
          x: pt.x, y: pt.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.5,
          gravity: 0.04,
          size: (kind === 'nova' ? 5.6 : 4.6) + Math.random() * 2.4,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.30,
          life: 1.05,
          decay: 0.028 + Math.random() * 0.015,
          star: k % 2 === 0,
          heart: k % 2 === 1,
          color: pal[k % pal.length]
        });
      }

      startLoop();
    }

    return { resetChainAnchor, burstMatch, burstFeverSupernova, spawnSpecialVfx };
  })();

  function updateFeverHUD() {
    const btn = document.getElementById('btnCastFever');
    const lbl = document.getElementById('txtFeverLabel');
    const fill = document.getElementById('barFeverFill');
    const pctEl = document.getElementById('txtFeverPct');
    const gridEl = document.getElementById('puzzleGrid');
    const auraFrame = document.getElementById('screenFeverAuraFrame');
    if (!btn) return;

    const viewingMyTurn = isMyTurn || !inBattle;
    const activeFlag = viewingMyTurn ? isFeverActive : isEnemyFeverActive;
    const showBoardFeverGlow = (isMyTurn && isFeverActive) || (!isMyTurn && inBattle && isEnemyFeverActive);
    const chargeVal = viewingMyTurn ? feverChainCharge : enemyFeverCharge;
    const FEVER_MAX = 16;
    const capped = Math.min(FEVER_MAX, chargeVal);
    const pct = Math.round((capped / FEVER_MAX) * 100);

    btn.classList.remove('is-ready', 'is-active');

    if (activeFlag) {
      btn.classList.add('is-active');
      const veilEl = document.getElementById('veilFeverMask');
      if (veilEl) veilEl.style.width = '0%';
      if (lbl) lbl.textContent = viewingMyTurn ? '피버 폭주 중! (x1.65)' : '상대 피버 폭주 중!';
      if (fill) fill.style.width = '100%';
      if (pctEl) pctEl.textContent = 'ACTIVE';
      if (gridEl) gridEl.classList.toggle('fever-board-active', showBoardFeverGlow);
      if (auraFrame) {
        if (viewingMyTurn) auraFrame.classList.remove('hidden');
        else auraFrame.classList.add('hidden');
      }
    } else {
      const veilEl = document.getElementById('veilFeverMask');
      if (veilEl) veilEl.style.width = `${Math.max(0, 100 - pct)}%`;
      if (lbl) lbl.textContent = viewingMyTurn ? `연쇄 충전 (${capped}/${FEVER_MAX})` : `상대 충전 (${capped}/${FEVER_MAX})`;
      if (fill) fill.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (gridEl) gridEl.classList.remove('fever-board-active');
      if (auraFrame) auraFrame.classList.add('hidden');
    }
  }

  window.activateManualFever = function() {
    if (!inBattle) return;
    if (isFeverActive) {
      toast('현재 RIFT FEVER 폭주 중입니다! (연쇄 데미지 x1.65 & 시간 +3초)');
      return;
    }
    toast(`연쇄 콤보로 피버 게이지 100% 도달 시 즉시 발동! (${feverChainCharge}/16)`);
  };

  function triggerMythicFeverMode() {
    if (isFeverActive) return;
    if (ally && ally.silenceTurns > 0) {
      toast(`🔇 침묵 상태(${ally.silenceTurns}턴)로 피버 발동이 봉인되었습니다!`);
      return;
    }
    isFeverActive = true;
    if (isSoloRaidMode()) {
      const raidCap = (activeBattleContext.mode === 'gold_dungeon') ? 60.0 : TRANSCEND_RAID_CONFIG.timeLimitSec;
      turnTimeLeft = Math.min(raidCap, turnTimeLeft + 3.0);
    } else {
      const totalSec = +(BASE_TURN_SEC + (ally.links.extraTime || 0)).toFixed(1);
      turnTimeLeft = Math.min(totalSec + 3.0, turnTimeLeft + 3.0);
    }
    updateFeverHUD();
    renderPuzzleBoard();

    SFX.ult();
    triggerHaptic([80, 40, 140]);
    triggerFullAppShake(true, false);

    PuzzleVFX.burstFeverSupernova();
    const battleEl = document.getElementById('battleScreen');
    if (battleEl) {
      const oldFv = battleEl.querySelector('.fever-banner-overlay');
      if (oldFv) oldFv.remove();

      const ov = document.createElement('div');
      ov.className = 'fever-banner-overlay';
      ov.innerHTML = `
        <img src="images/banners/fever_banner.webp?v=171" alt="FEVER!" />
        <div style="
          margin-top: 2px;
          display: inline-block;
          background: rgba(15, 23, 42, 0.90);
          border: 1.5px solid #fde047;
          color: #fef08a;
          font-size: 0.78rem;
          font-weight: 900;
          padding: 3px 14px;
          border-radius: 99px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.85);
        ">연쇄 배율 UP · 제한시간 +3.0s</div>
      `;
      battleEl.appendChild(ov);
      setTimeout(() => ov.remove(), 1450);
    }
    toast('🔥 RIFT FEVER 발동! (연쇄 데미지 증폭 & 제한시간 +3.0초)!');
  }

  let ally = { hero: null, hp: 2500, maxHp: 2500, atk: 120, ult: 0, links: null };
  let enemy = { hero: null, name: '', hp: 2500, maxHp: 2500, atk: 120, ult: 0 };

  function createNewFallingTile() {
    const t = TILES[Math.floor(Math.random() * TILES.length)].id;
    const r = Math.random();
    const sp = r < 0.01 ? 'line' : (r < 0.02 ? 'bomb' : null);
    return { type: t, special: sp, frozen: false, isNew: true };
  }

  function fillEntireBoardClean() {
    grid = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => ({
      type: TILES[Math.floor(Math.random() * TILES.length)].id, special: null, frozen: false, isNew: false
    })));
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        while (
          (c >= 2 && grid[r][c].type === grid[r][c - 1].type && grid[r][c].type === grid[r][c - 2].type) ||
          (r >= 2 && grid[r][c].type === grid[r - 1][c].type && grid[r][c].type === grid[r - 2][c].type)
        ) {
          grid[r][c].type = TILES[Math.floor(Math.random() * TILES.length)].id;
        }
      }
    }
    ensurePlayableBoard(true);
  }

  const TYPE_TO_CHAR = { fire: 'F', ice: 'I', leaf: 'L', bolt: 'B', dark: 'D' };
  const CHAR_TO_TYPE = { F: 'fire', I: 'ice', L: 'leaf', B: 'bolt', D: 'dark' };
  let enemySpecTimer = null;

  const DEBUFF_TO_CODE = { frozen: 'Z', blind: 'B', timebomb: 'F', poison: 'X', shock: 'S' };
  const CODE_TO_DEBUFF = { Z: 'frozen', B: 'blind', F: 'timebomb', X: 'poison', S: 'shock' };
  const SPEC_TO_CODE   = { line: 'L', bomb: 'M', nova: 'N' };
  const CODE_TO_SPEC   = { L: 'line', M: 'bomb', N: 'nova' };

  function serializeCurrentGrid() {
    let boardOut = '';
    let debuffOut = '';
    let specOut = '';
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r] && grid[r][c];
        boardOut += cell ? (TYPE_TO_CHAR[cell.type] || 'F') : 'F';
        if (!cell) {
          debuffOut += '_';
          specOut += '_';
        } else {
          const dbKey = cell.frozen ? 'frozen' : (cell.debuff || '');
          debuffOut += DEBUFF_TO_CODE[dbKey] || '_';
          specOut += SPEC_TO_CODE[cell.special] || '_';
        }
      }
    }
    return { boardStr: boardOut, debuffStr: debuffOut, specStr: specOut };
  }

  let myBoardSyncSeq = 0;
  let lastEnemyBoardSyncSeq = -1;
  let mpTurnEpoch = 0;
  let lastBoardWriteAt = 0;
  let pendingBoardTimer = null;
  let latestPendingBoardArgs = null;

  function flushBoardSnapshotNow(popKeys, combo, scoreDmg) {
    if (!isMulti || !mpRoomRef || !mpRoomRole || !inBattle) return;
    if (pendingBoardTimer) {
      clearTimeout(pendingBoardTimer);
      pendingBoardTimer = null;
    }
    latestPendingBoardArgs = null;
    const now = Date.now();
    lastBoardWriteAt = now;
    myBoardSyncSeq++;
    const snap = serializeCurrentGrid();
    mpRoomRef.child('liveBoard').set({
      seq: myBoardSyncSeq,
      turnEpoch: mpTurnEpoch,
      boardStr: snap.boardStr,
      debuffStr: snap.debuffStr,
      specStr: snap.specStr,
      popKeys: (popKeys || []).slice(0, 36),
      combo: combo || 0,
      scoreDmg: scoreDmg || 0,
      feverCharge: feverChainCharge,
      isFever: isFeverActive,
      senderSid: sessionPlayerId,
      ts: now
    }).catch(() => {});
  }

  let lastBroadcastBoardSig = '';
  function broadcastMyBoardSnapshot(popKeys, combo, scoreDmg, forceImmediate = false) {
    if (!isMulti || !mpRoomRef || !mpRoomRole || !inBattle) return;
    const snapPreview = serializeCurrentGrid();
    const sig = `${snapPreview.boardStr}|${snapPreview.debuffStr}|${snapPreview.specStr}|${(popKeys || []).join(',')}|${combo || 0}|${scoreDmg || 0}|${feverChainCharge}|${isFeverActive ? 1 : 0}`;
    if (!forceImmediate && sig === lastBroadcastBoardSig) return;
    lastBroadcastBoardSig = sig;
    const minIntervalMs = 120;
    const elapsed = Date.now() - lastBoardWriteAt;
    if (forceImmediate || elapsed >= minIntervalMs) {
      flushBoardSnapshotNow(popKeys, combo, scoreDmg);
      return;
    }
    latestPendingBoardArgs = {
      popKeys: (popKeys || []).slice(0, 36),
      combo: combo || 0,
      scoreDmg: scoreDmg || 0
    };
    if (!pendingBoardTimer) {
      pendingBoardTimer = setTimeout(() => {
        pendingBoardTimer = null;
        if (latestPendingBoardArgs && inBattle && isMulti) {
          const args = latestPendingBoardArgs;
          flushBoardSnapshotNow(args.popKeys, args.combo, args.scoreDmg);
        }
      }, Math.max(20, minIntervalMs - elapsed));
    }
  }

  function renderEnemySpectatorBoard(boardStr, popKeys = [], combo = 1, estDmg = 0, enemyDebuffList = [], specStr = '') {
    if (!inBattle || isMyTurn) return;
    enemyTurnScoreDmg = Math.max(0, Math.round(estDmg || 0));
    const chargeEl = document.getElementById('txtTurnCharge');
    if (chargeEl) {
      chargeEl.style.color = '#fb923c';
      chargeEl.textContent = `상대 누적 공격: ${enemyTurnScoreDmg.toLocaleString()}`;
    }

    const gridEl = document.getElementById('puzzleGrid');
    const containerEl = document.getElementById('boardContainer');
    if (!gridEl || !containerEl) return;

    if (!gridEl.classList.contains('spectator-enemy-board')) {
      gridEl.classList.add('spectator-enemy-board');
    }
    const popSet = popKeys.length ? new Set(popKeys) : null;
    const existingTiles = gridEl.children;

    if (existingTiles.length === ROWS * COLS) {
      for (let flatIdx = 0; flatIdx < ROWS * COLS; flatIdx++) {
        const tileEl = existingTiles[flatIdx];
        const ch = (boardStr && boardStr[flatIdx]) || 'F';
        const t = CHAR_TO_TYPE[ch] || 'fire';
        const r = (flatIdx / COLS) | 0;
        const c = flatIdx % COLS;
        const isPop = popSet ? popSet.has(`${r},${c}`) : false;
        const dbKind = enemyDebuffList[flatIdx] || '';
        const spKind = (specStr && CODE_TO_SPEC[specStr[flatIdx]]) || '';
        const spCls = spKind ? `sp-${spKind}` : '';
        const dbCls = dbKind === 'frozen' ? 'frozen' : (dbKind ? `debuff-${dbKind}` : '');
        const nextCls = ['tile', spCls, isPop ? 'pop' : '', dbCls].filter(Boolean).join(' ');
        if (tileEl.className !== nextCls) tileEl.className = nextCls;
        const specDbIco = { frozen: '❄', blind: '🌑', timebomb: '💣', poison: '☠', shock: '⚡' }[dbKind] || '';
        const sigKey = `${spKind}|${t}|${dbKind}`;
        if (tileEl.dataset.specSig !== sigKey) {
          tileEl.dataset.specSig = sigKey;
          const coreHtml = spKind ? getSpecialTileSVG(spKind) : renderCuteBlockSVG(t);
          const badgeHtml = specDbIco
            ? `<span style="position:absolute;top:1px;left:1px;background:rgba(9,13,24,0.88);border:1px solid #cbd5e1;border-radius:6px;padding:0 3px;font-size:0.60rem;line-height:1.15;font-weight:900;color:#fff;z-index:6;pointer-events:none;">${specDbIco}</span>`
            : '';
          tileEl.innerHTML = `${coreHtml}${badgeHtml}`;
        }
      }
    } else {
      let buf = '';
      for (let flatIdx = 0; flatIdx < ROWS * COLS; flatIdx++) {
        const ch = (boardStr && boardStr[flatIdx]) || 'F';
        const t = CHAR_TO_TYPE[ch] || 'fire';
        const dbKind = enemyDebuffList[flatIdx] || '';
        const dbCls = dbKind === 'frozen' ? 'frozen' : (dbKind ? `debuff-${dbKind}` : '');
        buf += `<div class="tile ${dbCls}" style="pointer-events:none;">${renderCuteBlockSVG(t)}</div>`;
      }
      gridEl.innerHTML = buf;
    }

    let badge = containerEl.querySelector('.spectator-live-hud');
    if (!badge) {
      badge = document.createElement('div');
      badge.className = 'spectator-live-hud';
      containerEl.appendChild(badge);
    }
    const shortEnemyName = (enemy.name || '').replace(/^ST\.\d+\s*/, '');
    badge.innerHTML = `<span class="spectator-live-dot"></span> LIVE 관전 · ${shortEnemyName} ${combo >= 2 ? `(${combo} COMBO!)` : ''}`;
  }

  function clearEnemySpectatorState() {
    clearInterval(enemySpecTimer);
    enemySpecTimer = null;
    const gridEl = document.getElementById('puzzleGrid');
    if (gridEl) gridEl.classList.remove('spectator-enemy-board');
    const containerEl = document.getElementById('boardContainer');
    if (containerEl) {
      const badge = containerEl.querySelector('.spectator-live-hud');
      if (badge) badge.remove();
    }
  }

  function renderPuzzleBoard(poppingKeys = null) {
    const el = document.getElementById('puzzleGrid');
    let html = '';
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        if (!cell) {
          html += `<div class="tile" data-r="${r}" data-c="${c}"></div>`;
          continue;
        }
        const isSel = sel && sel.r === r && sel.c === c;
        const isPop = poppingKeys && poppingKeys.has(`${r},${c}`);
        const dropCls = cell.isNew ? 'drop-in' : '';
        cell.isNew = false;

        let spCls = '';
        let spSvg = '';
        if (cell.special === 'line' || cell.special === 'bomb' || cell.special === 'nova') {
          spCls = `sp-${cell.special}`;
          spSvg = getSpecialTileSVG(cell.special);
        }
        const spBounceCls = cell.justSpawnedSpecial ? 'sp-spawn-bounce' : '';
        cell.justSpawnedSpecial = false;

        const debuffCls = [
          cell.frozen ? 'frozen' : '',
          cell.debuff === 'blind' ? 'debuff-blind' : '',
          cell.debuff === 'timebomb' ? 'debuff-timebomb' : '',
          cell.debuff === 'shock' ? 'debuff-shock' : '',
          cell.debuff === 'poison' ? 'debuff-poison' : '',
          cell.debuff === 'doom' ? 'debuff-doom' : ''
        ].filter(Boolean).join(' ');
        const fvBadge = (isFeverActive && !cell.debuff && !cell.frozen && !cell.special && (r + c) % 3 === 0) ? `<span class="fever-x3-badge">x3</span>` : '';
        const dbKey = cell.frozen ? 'frozen' : (cell.debuff || '');
        const dbRem = dbKey ? (cell.debuffTurns || cell.blindTurns || 2) : 0;
        const dbMeta = {
          frozen: { ico: '❄', bg: '#0284c7', bd: '#7dd3fc' },
          blind:  { ico: '🌑', bg: '#334155', bd: '#cbd5e1' },
          timebomb: { ico: '💣', bg: '#dc2626', bd: '#fde047' },
          poison: { ico: '☠', bg: '#15803d', bd: '#86efac' },
          shock:  { ico: '⚡', bg: '#ca8a04', bd: '#fef08a' },
          doom:   { ico: '💀', bg: '#9f1239', bd: '#fda4af' }
        }[dbKey];
        const debuffBadge = dbMeta
          ? `<span style="position:absolute;top:1px;left:1px;background:${dbMeta.bg};border:1.5px solid ${dbMeta.bd};border-radius:6px;padding:0 3px;font-size:0.62rem;line-height:1.15;font-weight:900;color:#fff;z-index:6;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,0.85);">${dbMeta.ico}</span><span style="position:absolute;bottom:1px;right:2px;background:rgba(9,13,24,0.92);border:1px solid ${dbMeta.bd};border-radius:5px;padding:0 3px;font-size:0.56rem;line-height:1.15;font-weight:900;color:#fef08a;z-index:6;pointer-events:none;">${dbRem}T</span>`
          : '';
        const coreVisual = cell.special ? spSvg : renderCuteBlockSVG(cell.type);
        html += `<div class="tile ${spCls} ${spBounceCls} ${dropCls} ${isSel ? 'sel' : ''} ${isPop ? 'pop' : ''} ${debuffCls}"
          data-r="${r}" data-c="${c}">${fvBadge}${coreVisual}${debuffBadge}</div>`;
      }
    }
    el.innerHTML = html;

    if (inBattle && ally) {
      renderStatusPills('bAllyStatusRow', ally);
    }

    if (!el.dataset.boundGridDelegation) {
      el.dataset.boundGridDelegation = '1';
      el.addEventListener('pointerdown', (ev) => {
        if (!inBattle || !isMyTurn || resolving || isBattlePaused) return;
        const node = ev.target && ev.target.closest ? ev.target.closest('.tile') : null;
        if (!node || !el.contains(node)) return;
        ev.preventDefault();
        const r = parseInt(node.dataset.r, 10);
        const c = parseInt(node.dataset.c, 10);
        startTileDrag(r, c, ev, node);
      });
    }
  }

  let dragState = null;

  function startTileDrag(r, c, ev, node) {
    const cell = grid[r][c];
    if (!cell) return;

    if (cell.frozen) {
      sel = null;
      SFX.invalid();
      node.classList.remove('snap-back');
      void node.offsetWidth;
      node.classList.add('snap-back');
      toast('❄ 빙결 블록은 이동 불가! 같은 색 블록을 매칭해 함께 터뜨리세요!');
      return;
    }

    SFX.select();
    const gridEl = document.getElementById('puzzleGrid');
    const gridRect = gridEl.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    const cellStep = rect.width + 5;
    node.classList.add('dragging');
    node.style.transform = 'translate3d(0px, 0px, 0) scale(1.16)';

    dragState = {
      pointerId: ev.pointerId,
      r,
      c,
      startX: ev.clientX,
      startY: ev.clientY,
      gridRect,
      cellStep,
      moved: false,
      targetR: -1,
      targetC: -1,
      hoverNode: null,
      node
    };
  }

  let dragRafPending = false;
  let latestDragX = 0;
  let latestDragY = 0;

  function applyDragFrame() {
    dragRafPending = false;
    if (!dragState) return;
    if (!inBattle || !isMyTurn || resolving) {
      cleanupDragState();
      return;
    }

    const rawDx = latestDragX - dragState.startX;
    const rawDy = latestDragY - dragState.startY;
    if (Math.abs(rawDx) > 6 || Math.abs(rawDy) > 6) dragState.moved = true;

    const maxStep = dragState.cellStep;
    let visualDx = 0;
    let visualDy = 0;
    let tr = dragState.r;
    let tc = dragState.c;
    const DEADZONE = 16;

    if (Math.abs(rawDx) >= Math.abs(rawDy)) {
      const dir = rawDx >= 0 ? 1 : -1;
      const nextCell = (tc + dir >= 0 && tc + dir < COLS) ? grid[tr][tc + dir] : null;
      const canMove = !!nextCell && !nextCell.frozen;
      const damp = canMove ? 1.0 : 0.22;
      visualDx = Math.max(-maxStep, Math.min(maxStep, rawDx * damp));
      if (canMove && Math.abs(rawDx) >= DEADZONE) tc += dir;
    } else {
      const dir = rawDy >= 0 ? 1 : -1;
      const nextCell = (tr + dir >= 0 && tr + dir < ROWS) ? grid[tr + dir][tc] : null;
      const canMove = !!nextCell && !nextCell.frozen;
      const damp = canMove ? 1.0 : 0.22;
      visualDy = Math.max(-maxStep, Math.min(maxStep, rawDy * damp));
      if (canMove && Math.abs(rawDy) >= DEADZONE) tr += dir;
    }

    dragState.node.style.transform = `translate3d(${visualDx.toFixed(1)}px, ${visualDy.toFixed(1)}px, 0) scale(1.16)`;

    const validTarget = (tr !== dragState.r || tc !== dragState.c);
    if (!validTarget || tr !== dragState.targetR || tc !== dragState.targetC) {
      if (dragState.hoverNode) {
        dragState.hoverNode.classList.remove('drag-target-hover');
        dragState.hoverNode = null;
      }
      if (validTarget) {
        const gridEl = document.getElementById('puzzleGrid');
        const hNode = gridEl ? gridEl.children[tr * COLS + tc] : null;
        if (hNode) {
          hNode.classList.add('drag-target-hover');
          dragState.hoverNode = hNode;
        }
        dragState.targetR = tr;
        dragState.targetC = tc;
      } else {
        dragState.targetR = -1;
        dragState.targetC = -1;
      }
    }
  }

  function updateDragFromCoords(clientX, clientY) {
    if (!dragState) return;
    latestDragX = clientX;
    latestDragY = clientY;
    if (!dragRafPending) {
      dragRafPending = true;
      requestAnimationFrame(applyDragFrame);
    }
  }

  function finishTileDrag(ev) {
    if (!dragState) return;
    if (ev && ev.pointerId !== undefined && dragState.pointerId !== undefined && ev.pointerId !== dragState.pointerId) {
      return;
    }
    const { r, c, moved, targetR, targetC } = dragState;
    cleanupDragState();

    if (!inBattle || !isMyTurn || resolving || isBattlePaused) return;

    if (targetR !== -1 && targetC !== -1) {
      sel = null;
      executeSwap(r, c, targetR, targetC);
      return;
    }

    if (!moved) {
      if (!sel) {
        sel = { r, c };
        renderPuzzleBoard();
      } else {
        const dr = Math.abs(sel.r - r);
        const dc = Math.abs(sel.c - c);
        if (dr + dc === 1) {
          const targetCell = grid[r][c];
          if (targetCell && targetCell.frozen) {
            SFX.invalid();
            toast('빙결된 블록과는 위치를 바꿀 수 없습니다!');
            sel = null;
            renderPuzzleBoard();
            return;
          }
          const r1 = sel.r, c1 = sel.c;
          sel = null;
          executeSwap(r1, c1, r, c);
        } else if (sel.r === r && sel.c === c) {
          sel = null;
          renderPuzzleBoard();
        } else {
          sel = { r, c };
          renderPuzzleBoard();
        }
      }
    }
  }

  document.addEventListener('pointermove', (ev) => {
    if (!dragState) return;
    if (ev.pointerId !== undefined && dragState.pointerId !== undefined && ev.pointerId !== dragState.pointerId) return;
    ev.preventDefault();
    updateDragFromCoords(ev.clientX, ev.clientY);
  }, { passive: false });

  document.addEventListener('pointerup', finishTileDrag);
  document.addEventListener('pointercancel', (ev) => {
    finishTileDrag(ev);
  });

  function cleanupDragState() {
    if (dragState) {
      if (dragState.node) {
        dragState.node.classList.remove('dragging');
        dragState.node.style.transform = '';
      }
      if (dragState.hoverNode) {
        dragState.hoverNode.classList.remove('drag-target-hover');
      }
    }
    dragState = null;
  }

  function canTileSwap(cell) {
    return !!cell && !cell.frozen;
  }

  function hasPossibleMove() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const a = grid[r][c];
        if (!canTileSwap(a)) continue;
        if (a.special) return true;

        const dirs = [[0, 1], [1, 0]];
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= ROWS || nc >= COLS) continue;
          const b = grid[nr][nc];
          if (!canTileSwap(b)) continue;
          if (b.special) return true;
          if (a.type === b.type) continue;

          grid[r][c] = b;
          grid[nr][nc] = a;
          const found = detectMatches().matched.size > 0;
          grid[r][c] = a;
          grid[nr][nc] = b;
          if (found) return true;
        }
      }
    }
    return false;
  }

  async function ensurePlayableBoard(silent = false) {
    let tries = 0;
    while (!hasPossibleMove() && tries < 25) {
      tries++;
      const pool = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (grid[r][c]) pool.push(grid[r][c]);
        }
      }
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      let idx = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const tile = pool[idx++];
          if (tile) tile.isNew = true;
          grid[r][c] = tile;
        }
      }
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          while (
            (c >= 2 && grid[r][c].type === grid[r][c - 1].type && grid[r][c].type === grid[r][c - 2].type) ||
            (r >= 2 && grid[r][c].type === grid[r - 1][c].type && grid[r][c].type === grid[r - 2][c].type)
          ) {
            grid[r][c].type = TILES[Math.floor(Math.random() * TILES.length)].id;
          }
        }
      }
    }
    if (tries > 0) {
      renderPuzzleBoard();
      if (!silent) {
        SFX.specialBomb();
        toast('더 이상 깰 수 있는 블록이 없어 보드를 자동 재배열했습니다!');
        await sleep(320);
      }
    }
  }

  function isTileMatchable(cell) {
    return !!cell && !cell.special;
  }

  function expandSpecialDetonations(matchedSet, boardGrid = grid) {
    const queue = Array.from(matchedSet);
    while (queue.length > 0) {
      const key = queue.pop();
      const [mr, mc] = key.split(',').map(Number);
      const cell = boardGrid[mr] && boardGrid[mr][mc];
      if (!cell || !cell.special) continue;
      if (cell.special === 'line') {
        for (let i = 0; i < COLS; i++) {
          if (boardGrid[mr][i] && !matchedSet.has(`${mr},${i}`)) { matchedSet.add(`${mr},${i}`); queue.push(`${mr},${i}`); }
        }
        for (let i = 0; i < ROWS; i++) {
          if (boardGrid[i][mc] && !matchedSet.has(`${i},${mc}`)) { matchedSet.add(`${i},${mc}`); queue.push(`${i},${mc}`); }
        }
      } else if (cell.special === 'bomb') {
        for (let rr = mr - 1; rr <= mr + 1; rr++) {
          for (let cc = mc - 1; cc <= mc + 1; cc++) {
            if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && boardGrid[rr][cc] && !matchedSet.has(`${rr},${cc}`)) {
              matchedSet.add(`${rr},${cc}`); queue.push(`${rr},${cc}`);
            }
          }
        }
      } else if (cell.special === 'nova') {
        const targetType = cell.novaTargetType || cell.type;
        for (let rr = 0; rr < ROWS; rr++) {
          for (let cc = 0; cc < COLS; cc++) {
            if (boardGrid[rr][cc] && boardGrid[rr][cc].type === targetType && !matchedSet.has(`${rr},${cc}`)) {
              matchedSet.add(`${rr},${cc}`); queue.push(`${rr},${cc}`);
            }
          }
        }
      }
    }
  }

  function countActiveSpecialTiles(boardGrid = grid) {
    let cnt = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (boardGrid[r] && boardGrid[r][c] && boardGrid[r][c].special) cnt++;
      }
    }
    return cnt;
  }

  function detectMatches(boardGrid = grid) {
    const matched = new Set();
    const specialSpawns = [];
    const matchedColors = [];

    for (let r = 0; r < ROWS; r++) {
      let c = 0;
      while (c < COLS) {
        if (!isTileMatchable(boardGrid[r][c])) { c++; continue; }
        let end = c + 1;
        while (end < COLS && isTileMatchable(boardGrid[r][end]) && boardGrid[r][end].type === boardGrid[r][c].type) end++;
        const len = end - c;
        if (len >= 3) {
          matchedColors.push(boardGrid[r][c].type);
          for (let k = c; k < end; k++) {
            matched.add(`${r},${k}`);
          }
        }
        c = end;
      }
    }

    for (let c = 0; c < COLS; c++) {
      let r = 0;
      while (r < ROWS) {
        if (!isTileMatchable(boardGrid[r][c])) { r++; continue; }
        let end = r + 1;
        while (end < ROWS && isTileMatchable(boardGrid[end][c]) && boardGrid[end][c].type === boardGrid[r][c].type) end++;
        const len = end - r;
        if (len >= 3) {
          matchedColors.push(boardGrid[r][c].type);
          for (let k = r; k < end; k++) {
            matched.add(`${k},${c}`);
          }
        }
        r = end;
      }
    }

    expandSpecialDetonations(matched, boardGrid);
    return { matched, specialSpawns, matchedColors };
  }

  async function resolveLeftoverMatchesNow(grantScore = true) {
    let safetyPass = 0;
    let leftover = detectMatches();
    while (leftover && leftover.matched && leftover.matched.size > 0 && safetyPass < 25 && inBattle) {
      safetyPass++;
      if (grantScore) {
        swipeChainCount++;
        if (swipeChainCount > maxTurnChain) maxTurnChain = swipeChainCount;
        const cnt = leftover.matched.size;
        const chainScale = 1 + ((ally && ally.links && ally.links.comboBonus) || 0);
        const c = swipeChainCount - 1;
        const baseChainMult = 1 + (c * 0.22 + c * c * 0.035) * chainScale;
        const mult = +(baseChainMult * (isFeverActive ? 1.50 : 1.0)).toFixed(2);
        const addD = Math.round((ally ? ally.atk : 100) * (0.11 + cnt * 0.045) * mult);
        turnScoreDmg += addD;
        SFX.match(Math.min(6, swipeChainCount));
        PuzzleVFX.burstMatch(leftover.matched, swipeChainCount, isFeverActive);
        if (swipeChainCount >= 2) showBoardComboPopup(swipeChainCount, mult);
        renderPuzzleBoard(leftover.matched);
        updateTurnHUD();
        await sleep(180);
      }
      leftover.matched.forEach(k => {
        const [lr, lc] = k.split(',').map(Number);
        if (grid[lr] && grid[lr][lc]) {
          if (grid[lr][lc].debuff === 'doom') {
            grid[lr][lc].debuff = null;
            updateSoloDoomBanner();
          }
          grid[lr][lc] = null;
        }
      });
      for (let c = 0; c < COLS; c++) {
        const col = [];
        for (let r = ROWS - 1; r >= 0; r--) if (grid[r][c]) col.push(grid[r][c]);
        while (col.length < ROWS) col.push(createNewFallingTile());
        for (let r = ROWS - 1, idx = 0; r >= 0; r--, idx++) grid[r][c] = col[idx];
      }
      renderPuzzleBoard();
      if (isMulti) {
        broadcastMyBoardSnapshot([], swipeChainCount, turnScoreDmg);
      }
      await sleep(160);
      leftover = detectMatches();
    }
  }

  // Idle board match watchdog: guarantees 3+ same-color blocks never sit unpopped
  setInterval(() => {
    if (!inBattle || !isMyTurn || resolving || isCutscenePlaying || isBattlePaused || dragState) return;
    const chk = detectMatches();
    if (chk && chk.matched && chk.matched.size > 0) {
      resolving = true;
      resolveLeftoverMatchesNow(true).finally(() => {
        resolving = false;
        updateTurnHUD();
      });
    }
  }, 260);

  async function executeSwap(r1, c1, r2, c2) {
    try {
    resolving = true;
    swipeChainCount = 0;
    PuzzleVFX.resetChainAnchor();
    const tA = grid[r1][c1], tB = grid[r2][c2];
    grid[r1][c1] = tB;
    grid[r2][c2] = tA;
    SFX.swap();
    renderPuzzleBoard();
    if (isMulti) {
      broadcastMyBoardSnapshot([], swipeChainCount, turnScoreDmg, true);
    }

    let forcedMatch = null;
    if ((tA && tA.special) || (tB && tB.special)) {
      forcedMatch = new Set();
      if (tA && tA.special) {
        if (tA.special === 'nova' && tB) tA.novaTargetType = tB.type;
        forcedMatch.add(`${r2},${c2}`);
      }
      if (tB && tB.special) {
        if (tB.special === 'nova' && tA) tB.novaTargetType = tA.type;
        forcedMatch.add(`${r1},${c1}`);
      }
      const baseChain = detectMatches();
      baseChain.matched.forEach(k => forcedMatch.add(k));
      expandSpecialDetonations(forcedMatch, grid);
    }

    let res = forcedMatch ? { matched: forcedMatch, specialSpawns: [], matchedColors: [(tB && tB.type) || (tA && tA.type) || 'fire'] } : detectMatches();
    if (res.matched.size === 0) {
      SFX.invalid();
      await sleep(190);
      grid[r2][c2] = tB;
      grid[r1][c1] = tA;
      renderPuzzleBoard();
      const gridEl = document.getElementById('puzzleGrid');
      const n1 = gridEl.querySelector(`.tile[data-r="${r1}"][data-c="${c1}"]`);
      const n2 = gridEl.querySelector(`.tile[data-r="${r2}"][data-c="${c2}"]`);
      if (n1) n1.classList.add('snap-back');
      if (n2) n2.classList.add('snap-back');
      await sleep(160);
      resolving = false;
      return;
    }

    while (res.matched.size > 0 && inBattle && (isMyTurn || turnTimeLeft <= 0)) {
      swipeChainCount++;
      if (swipeChainCount === 1 && ally.links && ally.links.firstMatchComboBonus > 0) {
        swipeChainCount += ally.links.firstMatchComboBonus;
      }
      if (swipeChainCount > maxTurnChain) maxTurnChain = swipeChainCount;
      const count = res.matched.size;

      const FEVER_TARGET = 16;
      if (!isFeverActive) {
        const feverStepGain = swipeChainCount >= 2 ? 2 : 1;
        feverChainCharge = Math.min(FEVER_TARGET, feverChainCharge + feverStepGain);
        if (feverChainCharge >= FEVER_TARGET) {
          triggerMythicFeverMode();
        } else {
          updateFeverHUD();
        }
      } else {
        updateFeverHUD();
      }

      const chainScale = 1 + (ally.links.comboBonus || 0);
      const c = swipeChainCount - 1;
      const baseChainMult = 1 + (c * 0.22 + c * c * 0.035) * chainScale;
      const mult = +(baseChainMult * (isFeverActive ? 1.50 : 1.0)).toFixed(2);

      let elemMult = 1.0;
      if (res.matchedColors && res.matchedColors.length > 0) {
        const col = res.matchedColors[0];
        elemMult += (ally.links.elemBonus[col] || 0);
      }
      let hasSpecialPopped = false;
      for (const mk of res.matched) {
        const [sr, sc] = mk.split(',').map(Number);
        if (grid[sr] && grid[sr][sc] && grid[sr][sc].special) { hasSpecialPopped = true; break; }
      }
      const spBonusMult = (hasSpecialPopped && ally.links && ally.links.specialTileDmgPct > 0)
        ? (1 + ally.links.specialTileDmgPct) : 1.0;

      const atkBuffMult = (ally.atkBuffTurns > 0 && ally.atkBuffPct > 0) ? (1 + ally.atkBuffPct) : 1.0;
      const addDmg = Math.round(ally.atk * atkBuffMult * (0.11 + count * 0.045) * mult * elemMult * spBonusMult);
      turnScoreDmg += addDmg;

      // Poseidon Leader: Water (ice) 4+ simultaneous match -> Tidal bonus hit (ATK 65%) + Freeze +1
      let stepTotalRaw = addDmg;
      const isPoseidonTr = !!(ally.hero && ally.hero.id === 'poseidon' && ally.hero.transcended);
      const minIceOrbs = isPoseidonTr ? 4 : 5;
      if (ally.links && ally.links.iceMatch4Tidal && count >= minIceOrbs && res.matchedColors && res.matchedColors.includes('ice')) {
        const tidalRatio = Math.min(0.65, 0.10 + (count - minIceOrbs) * 0.05);
        const tidalPct = Math.round(tidalRatio * 100);
        const tidalBonus = Math.round(ally.atk * tidalRatio);
        turnScoreDmg += tidalBonus;
        stepTotalRaw += tidalBonus;
        turnExtraFreeze = (turnExtraFreeze || 0) + 1;
        toast(`🌊 해일 +${tidalBonus} (ATK ${tidalPct}%) · 빙결 +1`);
      }
      if (isSoloRaidMode()) {
        applySoloImmediatePuzzleStrike(stepTotalRaw, swipeChainCount);
      }
      if (ally.hero.hasUlt) {
        const gainUlt = 2 + count * 0.9 + Math.min(6, swipeChainCount - 1) * 1.4;
        ally.ult = Math.min(100, ally.ult + gainUlt);
      }
      if (swipeChainCount >= 3) {
        const isFirstTrigger = !turnComboTriggered;
        turnComboTriggered = true;
        triggerElementalComboTrait(ally.hero?.elem || 'fire', swipeChainCount, isFirstTrigger);
      }

      SFX.match(swipeChainCount);
      PuzzleVFX.burstMatch(res.matched, swipeChainCount, isFeverActive);
      if (swipeChainCount >= 2) {
        showBoardComboPopup(swipeChainCount, mult);
      }
      // Combo haptics handled cleanly on 3, 5, 7, 8, 9, and 10+ combos
      if (res.matched.size >= 6) SFX.specialBomb();
      renderPuzzleBoard(res.matched);
      updateTurnHUD();
      if (isMulti) {
        broadcastMyBoardSnapshot(Array.from(res.matched), swipeChainCount, turnScoreDmg);
      }
      await sleep(swipeChainCount >= 6 ? 380 : 280);

      let thawedCount = 0;
      let poppedPoisonCount = 0;
      let poppedShockCount = 0;
      let poppedBurnCount = 0;
      for (const k of res.matched) {
        const [pr, pc] = k.split(',').map(Number);
        const curTile = grid[pr][pc];
        if (curTile) {
          if (curTile.frozen) {
            curTile.frozen = false;
            thawedCount++;
          }
          if (curTile.debuff === 'poison') poppedPoisonCount++;
          else if (curTile.debuff === 'shock') poppedShockCount++;
          else if (curTile.debuff === 'timebomb') poppedBurnCount++;
          else if (curTile.debuff === 'doom') {
            curTile.debuff = null;
            SFX.iceBreak();
            updateSoloDoomBanner();
          }
        }
        [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
          const nr = pr + dr, nc = pc + dc;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] && !res.matched.has(`${nr},${nc}`)) {
            if (grid[nr][nc].debuff === 'blind') {
              grid[nr][nc].debuff = null;
              grid[nr][nc].blindTurns = 0;
              grid[nr][nc].debuffTurns = 0;
            }
          }
        });
        grid[pr][pc] = null;
      }
      if (thawedCount > 0) {
        SFX.iceBreak();
        toast(`❄ 빙결 블록 ${thawedCount}칸 파괴 해제!`);
      }
      if (poppedPoisonCount > 0) {
        const pInfo = applyCharDot(ally, 'poison', enemy.atk, 3);
        updateBattleBars();
        if (pInfo) toast(`☠ 독 블록 폭발! 3턴간 지속 독 피해 (${pInfo.dmg}/턴)!`);
      }
      if (poppedShockCount > 0) {
        const drainSec = +(poppedShockCount * 0.5).toFixed(1);
        turnTimeLeft = Math.max(0.2, turnTimeLeft - drainSec);
        SFX.invalid();
        toast(`⚡ 전기 블록 ${poppedShockCount}개 폭발! 제한시간 -${drainSec}초 감소!`);
      }
      if (poppedBurnCount > 0) {
        SFX.iceBreak();
        toast(`💣 시한폭탄 ${poppedBurnCount}개 안전 해체!`);
      }
      for (const sp of res.specialSpawns) {
        if (!grid[sp.r][sp.c]) {
          grid[sp.r][sp.c] = { type: sp.color, special: sp.spType, frozen: false, isNew: true, justSpawnedSpecial: true };
          PuzzleVFX.spawnSpecialVfx(sp.r, sp.c, sp.spType);
        }
      }

      for (let c = 0; c < COLS; c++) {
        const survivors = [];
        for (let r = ROWS - 1; r >= 0; r--) {
          if (grid[r][c]) survivors.push(grid[r][c]);
        }
        while (survivors.length < ROWS) {
          survivors.push(createNewFallingTile());
        }
        for (let r = ROWS - 1, idx = 0; r >= 0; r--, idx++) {
          grid[r][c] = survivors[idx];
        }
      }
      renderPuzzleBoard();
      if (isMulti) {
        broadcastMyBoardSnapshot([], swipeChainCount, turnScoreDmg);
      }
      await sleep(280);
      res = detectMatches();
    }

    await ensurePlayableBoard(false);
    await resolveLeftoverMatchesNow(true);
    resolving = false;
    updateTurnHUD();

    } finally {
      resolving = false;
      if (pendingUltCast && inBattle && isMyTurn && ally && ally.hero && ally.hero.hasUlt && ally.ult >= 100) {
        setTimeout(() => {
          if (pendingUltCast && !resolving && inBattle && isMyTurn) {
            triggerAllyOverdrive();
          }
        }, 0);
      }
    }
  }

  function beginMatch(ctx, p2pEnemy = null, presetDice = null) {
    closeModals();
    activeBattleContext = ctx;
    isMulti = ctx.mode === 'multi';

    const build = getSquadBuild();
    resolving = false;
    isCutscenePlaying = false;
    isBattlePaused = false;
    pauseStartedAtMs = 0;
    cleanupDragState();
    feverChainCharge = 0;
    isFeverActive = false;
    pendingUltCast = false;
    enemyFeverCharge = 0;
    isEnemyFeverActive = false;
    updateFeverHUD();
    const isPvpMatch = (ctx.mode === 'multi' || ctx.mode === 'async_pvp');
    const pvpHpScale = isPvpMatch ? 2.55 : 1.0;
    const pvpAtkScale = isPvpMatch ? 0.78 : 1.0;
    const myMatchHp = Math.round(build.totalHp * pvpHpScale);
    const myMatchAtk = Math.round(build.totalAtk * pvpAtkScale);
    const hpBadgeEl = document.getElementById('bHpModeBadge');
    if (hpBadgeEl) {
      hpBadgeEl.textContent = isPvpMatch ? '[대전x2.55]' : '[일반x1.0]';
    }

    ally = {
      hero: build.main,
      hp: myMatchHp,
      maxHp: myMatchHp,
      atk: myMatchAtk,
      ult: build.main.hasUlt ? Math.min(100, build.links.initUlt) : 0,
      links: build.links,
      dots: [],
      hots: [],
      lifestealTurns: 0,
      lifestealRatio: 0
    };

    if (isPvpMatch && p2pEnemy) {
      const baseEh = HEROES.find(x => x.id === p2pEnemy.heroId) || HEROES[2];
      const eh = { ...baseEh, transcended: !!p2pEnemy.transcended };
      const enMatchHp = Math.round((p2pEnemy.maxHp || build.totalHp) * pvpHpScale);
      const enMatchAtk = Math.round((p2pEnemy.atk || build.totalAtk) * pvpAtkScale);
      enemy = {
        hero: eh,
        name: p2pEnemy.label || `유저 · ${eh.name.split(' ').pop()}`,
        hp: enMatchHp,
        maxHp: enMatchHp,
        atk: enMatchAtk,
        ult: 0,
        dots: [],
        hots: [],
        lifestealTurns: 0,
        lifestealRatio: 0,
        boardDebuffs: {}
      };
    } else if (ctx.mode === 'gold_dungeon') {
      const tier = GOLD_DUNGEON_TIERS.find(t => t.key === ctx.tierKey) || GOLD_DUNGEON_TIERS[0];
      const eh = HEROES.find(x => x.id === 'golem') || HEROES[0];
      enemy = {
        hero: eh,
        name: tier.shortLabel,
        hp: tier.maxHp,
        maxHp: tier.maxHp,
        atk: 0,
        ult: 0,
        dmgReduce: tier.dmgReduce,
        dots: [],
        hots: [],
        lifestealTurns: 0,
        lifestealRatio: 0,
        boardDebuffs: {}
      };
    } else if (ctx.mode === 'transcend_raid') {
      const cfg = TRANSCEND_RAID_CONFIG;
      const baseEh = HEROES.find(x => x.id === 'lucifer') || HEROES[0];
      const eh = { ...baseEh, transcended: true };
      enemy = {
        hero: eh,
        name: `[극악] 6성 초월 루시퍼`,
        hp: cfg.maxHp,
        maxHp: cfg.maxHp,
        atk: cfg.atk,
        ult: 0,
        dmgReduce: cfg.dmgReduce,
        dots: [],
        hots: [],
        lifestealTurns: 0,
        lifestealRatio: 0,
        boardDebuffs: {}
      };
    } else if (ctx.mode === 'advent') {
      const adv = ADVENT_RAIDS.find(a => a.id === ctx.adventId) || ADVENT_RAIDS[0];
      const dObj = ADVENT_DIFFS[ctx.diffKey] || ADVENT_DIFFS.normal;
      const eh = HEROES.find(x => x.id === adv.heroId) || HEROES[2];
      const aHp = Math.round(adv.baseHp * dObj.hpMult);
      const aAtk = Math.round(adv.baseAtk * dObj.atkMult);
      const aReduce = (typeof dObj.dmgReduce === 'number') ? dObj.dmgReduce : (adv.dmgReduce || 0);
      enemy = { hero: eh, name: `[${dObj.label}] ${eh.name.split(' ').pop()}`, hp: aHp, maxHp: aHp, atk: aAtk, ult: 0, dmgReduce: aReduce, dots: [], hots: [], lifestealTurns: 0, lifestealRatio: 0, boardDebuffs: {} };
    } else {
      const st = ALL_STAGES[ctx.stageNo - 1] || ALL_STAGES[0];
      const eh = HEROES.find(x => x.id === st.bossId) || HEROES[0];
      const cleanShortName = eh.name.split(' ').pop();
      enemy = { hero: eh, name: `ST.${st.stageNo} ${cleanShortName}`, hp: st.hp, maxHp: st.hp, atk: st.atk, ult: 0, dots: [], hots: [], lifestealTurns: 0, lifestealRatio: 0, boardDebuffs: {} };
    }

    openSubScreen('battleScreen');
    const isSoloRaid = (ctx.mode === 'gold_dungeon' || ctx.mode === 'transcend_raid');
    const arenaTopEl = document.getElementById('arenaTop');
    const soloStripEl = document.getElementById('soloPlayerHpStrip');
    if (arenaTopEl) {
      arenaTopEl.classList.toggle('is-solo-raid', isSoloRaid);
      arenaTopEl.classList.toggle('is-gold-raid', ctx.mode === 'gold_dungeon');
      arenaTopEl.classList.toggle('is-transcend-raid', ctx.mode === 'transcend_raid');
      const oldGimmickBanner = arenaTopEl.querySelector('.solo-gimmick-banner');
      if (oldGimmickBanner) oldGimmickBanner.remove();
      const stageBgEl = arenaTopEl.querySelector('.temple-stage-bg');
      if (stageBgEl) {
        if (isSoloRaid) {
          const isTrRaid = (ctx.mode === 'transcend_raid');
          const bgWebp = isTrRaid ? 'images/bg/bg_transcend_raid.webp' : 'images/bg/bg_gold_raid.webp';
          const bgPng  = isTrRaid ? 'images/bg/bg_transcend_raid.webp'  : 'images/bg/bg_gold_raid.webp';
          const bgData = isTrRaid ? EMBEDDED_FALLBACK_IMGS.transcendRaidBg : EMBEDDED_FALLBACK_IMGS.goldRaidBg;
          stageBgEl.style.setProperty('background', `linear-gradient(180deg, rgba(8, 10, 18, 0.10) 0%, rgba(8, 10, 18, 0.02) 60%, rgba(8, 10, 18, 0.35) 100%), url('${bgWebp}'), url('${bgPng}'), url('${bgData}')`, 'important');
          stageBgEl.style.setProperty('background-size', 'cover', 'important');
          stageBgEl.style.setProperty('background-position', isTrRaid ? 'center 42%' : 'center 68%', 'important');
          stageBgEl.style.setProperty('background-repeat', 'no-repeat', 'important');
        } else {
          stageBgEl.style.removeProperty('background');
          stageBgEl.style.removeProperty('background-size');
          stageBgEl.style.removeProperty('background-position');
          stageBgEl.style.removeProperty('background-repeat');
        }
      }
    }
    if (soloStripEl) {
      soloStripEl.classList.toggle('hidden', ctx.mode !== 'transcend_raid');
    }

    const fightersRow = document.querySelector('.sd-fighters-row');
    const hudsRow = document.querySelector('.battle-huds');
    const allyHudCard = document.getElementById('bAllyName').closest('.b-hud-card');
    const enemyHudCard = document.getElementById('bEnemyName').closest('.b-hud-card');

    const isGuest2P = !!(ctx.mode === 'multi' && ctx.isGuestSlot);
    if (fightersRow) {
      fightersRow.classList.toggle('is-guest-flip', isGuest2P && !isSoloRaid);
      fightersRow.style.flexDirection = '';
    }
    if (hudsRow && allyHudCard && enemyHudCard) {
      hudsRow.style.flexDirection = (isGuest2P && !isSoloRaid) ? 'row-reverse' : 'row';
    }
    document.getElementById('allySdSprite').innerHTML = renderCharacterArtSVG(ally.hero, 174, isGuest2P);
    if (ctx.mode === 'gold_dungeon') {
      const tier = GOLD_DUNGEON_TIERS.find(t => t.key === ctx.tierKey) || GOLD_DUNGEON_TIERS[0];
      document.getElementById('enemySdSprite').innerHTML = `
        <div style="position:relative; width:210px; height:142px; display:flex; align-items:flex-end; justify-content:center; transform:scale(${tier.scale}); transform-origin:bottom center; filter:${tier.glowFilter};">
          <div style="position:absolute; bottom:2px; left:50%; transform:translateX(-50%); width:188px; height:24px; border-radius:50%; background:radial-gradient(ellipse, rgba(250,204,21,0.62) 0%, rgba(180,83,9,0.28) 55%, transparent 80%); pointer-events:none;"></div>
          <img src="images/characters/golden_golem_sprite.webp?v=42"
            onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='images/characters/golden_golem_sprite.webp?v=42';}else{this.onerror=null;this.src=EMBEDDED_FALLBACK_IMGS.goldenGolem;}"
            style="width:196px !important; height:138px !important; max-width:none !important; max-height:none !important; object-fit:contain; object-position:bottom center; -webkit-mask-image:linear-gradient(180deg, #000 74%, rgba(0,0,0,0.75) 89%, transparent 100%); mask-image:linear-gradient(180deg, #000 74%, rgba(0,0,0,0.75) 89%, transparent 100%); filter:drop-shadow(0 6px 16px rgba(0,0,0,0.92)); display:block;" alt="황금 거신골렘" />
        </div>`;
      document.getElementById('enemyTurnBadge').innerHTML = `💰 ${tier.label} 황금 거신골렘 (경감 ${Math.round(tier.dmgReduce * 100)}%)`;
    } else if (ctx.mode === 'transcend_raid') {
      document.getElementById('enemySdSprite').innerHTML = `
        <div style="position:relative; width:236px; height:164px; display:flex; align-items:flex-start; justify-content:center; overflow:hidden; margin:0 auto; -webkit-mask-image:radial-gradient(ellipse 88% 86% at 50% 38%, #000 56%, transparent 98%); mask-image:radial-gradient(ellipse 88% 86% at 50% 38%, #000 56%, transparent 98%);">
          <div style="position:absolute; inset:0; background:radial-gradient(circle at 50% 42%, rgba(244,63,94,0.34) 0%, rgba(147,51,234,0.24) 48%, transparent 74%); mix-blend-mode:screen; pointer-events:none; z-index:1;"></div>
          <img src="images/characters/lucifer_transcend.webp?v=50"
            onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='images/characters/lucifer_sprite.webp';}else{this.onerror=null;this.src=EMBEDDED_FALLBACK_IMGS.luciferRaid;}"
            style="position:relative; z-index:2; width:232px !important; height:auto !important; max-width:none !important; max-height:none !important; object-fit:cover; object-position:center 4%; transform:translateY(-10px); -webkit-mask-image:linear-gradient(180deg, #000 48%, rgba(0,0,0,0.72) 72%, transparent 98%); mask-image:linear-gradient(180deg, #000 48%, rgba(0,0,0,0.72) 72%, transparent 98%); filter:saturate(1.12) contrast(1.06) drop-shadow(0 4px 16px rgba(15,5,28,0.92)) drop-shadow(0 0 22px rgba(244,63,94,0.72)); display:block;" alt="6성 초월 루시퍼" />
          <div style="position:absolute; left:0; right:0; bottom:0; height:42px; background:linear-gradient(180deg, transparent 0%, rgba(18,7,32,0.85) 100%); pointer-events:none; z-index:3;"></div>
        </div>`;
      document.getElementById('enemyTurnBadge').innerHTML = `💀 6성 초월 루시퍼 · 피해감소 70% · 파멸 5스택`;
    } else {
      document.getElementById('enemySdSprite').innerHTML = renderCharacterArtSVG(enemy.hero, 174, !isGuest2P);
    }
    fillEntireBoardClean();
    renderPuzzleBoard();
    window.dispatchEvent(new Event('resize'));

    if (ctx.mode === 'gold_dungeon' || ctx.mode === 'transcend_raid') {
      inBattle = true;
      // Opening passives apply immediately in non-dice solo raids (Gold & Transcendence Dungeons)
      // 6-Star USR / 5-Star Michael: Opening Burn Bombs on enemy board
      if (ally.links && ally.links.initEnemyBurnBombs > 0) {
        grantEnemyBoardDebuff('timebomb', ally.links.initEnemyBurnBombs, 0);
        toast(`🔥 화염폭탄 ${ally.links.initEnemyBurnBombs}칸 투하!`);
      }
      // 6-Star USR Poseidon: Opening Frozen Tiles on enemy board
      if (ally.links && ally.links.initEnemyFrozen > 0) {
        grantEnemyBoardDebuff('frozen', ally.links.initEnemyFrozen, 0);
        toast(`❄️ 적 빙결 ${ally.links.initEnemyFrozen}칸 봉쇄!`);
      }
      updateBattleBars();
      updateTurnHUD();
      startSoloRaidSession(ctx);
      return;
    }

    const diceModal = document.getElementById('diceModal');
    const myDEl = document.getElementById('myDiceEl');
    const enDEl = document.getElementById('enemyDiceEl');
    const msgEl = document.getElementById('diceResultMsg');
    myDEl.classList.add('dice-rolling');
    enDEl.classList.add('dice-rolling');
    myDEl.innerHTML = ICO.dice;
    enDEl.innerHTML = ICO.dice;
    msgEl.textContent = '선공 / 후공 주사위를 굴리는 중...';
    SFX.dice();
    diceModal.classList.remove('hidden');

    setTimeout(() => {
      let myD = presetDice ? presetDice.myD : (Math.floor(Math.random() * 6) + 1);
      let enD = presetDice ? presetDice.enD : (Math.floor(Math.random() * 6) + 1);
      if (!presetDice && myD === enD) myD = (enD % 6) + 1;
      const iGoFirst = presetDice ? presetDice.iGoFirst : (myD > enD);

      myDEl.classList.remove('dice-rolling');
      enDEl.classList.remove('dice-rolling');
      myDEl.textContent = myD;
      enDEl.textContent = enD;

      if (iGoFirst) {
        if (enemy.hero.hasUlt) enemy.ult = 10;
        msgEl.innerHTML = `<span style="color:#4ade80;">선공 당첨!</span> 먼저 퍼즐을 시작합니다!`;
      } else {
        if (ally.hero.hasUlt) {
          ally.ult = Math.min(100, ally.ult + 10);
          msgEl.innerHTML = `<span style="color:#38bdf8;">후공 배정!</span> 보정으로 <b>오버드라이브 +10%</b> 충전!`;
        } else {
          msgEl.innerHTML = `<span style="color:#38bdf8;">후공 배정!</span> 상대 턴 종료 후 공격합니다!`;
        }
      }

      updateBattleBars();
      updateTurnHUD();

      setTimeout(() => {
        diceModal.classList.add('hidden');
        inBattle = true;
        // Athena Leader: Battle start 3-turn 6% HP regeneration shield
        if (ally.links && ally.links.initHotTurns > 0 && ally.links.initHotPct > 0) {
          const hotVal = Math.max(50, Math.round(ally.maxHp * ally.links.initHotPct));
          applyCharHot(ally, hotVal, ally.links.initHotTurns);
          updateBattleBars();
          toast(`🛡️ 이지스의 수호 발동! ${ally.links.initHotTurns}턴간 매 턴 +${hotVal} HP 재생!`);
        }
        // Hades Leader: Permanent enemy ATK weakening
        if (ally.links && ally.links.enemyAtkWeaken > 0) {
          applyUnitAtkDown(enemy, ally.links.enemyAtkWeaken, 99);
          updateBattleBars();
        }
        // 6-Star USR Michael: Opening 4 Burn Bombs on enemy board
        if (ally.links && ally.links.initEnemyBurnBombs > 0) {
          grantEnemyBoardDebuff('timebomb', ally.links.initEnemyBurnBombs, 0);
          if (isMulti) {
            sendMultiRealtimePayload({ type: 'opening_debuff', debuffType: 'timebomb', count: ally.links.initEnemyBurnBombs });
          }
          toast(`🔥 화염폭탄 ${ally.links.initEnemyBurnBombs}칸 투하!`);
        }
        // 6-Star USR Poseidon: Opening 4 Frozen Tiles on enemy board
        if (ally.links && ally.links.initEnemyFrozen > 0) {
          grantEnemyBoardDebuff('frozen', ally.links.initEnemyFrozen, 0);
          if (isMulti) {
            sendMultiRealtimePayload({ type: 'opening_debuff', debuffType: 'frozen', count: ally.links.initEnemyFrozen });
          }
          toast(`❄️ 적 빙결 ${ally.links.initEnemyFrozen}칸 봉쇄!`);
        }
        if (iGoFirst) startMyTurn();
        else startEnemyTurn();
      }, 1400);
    }, 1000);
  }

  let soloRaidTotalDealt = 0;
  let soloRaidPatternCount = 0;
  let soloDoomDeadlineMs = 0;
  let soloDoomTotalMs = 10000;

  function isSoloRaidMode() {
    return activeBattleContext && (activeBattleContext.mode === 'gold_dungeon' || activeBattleContext.mode === 'transcend_raid');
  }

  function getSoloEnemyArmorReduce() {
    let red = (enemy && typeof enemy.dmgReduce === 'number') ? enemy.dmgReduce : 0;
    if (maxTurnChain >= 4 && ally && ally.links && ally.links.armorPierceCombo4 > 0) {
      red = Math.max(0, red * (1 - ally.links.armorPierceCombo4));
    }
    return red;
  }

  function applySoloImmediatePuzzleStrike(rawStepDmg, chainCnt) {
    if (!isSoloRaidMode() || !inBattle || !enemy) return;
    let dynMult = 1.0;
    if (ally.links && ally.links.atkPerEnemyDebuff > 0 && enemy.boardDebuffs) {
      const totalEDb = Object.values(enemy.boardDebuffs).reduce((a, b) => a + (b || 0), 0);
      if (totalEDb > 0) dynMult += totalEDb * ally.links.atkPerEnemyDebuff;
    }
    if (ally.links && ally.links.lowHpBerserkAtk > 0 && ally.hp < ally.maxHp * 0.5) {
      dynMult += ally.links.lowHpBerserkAtk;
    }
    if (ally.links && ally.links.executeDmgPct > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      dynMult += ally.links.executeDmgPct;
    }
    if (ally.links && ally.links.vsBurnDmgPct > 0 && enemy.dots && enemy.dots.some(d => d.type === 'burn')) {
      dynMult += ally.links.vsBurnDmgPct;
    }
    const red = getSoloEnemyArmorReduce();
    const dealt = Math.max(5, Math.round(rawStepDmg * dynMult * (1 - red)));
    soloRaidTotalDealt += dealt;
    enemy.hp = Math.max(0, enemy.hp - dealt);

    const enemyUnitEl = document.getElementById('enemySdUnit');
    if (enemyUnitEl) {
      enemyUnitEl.classList.remove('hit-fx');
      void enemyUnitEl.offsetWidth;
      enemyUnitEl.classList.add('hit-fx');
    }
    const isHeavySoloHit = chainCnt >= 3 || dealt >= 2500;
    SFX.hit(isHeavySoloHit);
    // Punchy tactile vibration on every Golem & Transcendence Raid hit
    if (chainCnt >= 4 || dealt >= 5000) {
      triggerHaptic([65, 25, 95, 25, 110]);
      triggerFullAppShake(false, false);
    } else if (chainCnt >= 2 || dealt >= 1800) {
      triggerHaptic([45, 22, 70]);
    } else {
      triggerHaptic(32);
    }
    const arenaShakeEl = document.getElementById('arenaTop');
    if (arenaShakeEl) {
      arenaShakeEl.classList.remove('screen-shake');
      void arenaShakeEl.offsetWidth;
      arenaShakeEl.classList.add('screen-shake');
    }
    const arena = document.getElementById('arenaTop');
    if (arena) {
      const pop = document.createElement('div');
      pop.className = 'dmg-float';
      pop.style.left = '50%';
      pop.style.top = '36%';
      pop.textContent = chainCnt >= 3 ? `${chainCnt}연쇄 -${dealt.toLocaleString()}` : `-${dealt.toLocaleString()}`;
      arena.appendChild(pop);
      setTimeout(() => pop.remove(), 950);
    }

    // Immediate debuff & realtime DoT stacking (1 turn = 5 seconds)
    if (turnDotType === 'burn') {
      const secDur = (turnBurnTurns || 1) * 5;
      applySoloRealtimeDot('burn', ally.atk, secDur);
      turnDotType = null;
    }
    if (turnFreezeSend > 0 && turnDebuffType) {
      grantEnemyBoardDebuff(turnDebuffType, turnFreezeSend, 0);
      if (turnDebuffType === 'poison') applySoloRealtimeDot('poison', ally.atk, 15);
      turnFreezeSend = 0;
    }
    if (turnExtraFreeze > 0) { grantEnemyBoardDebuff('frozen', turnExtraFreeze, 0); turnExtraFreeze = 0; }
    if (turnExtraPoison > 0) {
      grantEnemyBoardDebuff('poison', turnExtraPoison, 0);
      applySoloRealtimeDot('poison', ally.atk, 15);
      turnExtraPoison = 0;
    }
    if (turnExtraShock > 0) { grantEnemyBoardDebuff('shock', turnExtraShock, 0); turnExtraShock = 0; }
    if (turnEnemyFireBombs > 0) {
      grantEnemyBoardDebuff('timebomb', turnEnemyFireBombs, 0);
      turnEnemyFireBombs = 0;
    }
    if (turnEnemyFrozen > 0) { grantEnemyBoardDebuff('frozen', turnEnemyFrozen, 0); turnEnemyFrozen = 0; }
    if (turnAtkDownPct > 0) {
      applyUnitAtkDown(enemy, turnAtkDownPct, 2);
      turnAtkDownPct = 0;
    }

    updateBattleBars();
    updateTurnHUD();
    if (enemy.hp <= 0) {
      clearInterval(turnInterval);
      setTimeout(() => finishBattle(true), 420);
    }
  }

  function applySoloRealtimeDot(dotType, attackerAtk, durationSec) {
    if (!enemy) return;
    const meta = dotType === 'poison'
      ? { label: '☠맹독', mult: 0.22 }
      : { label: '🔥화상', mult: 0.26 };
    const tickDmg = Math.max(35, Math.round(attackerAtk * meta.mult));
    if (!Array.isArray(enemy.dots)) enemy.dots = [];
    const existing = enemy.dots.find(d => d.type === dotType);
    if (existing) {
      existing.remSec = Math.max(existing.remSec || 0, durationSec);
      existing.turns = Math.ceil(existing.remSec / 5);
      existing.stacks = (existing.stacks || 1) + 1;
      existing.dmg = existing.dmg + Math.round(tickDmg * 0.65);
    } else {
      enemy.dots.push({
        type: dotType,
        label: meta.label,
        remSec: durationSec,
        turns: Math.ceil(durationSec / 5),
        stacks: 1,
        dmg: tickDmg
      });
    }
    updateBattleBars();
  }

  function countDoomTilesOnBoard() {
    let cnt = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r] && grid[r][c] && grid[r][c].debuff === 'doom') cnt++;
      }
    }
    return cnt;
  }

  let lastSoloCountdownInt = -1;
  function clearSoloUrgentVisuals() {
    lastSoloCountdownInt = -1;
    const appEl = document.getElementById('app');
    if (appEl) {
      const vig = appEl.querySelector('.solo-urgent-vignette');
      if (vig) vig.remove();
      const warnVig = appEl.querySelector('.solo-pattern-warn-vignette');
      if (warnVig) warnVig.remove();
      const cd = appEl.querySelector('.solo-final-countdown');
      if (cd) cd.remove();
    }
    const clockEl = document.getElementById('txtTurnClock');
    const barEl = document.getElementById('barTurnTimer');
    if (clockEl) clockEl.classList.remove('is-urgent-clock');
    if (barEl) barEl.classList.remove('is-urgent-bar');
  }

  function triggerSoloPatternWarningVignette(speaker, lineText, isUlt = false) {
    const appEl = document.getElementById('app');
    if (!appEl) return;
    let warnVig = appEl.querySelector('.solo-pattern-warn-vignette');
    if (!warnVig) {
      warnVig = document.createElement('div');
      warnVig.className = 'solo-pattern-warn-vignette';
      appEl.appendChild(warnVig);
    }
    SFX.ult();
    triggerHaptic([60, 40, 80]);
    showBossDialogueBanner(speaker, lineText, isUlt);
  }

  function clearSoloPatternWarningVignette() {
    const appEl = document.getElementById('app');
    if (!appEl) return;
    const warnVig = appEl.querySelector('.solo-pattern-warn-vignette');
    if (warnVig) warnVig.remove();
  }

  function updateSoloUrgentCountdown(remSec) {
    const appEl = document.getElementById('app');
    if (!appEl) return;
    const isGoldMode = !!(activeBattleContext && activeBattleContext.mode === 'gold_dungeon');
    const thresholdSec = isGoldMode ? 5.0 : 10.0;
    if (remSec > thresholdSec || remSec <= 0) {
      const vig = appEl.querySelector('.solo-urgent-vignette');
      if (vig) vig.remove();
      const cd = appEl.querySelector('.solo-final-countdown');
      if (cd) cd.remove();
      lastSoloCountdownInt = -1;
      return;
    }
    let vig = appEl.querySelector('.solo-urgent-vignette');
    if (!vig) {
      vig = document.createElement('div');
      vig.className = 'solo-urgent-vignette';
      appEl.appendChild(vig);
    }
    const secInt = Math.ceil(remSec);
    if (secInt !== lastSoloCountdownInt && secInt >= 1 && secInt <= thresholdSec) {
      lastSoloCountdownInt = secInt;
      SFX.click();
      if (isGoldMode) {
        triggerHaptic(secInt <= 2 ? [55, 20, 75] : 45);
      } else {
        triggerHaptic(secInt <= 3 ? 55 : 28);
      }
      let cd = appEl.querySelector('.solo-final-countdown');
      if (!cd) {
        cd = document.createElement('div');
        cd.className = 'solo-final-countdown';
        appEl.appendChild(cd);
      }
      cd.innerHTML = `<div class="cd-sub">${isGoldMode ? 'GOLD RUSH' : 'TIME LIMIT'}</div><div class="cd-num">${secInt}</div>`;
      cd.classList.remove('cd-pop');
      void cd.offsetWidth;
      cd.classList.add('cd-pop');
    }
  }

  function updateSoloDoomBanner() {
    const arena = document.getElementById('arenaTop');
    if (!arena) return;
    let banner = arena.querySelector('.solo-gimmick-banner');
    const doomCnt = countDoomTilesOnBoard();
    if (doomCnt <= 0) {
      if (soloDoomDeadlineMs > 0) {
        soloDoomDeadlineMs = 0;
        clearSoloPatternWarningVignette();
      }
      if (banner) banner.remove();
      return;
    }
    if (doomCnt < 5 && soloDoomDeadlineMs > 0) {
      soloDoomDeadlineMs = 0;
      clearSoloPatternWarningVignette();
      toast('✨ 파멸의 블록을 파괴하여 루시퍼의 오버드라이브 영창을 저지했습니다!');
    }
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'solo-gimmick-banner';
      arena.appendChild(banner);
    }
    if (soloDoomDeadlineMs > 0) {
      const remDoomSec = Math.max(0, (soloDoomDeadlineMs - Date.now()) / 1000);
      banner.style.borderColor = '#ffffff';
      banner.style.background = 'linear-gradient(90deg, rgba(220,38,38,0.98), rgba(136,19,55,0.98))';
      banner.textContent = `🚨 위험! 파멸 블록 ${doomCnt}개 누적! ${remDoomSec.toFixed(1)}초 후 오버드라이브 발동!`;
    } else {
      banner.style.borderColor = doomCnt >= 4 ? '#f43f5e' : '#fde047';
      banner.style.background = doomCnt >= 4
        ? 'linear-gradient(90deg, rgba(185,28,28,0.96), rgba(127,29,29,0.96))'
        : 'linear-gradient(90deg, rgba(127,29,29,0.92), rgba(88,28,135,0.92))';
      banner.textContent = `💀 파멸의 블록 직접 파괴: ${doomCnt} / 5개 (5개 누적 시 3초 후 오버드라이브!)`;
    }
  }

  function showBossDialogueBanner(speaker, lineText, isUlt = false) {
    const arena = document.getElementById('arenaTop');
    if (!arena) return;
    const old = arena.querySelector('.boss-dialogue-callout');
    if (old) old.remove();
    const box = document.createElement('div');
    box.className = 'boss-dialogue-callout';
    box.style.cssText = `
      position:absolute; top:48px; left:50%; transform:translateX(-50%); z-index:26;
      width:90%; max-width:390px;
      background:${isUlt ? 'linear-gradient(90deg, rgba(136,19,55,0.96), rgba(76,29,149,0.96))' : 'rgba(10,13,26,0.94)'};
      border:2px solid ${isUlt ? '#fde047' : '#f43f5e'};
      border-radius:12px; padding:6px 12px; text-align:center;
      box-shadow:0 6px 20px rgba(0,0,0,0.92), 0 0 16px ${isUlt ? 'rgba(250,204,21,0.75)' : 'rgba(244,63,94,0.55)'};
      pointer-events:none; animation:bannerPop 0.25s ease-out;
    `;
    box.innerHTML = `
      <div style="font-size:0.60rem; font-weight:900; color:${isUlt ? '#fde047' : '#fda4af'}; letter-spacing:0.5px;">${speaker}</div>
      <div style="font-size:0.78rem; font-weight:900; color:#ffffff; margin-top:1px; text-shadow:0 1px 4px #000;">"${lineText}"</div>
    `;
    arena.appendChild(box);
    setTimeout(() => { if (box.parentNode) box.remove(); }, isUlt ? 3400 : 2800);
  }

  function triggerBoardRaidSlashImpact(isUlt = false) {
    const boardContainer = document.getElementById('boardContainer');
    const gridEl = document.getElementById('puzzleGrid');
    if (!boardContainer) return;

    if (gridEl) {
      gridEl.classList.remove('board-raid-slash-hit');
      void gridEl.offsetWidth;
      gridEl.classList.add('board-raid-slash-hit');
      setTimeout(() => gridEl.classList.remove('board-raid-slash-hit'), 320);
    }

    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:absolute; inset:0; pointer-events:none; z-index:35; overflow:hidden; display:flex; align-items:center; justify-content:center;';

    const vfxImg = document.createElement('img');
    vfxImg.alt = '';
    if (isUlt) {
      vfxImg.src = 'images/vfx/lucifer_transcend_blackhole.webp';
      vfxImg.style.cssText = `
        position:absolute; top:50%; left:50%;
        width:112%; height:auto; max-height:112%;
        object-fit:contain;
        transform:translate(-50%, -50%) scale(0.35) rotate(-45deg);
        opacity:0;
        mix-blend-mode:screen;
        transition:transform 0.20s cubic-bezier(0.16,1,0.3,1), opacity 0.16s ease-out;
      `;
      overlay.appendChild(vfxImg);

      const flash = document.createElement('div');
      flash.style.cssText = 'position:absolute; inset:0; background:radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(244,63,94,0.35) 50%, transparent 80%); opacity:0.9; transition:opacity 0.26s ease-out; pointer-events:none;';
      overlay.appendChild(flash);

      requestAnimationFrame(() => {
        vfxImg.style.opacity = '1';
        vfxImg.style.transform = 'translate(-50%, -50%) scale(1.06) rotate(12deg)';
        flash.style.opacity = '0';
      });
      setTimeout(() => {
        vfxImg.style.transition = 'transform 0.22s ease-out, opacity 0.20s ease-out';
        vfxImg.style.opacity = '0';
        vfxImg.style.transform = 'translate(-50%, -50%) scale(1.25) rotate(50deg)';
      }, 240);
      boardContainer.appendChild(overlay);
      setTimeout(() => { if (overlay.parentNode) overlay.remove(); }, 480);
    } else {
      vfxImg.src = 'images/vfx/lucifer_transcend_slash.webp';
      vfxImg.style.cssText = `
        position:absolute; top:50%; left:50%;
        width:112%; height:auto; max-height:120%;
        object-fit:contain;
        transform:translate(-50%, -50%) scale(0.45) rotate(-6deg);
        opacity:0;
        mix-blend-mode:screen;
        transition:transform 0.14s cubic-bezier(0.16,1,0.3,1), opacity 0.16s ease-out;
      `;
      overlay.appendChild(vfxImg);

      requestAnimationFrame(() => {
        vfxImg.style.opacity = '1';
        vfxImg.style.transform = 'translate(-50%, -50%) scale(1.0) rotate(0deg)';
      });
      setTimeout(() => {
        vfxImg.style.opacity = '0';
        vfxImg.style.transform = 'translate(-50%, -50%) scale(1.08) rotate(3deg)';
      }, 190);
      boardContainer.appendChild(overlay);
      setTimeout(() => { if (overlay.parentNode) overlay.remove(); }, 360);
    }
  }

  async function executeTranscendRaidBossPattern() {
    if (!inBattle || activeBattleContext.mode !== 'transcend_raid' || enemy.hp <= 0) return;
    soloRaidPatternCount++;
    const step = ((soloRaidPatternCount - 1) % 3) + 1;

    if (step === 1) {
      // Pattern 1: Transcendence Lucifer Scythe Slash slicing across the puzzle board!
      showBossDialogueBanner('⚔️ 6성 초월 루시퍼 · 차원 절단 참격', '어둠의 대낫에 베여 보드째 산산조각 나라!', false);
      const atkDownMult = (enemy.atkDownTurns > 0 && enemy.atkDownPct > 0) ? Math.max(0.55, 1 - enemy.atkDownPct) : 1.0;
      const red = Math.min(0.65, (ally.links.dmgReduce || 0) + (ally.shieldTurns > 0 ? ally.shieldReducePct : 0));
      const dmg = Math.max(250, Math.round(enemy.atk * 0.64 * atkDownMult * (1 - red)));
      triggerBoardRaidSlashImpact(false);
      await animateStrike(false, dmg, `차원 절단 참격 -${dmg.toLocaleString()}`, false, 'dark');
      ally.hp = Math.max(0, ally.hp - dmg);
      updateBattleBars();
      if (ally.hp <= 0) {
        clearInterval(turnInterval);
        finishBattle(false);
      }
    } else if (step === 2) {
      // Pattern 2: Abyssal Frost Seal Gimmick
      showBossDialogueBanner('❄️ 6성 초월 루시퍼 · 심연의 빙결 봉쇄', '얼어붙은 차원 속에서 발버둥 쳐보아라!', false);
      applyDebuffToBoard(4, 'frozen');
      SFX.iceBreak();
      triggerHaptic([50, 30, 70]);
    } else {
      // Pattern 3: Curse Debuff Drop (Blind + Poison blocks + Slash)
      showBossDialogueBanner('🌑 6성 초월 루시퍼 · 타락의 저주', '시야를 가리고 맹독에 잠식되어라!', false);
      applyDebuffToBoard(2, 'blind');
      applyDebuffToBoard(2, 'poison');
      SFX.specialBomb();
      triggerHaptic([60, 40, 80]);
    }
  }

  async function triggerTranscendRaidDoomUlt() {
    if (!inBattle || activeBattleContext.mode !== 'transcend_raid') return;
    // Clear remaining doom blocks
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r] && grid[r][c] && grid[r][c].debuff === 'doom') {
          grid[r][c].debuff = null;
        }
      }
    }
    soloDoomDeadlineMs = 0;
    updateSoloDoomBanner();
    renderPuzzleBoard();

    showBossDialogueBanner('💥 6성 초월 루시퍼 · 타락의 종언', '진정한 힘이란… 어둠 속에서 피어나는 법이지. 타락의 종언!', true);

    GameVoice.playUlt('lucifer', true);

    const red = Math.min(0.70, (ally.links.dmgReduce || 0) + (ally.shieldTurns > 0 ? ally.shieldReducePct : 0));
    const doomDmg = Math.max(1200, Math.round(enemy.atk * 1.65 * (1 - red)));
    triggerBoardRaidSlashImpact(true);
    const boardContainerEl = document.getElementById('boardContainer');
    if (boardContainerEl) {
      const dmgPop = document.createElement('div');
      dmgPop.textContent = `타락의 종언 -${doomDmg.toLocaleString()}`;
      dmgPop.style.cssText = 'position:absolute; top:45%; left:50%; transform:translate(-50%,-50%); z-index:60; pointer-events:none; font-size:1.25rem; font-weight:900; color:#fda4af; text-shadow:0 0 12px #f43f5e, 0 2px 6px #000; white-space:nowrap;';
      boardContainerEl.appendChild(dmgPop);
      setTimeout(() => dmgPop.remove(), 950);
    }
    triggerFullAppShake(true, true);
    SFX.specialBomb();
    ally.hp = Math.max(0, ally.hp - doomDmg);
    updateBattleBars();
    toast(`💥 초월 오버드라이브 [타락의 종언] 직격! -${doomDmg.toLocaleString()} 피해!`);
    if (ally.hp <= 0) {
      clearInterval(turnInterval);
      finishBattle(false);
    }
  }

  function startSoloRaidSession(ctx) {
    clearSoloUrgentVisuals();
    isMyTurn = true;
    sel = null;
    turnScoreDmg = 0;
    soloRaidTotalDealt = 0;
    soloRaidPatternCount = 0;
    soloDoomDeadlineMs = 0;
    swipeChainCount = 0;
    maxTurnChain = 0;
    turnFreezeSend = 0;
    turnDebuffType = ELEM_DEFAULT_DEBUFF[ally.hero?.elem] || 'frozen';
    turnDotType = null;
    turnBurnTurns = 1;
    turnExtraFreeze = 0;
    turnExtraPoison = 0;
    turnExtraShock = 0;
    turnEnemyFireBombs = 0;
    turnEnemyFrozen = 0;
    turnAtkDownPct = 0;

    const isGold = ctx.mode === 'gold_dungeon';
    const totalSec = isGold ? 60.0 : TRANSCEND_RAID_CONFIG.timeLimitSec;
    turnTimeLeft = totalSec;

    document.getElementById('boardLockMask').classList.add('hidden');
    document.getElementById('txtTurnOwner').textContent = isGold
      ? '💰 60초 황금 골렘 타임어택! 제한시간 내 최대한 파괴하세요!'
      : '💀 1인칭 초월 레이드! 5초마다 파멸2+방해1 생성 · 10초마다 기본공격!';
    document.getElementById('txtTurnOwner').style.color = isGold ? '#fde047' : '#fda4af';

    renderPuzzleBoard();
    ensurePlayableBoard(false).then(() => {
      if (inBattle && isMyTurn && !resolving) {
        const check = detectMatches();
        if (check && check.matched && check.matched.size > 0) {
          resolving = true;
          resolveLeftoverMatchesNow(true).finally(() => {
            resolving = false;
            updateTurnHUD();
          });
        }
      }
    });
    updateFeverHUD();
    updateTurnHUD();

    clearInterval(turnInterval);
    let lastTickMs = Date.now();
    let dotSecAccum = 0;
    let turn5sAccum = 0;
    let patternSecAccum = 0;
    let doomDropSecAccum = 0;
    let soloPatternTelegraphed = false;

    turnInterval = setInterval(() => {
      if (!inBattle || !isSoloRaidMode()) return;
      if (isCutscenePlaying || isBattlePaused) {
        lastTickMs = Date.now();
        return;
      }
      const nowMs = Date.now();
      const dtSec = Math.min(0.35, (nowMs - lastTickMs) / 1000);
      lastTickMs = nowMs;

      turnTimeLeft = Math.max(0, turnTimeLeft - dtSec);
      const clockEl = document.getElementById('txtTurnClock');
      const barEl = document.getElementById('barTurnTimer');
      const urgentThreshold = isGold ? 5.0 : 10.0;
      if (clockEl) {
        clockEl.textContent = `⏱ ${turnTimeLeft.toFixed(1)}s`;
        clockEl.classList.toggle('is-urgent-clock', turnTimeLeft <= urgentThreshold && turnTimeLeft > 0);
      }
      if (barEl) {
        barEl.style.width = `${Math.min(100, (turnTimeLeft / totalSec) * 100)}%`;
        barEl.classList.toggle('is-urgent-bar', turnTimeLeft <= urgentThreshold && turnTimeLeft > 0);
      }
      updateSoloUrgentCountdown(turnTimeLeft);

      // Virtual 1-Turn = 5 Seconds tick for Solo Raid (Gold & Transcendence Dungeons)
      turn5sAccum += dtSec;
      if (turn5sAccum >= 5.0) {
        turn5sAccum -= 5.0;
        let boardChangedByTurn = false;
        // 1) Uriel & Turn-start auto purify
        if (ally && ally.links && ally.links.turnStartPurify > 0) {
          const purified = purifyPlayerDebuffs(ally.links.turnStartPurify);
          if (purified > 0) {
            boardChangedByTurn = true;
            toast(`☀️ 턴 정화 (5초): 디버프 ${purified}칸 자동 정화!`);
          }
        }
        // 2) Turn-end regen passive
        if (ally && ally.links && ally.links.regenPct > 0 && ally.hp > 0 && ally.hp < ally.maxHp) {
          const rHeal = Math.max(40, Math.round(ally.maxHp * ally.links.regenPct));
          ally.hp = Math.min(ally.maxHp, ally.hp + rHeal);
          spawnUnitTickVisual(true, 'hot', `💧 +${rHeal}`);
        }
        // 3) Decrement 1-turn based buffs/debuffs (1 turn = 5s)
        if (enemy && enemy.atkDownTurns > 0) {
          enemy.atkDownTurns = Math.max(0, enemy.atkDownTurns - 1);
          if (enemy.atkDownTurns <= 0) enemy.atkDownPct = 0;
        }
        if (ally && ally.shieldTurns > 0) {
          ally.shieldTurns = Math.max(0, ally.shieldTurns - 1);
          if (ally.shieldTurns <= 0) { ally.shieldReducePct = 0; ally.shieldHp = 0; }
        }
        if (ally && ally.atkBuffTurns > 0) {
          ally.atkBuffTurns = Math.max(0, ally.atkBuffTurns - 1);
          if (ally.atkBuffTurns <= 0) ally.atkBuffPct = 0;
        }
        if (ally && ally.silenceTurns > 0) {
          ally.silenceTurns = Math.max(0, ally.silenceTurns - 1);
        }
        // 4) Decrement board debuff block turns (frozen, blind, burn, poison, shock, doom) every 5s
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const cell = grid[r] && grid[r][c];
            if (!cell || (!cell.frozen && !cell.debuff)) continue;
            const curT = (typeof cell.debuffTurns === 'number' && cell.debuffTurns > 0)
              ? cell.debuffTurns
              : (typeof cell.blindTurns === 'number' && cell.blindTurns > 0 ? cell.blindTurns : 2);
            const rem = curT - 1;
            if (rem <= 0) {
              if (cell.debuff === 'timebomb') {
                const bombDmg = Math.min(Math.round(ally.maxHp * 0.12), Math.max(60, Math.round(enemy.atk * 0.18)));
                ally.hp = Math.max(1, ally.hp - bombDmg);
                spawnUnitTickVisual(true, 'burn', `💣 -${bombDmg}`);
                SFX.specialBomb();
                toast(`💣 시한폭탄 폭발! -${bombDmg} 화염 피해!`);
              }
              cell.frozen = false;
              cell.debuff = null;
              cell.blindTurns = 0;
              cell.debuffTurns = 0;
            } else {
              cell.debuffTurns = rem;
              if (cell.debuff === 'blind') cell.blindTurns = rem;
            }
            boardChangedByTurn = true;
          }
        }
        if (boardChangedByTurn) renderPuzzleBoard();
        updateBattleBars();
      }

      // Real-time 1-second tick for Enemy DoTs (5s = 1 turn) & Ally HoTs
      dotSecAccum += dtSec;
      if (dotSecAccum >= 1.0) {
        dotSecAccum -= 1.0;
        if (enemy && Array.isArray(enemy.dots) && enemy.dots.length > 0 && enemy.hp > 0) {
          let tickTotal = 0;
          let pKind = 'burn';
          enemy.dots.forEach(d => {
            tickTotal += d.dmg;
            pKind = d.type;
            d.remSec = Math.max(0, (d.remSec || 5) - 1);
            d.turns = Math.ceil(d.remSec / 5);
          });
          enemy.dots = enemy.dots.filter(d => d.remSec > 0);
          if (tickTotal > 0) {
            soloRaidTotalDealt += tickTotal;
            enemy.hp = Math.max(0, enemy.hp - tickTotal);
            spawnUnitTickVisual(false, pKind, `${pKind === 'poison' ? '☠' : '🔥'} -${tickTotal}`);
            updateBattleBars();
            updateTurnHUD();
            if (enemy.hp <= 0) {
              clearInterval(turnInterval);
              finishBattle(true);
              return;
            }
          }
        }
        if (ally && Array.isArray(ally.hots) && ally.hots.length > 0 && ally.hp < ally.maxHp) {
          const hVal = ally.hots.reduce((s, h) => s + Math.round(h.heal / 5), 0);
          if (hVal > 0) {
            ally.hp = Math.min(ally.maxHp, ally.hp + hVal);
            updateBattleBars();
          }
        }
      }

      // Transcendence Raid: 2 Doom blocks spawn every 5s; at >=5 blocks, 3s danger warning & dialogue before Ult
      if (!isGold) {
        if (!resolving) {
          doomDropSecAccum += dtSec;
          if (doomDropSecAccum >= 5.0) {
            doomDropSecAccum -= 5.0;
            const spawnedDoom = applyDebuffToBoard(2, 'doom');
            const hazPool = ['frozen', 'blind', 'timebomb', 'poison', 'shock'];
            const hazType = hazPool[Math.floor(Math.random() * hazPool.length)];
            const spawnedHaz = applyDebuffToBoard(1, hazType);
            if (spawnedDoom > 0 || spawnedHaz > 0) {
              renderPuzzleBoard();
              SFX.specialBomb();
              toast(`💀 파멸의 블록 ${spawnedDoom}개 + 방해 블록(${DEBUFF_LABELS[hazType] || hazType}) ${spawnedHaz}개 생성!`);
            }
          }
          const curDoom = countDoomTilesOnBoard();
          if (curDoom >= 5) {
            if (soloDoomDeadlineMs === 0) {
              soloDoomDeadlineMs = Date.now() + 3000;
              triggerSoloPatternWarningVignette(
                '🚨 위험 경보 · 파멸의 낙인 5개 누적!',
                '"어리석은 자여… 파멸의 낙인이 5개 모였다. 3초 뒤 타락의 종언을 맞이해라!"',
                true
              );
            }
            updateSoloDoomBanner();
            if (Date.now() >= soloDoomDeadlineMs) {
              soloDoomDeadlineMs = 0;
              clearSoloPatternWarningVignette();
              triggerTranscendRaidDoomUlt();
              return;
            }
          } else {
            if (soloDoomDeadlineMs > 0) {
              soloDoomDeadlineMs = 0;
              clearSoloPatternWarningVignette();
            }
            updateSoloDoomBanner();
          }
        }

        patternSecAccum += dtSec;
        if (patternSecAccum >= 7.0 && !soloPatternTelegraphed && !resolving) {
          soloPatternTelegraphed = true;
          const nextStep = (soloRaidPatternCount % 3) + 1;
          const warnLines = {
            1: ['⚠️ 3초 후 · 차원 절단 참격 예고!', '"목숨이 아깝다면 지금 당장 방어 태세를 갖춰라!"'],
            2: ['⚠️ 3초 후 · 심연의 빙결 봉쇄 예고!', '"얼어붙은 차원 속에서 발버둥 쳐보아라!"'],
            3: ['⚠️ 3초 후 · 타락의 맹독 안개 예고!', '"시야를 잃고 맹독에 서서히 잠식되어라!"']
          };
          const [sp, ln] = warnLines[nextStep];
          triggerSoloPatternWarningVignette(sp, ln, false);
        }
        if (patternSecAccum >= 10.0 && !resolving) {
          patternSecAccum = 0;
          soloPatternTelegraphed = false;
          if (soloDoomDeadlineMs === 0) clearSoloPatternWarningVignette();
          executeTranscendRaidBossPattern();
        }
      }

      if (turnTimeLeft <= 0) {
        clearInterval(turnInterval);
        if (isGold) {
          // Gold dungeon always succeeds at 30s timeout and rewards based on accumulated damage!
          finishBattle(true);
        } else {
          toast('⏰ 제한시간 종료! 초월 루시퍼 토벌 실패...');
          finishBattle(false);
        }
      }
    }, 100);
  }

  function startMyTurn() {
    if (!inBattle) return;
    mpTurnEpoch++;
    isMyTurn = true;
    sel = null;
    turnScoreDmg = 0;
    swipeChainCount = 0;
    maxTurnChain = 0;
    turnFreezeSend = 0;
    turnDebuffType = ELEM_DEFAULT_DEBUFF[ally.hero?.elem] || 'frozen';
    turnDotType = null;
    turnBurnTurns = 1;
    turnLifestealPct = 0;
    turnAtkDownPct = 0;
    turnComboTriggered = false;
    turnCombo4Triggered = false;
    turnCombo5Triggered = false;
    turnCombo7Triggered = false;
    turnCombo9Triggered = false;
    turnCombo10Triggered = false;
    turnCombo10BonusMult = 0;
    turnExtraFreeze = 0;
    turnExtraPoison = 0;
    turnExtraShock = 0;
    turnEnemyFireBombs = 0;
    turnEnemyFrozen = 0;
    if (ally.silenceTurns > 0) {
      ally.silenceTurns = Math.max(0, ally.silenceTurns - 1);
      updateBattleBars();
    }
    if (ally.shieldTurns > 0) {
      ally.shieldTurns = Math.max(0, ally.shieldTurns - 1);
      if (ally.shieldTurns <= 0) { ally.shieldReducePct = 0; ally.shieldHp = 0; }
      updateBattleBars();
    }
    if (isFeverActive) {
      isFeverActive = false;
      feverChainCharge = 0;
    }
    const totalSec = +(BASE_TURN_SEC + (ally.links.extraTime || 0)).toFixed(1);
    turnTimeLeft = totalSec;

    clearEnemySpectatorState();
    document.getElementById('boardLockMask').classList.add('hidden');
    document.getElementById('txtTurnOwner').textContent = `내 퍼즐 턴 (${totalSec}초)! 블록을 드래그해 연쇄 폭파하세요!`;
    document.getElementById('txtTurnOwner').style.color = '#4ade80';
    document.getElementById('allyTurnBadge').innerHTML = `${ICO.sword} 공격 턴`;
    document.getElementById('enemyTurnBadge').textContent = '대기 중';
    renderPuzzleBoard();
    ensurePlayableBoard(false);
    if (isMulti) {
      broadcastMyBoardSnapshot([], 0, 0, true);
    }
    updateFeverHUD();
    updateTurnHUD();
    processTurnTickEffects(true);
    // Uriel Leader/Sub: Auto-purify board debuffs at turn start
    if (ally.links && ally.links.turnStartPurify > 0) {
      const purifiedCnt = purifyAnyBoardDebuffs(ally.links.turnStartPurify);
      if (purifiedCnt > 0) {
        toast(`☀️ 태양의 정화불꽃! 턴 시작 디버프 ${purifiedCnt}칸 자동 정화!`);
      }
    }
    // Heracles Leader: Low HP (<50%) auto-smash frozen/frozen blocks
    if (ally.links && ally.links.lowHpSmashBlocks > 0 && ally.hp < ally.maxHp * 0.5) {
      const smashedCnt = smashFrozenBlocks(ally.links.lowHpSmashBlocks);
      if (smashedCnt > 0) {
        SFX.iceBreak();
        toast(`🦁 불굴의 투지 광폭화! 빙결 블록 ${smashedCnt}칸 자동 파쇄!`);
      }
    }
    if (typeof maybeStartBattleTutorial === 'function') {
      maybeStartBattleTutorial();
    }

    clearInterval(turnInterval);
    let lastTickMs = Date.now();
    turnInterval = setInterval(() => {
      if (!inBattle || !isMyTurn) return;
      if ((typeof tutActive !== 'undefined' && tutActive) || isCutscenePlaying || isBattlePaused) {
        lastTickMs = Date.now();
        return;
      }
      const nowMs = Date.now();
      const dtSec = Math.min(0.35, (nowMs - lastTickMs) / 1000);
      lastTickMs = nowMs;

      turnTimeLeft = Math.max(0, turnTimeLeft - dtSec);
      const maxBarSec = Math.max(totalSec, turnTimeLeft);
      document.getElementById('txtTurnClock').textContent = `${turnTimeLeft.toFixed(1)}s`;
      document.getElementById('barTurnTimer').style.width = `${Math.min(100, (turnTimeLeft / maxBarSec) * 100)}%`;

      if (turnTimeLeft <= 0) {
        clearInterval(turnInterval);
        endMyTurnAndStrike();
      }
    }, 100);
  }

  async function endMyTurnAndStrike() {
    if (turnInterval) {
      clearInterval(turnInterval);
      turnInterval = null;
    }
    isMyTurn = false;
    sel = null;
    cleanupDragState();
    try {
    while (resolving) await sleep(50);

    let unblinded = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        if (!cell) continue;
        if (cell.frozen || cell.debuff) {
          const curT = (typeof cell.debuffTurns === 'number' ? cell.debuffTurns : (typeof cell.blindTurns === 'number' && cell.blindTurns > 0 ? cell.blindTurns : 2));
          const rem = curT - 1;
          if (rem <= 0) {
            if (cell.debuff === 'blind') unblinded++;
            if (cell.debuff === 'timebomb') {
              const bombDmg = Math.min(Math.round(ally.maxHp * 0.12), Math.max(60, Math.round(enemy.atk * 0.18)));
              ally.hp = Math.max(1, ally.hp - bombDmg);
              spawnUnitTickVisual(true, 'burn', `💣 -${bombDmg}`);
              SFX.specialBomb();
              toast(`💣 시한폭탄 폭발! -${bombDmg} 화염 피해!`);
            }
            cell.frozen = false;
            cell.debuff = null;
            cell.blindTurns = 0;
            cell.debuffTurns = 0;
          } else {
            cell.debuffTurns = rem;
            if (cell.debuff === 'blind') cell.blindTurns = rem;
          }
        }
      }
    }
    if (unblinded > 0) {
      renderPuzzleBoard();
      if (unblinded > 0) {
        toast(`🌑 암흑 효과 종료! 블록 ${unblinded}칸 시야 복구`);
      }
    }

    let leftover = detectMatches();
    while (leftover.matched.size > 0 && inBattle) {
      swipeChainCount++;
      if (swipeChainCount > maxTurnChain) maxTurnChain = swipeChainCount;
      const count = leftover.matched.size;
      const chainScale = 1 + (ally.links.comboBonus || 0);
      const c = swipeChainCount - 1;
      const baseChainMult = 1 + (c * 0.22 + c * c * 0.035) * chainScale;
      const mult = +(baseChainMult * (isFeverActive ? 1.50 : 1.0)).toFixed(2);
      const addDmg = Math.round(ally.atk * (0.11 + count * 0.045) * mult);
      turnScoreDmg += addDmg;
      SFX.match(swipeChainCount);
      PuzzleVFX.burstMatch(leftover.matched, swipeChainCount, isFeverActive);
      if (swipeChainCount >= 2) showBoardComboPopup(swipeChainCount, mult);
      renderPuzzleBoard(leftover.matched);
      updateTurnHUD();
      await sleep(280);
      for (const k of leftover.matched) {
        const [pr, pc] = k.split(',').map(Number);
        grid[pr][pc] = null;
      }
      for (let col = 0; col < COLS; col++) {
        const survivors = [];
        for (let r = ROWS - 1; r >= 0; r--) if (grid[r][col]) survivors.push(grid[r][col]);
        while (survivors.length < ROWS) survivors.push(createNewFallingTile());
        for (let r = ROWS - 1, idx = 0; r >= 0; r--, idx++) grid[r][col] = survivors[idx];
      }
      renderPuzzleBoard();
      await sleep(260);
      leftover = detectMatches();
    }

    let myAtkDownMult = 1.0;
    if (ally.atkDownTurns > 0 && ally.atkDownPct > 0) {
      myAtkDownMult = Math.max(0.45, 1 - ally.atkDownPct);
      ally.atkDownTurns -= 1;
      if (ally.atkDownTurns <= 0) ally.atkDownPct = 0;
      updateBattleBars();
    }
    const advBossObj = (activeBattleContext.mode === 'advent') ? ADVENT_RAIDS.find(a => a.id === activeBattleContext.adventId) : null;
    const stgObj = (activeBattleContext.mode === 'stage') ? ALL_STAGES[(activeBattleContext.stageNo || 1) - 1] : null;
    let enemyArmorReduce = (typeof enemy.dmgReduce === 'number') ? enemy.dmgReduce : (advBossObj ? (advBossObj.dmgReduce || 0) : (stgObj ? (stgObj.dmgReduce || 0) : 0));
    // Artemis Leader/Sub: Armor penetration on 4+ combo
    if (maxTurnChain >= 4 && ally.links && ally.links.armorPierceCombo4 > 0) {
      enemyArmorReduce = Math.max(0, enemyArmorReduce * (1 - ally.links.armorPierceCombo4));
    }

    // Dynamic ATK & Damage Multipliers from Leader/Sub Passives
    let dynamicAtkMult = 1.0;
    if (ally.atkBuffTurns > 0 && ally.atkBuffPct > 0) {
      dynamicAtkMult += ally.atkBuffPct;
      ally.atkBuffTurns = Math.max(0, ally.atkBuffTurns - 1);
      if (ally.atkBuffTurns <= 0) ally.atkBuffPct = 0;
    }
    // Lucifer Leader: +7% ATK per enemy board debuff tile
    if (ally.links && ally.links.atkPerEnemyDebuff > 0 && enemy && enemy.boardDebuffs) {
      const totalEDb = Object.values(enemy.boardDebuffs).reduce((a, b) => a + (b || 0), 0);
      if (totalEDb > 0) dynamicAtkMult += totalEDb * ally.links.atkPerEnemyDebuff;
    }
    // Heracles Leader: +28% ATK berserk when HP < 50%
    if (ally.links && ally.links.lowHpBerserkAtk > 0 && ally.hp < ally.maxHp * 0.5) {
      dynamicAtkMult += ally.links.lowHpBerserkAtk;
    }
    // Hades Leader/Sub: Execute damage when enemy HP <= 50%
    if (ally.links && ally.links.executeDmgPct > 0 && enemy && enemy.hp <= enemy.maxHp * 0.5) {
      dynamicAtkMult += ally.links.executeDmgPct;
    }
    // Apollo Leader/Sub: Bonus damage against burning enemy
    if (ally.links && ally.links.vsBurnDmgPct > 0 && enemy && enemy.dots && enemy.dots.some(d => d.type === 'burn')) {
      dynamicAtkMult += ally.links.vsBurnDmgPct;
    }

    const combo10FinalMult = 1 + (turnCombo10BonusMult || 0);
    const rawFinalDmg = Math.max(
      Math.round(ally.atk * 0.35 * myAtkDownMult * dynamicAtkMult * combo10FinalMult),
      Math.round(turnScoreDmg * myAtkDownMult * dynamicAtkMult * combo10FinalMult)
    );
    const finalDmg = Math.max(10, Math.round(rawFinalDmg * (1 - enemyArmorReduce)));
    document.getElementById('txtTurnOwner').textContent = `퍼즐 종료! 공격 준비 중... (${finalDmg.toLocaleString()} DMG)`;
    document.getElementById('txtTurnOwner').style.color = '#fde047';
    document.getElementById('boardLockMask').textContent = `퍼즐 종료! 누적 공격력 ${finalDmg.toLocaleString()} 집중 중...`;
    document.getElementById('boardLockMask').classList.remove('hidden');

    await sleep(1850);
    if (!inBattle) return;

    document.getElementById('boardLockMask').textContent = `${ally.hero.name.split(' ').pop()}의 일격!`;
    await animateStrike(true, finalDmg, maxTurnChain >= 3 ? `최고 ${maxTurnChain}연쇄 -${finalDmg}` : `-${finalDmg}`);
    enemy.hp = Math.max(0, enemy.hp - finalDmg);

    if (isFeverActive) {
      isFeverActive = false;
      feverChainCharge = 0;
      updateFeverHUD();
    }

    if (turnDotType === 'burn' && enemy.hp > 0) {
      const bInfo = applyCharDot(enemy, 'burn', ally.atk, turnBurnTurns || 2);
      if (bInfo) toast(`🔥 화상 부여! (3턴간 매 턴 -${bInfo.dmg}${bInfo.stacks > 1 ? ` · ${bInfo.stacks}중첩` : ''})`);
    }

    // Lifesteal from Ultimate OR Lucifer Leader/Sub 4+ combo passive
    let totalLifestealRatio = (ally.lifestealTurns > 0 ? (ally.lifestealRatio || 0) : 0);
    if (maxTurnChain >= 4 && ally.links && ally.links.lifestealCombo4 > 0) {
      totalLifestealRatio += ally.links.lifestealCombo4;
    }
    if (totalLifestealRatio > 0) {
      const capPct = Math.max(ally.lifestealCapPct || 0.08, 0.14);
      const drainCap = Math.round(ally.maxHp * capPct);
      const drainHp = Math.min(drainCap, Math.max(15, Math.round(finalDmg * totalLifestealRatio)));
      ally.hp = Math.min(ally.maxHp, ally.hp + drainHp);
      ally.lifestealTurns = 0;
      ally.lifestealRatio = 0;
      ally.lifestealCapPct = 0;
      spawnHealFloat(drainHp);
      toast(`🦇 암흑 생명력 흡수! +${Math.round(drainHp)} HP 회복`);
    }

    if (ally.links.regenPct > 0 && ally.hp < ally.maxHp) {
      const healAmt = Math.round(ally.maxHp * ally.links.regenPct);
      ally.hp = Math.min(ally.maxHp, ally.hp + healAmt);
      toast(`재생 패시브 효과: HP +${healAmt} 회복!`);
    }
    updateBattleBars();

    if (turnFreezeSend > 0 && turnDebuffType) {
      grantEnemyBoardDebuff(turnDebuffType, turnFreezeSend, 0);
    }
    if (turnExtraFreeze > 0) grantEnemyBoardDebuff('frozen', turnExtraFreeze, 0);
    if (turnExtraPoison > 0) grantEnemyBoardDebuff('poison', turnExtraPoison, 0);
    if (turnExtraShock > 0) grantEnemyBoardDebuff('shock', turnExtraShock, 0);
    if (turnEnemyFireBombs > 0) grantEnemyBoardDebuff('timebomb', turnEnemyFireBombs, 0);
    if (turnEnemyFrozen > 0) grantEnemyBoardDebuff('frozen', turnEnemyFrozen, 0);

    if (turnAtkDownPct > 0 && enemy.hp > 0) {
      applyUnitAtkDown(enemy, turnAtkDownPct, 1);
    }

    if (isMulti) {
      const extraDebuffs = [];
      const totalExtraFrz = (turnExtraFreeze || 0) + (turnEnemyFrozen || 0);
      if (totalExtraFrz > 0) extraDebuffs.push({ kind: 'frozen', count: totalExtraFrz });
      if (turnExtraPoison > 0) extraDebuffs.push({ kind: 'poison', count: turnExtraPoison });
      if (turnExtraShock > 0) extraDebuffs.push({ kind: 'shock', count: turnExtraShock });
      if (turnEnemyFireBombs > 0) extraDebuffs.push({ kind: 'timebomb', count: turnEnemyFireBombs });
      sendMultiRealtimePayload({
        type: 'turn_attack',
        dmg: finalDmg,
        freeze: turnFreezeSend,
        debuffType: turnDebuffType,
        dotType: turnDotType,
        atkDownPct: turnAtkDownPct,
        extraDebuffs,
        isUlt: false
      });
    }

    if (enemy.hp <= 0) {
      await sleep(550);
      finishBattle(true);
      return;
    }

    await sleep(1650);
    startEnemyTurn();
    } catch (err) {
      console.error('[BattleRecovery] endMyTurnAndStrike error:', err);
      if (inBattle && ally.hp > 0 && enemy.hp > 0) {
        startEnemyTurn();
      }
    }
  }

  function applyPreEnemyTurnBlindPassive() {
    if (!inBattle || !ally || !ally.links || !ally.links.preEnemyTurnBlind || ally.links.preEnemyTurnBlind <= 0) return;
    if (!Array.isArray(grid) || grid.length === 0) return;
    const cnt = ally.links.preEnemyTurnBlind;
    const candidates = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        if (cell && !cell.frozen && !cell.special) {
          candidates.push([r, c]);
        }
      }
    }
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    let changed = 0;
    for (let k = 0; k < Math.min(cnt, candidates.length); k++) {
      const [rr, cc] = candidates[k];
      grid[rr][cc].debuff = 'blind';
      grid[rr][cc].blindTurns = 2;
      grid[rr][cc].debuffTurns = 2;
      changed++;
    }
    if (changed > 0) {
      renderPuzzleBoard();
      toast(`🌑 새벽별의 패왕: 영겁의 낙인! 적 턴 시작 시 블록 ${changed}개를 암흑블록으로 변경 (카운터 갱신)`);
    }
  }

  function startEnemyTurn() {
    if (!inBattle) return;
    mpTurnEpoch++;
    applyPreEnemyTurnBlindPassive();
    isMyTurn = false;
    lastEnemyBoardSyncSeq = -1;
    clearInterval(turnInterval);
    clearInterval(enemySpecTimer);
    enemySpecTimer = null;

    document.getElementById('boardLockMask').classList.add('hidden');
    document.getElementById('txtTurnOwner').innerHTML = `${ICO.shield} 상대방의 퍼즐 턴! 실시간 보드 관전 중`;
    document.getElementById('txtTurnOwner').style.color = '#fb923c';
    document.getElementById('allyTurnBadge').textContent = '방어 관전';
    document.getElementById('enemyTurnBadge').innerHTML = `${ICO.sword} 퍼즐 조작 중`;

    const enemyExtraTime = (enemy.links && enemy.links.extraTime) ? enemy.links.extraTime : 0;
    const simSec = +(BASE_TURN_SEC + enemyExtraTime).toFixed(1);
    let eSec = simSec;

    // Build an authentic 6x6 AI board without pre-existing 3-matches
    const aiBoard = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        let t;
        do {
          t = TILES[Math.floor(Math.random() * TILES.length)].id;
        } while (
          (c >= 2 && aiBoard[r][c - 1].type === t && aiBoard[r][c - 2].type === t) ||
          (r >= 2 && aiBoard[r - 1][c].type === t && aiBoard[r - 2][c].type === t)
        );
        aiBoard[r][c] = { type: t, special: null, frozen: false, debuff: null };
      }
    }

    const eDb = enemy.boardDebuffs || {};
    const flatIndices = Array.from({ length: ROWS * COLS }, (_, idx) => idx);
    for (let i = flatIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [flatIndices[i], flatIndices[j]] = [flatIndices[j], flatIndices[i]];
    }
    let cursor = 0;
    let totalEnemyDebuffTiles = 0;
    ['frozen', 'timebomb', 'poison', 'shock', 'blind'].forEach(kind => {
      const cnt = eDb[kind] || 0;
      for (let k = 0; k < cnt && cursor < flatIndices.length; k++) {
        const idx = flatIndices[cursor++];
        const rr = (idx / COLS) | 0;
        const cc = idx % COLS;
        if (kind === 'frozen') aiBoard[rr][cc].frozen = true;
        else aiBoard[rr][cc].debuff = kind;
        totalEnemyDebuffTiles++;
      }
    });

    function serializeAiBoard() {
      let bStr = '';
      let sStr = '';
      const dbArr = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const cell = aiBoard[r][c];
          bStr += cell ? (TYPE_TO_CHAR[cell.type] || 'F') : 'F';
          sStr += (cell && SPEC_TO_CODE[cell.special]) ? SPEC_TO_CODE[cell.special] : '_';
          dbArr.push(cell ? (cell.frozen ? 'frozen' : (cell.debuff || '')) : '');
        }
      }
      return { bStr, sStr, dbArr };
    }

    function ensureAiBoardPlayable() {
      for (let tries = 0; tries < 20; tries++) {
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const a = aiBoard[r][c];
            if (!canTileSwap(a)) continue;
            if (a.special) return true;
            for (const [dr, dc] of [[0, 1], [1, 0]]) {
              const nr = r + dr, nc = c + dc;
              if (nr >= ROWS || nc >= COLS) continue;
              const b = aiBoard[nr][nc];
              if (!canTileSwap(b)) continue;
              if (b.special) return true;
              if (a.type === b.type) continue;
              aiBoard[r][c] = b; aiBoard[nr][nc] = a;
              const ok = detectMatches(aiBoard).matched.size > 0;
              aiBoard[r][c] = a; aiBoard[nr][nc] = b;
              if (ok) return true;
            }
          }
        }
        // Shuffle non-frozen tiles without creating immediate 3-matches
        const pool = [];
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            if (aiBoard[r][c] && !aiBoard[r][c].frozen) pool.push(aiBoard[r][c]);
          }
        }
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        let pIdx = 0;
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            if (aiBoard[r][c] && !aiBoard[r][c].frozen) {
              aiBoard[r][c] = pool[pIdx++];
            }
          }
        }
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            if (aiBoard[r][c].frozen) continue;
            while (
              (c >= 2 && aiBoard[r][c].type === aiBoard[r][c - 1].type && aiBoard[r][c].type === aiBoard[r][c - 2].type) ||
              (r >= 2 && aiBoard[r][c].type === aiBoard[r - 1][c].type && aiBoard[r][c].type === aiBoard[r - 2][c].type)
            ) {
              aiBoard[r][c].type = TILES[Math.floor(Math.random() * TILES.length)].id;
            }
          }
        }
      }
      return false;
    }

    function findBestAiSwap() {
      const visibleCandidates = [];
      const blindGuessCandidates = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const a = aiBoard[r][c];
          if (!canTileSwap(a)) continue;
          for (const [dr, dc] of [[0, 1], [1, 0]]) {
            const nr = r + dr, nc = c + dc;
            if (nr >= ROWS || nc >= COLS) continue;
            const b = aiBoard[nr][nc];
            if (!canTileSwap(b)) continue;
            const involvesBlind = (a.debuff === 'blind' || b.debuff === 'blind');
            if (a.special || b.special) {
              if (!involvesBlind) visibleCandidates.push({ r1: r, c1: c, r2: nr, c2: nc, score: 12, isBlindGuess: false });
              else blindGuessCandidates.push({ r1: r, c1: c, r2: nr, c2: nc, score: 6, isBlindGuess: true });
              continue;
            }
            if (involvesBlind) {
              // AI cannot see the color of blind (?) tiles — must guess blindly!
              blindGuessCandidates.push({ r1: r, c1: c, r2: nr, c2: nc, score: 1, isBlindGuess: true });
              continue;
            }
            if (a.type === b.type) continue;
            aiBoard[r][c] = b; aiBoard[nr][nc] = a;
            const mRes = detectMatches(aiBoard);
            aiBoard[r][c] = a; aiBoard[nr][nc] = b;
            if (mRes.matched.size > 0) {
              visibleCandidates.push({ r1: r, c1: c, r2: nr, c2: nc, score: mRes.matched.size, isBlindGuess: false });
            }
          }
        }
      }
      // If visible matches exist, AI may still get confused when many tiles are blinded
      const curBlindCnt = aiBoard.flat().filter(cell => cell && cell.debuff === 'blind').length;
      if (visibleCandidates.length > 0) {
        const confusionChance = Math.min(0.45, curBlindCnt * 0.08);
        if (blindGuessCandidates.length > 0 && Math.random() < confusionChance) {
          return blindGuessCandidates[Math.floor(Math.random() * blindGuessCandidates.length)];
        }
        visibleCandidates.sort((x, y) => y.score - x.score);
        const topSlice = visibleCandidates.slice(0, Math.min(3, visibleCandidates.length));
        return topSlice[Math.floor(Math.random() * topSlice.length)];
      }
      if (blindGuessCandidates.length > 0) {
        return blindGuessCandidates[Math.floor(Math.random() * blindGuessCandidates.length)];
      }
      return null;
    }

    let simCombo = 0;
    let simDmg = 0;
    enemyTurnScoreDmg = 0;
    updateTurnHUD();
    let aiPoisonTriggered = false;
    updateFeverHUD();

    ensureAiBoardPlayable();
    const initSnap = serializeAiBoard();
    if (!isMulti) {
      renderEnemySpectatorBoard(initSnap.bStr, [], 0, 0, initSnap.dbArr, initSnap.sStr);
    }
    processTurnTickEffects(false);
    if (enemy.hp <= 0) {
      setTimeout(() => finishBattle(true), 450);
      return;
    }

    if (!isMulti) {
      (async function runRealisticAiLoop() {
        await sleep(820);
        while (inBattle && !isMyTurn && eSec > 0.45 && enemy.hp > 0) {
          ensureAiBoardPlayable();
          const move = findBestAiSwap();
          if (!move) {
            await sleep(450);
            continue;
          }

          // Perform swap on AI board & show immediately
          const tA = aiBoard[move.r1][move.c1];
          const tB = aiBoard[move.r2][move.c2];
          aiBoard[move.r1][move.c1] = tB;
          aiBoard[move.r2][move.c2] = tA;

          const sSwap = serializeAiBoard();
          renderEnemySpectatorBoard(sSwap.bStr, [], simCombo, simDmg, sSwap.dbArr, sSwap.sStr);
          await sleep(110);
          if (!inBattle || isMyTurn || eSec <= 0) break;

          let forcedMatch = null;
          if ((tA && tA.special) || (tB && tB.special)) {
            forcedMatch = new Set();
            if (tA && tA.special) {
              if (tA.special === 'nova' && tB) tA.novaTargetType = tB.type;
              forcedMatch.add(`${move.r2},${move.c2}`);
            }
            if (tB && tB.special) {
              if (tB.special === 'nova' && tA) tB.novaTargetType = tA.type;
              forcedMatch.add(`${move.r1},${move.c1}`);
            }
            const chainM = detectMatches(aiBoard);
            chainM.matched.forEach(k => forcedMatch.add(k));
            expandSpecialDetonations(forcedMatch, aiBoard);
          }

          let mRes = forcedMatch ? { matched: forcedMatch, specialSpawns: [] } : detectMatches(aiBoard);

          // If AI guessed a blind (?) tile and missed, snap tiles back just like a human player!
          if (mRes.matched.size === 0) {
            SFX.invalid();
            aiBoard[move.r1][move.c1] = tA;
            aiBoard[move.r2][move.c2] = tB;
            const sRevert = serializeAiBoard();
            renderEnemySpectatorBoard(sRevert.bStr, [], simCombo, simDmg, sRevert.dbArr, sRevert.sStr);
            await sleep(780);
            continue;
          }

          // Resolve every match & cascade on AI board so no unpopped 3-matches ever remain
          while (mRes.matched.size > 0 && inBattle && !isMyTurn) {
            simCombo++;
            const popKeys = Array.from(mRes.matched);
            const hinderFactor = Math.max(0.55, 1 - totalEnemyDebuffTiles * 0.06);

            // Show popping animation on the exact matched tiles
            const sPop = serializeAiBoard();
            renderEnemySpectatorBoard(sPop.bStr, popKeys, simCombo, simDmg, sPop.dbArr, sPop.sStr);
            SFX.match(Math.min(5, simCombo));
            if (mRes.matched.size >= 6) SFX.specialBomb();
            await sleep(260);
            if (!inBattle || isMyTurn) break;

            // Process debuffs & clear matched cells
            for (const key of popKeys) {
              const [pr, pc] = key.split(',').map(Number);
              const cell = aiBoard[pr][pc];
              if (!cell) continue;
              if (cell.debuff === 'timebomb') {
                if (eDb.timebomb > 0) eDb.timebomb--;
                if (enemy.hp > 0) {
                  const bDmg = Math.max(70, Math.round(ally.atk * 0.48));
                  enemy.hp = Math.max(0, enemy.hp - bDmg);
                  spawnUnitTickVisual(false, 'burn', `🔥 -${bDmg}`);
                  SFX.specialBomb();
                  toast(`🔥 적 보드 화염 블록 폭발! 즉시 -${bDmg} 화염 피해!`);
                }
              } else if (cell.debuff === 'poison') {
                if (eDb.poison > 0) eDb.poison--;
                if (!aiPoisonTriggered && enemy.hp > 0) {
                  aiPoisonTriggered = true;
                  const pInfo = applyCharDot(enemy, 'poison', ally.atk, 3);
                  if (pInfo) toast(`☠ 상대가 독 블록을 터뜨려 3턴 맹독 감염 (-${pInfo.dmg}/턴)!`);
                }
              } else if (cell.debuff === 'shock') {
                if (eDb.shock > 0) eDb.shock--;
                eSec = Math.max(0, eSec - 0.5);
                toast(`⚡ 상대 전기 블록 폭발! 상대 제한시간 -0.5초 감소!`);
              } else if (cell.debuff === 'blind') {
                if (eDb.blind > 0) eDb.blind--;
              }

              // Thaw adjacent frozen tiles
              [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
                const nr = pr + dr, nc = pc + dc;
                if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && aiBoard[nr][nc] && !mRes.matched.has(`${nr},${nc}`)) {
                  if (aiBoard[nr][nc].frozen) {
                    aiBoard[nr][nc].frozen = false;
                    if (eDb.frozen > 0) eDb.frozen--;
                  }
                }
              });

              aiBoard[pr][pc] = null;
            }

            // Spawn any 4/5-match special tiles on AI board
            for (const sp of (mRes.specialSpawns || [])) {
              if (!aiBoard[sp.r][sp.c]) {
                aiBoard[sp.r][sp.c] = { type: sp.color, special: sp.spType, frozen: false, debuff: null };
              }
            }

            // Gravity drop & refill empty cells
            for (let c = 0; c < COLS; c++) {
              const survivors = [];
              for (let r = ROWS - 1; r >= 0; r--) {
                if (aiBoard[r][c]) survivors.push(aiBoard[r][c]);
              }
              while (survivors.length < ROWS) {
                survivors.push({ type: TILES[Math.floor(Math.random() * TILES.length)].id, special: null, frozen: false, debuff: null });
              }
              for (let r = ROWS - 1, idx = 0; r >= 0; r--, idx++) {
                aiBoard[r][c] = survivors[idx];
              }
            }

            if ((enemy.silenceTurns || 0) <= 0) {
              const aiGain = simCombo >= 2 ? 2 : 1;
              enemyFeverCharge = Math.min(16, enemyFeverCharge + aiGain);
              if (enemyFeverCharge >= 16 && !isEnemyFeverActive) {
                isEnemyFeverActive = true;
              }
            }
            updateFeverHUD();
            const aiFeverMult = isEnemyFeverActive ? 1.55 : 1.0;
            simDmg += Math.round(enemy.atk * (0.14 + popKeys.length * 0.045) * (1 + (simCombo - 1) * 0.25) * hinderFactor * aiFeverMult);
            updateBattleBars();

            const sAfterDrop = serializeAiBoard();
            renderEnemySpectatorBoard(sAfterDrop.bStr, [], simCombo, simDmg, sAfterDrop.dbArr, sAfterDrop.sStr);
            await sleep(110);

            mRes = detectMatches(aiBoard);
          }

          // Human-like thinking pause between swaps (1.1s ~ 1.45s)
          await sleep(1100 + Math.floor(Math.random() * 350));
        }
      })();
    }

    let lastAiTickMs = Date.now();
    let enemyTurnCompleted = false;
    let enemyMultiOvertimeSec = 0;
    turnInterval = setInterval(() => {
      if (!inBattle || isMyTurn || enemyTurnCompleted) return;
      if (!isMulti && isBattlePaused) {
        lastAiTickMs = Date.now();
        return;
      }
      const nowMs = Date.now();
      const dtSec = Math.min(0.35, (nowMs - lastAiTickMs) / 1000);
      lastAiTickMs = nowMs;

      eSec = Math.max(0, eSec - dtSec);
      document.getElementById('txtTurnClock').textContent = `${eSec.toFixed(1)}s`;
      document.getElementById('barTurnTimer').style.width = `${Math.min(100, (eSec / simSec) * 100)}%`;

      if (isMulti && eSec <= 0) {
        enemyMultiOvertimeSec = (enemyMultiOvertimeSec || 0) + dtSec;
        if (enemyMultiOvertimeSec >= 12.0) {
          enemyTurnCompleted = true;
          clearInterval(turnInterval);
          turnInterval = null;
          toast('상대 턴 응답 지연으로 내 턴으로 전환합니다.');
          onEnemyTurnComplete(0, 0, false, '', null, null, 0, null);
          return;
        }
      }
      if (eSec <= 0 && !isMulti) {
        enemyTurnCompleted = true;
        clearInterval(turnInterval);
        turnInterval = null;

        updateBattleBars();
        const isAdventBoss = (activeBattleContext.mode === 'advent');
        const isHardAdvent = isAdventBoss && activeBattleContext.diffKey === 'hard';
        const curStageObj = (activeBattleContext.mode === 'stage') ? ALL_STAGES[(activeBattleContext.stageNo || 1) - 1] : null;
        const chCurve = curStageObj ? (CHAPTER_DIFF_CURVE[curStageObj.chIdx] || CHAPTER_DIFF_CURVE[0]) : CHAPTER_DIFF_CURVE[0];

        const enemySilenced = (enemy.silenceTurns || 0) > 0;
        if (enemy.hero.hasUlt) {
          const ultGain = isAdventBoss ? (isHardAdvent ? 50 : 42) : chCurve.ultCharge;
          enemy.ult = Math.min(100, enemy.ult + ultGain);
        }
        const isUlt = !enemySilenced && enemy.hero.hasUlt && enemy.ult >= 100;
        if (isUlt) enemy.ult = 0;
        if (enemySilenced) {
          enemy.silenceTurns = Math.max(0, enemy.silenceTurns - 1);
          toast('🔇 침묵 효과로 적의 오버드라이브·피버 발동이 봉인되었습니다!');
        }
        if (enemy.hp <= 0) {
          finishBattle(true);
          return;
        }
        const atkDownMult = (enemy.atkDownTurns > 0 && enemy.atkDownPct > 0) ? Math.max(0.55, 1 - enemy.atkDownPct) : 1.0;
        if (enemy.atkDownTurns > 0) {
          enemy.atkDownTurns -= 1;
          if (enemy.atkDownTurns <= 0) enemy.atkDownPct = 0;
        }
        // Use the exact accumulated puzzle damage (simDmg) shown during spectator mode!
        // If AI had no valid matches at all, fallback to minimal 0.35x basic strike; if Ult triggers, add Ult multiplier bonus.
        const baseAccumulated = simDmg > 0 ? simDmg : Math.round(enemy.atk * 0.35);
        const ultExtraDmg = isUlt ? Math.round(enemy.atk * (isAdventBoss ? 1.15 : 0.95)) : 0;
        const rawEnemyDmg = Math.max(10, Math.round((baseAccumulated + ultExtraDmg) * atkDownMult));
        const passiveReduce = Math.min(0.40, ally.links.dmgReduce || 0);
        const aegisShieldReduce = (ally.shieldTurns > 0 && ally.shieldReducePct > 0) ? ally.shieldReducePct : 0;
        const totalIncomingReduce = Math.min(0.65, passiveReduce + aegisShieldReduce);
        const dmg = Math.max(10, Math.round(rawEnemyDmg * (1 - totalIncomingReduce)));
        let debuffCnt = 0;
        let enemyDotType = null;
        let enemyAtkDown = 0;
        const eElem = enemy.hero?.elem || 'fire';
        let enemyDebuffType = ELEM_DEFAULT_DEBUFF[eElem] || null;
        const advDiffBonus = (isAdventBoss && ADVENT_DIFFS[activeBattleContext.diffKey])
          ? ADVENT_DIFFS[activeBattleContext.diffKey].freezeBonus : 0;

        if (activeBattleContext.adventId === 'adv_athena') {
          debuffCnt = (isUlt ? 5 : 2) + advDiffBonus;
          enemyDebuffType = 'frozen';
          if (isUlt || isHardAdvent) applyDebuffToBoard(isHardAdvent ? 2 : 1, 'frozen');
        } else if (activeBattleContext.adventId === 'adv_zeus') {
          debuffCnt = (isUlt ? 5 : 2) + advDiffBonus;
          enemyDebuffType = 'shock';
          if (isUlt || isHardAdvent) applyDebuffToBoard(isHardAdvent ? 2 : 1, 'frozen');
        } else if (activeBattleContext.adventId === 'adv_hades') {
          debuffCnt = (isUlt ? 5 : 2) + advDiffBonus;
          enemyDebuffType = 'blind';
          if (isUlt || isHardAdvent) applyDebuffToBoard(isHardAdvent ? 2 : 1, 'frozen');
        } else {
          if (eElem === 'fire') {
            debuffCnt = isUlt ? Math.max(2, chCurve.hazardCnt) : (curStageObj && curStageObj.chIdx >= 2 ? 1 : 0);
            enemyDebuffType = 'timebomb';
            if (isUlt || Math.random() < (0.40 + (curStageObj ? curStageObj.chIdx * 0.10 : 0))) enemyDotType = 'burn';
          } else {
            debuffCnt = isUlt ? (3 + Math.floor(chCurve.hazardCnt / 2)) : chCurve.hazardCnt;
          }
          if (curStageObj && curStageObj.isBoss && chCurve.freezeBoss > 0 && (isUlt || Math.random() < 0.45)) {
            applyDebuffToBoard(chCurve.freezeBoss, 'frozen');
          }
        }
        onEnemyTurnComplete(dmg, debuffCnt, isUlt, enemy.hero.ult, enemyDebuffType, enemyDotType, enemyAtkDown);
      }
    }, 100);
  }

  function applyDebuffToBoard(count, debuffKind) {
    const randPool = ['frozen', 'blind', 'timebomb', 'poison', 'shock'];
    const isRandomKind = (debuffKind === 'random');
    const kind = (!debuffKind || isRandomKind) ? 'frozen' : debuffKind;
    const candidates = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c] && !grid[r][c].frozen && !grid[r][c].debuff) {
          candidates.push([r, c]);
        }
      }
    }
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    const chosen = candidates.slice(0, count);
    chosen.forEach(([rr, cc]) => {
      const effKind = isRandomKind ? randPool[Math.floor(Math.random() * randPool.length)] : kind;
      if (effKind === 'frozen') {
        grid[rr][cc].frozen = true;
        grid[rr][cc].debuffTurns = 2;
      } else {
        grid[rr][cc].debuff = effKind;
        grid[rr][cc].debuffTurns = 2;
        if (effKind === 'blind') {
          grid[rr][cc].blindTurns = 2;
        }
      }
      grid[rr][cc].justSpawnedSpecial = true;
      if (isMyTurn || isSoloRaidMode()) PuzzleVFX.spawnSpecialVfx(rr, cc, 'debuff');
    });
    if (chosen.length > 0 && inBattle) {
      if (isMyTurn || isSoloRaidMode()) {
        renderPuzzleBoard();
      } else if (ally) {
        renderStatusPills('bAllyStatusRow', ally);
      }
    }
    return chosen.length;
  }

  async function onEnemyUltImmediate(dmg, freezeCnt, debuffType, freezeExtra, dotType, ultName, atkDownPct = 0, silenceTurns = 0, detonateBombs = false) {
    if (!inBattle) return;
    if (ally.shieldTurns > 0 && ally.shieldReducePct > 0) {
      dmg = Math.max(10, Math.round(dmg * (1 - ally.shieldReducePct)));
    }
    if (enemy.hero) {
      GameVoice.playUlt(enemy.hero.id, !!enemy.hero.transcended);
      if (enemy.hero.id === 'medusa') SFX.medusaSnakeFreeze();
      if (enemy.hero.id === 'lucifer' && enemy.hero.transcended && window.TranscendLuciferFX) {
        window.TranscendLuciferFX.playUltimateBlackhole(false);
      }
      await playElementalUltVfx(enemy.hero.elem || 'dark', false);
    }
    await animateStrike(false, dmg, `${ultName} -${dmg}`, true);
    if (ally.shieldHp > 0 && dmg > 0) { const ab = Math.min(ally.shieldHp, dmg); ally.shieldHp -= ab; dmg -= ab; }
    ally.hp = Math.max(0, ally.hp - dmg);
    updateBattleBars();
    if (dotType === 'burn' && ally.hp > 0) {
      const bInfo = applyCharDot(ally, 'burn', enemy.atk, 2);
      updateBattleBars();
      if (bInfo) toast(`상대 오버드라이브! 🔥 화상 부여 (2턴간 매 턴 -${bInfo.dmg})!`);
    }
    if (atkDownPct > 0 && ally.hp > 0) {
      applyUnitAtkDown(ally, atkDownPct, 1);
      toast(`🌑 상대 암흑 오버드라이브! 다음 턴 내 공격력 -${Math.round(atkDownPct * 100)}% 저하!`);
    }
    if (silenceTurns > 0 && ally.hp > 0) {
      ally.silenceTurns = Math.max(ally.silenceTurns || 0, silenceTurns);
      updateBattleBars();
      toast(`🔇 상대 루시퍼 침묵 발동! ${silenceTurns}턴간 오버드라이브·피버 봉인!`);
    }
    if (detonateBombs && ally.hp > 0) {
      let popped = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (grid[r] && grid[r][c] && grid[r][c].debuff === 'timebomb') {
            grid[r][c].debuff = null;
            popped++;
          }
        }
      }
      if (popped > 0) {
        renderPuzzleBoard();
        SFX.specialBomb();
        toast(`🔥 상대 미카엘 연쇄기폭! 내 보드 기존 화염폭탄 ${popped}칸 일괄 기폭!`);
      }
    }
    if ((freezeCnt > 0 && debuffType) || freezeExtra > 0) {
      const applied = (freezeCnt > 0 && debuffType) ? applyDebuffToBoard(freezeCnt, debuffType) : 0;
      if (freezeExtra > 0) applyDebuffToBoard(freezeExtra, 'frozen');
      renderPuzzleBoard();
      if (applied > 0) {
        const lbl = DEBUFF_LABELS[debuffType] || debuffType;
        toast(`상대 오버드라이브! 내 보드에 ${lbl} ${applied}칸 생성!`);
      }
    }
    if (ally.hp <= 0) {
      await sleep(550);
      finishBattle(false);
    }
  }

  async function onEnemyTurnComplete(dmg, freezeCnt, isUlt, ultName, debuffTypeOverride = null, dotTypeOverride = null, atkDownPct = 0, extraDebuffs = null) {
    if (!inBattle) return;
    let damageApplied = false;
    let turnHandedOver = false;

    const applyEnemyHitAndDebuffs = () => {
      if (damageApplied || !inBattle) return;
      damageApplied = true;
      if (ally.shieldHp > 0 && dmg > 0) { const ab = Math.min(ally.shieldHp, dmg); ally.shieldHp -= ab; dmg -= ab; }
      ally.hp = Math.max(0, ally.hp - dmg);
      updateBattleBars();

      if (dotTypeOverride === 'burn' && ally.hp > 0) {
        const bInfo = applyCharDot(ally, 'burn', enemy.atk, 2);
        updateBattleBars();
        if (bInfo) toast(`상대 화염 공격! 🔥 화상 부여 (2턴간 매 턴 -${bInfo.dmg})!`);
      }
      if (atkDownPct > 0 && ally.hp > 0) {
        applyUnitAtkDown(ally, atkDownPct, 1);
        toast(`🌑 상대 암흑 공격! 다음 턴 내 공격력 -${Math.round(atkDownPct * 100)}% 저하!`);
      }
      if (freezeCnt > 0 && ally.hp > 0) {
        const kind = debuffTypeOverride !== undefined ? debuffTypeOverride : (ELEM_DEFAULT_DEBUFF[enemy.hero?.elem] || null);
        if (kind) {
          const applied = applyDebuffToBoard(freezeCnt, kind);
          renderPuzzleBoard();
          if (applied > 0) {
            const lbl = DEBUFF_LABELS[kind] || kind;
            toast(`상대 공격! ${lbl} ${applied}칸 부여!`);
          }
        }
      }
      if (Array.isArray(extraDebuffs) && extraDebuffs.length > 0 && ally.hp > 0) {
        extraDebuffs.forEach(item => {
          if (item && item.kind && item.count > 0) {
            applyDebuffToBoard(item.count, item.kind);
          }
        });
      }
    };

    const handOverToPlayerTurn = () => {
      if (turnHandedOver || !inBattle) return;
      turnHandedOver = true;
      clearTimeout(hardWatchdog);
      applyEnemyHitAndDebuffs();
      if (ally.hp <= 0) {
        finishBattle(false);
        return;
      }
      const maskEl = document.getElementById('boardLockMask');
      if (maskEl) maskEl.classList.add('hidden');
      startMyTurn();
    };

    // Hard 4.8s watchdog guarantees enemy turn NEVER permanently freezes the puzzle board
    const hardWatchdog = setTimeout(() => {
      if (!turnHandedOver && inBattle && !isMyTurn) {
        console.warn('[BattleWatchdog] Forced recovery to player turn after enemy attack timeout');
        handOverToPlayerTurn();
      }
    }, 4800);

    try {
      clearInterval(turnInterval);
      turnInterval = null;
      clearEnemySpectatorState();
      isEnemyFeverActive = false;
      enemyFeverCharge = 0;
      isFeverActive = false;
      const gridElClean = document.getElementById('puzzleGrid');
      if (gridElClean) gridElClean.classList.remove('fever-board-active');
      const auraFrameClean = document.getElementById('screenFeverAuraFrame');
      if (auraFrameClean) auraFrameClean.classList.add('hidden');
      renderPuzzleBoard();
      updateFeverHUD();

      document.getElementById('boardLockMask').classList.remove('hidden');
      document.getElementById('boardLockMask').innerHTML = `${ICO.sword} ${enemy.name}의 공격 발동!`;
      const aiPreLine = isUlt
        ? `각오해라! 오버드라이브 [${ultName || '궁극기'}] 발동 직전!`
        : `${enemy.name}의 일격이 날아온다! (${dmg.toLocaleString()} 피해 예고)`;
      showBossDialogueBanner(`⚔️ ${enemy.name} · 공격 예고`, aiPreLine, isUlt);
      await sleep(1100);
      if (!inBattle || turnHandedOver) { clearTimeout(hardWatchdog); return; }

      if (isUlt && enemy.hero) {
        GameVoice.playUlt(enemy.hero.id, !!enemy.hero.transcended);
        if (enemy.hero.id === 'medusa') SFX.medusaSnakeFreeze();
        if (enemy.hero.id === 'lucifer' && enemy.hero.transcended && window.TranscendLuciferFX) {
          window.TranscendLuciferFX.playUltimateBlackhole(false);
        }
        await playElementalUltVfx(enemy.hero.elem || 'dark', false);
      }
      if (!inBattle || turnHandedOver) { clearTimeout(hardWatchdog); return; }

      const _pRed = Math.min(0.40, (ally.links && ally.links.dmgReduce) ? ally.links.dmgReduce : 0);
      const _sRed = (ally.shieldTurns > 0 && ally.shieldReducePct > 0) ? ally.shieldReducePct : 0;
      const _totRedPct = Math.round(Math.min(0.65, _pRed + _sRed) * 100);
      const hitLabel = isUlt
        ? `${ultName} -${dmg}${_totRedPct > 0 ? ` (🛡️-${_totRedPct}%)` : ''}`
        : `-${dmg}${_totRedPct > 0 ? ` (🛡️-${_totRedPct}%)` : ''}`;
      await animateStrike(false, dmg, hitLabel, isUlt);
      if (!inBattle || turnHandedOver) { clearTimeout(hardWatchdog); return; }

      applyEnemyHitAndDebuffs();

      if (ally.hp <= 0) {
        await sleep(500);
        handOverToPlayerTurn();
        return;
      }

      await sleep(1250);
      handOverToPlayerTurn();
    } catch (err) {
      console.error('[BattleRecovery] onEnemyTurnComplete error:', err);
      handOverToPlayerTurn();
    }
  }

  // =========================================================================
  // 9. TIER-DIFFERENTIATED SKILL CUT-IN & ELEMENTAL FULL-SCREEN OVERDRIVE ENGINE
  // =========================================================================
  // Base (0-awakening) Strike Shot specs: intentionally lowered at 0★, scaling up with every awakening star!
  const TRANSCEND_OVERHAUL_KIT = {
    // 1) 적 제압 · 폭딜형
    lucifer: {
      ultTitle: '타락의 종언 (6성 초월)',
      ultCategory: 'attack',
      ultMult: 4.75,
      lifestealRatio: 0.15,
      lifestealCapPct: 0.16,
      atkDownPct: 0.30,
      debuffType: 'blind',
      debuffCount: 5,
      silenceTurns: 1,
      blastMode: null,
      boardMode: null,
      transcendName: '새벽별의 패왕: 영겁의 낙인',
      transcendSummary: '적 디버프 칸당 공격력 +10% · 4콤보 시 피해량 15% 흡혈 · 적 턴 시작 시 암흑 블록 1개 부여',
      mod: { atkPerEnemyDebuff: 0.10, lifestealCombo4: 0.15, preEnemyTurnBlind: 1 },
      subTranscendDesc: '암속 데미지 +24% & 4콤보 이상 시 피해량 10% 흡혈 (6성 초월 강화)',
      subTranscendMod: { elemBonus: { dark: 0.24 }, lifestealCombo4: 0.10 }
    },
    michael: {
      ultTitle: '천상심판 · 세라핌 연쇄기폭',
      ultCategory: 'attack',
      ultMult: 4.25,
      debuffType: 'timebomb',
      debuffCount: 4,
      detonateEnemyBombs: true,
      blastMode: null,
      boardMode: null,
      transcendName: '군주 각성: 성창 선제기폭',
      transcendSummary: '화염 피해 +45% · 전투 시작 시 적 보드 화염폭탄 4개 투하 · 3콤보마다 화염폭탄 1개 투하',
      mod: { elemBonus: { fire: 0.45 }, initEnemyBurnBombs: 4, enemyFireBombCombo3: 1 },
      subTranscendDesc: '화염 데미지 +24% & 3콤보마다 적 보드 화염폭탄 +1칸 (6성 초월 강화)',
      subTranscendMod: { elemBonus: { fire: 0.24 }, enemyFireBombCombo3: 1 }
    },
    hades: {
      ultTitle: '명계 · 절대자의 심판',
      ultCategory: 'attack',
      ultMult: 6.45,
      debuffType: null,
      debuffCount: 0,
      blastMode: 'random6',
      boardMode: null,
      transcendName: '명왕 각성: 심연의 절대군주',
      transcendSummary: '암속 피해 +38% · 적 HP 50% 이하 시 최종 데미지 +35% · 4콤보 시 적 공격력 15% 약화',
      mod: { elemBonus: { dark: 0.38 }, executeDmgPct: 0.35, enemyAtkWeaken: 0.15 },
      subTranscendDesc: '암속 데미지 +24% & 적 HP 50% 이하 시 최종 데미지 +20% (6성 초월 강화)',
      subTranscendMod: { elemBonus: { dark: 0.24 }, executeDmgPct: 0.20 }
    },
    poseidon: {
      ultTitle: '대해격류 · 어비스 빙하해일',
      ultCategory: 'attack',
      ultMult: 4.65,
      debuffType: 'frozen',
      debuffCount: 3,
      frozenScaleBonusMax: 0.50,
      blastMode: null,
      boardMode: null,
      transcendName: '해신 각성: 심해의 빙하봉쇄',
      transcendSummary: '수속 피해 +35% · 받는 피해 15% 감소 · 전투 시작 시 적 빙결 3칸 선제 봉쇄 · 3콤보마다 빙결 +1칸',
      mod: { elemBonus: { ice: 0.35 }, dmgReduce: 0.15, initEnemyFrozen: 3, extraFreezeCombo3: 1 },
      subTranscendDesc: '수속 데미지 +24% & 3콤보 이상 시 적 보드 빙결 +1칸 추가 (6성 초월 강화)',
      subTranscendMod: { elemBonus: { ice: 0.24 }, extraFreezeCombo3: 1 }
    },

    // 2) 내 보드판 · 전황 지원형
    uriel: {
      ultTitle: '성화광림 · 태초의 불꽃',
      ultCategory: 'board',
      ultMult: 3.75,
      dotType: 'burn',
      debuffType: null,
      debuffCount: 0,
      blastMode: null,
      boardMode: 'uriel_conv_all_fire',
      transcendName: '대천사 각성: 불멸의 태양 화염',
      transcendSummary: '화염 피해 +40% · 3콤보마다 적 화상(2턴) 부여 & 내 디버프 1칸 정화',
      mod: { elemBonus: { fire: 0.40 }, purifyOnCombo3: 1, burnOnCombo3: 2 },
      subTranscendDesc: '화염 데미지 +28% & 매 턴 시작 시 내 보드 디버프 2칸 자동 정화 (6성 초월 강화)',
      subTranscendMod: { elemBonus: { fire: 0.28 }, turnStartPurify: 2 }
    },
    zeus: {
      ultTitle: '만신뇌격 · 창공의 심판',
      ultCategory: 'board',
      ultMult: 3.45,
      debuffType: 'shock',
      debuffCount: 5,
      blastMode: null,
      boardMode: 'zeus_nova_only',
      transcendName: '신왕 각성: 천공의 절대뇌제',
      transcendSummary: '빛속 피해 +40% · 턴 시간 +1초 · 3콤보마다 오버드라이브 게이지 +8% & 적 전기 블록 +1칸',
      mod: { elemBonus: { bolt: 0.40 }, extraTime: 1.0, combo3UltGain: 8, extraShockCombo3: 1 },
      subTranscendDesc: '빛속 데미지 +28% & 3콤보 이상 시 오버드라이브 게이지 +7% 충전 (6성 초월 강화)',
      subTranscendMod: { elemBonus: { bolt: 0.28 }, combo3UltGain: 7 }
    },
    athena: {
      ultTitle: '성전여신 · 이지스의 성역',
      ultCategory: 'board',
      ultMult: 3.35,
      healPct: 0.15,
      shieldHpPct: 0.10,
      shieldTurns: 1,
      atkBuffPct: 0.30,
      atkBuffTurns: 1,
      debuffType: null,
      debuffCount: 0,
      blastMode: null,
      boardMode: 'athena_purify_all',
      transcendName: '여신 각성: 난공불락의 이지스',
      transcendSummary: '팀 최대 HP +32% · 받는 피해 21% 감소 · 3콤보마다 적 빙결 +1칸',
      mod: { hpMult: 0.32, dmgReduce: 0.21, extraFreezeCombo3: 1 },
      subTranscendDesc: '수속 데미지 +21% & 팀 최대 HP +18% & 받는 피해 15% 감소 (6성 초월 강화)',
      subTranscendMod: { elemBonus: { ice: 0.21 }, hpMult: 0.18, dmgReduce: 0.15 }
    }
  };

  // =========================================================================
  // CLEAN RESET: 5★ BASE OVERDRIVE SPEC (DIRECTLY FROM EXCEL v2)
  // =========================================================================
  const HERO_ULT_SPEC = {
    // 1. 적 제압 · 폭딜형
    lucifer:    { ultCategory: 'attack', baseMult: 2.75, stepMult: 0.22, baseAtkDown: 0.25, stepAtkDown: 0.02, debuffType: 'blind', baseDebuff: 3, stepDebuff: 0.4, blastMode: null, boardMode: null },
    michael:    { ultCategory: 'attack', baseMult: 2.85, stepMult: 0.22, debuffType: 'timebomb', baseDebuff: 3, stepDebuff: 0.4, blastMode: null, boardMode: null },
    hades:      { ultCategory: 'attack', baseMult: 3.15, stepMult: 0.25, debuffType: 'random', baseDebuff: 3, stepDebuff: 0.4, blastMode: null, boardMode: null },
    poseidon:   { ultCategory: 'attack', baseMult: 2.75, stepMult: 0.22, debuffType: 'frozen', baseDebuff: 1, stepDebuff: 0.2, blastMode: null, boardMode: null },
    apollo:     { ultCategory: 'attack', baseMult: 2.45, stepMult: 0.20, dotType: 'burn', debuffType: null, debuffCount: 0, blastMode: null, boardMode: null },
    heracles:   { ultCategory: 'attack', baseMult: 3.45, stepMult: 0.28, heavyImpact: true, debuffType: null, debuffCount: 0, blastMode: null, boardMode: null },
    medusa:     { ultCategory: 'attack', baseMult: 2.35, stepMult: 0.20, debuffType: 'poison', baseDebuff: 2, stepDebuff: 0.3, freezeExtra: 1, blastMode: null, boardMode: null },
    centaur:    { ultCategory: 'attack', baseMult: 2.15, stepMult: 0.20, debuffType: 'poison', baseDebuff: 2, stepDebuff: 0.3, blastMode: null, boardMode: null },

    // 2. 내 보드판 · 전황 지원형
    uriel:      { ultCategory: 'board', baseMult: 1.95, stepMult: 0.16, dotType: 'burn', debuffType: null, debuffCount: 0, blastMode: null, boardMode: 'uriel_all_fire' },
    zeus:       { ultCategory: 'board', baseMult: 1.95, stepMult: 0.16, debuffType: 'shock', baseDebuff: 3, stepDebuff: 0.4, blastMode: null, boardMode: null },
    athena:     { ultCategory: 'board', baseMult: 1.85, stepMult: 0.15, baseHealPct: 0.10, stepHealPct: 0.015, freezeExtra: 1, debuffType: null, debuffCount: 0, blastMode: null, boardMode: 'athena_purify3' },
    raphael:    { ultCategory: 'board', baseMult: 1.65, stepMult: 0.14, baseHealPct: 0.18, stepHealPct: 0.025, debuffType: null, debuffCount: 0, blastMode: null, boardMode: 'raphael_cleanse_all' },
    artemis:    { ultCategory: 'board', baseMult: 1.80, stepMult: 0.15, debuffType: null, debuffCount: 0, blastMode: null, boardMode: 'artemis_meteor6' },
    hermes:     { ultCategory: 'board', baseMult: 1.75, stepMult: 0.15, debuffType: null, debuffCount: 0, blastMode: null, boardMode: 'hermes_golden_shuffle' },
    hephaestus: { ultCategory: 'board', baseMult: 1.85, stepMult: 0.15, debuffType: null, debuffCount: 0, blastMode: null, boardMode: 'hephaestus_row_line2' }
  };

  function getScaledUltSpec(h) {
    const st = save.owned[h.id];
    const isTr = !!(h.transcended || (st && st.transcended));
    const trKit = isTr ? TRANSCEND_OVERHAUL_KIT[h.id] : null;

    // 6성 초월: 5성 값을 상속하지 않고 TRANSCEND_OVERHAUL_KIT[id]만 단독으로 반환
    if (trKit) {
      return {
        ultCategory: trKit.ultCategory || 'attack',
        stars: 6,
        mult: trKit.ultMult || 3.0,
        debuffType: trKit.debuffType || null,
        debuffCount: trKit.debuffCount || 0,
        freezeExtra: trKit.freezeExtra || 0,
        silenceTurns: trKit.silenceTurns || 0,
        detonateEnemyBombs: !!trKit.detonateEnemyBombs,
        missingHpBonusMax: trKit.missingHpBonusMax || 0,
        frozenScaleBonusMax: trKit.frozenScaleBonusMax || 0,
        feverGain: trKit.feverGain || 0,
        shieldReducePct: trKit.shieldReducePct || 0,
        shieldHpPct: trKit.shieldHpPct || 0,
        shieldTurns: trKit.shieldTurns || 0,
        atkBuffPct: trKit.atkBuffPct || 0,
        atkBuffTurns: trKit.atkBuffTurns || 0,
        blastMode: trKit.blastMode || null,
        boardMode: trKit.boardMode || null,
        dotType: trKit.dotType || null,
        healPct: trKit.healPct || 0,
        hotPct: trKit.hotPct || 0,
        lifestealRatio: trKit.lifestealRatio || 0,
        lifestealCapPct: trKit.lifestealCapPct || 0,
        atkDownPct: trKit.atkDownPct || 0,
        refundUlt: trKit.refundUlt || 0
      };
    }

    // 5성 이하: HERO_ULT_SPEC[id]만 단독으로 계산
    const raw = HERO_ULT_SPEC[h.id] || { ultCategory: 'attack', baseMult: (h.rarity === 'SSR' ? 2.55 : 2.10), stepMult: 0.20, debuffType: null, debuffCount: 0, boardMode: null };
    const stars = st ? (typeof st.awakenLv === 'number' ? st.awakenLv : 0) : 0;
    const mult = +(raw.baseMult + stars * (raw.stepMult || 0.20)).toFixed(2);
    const debuffCount = raw.debuffType ? Math.min(7, Math.floor((raw.baseDebuff || 0) + stars * (raw.stepDebuff || 0))) : 0;
    const healPct = raw.baseHealPct ? +(raw.baseHealPct + stars * (raw.stepHealPct || 0.015)).toFixed(3) : 0;
    const hotPct = raw.baseHotPct ? +(raw.baseHotPct + stars * (raw.stepHotPct || 0.012)).toFixed(3) : 0;
    const lifestealRatio = raw.baseLifesteal ? +(raw.baseLifesteal + stars * (raw.stepLifesteal || 0.02)).toFixed(3) : 0;
    const lifestealCapPct = raw.baseCapPct ? +(raw.baseCapPct + stars * (raw.stepCapPct || 0.01)).toFixed(3) : 0;
    const atkDownPct = raw.baseAtkDown ? Math.min(0.45, +(raw.baseAtkDown + stars * (raw.stepAtkDown || 0.02)).toFixed(3)) : 0;
    const refundUlt = raw.refundUlt ? Math.min(40, Math.round(raw.refundUlt + stars * (raw.stepRefund || 0))) : 0;
    return {
      ultCategory: raw.ultCategory || 'attack',
      stars,
      mult,
      debuffType: raw.debuffType || null,
      debuffCount,
      freezeExtra: raw.freezeExtra || 0,
      silenceTurns: 0,
      detonateEnemyBombs: false,
      missingHpBonusMax: 0,
      frozenScaleBonusMax: 0,
      feverGain: 0,
      shieldReducePct: 0,
      shieldHpPct: 0,
      shieldTurns: 0,
      atkBuffPct: 0,
      atkBuffTurns: 0,
      blastMode: raw.blastMode || null,
      boardMode: raw.boardMode || null,
      dotType: raw.dotType || null,
      healPct,
      hotPct,
      lifestealRatio,
      lifestealCapPct,
      atkDownPct,
      refundUlt
    };
  }

  function getScaledUltSummaryText(h) {
    const s = getScaledUltSpec(h);
    const catTag = s.ultCategory === 'board' ? '[보드·지원형]' : '[적 제압·폭딜형]';
    const parts = [`${catTag} 피해 ${Math.round(s.mult * 100)}%`];
    if (s.lifestealRatio > 0) parts.push(`전용흡혈 ${Math.round(s.lifestealRatio * 100)}%`);
    if (s.atkDownPct > 0) parts.push(`적 공격력 -${Math.round(s.atkDownPct * 100)}%`);
    if (s.healPct > 0) parts.push(`즉시 회복 ${Math.round(s.healPct * 100)}%`);
    if (s.hotPct > 0) parts.push(`도트힐 ${Math.round(s.hotPct * 100)}%/턴`);
    if (s.debuffType && s.debuffCount > 0) {
      const dbNames = { timebomb: '시한폭탄', frozen: '빙결', poison: '독블록', shock: '전기블록', blind: '암흑', random: '랜덤 디버프' };
      parts.push(`${dbNames[s.debuffType] || s.debuffType} ${s.debuffCount}칸`);
    }
    if (s.freezeExtra > 0) parts.push(`적 빙결 ${s.freezeExtra}칸`);
    if (s.silenceTurns > 0) parts.push(`오버드라이브·피버 침묵 ${s.silenceTurns}턴`);
    if (s.detonateEnemyBombs) parts.push(`기존 적 화염폭탄 즉시 기폭(1개당 ATK 45%)`);
    if (s.frozenScaleBonusMax > 0) parts.push(`적 빙결 칸당 추가 피해 +5%`);
    if (s.shieldHpPct > 0 && s.shieldTurns > 0) parts.push(`${s.shieldTurns}턴간 HP ${Math.round(s.shieldHpPct * 100)}% 방어막`);
    if (s.atkBuffPct > 0 && s.atkBuffTurns > 0) parts.push(`${s.atkBuffTurns}턴간 공격력 +${Math.round(s.atkBuffPct * 100)}%`);
    if (s.dotType === 'burn') parts.push(`적 화상 도트(2턴·적턴 틱)`);
    if (s.boardMode === 'uriel_all_fire') parts.push(`내 보드 화염구슬 일괄 폭발`);
    if (s.boardMode === 'zeus_cross_line') parts.push(`내 보드 라인 블록 1개 생성`);
    if (s.boardMode === 'zeus_nova_only') parts.push(`내 보드 노바 블록 생성`);
    if (s.boardMode === 'athena_purify3') parts.push(`내 보드 방해 블록 최대 3칸 정화`);
    if (s.boardMode === 'athena_purify_all' || s.boardMode === 'uriel_conv_all_fire' || s.boardMode === 'raphael_cleanse_all') parts.push(`내 보드 디버프 전체 정화`);
    if (s.blastMode === 'random6') parts.push(`무작위 6칸 폭파`);
    if (s.blastMode === 'cross') parts.push(`십자 폭파`);
    return parts.join(' · ');
  }

  const ELEM_DEFAULT_DEBUFF = {
    fire: null,
    ice:  'frozen',
    leaf: 'poison',
    bolt: 'shock',
    dark: 'blind'
  };

  const DEBUFF_LABELS = {
    timebomb:  '💣 시한폭탄 (2턴 후 자동 폭발 · 매칭 해체)',
    frozen:    '❄ 빙결 (이동불가·목속 정화)',
    blind:     '🌑 암흑 (색상 은폐·빛속 정화)',
    shock:     '⚡ 전기 블록 (폭발 시 시간 -0.5초·암속 정화)',
    poison:    '☠ 독 블록 (폭발 시 3턴 독 도트·화염 정화)'
  };

  async function playElementalUltVfx(elem, isAllyAttacking) {
    const stage = document.getElementById('elemUltStage');
    const arena = document.getElementById('arenaTop');
    if (!stage || !arena) return;

    stage.innerHTML = '';
    stage.classList.remove('hidden');
    const isGuest2P_vfx = !!(activeBattleContext.mode === 'multi' && activeBattleContext.isGuestSlot);
    const vfxTargetRight = isGuest2P_vfx ? !isAllyAttacking : isAllyAttacking;
    const txRatio = vfxTargetRight ? 0.75 : 0.25;

    SFX.ultElement(elem);
    arena.classList.remove('screen-shake', 'ult-heavy-shake');
    void arena.offsetWidth;
    arena.classList.add('ult-heavy-shake');

    const cvs = document.createElement('canvas');
    const rect = stage.getBoundingClientRect();
    const W = Math.max(320, rect.width || 420);
    const H = Math.max(540, rect.height || 720);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cvs.width = Math.round(W * dpr);
    cvs.height = Math.round(H * dpr);
    cvs.style.cssText = 'position:absolute; inset:0; width:100%; height:100%; pointer-events:none;';
    stage.appendChild(cvs);

    const ctx = cvs.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetX = W * txRatio;
    const targetY = H * 0.23;

    const particles = [];
    const shockwaves = [];
    const bolts = [];

    function generateFractalBolt(x1, y1, x2, y2, displace) {
      if (displace < 4) {
        return [{ x1, y1, x2, y2 }];
      }
      const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
      const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.65;
      return [
        ...generateFractalBolt(x1, y1, midX, midY, displace * 0.52),
        ...generateFractalBolt(midX, midY, x2, y2, displace * 0.52)
      ];
    }

    if (elem === 'fire') {
      shockwaves.push({ x: targetX, y: targetY + 25, r: 12, maxR: 155, color: '#fde047', lw: 6, alpha: 1 });
      shockwaves.push({ x: targetX, y: targetY + 25, r: 6, maxR: 115, color: '#ef4444', lw: 4, alpha: 0.9 });
      for (let i = 0; i < 85; i++) {
        const spreadX = (Math.random() - 0.5) * 90;
        particles.push({
          x: targetX + spreadX,
          y: targetY + 45 + Math.random() * 25,
          vx: -spreadX * 0.02 + (Math.random() - 0.5) * 2.2,
          vy: -3.8 - Math.random() * 6.5,
          size: 6 + Math.random() * 14,
          life: 1.0,
          decay: 0.018 + Math.random() * 0.014,
          color: i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? '#fde047' : '#f97316'),
          glow: '#ef4444',
          shape: 'orb'
        });
      }
    } else if (elem === 'ice') {
      shockwaves.push({ x: targetX, y: targetY, r: 10, maxR: 165, color: '#bae6fd', lw: 5, alpha: 1 });
      for (let i = 0; i < 75; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 2.5 + Math.random() * 7.2;
        particles.push({
          x: targetX + (Math.random() - 0.5) * 40,
          y: targetY + (Math.random() - 0.5) * 40,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.0,
          size: 5 + Math.random() * 10,
          rot: ang,
          vrot: (Math.random() - 0.5) * 0.25,
          life: 1.0,
          decay: 0.018 + Math.random() * 0.012,
          color: i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? '#7dd3fc' : '#0284c7'),
          glow: '#38bdf8',
          shape: 'shard'
        });
      }
    } else if (elem === 'bolt') {
      for (let b = 0; b < 4; b++) {
        const startX = targetX + (Math.random() - 0.5) * 110;
        bolts.push({
          segs: generateFractalBolt(startX, 0, targetX + (Math.random() - 0.5) * 24, targetY + 15, 58),
          life: 1.0,
          delay: b * 4
        });
      }
      shockwaves.push({ x: targetX, y: targetY + 10, r: 8, maxR: 175, color: '#fef08a', lw: 6, alpha: 1 });
      shockwaves.push({ x: targetX, y: targetY + 10, r: 4, maxR: 120, color: '#38bdf8', lw: 4, alpha: 0.9 });
      for (let i = 0; i < 70; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 3.5 + Math.random() * 8.5;
        particles.push({
          x: targetX,
          y: targetY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 3 + Math.random() * 5,
          life: 1.0,
          decay: 0.024 + Math.random() * 0.016,
          color: i % 2 === 0 ? '#ffffff' : '#fde047',
          glow: '#38bdf8',
          shape: 'spark'
        });
      }
    } else if (elem === 'leaf') {
      for (let i = 0; i < 70; i++) {
        const ang = (Math.PI * 2 * i) / 35;
        const rad = 18 + Math.random() * 95;
        particles.push({
          x: targetX + Math.cos(ang) * rad,
          y: targetY + Math.sin(ang) * rad * 0.7,
          vx: -Math.sin(ang) * 4.2 + (Math.random() - 0.5) * 2,
          vy: Math.cos(ang) * 3.2 - 1.5,
          size: 5 + Math.random() * 8,
          rot: ang,
          vrot: 0.22,
          life: 1.0,
          decay: 0.017 + Math.random() * 0.012,
          color: i % 3 === 0 ? '#fef08a' : (i % 2 === 0 ? '#4ade80' : '#16a34a'),
          glow: '#22c55e',
          shape: 'leaf'
        });
      }
      shockwaves.push({ x: targetX, y: targetY, r: 10, maxR: 150, color: '#86efac', lw: 5, alpha: 1 });
    } else {
      shockwaves.push({ x: targetX, y: targetY, r: 145, maxR: 12, color: '#c084fc', lw: 6, alpha: 1 });
      for (let i = 0; i < 80; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 55 + Math.random() * 95;
        particles.push({
          x: targetX + Math.cos(ang) * dist,
          y: targetY + Math.sin(ang) * dist,
          vx: -Math.cos(ang) * 3.6 - Math.sin(ang) * 2.4,
          vy: -Math.sin(ang) * 3.6 + Math.cos(ang) * 2.4,
          size: 4 + Math.random() * 9,
          life: 1.0,
          decay: 0.018 + Math.random() * 0.01,
          color: i % 3 === 0 ? '#f5d0fe' : (i % 2 === 0 ? '#9333ea' : '#1e1b4b'),
          glow: '#ec4899',
          shape: 'orb'
        });
      }
    }

    const totalFrames = 42;
    for (let frame = 0; frame < totalFrames; frame++) {
      ctx.clearRect(0, 0, W, H);

      const envAlpha = Math.sin((frame / totalFrames) * Math.PI) * 0.55;
      const bgGrad = ctx.createRadialGradient(targetX, targetY, 10, targetX, targetY, W * 0.65);
      const tintMap = {
        fire: `rgba(220, 38, 38, ${envAlpha})`,
        ice:  `rgba(2, 132, 199, ${envAlpha})`,
        bolt: `rgba(15, 23, 42, ${envAlpha * 1.25})`,
        leaf: `rgba(21, 128, 61, ${envAlpha})`,
        dark: `rgba(9, 11, 16, ${envAlpha * 1.35})`
      };
      bgGrad.addColorStop(0, tintMap[elem] || tintMap.fire);
      bgGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = 'lighter';

      bolts.forEach(b => {
        if (frame < b.delay || b.life <= 0) return;
        b.life -= 0.045;
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 9 * b.life;
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        b.segs.forEach((s, idx) => {
          if (idx === 0) ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
        });
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.2 * b.life;
        ctx.stroke();
        ctx.restore();
      });

      shockwaves.forEach(sw => {
        sw.r += (sw.maxR - sw.r) * 0.16;
        sw.alpha *= 0.93;
        ctx.save();
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = Math.max(0, sw.alpha);
        ctx.lineWidth = sw.lw;
        ctx.shadowColor = sw.color;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, Math.max(2, sw.r), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) return;
        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.rot) {
          p.rot += (p.vrot || 0);
          ctx.rotate(p.rot);
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.glow;
        ctx.shadowBlur = 14;

        if (p.shape === 'shard') {
          const s = p.size * p.life;
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.4);
          ctx.lineTo(s * 0.65, 0);
          ctx.lineTo(0, s * 1.4);
          ctx.lineTo(-s * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'leaf') {
          const s = p.size * p.life;
          ctx.beginPath();
          ctx.ellipse(0, 0, s * 1.3, s * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'spark') {
          ctx.fillRect(-p.size * 1.6, -1.5, p.size * 3.2, 3);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      if (elem === 'dark' && frame > 14) {
        const coreR = Math.max(4, Math.sin(((frame - 14) / 28) * Math.PI) * 56);
        const holeGrad = ctx.createRadialGradient(targetX, targetY, 2, targetX, targetY, coreR);
        holeGrad.addColorStop(0, '#000000');
        holeGrad.addColorStop(0.55, '#090b10');
        holeGrad.addColorStop(0.82, '#9333ea');
        holeGrad.addColorStop(1, 'rgba(236,72,153,0)');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = holeGrad;
        ctx.beginPath();
        ctx.arc(targetX, targetY, coreR, 0, Math.PI * 2);
        ctx.fill();
      }

      await sleep(16);
    }

    stage.classList.add('hidden');
    stage.innerHTML = '';
  }

  async function triggerUltBoardBlast(mode) {
    if (!mode) return { blasted: 0, note: '' };

    // 1) Athena: Purify up to 4 (or all in 6-star USR) debuff/frozen tiles on my board
    if (mode === 'athena_purify4' || mode === 'athena_cleanse_all') {
      const limit = mode === 'athena_cleanse_all' ? 99 : 4;
      const purified = purifyAnyBoardDebuffs(limit);
      if (purified > 0) SFX.iceBreak();
      return {
        blasted: 0,
        note: mode === 'athena_cleanse_all'
          ? (purified > 0 ? `모든 상태이상 완전 정화(${purified}칸)` : '완전 정화 결계 전개')
          : (purified > 0 ? `방해블록 ${purified}칸 정화` : '보드 청정 유지')
      };
    }

    // 2) Raphael: Complete cleanse of all board status ailments (frozen, poison, blind, burn, shock) + dots
    if (mode === 'raphael_cleanse_all') {
      const purified = purifyAnyBoardDebuffs(99);
      if (ally.dots && ally.dots.length > 0) ally.dots = [];
      updateBattleBars();
      if (purified > 0) SFX.iceBreak();
      return { blasted: 0, note: `상태이상 완전 정화(${purified}칸)` };
    }

    // 3) Apollo: Convert 2 random non-fire elements on my board into Fire orbs
    if (mode === 'apollo_conv_fire') {
      const nonFire = ['ice', 'leaf', 'bolt', 'dark'];
      for (let i = nonFire.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [nonFire[i], nonFire[j]] = [nonFire[j], nonFire[i]];
      }
      const chosen = new Set(nonFire.slice(0, 2));
      let convCnt = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (grid[r][c] && chosen.has(grid[r][c].type)) {
            grid[r][c].type = 'fire';
            grid[r][c].isNew = true;
            convCnt++;
          }
        }
      }
      SFX.specialBomb();
      renderPuzzleBoard();
      if (isMulti) broadcastMyBoardSnapshot([], swipeChainCount, turnScoreDmg, true);
      return { blasted: 0, note: `화염 구슬 ${convCnt}칸 변환` };
    }

    // 4) Hermes: Rearrange my board into a guaranteed 2+ chain golden layout
    if (mode === 'hermes_golden_shuffle') {
      // Shuffle existing tiles cleanly first
      const pool = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c]) pool.push(grid[r][c]);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      let idx = 0;
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        grid[r][c] = pool[idx++];
        if (grid[r][c]) { grid[r][c].isNew = true; grid[r][c].frozen = false; grid[r][c].debuff = null; }
      }
      // Guarantee immediate 1st match (row 5 cols 1,2,3 = bolt) + cascading 2nd match (row 4 cols 1,2 + row 3 col 3 = fire)
      const setCell = (r, c, t) => { if (grid[r] && grid[r][c]) { grid[r][c].type = t; grid[r][c].isNew = true; } };
      setCell(5, 1, 'bolt'); setCell(5, 2, 'bolt'); setCell(5, 3, 'bolt');
      setCell(4, 1, 'fire'); setCell(4, 2, 'fire'); setCell(3, 3, 'fire');
      setCell(3, 1, 'ice');  setCell(3, 2, 'ice');  setCell(2, 3, 'ice');
      SFX.specialBomb();
      renderPuzzleBoard();
      if (isMulti) broadcastMyBoardSnapshot([], swipeChainCount, turnScoreDmg, true);
      return { blasted: 0, note: '2연쇄+ 황금 배열 재정렬' };
    }

    // 5) Medusa (3 leaf specials) & Centaur (2 leaf specials): Thaw all frozen tiles + evolve leaf orbs into specials
    if (mode === 'medusa_thaw_leaf3' || mode === 'centaur_thaw_leaf2') {
      const spTarget = mode === 'medusa_thaw_leaf3' ? 3 : 2;
      let thawed = 0;
      const leafCoords = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (!grid[r][c]) continue;
          if (grid[r][c].frozen) { grid[r][c].frozen = false; thawed++; }
          if (grid[r][c].type === 'leaf' && !grid[r][c].special) leafCoords.push([r, c]);
        }
      }
      for (let i = leafCoords.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [leafCoords[i], leafCoords[j]] = [leafCoords[j], leafCoords[i]];
      }
      let evolved = 0;
      leafCoords.slice(0, spTarget).forEach(([r, c], k) => {
        grid[r][c].special = (k % 2 === 0) ? 'line' : 'bomb';
        grid[r][c].isNew = true;
        evolved++;
      });
      if (thawed > 0) SFX.iceBreak();
      SFX.specialBomb();
      renderPuzzleBoard();
      if (isMulti) broadcastMyBoardSnapshot([], swipeChainCount, turnScoreDmg, true);
      return { blasted: 0, note: `빙결해동(${thawed}) · 특수블록 ${evolved}개 진화` };
    }

    // 6) Blast-based Board Ultimates
    const blasted = new Set();
    let noteTxt = '';
    let postSpawnSpecials = [];

    if (mode === 'lucifer_dark4') {
      const darks = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] && grid[r][c].type === 'dark') darks.push(`${r},${c}`);
      for (let i = darks.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [darks[i], darks[j]] = [darks[j], darks[i]]; }
      darks.slice(0, 4).forEach(k => blasted.add(k));
      noteTxt = `암속 구슬 ${blasted.size}칸 폭파`;
    } else if (mode === 'michael_bomb2') {
      // Two 3x3 area detonations around (1,1) and (4,4)
      [[1, 1], [4, 4]].forEach(([cr, cc]) => {
        for (let rr = cr - 1; rr <= cr + 1; rr++) {
          for (let cc2 = cc - 1; cc2 <= cc + 1; cc2++) {
            if (rr >= 0 && rr < ROWS && cc2 >= 0 && cc2 < COLS && grid[rr][cc2]) blasted.add(`${rr},${cc2}`);
          }
        }
      });
      noteTxt = `3×3 광역 폭탄 2기 기폭(${blasted.size}칸)`;
    } else if (mode === 'uriel_conv_all_fire') {
      // 6성 초월 우리엘 전용: 내 보드 디버프 전체 정화 (5성 화염구슬 일괄 폭발 완전 분리)
      const cleaned = purifyBoardDebuffs(36);
      noteTxt = cleaned > 0 ? `내 보드 디버프 전체 정화(${cleaned}칸)` : `내 보드 디버프 정화 완료`;
    } else if (mode === 'uriel_all_fire') {
      let convElemLabel = '';
      if (mode === 'uriel_conv_all_fire') {
        const nonFire = ['ice', 'leaf', 'bolt', 'dark'].filter(el => {
          for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] && grid[r][c].type === el) return true;
          return false;
        });
        if (nonFire.length > 0) {
          const pickEl = nonFire[Math.floor(Math.random() * nonFire.length)];
          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
              if (grid[r][c] && grid[r][c].type === pickEl) grid[r][c].type = 'fire';
            }
          }
          convElemLabel = '1속성 화염 변환 후 ';
        }
      }
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] && grid[r][c].type === 'fire') blasted.add(`${r},${c}`);
      noteTxt = `${convElemLabel}화염 구슬 일괄 폭발(${blasted.size}칸)`;
    } else if (mode === 'zeus_nova_only') {
      const cands = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (grid[r][c] && !grid[r][c].special && !grid[r][c].frozen) {
            cands.push([r, c]);
          }
        }
      }
      if (cands.length > 0) {
        const [sr, sc] = cands[Math.floor(Math.random() * cands.length)];
        grid[sr][sc].special = 'nova';
        grid[sr][sc].isNew = true;
        grid[sr][sc].justSpawnedSpecial = true;
        PuzzleVFX.spawnSpecialVfx(sr, sc, 'nova');
        renderPuzzleBoard();
        if (isMulti) broadcastMyBoardSnapshot([], swipeChainCount, turnScoreDmg, true);
      }
      return { blasted: 0, note: '레인보우 노바 1개 생성' };
    } else if (mode === 'zeus_8way_nova') {
      const cr = 2, cc = 3;
      for (let i = 0; i < COLS; i++) if (grid[cr][i]) blasted.add(`${cr},${i}`);
      for (let r = 0; r < ROWS; r++) if (grid[r][cc]) blasted.add(`${r},${cc}`);
      for (let d = -5; d <= 5; d++) {
        if (cr + d >= 0 && cr + d < ROWS && cc + d >= 0 && cc + d < COLS && grid[cr + d][cc + d]) blasted.add(`${cr + d},${cc + d}`);
        if (cr + d >= 0 && cr + d < ROWS && cc - d >= 0 && cc - d < COLS && grid[cr + d][cc - d]) blasted.add(`${cr + d},${cc - d}`);
      }
      postSpawnSpecials.push({ count: 1, spType: 'nova' });
      noteTxt = `8방위 케라우노스(${blasted.size}칸) + 레인보우 노바 생성`;
    } else if (mode === 'zeus_cross_line' || mode === 'cross') {
      const cr = 2, cc = 3;
      for (let i = 0; i < COLS; i++) if (grid[cr][i]) blasted.add(`${cr},${i}`);
      for (let r = 0; r < ROWS; r++) if (grid[r][cc]) blasted.add(`${r},${cc}`);
      postSpawnSpecials.push({ count: 1, spType: 'line' });
      noteTxt = `십자 번개 폭파(${blasted.size}칸) + 라인 생성`;
    } else if (mode === 'hades_bot2') {
      for (let r = ROWS - 2; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c]) blasted.add(`${r},${c}`);
      noteTxt = `하단 2줄 일괄 소거(${blasted.size}칸)`;
    } else if (mode === 'poseidon_all_ice') {
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] && grid[r][c].type === 'ice') blasted.add(`${r},${c}`);
      noteTxt = `수속 구슬 일괄 폭발(${blasted.size}칸)`;
    } else if (mode === 'artemis_meteor6' || mode === 'random5') {
      const targetCnt = mode === 'artemis_meteor6' ? 6 : 5;
      const debuffKeys = [];
      const normalKeys = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (!grid[r][c]) continue;
        if (grid[r][c].frozen || grid[r][c].debuff) debuffKeys.push(`${r},${c}`);
        else normalKeys.push(`${r},${c}`);
      }
      for (let i = normalKeys.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [normalKeys[i], normalKeys[j]] = [normalKeys[j], normalKeys[i]]; }
      [...debuffKeys, ...normalKeys].slice(0, targetCnt).forEach(k => blasted.add(k));
      noteTxt = `유성우 ${blasted.size}칸 폭파`;
    } else if (mode === 'hephaestus_row_line2' || mode === 'row') {
      const cr = Math.floor(ROWS / 2);
      for (let i = 0; i < COLS; i++) if (grid[cr][i]) blasted.add(`${cr},${i}`);
      postSpawnSpecials.push({ count: 2, spType: 'line' });
      noteTxt = `가로 1줄 폭파 + 라인블록 2개 생성`;
    } else if (mode === 'heracles_center3x3') {
      for (let rr = 1; rr <= 3; rr++) for (let cc = 1; cc <= 3; cc++) if (grid[rr][cc]) blasted.add(`${rr},${cc}`);
      noteTxt = `중앙 3×3(9칸) 즉시 분쇄`;
    }

    if (blasted.size === 0) return { blasted: 0, note: noteTxt };

    SFX.specialBomb();
    PuzzleVFX.burstMatch(blasted, 5, isFeverActive);
    renderPuzzleBoard(blasted);
    await sleep(220);

    for (const k of blasted) {
      const [pr, pc] = k.split(',').map(Number);
      grid[pr][pc] = null;
    }
    for (let c = 0; c < COLS; c++) {
      const survivors = [];
      for (let r = ROWS - 1; r >= 0; r--) if (grid[r][c]) survivors.push(grid[r][c]);
      while (survivors.length < ROWS) survivors.push(createNewFallingTile());
      for (let r = ROWS - 1, idx = 0; r >= 0; r--, idx++) {
        grid[r][c] = survivors[idx];
      }
    }

    if (postSpawnSpecials.length > 0) {
      const cands = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] && !grid[r][c].special) cands.push([r, c]);
      for (let i = cands.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cands[i], cands[j]] = [cands[j], cands[i]]; }
      let ptr = 0;
      postSpawnSpecials.forEach(sp => {
        for (let k = 0; k < sp.count && ptr < cands.length; k++) {
          const [sr, sc] = cands[ptr++];
          grid[sr][sc].special = sp.spType;
          grid[sr][sc].isNew = true;
          grid[sr][sc].justSpawnedSpecial = true;
          PuzzleVFX.spawnSpecialVfx(sr, sc, sp.spType);
        }
      });
    }

    renderPuzzleBoard();
    if (isMulti) {
      broadcastMyBoardSnapshot(Array.from(blasted), swipeChainCount, turnScoreDmg, true);
    }
    // Check if newly fallen tiles immediately form a match and trigger cascade!
    const postCheck = detectMatches();
    if (postCheck && postCheck.matched && postCheck.matched.size > 0) {
      await sleep(180);
      await resolveLeftoverMatchesNow(true);
    }
    await ensurePlayableBoard(true);
    await resolveLeftoverMatchesNow(true);
    return { blasted: blasted.size, note: noteTxt };
  }

  function spawnHealFloat(amount) {
    const arena = document.getElementById('arenaTop');
    if (!arena || amount <= 0) return;
    const hf = document.createElement('div');
    hf.className = 'heal-float';
    hf.style.left = '25%';
    hf.textContent = `+${amount.toLocaleString()} HP`;
    arena.appendChild(hf);
    setTimeout(() => hf.remove(), 980);
  }

  async function triggerAllyOverdrive() {
    const h = ally && ally.hero;
    if (!inBattle || !isMyTurn || isBattlePaused || !h || !h.hasUlt || ally.ult < 100) return;
    if (ally.silenceTurns > 0) {
      pendingUltCast = false;
      SFX.invalid();
      toast(`🔇 침묵 상태입니다! (${ally.silenceTurns}턴간 오버드라이브 발동 불가)`);
      return;
    }
    if (resolving) {
      if (!isCutscenePlaying && !pendingUltCast) {
        pendingUltCast = true;
        SFX.select();
        toast('⚡ 오버드라이브 예약! 연쇄 종료 즉시 발동됩니다.');
      }
      return;
    }
    pendingUltCast = false;
    resolving = true;
    isCutscenePlaying = true;
    try {
    ally.ult = 0;
    updateTurnHUD();

    SFX.ult();
    triggerHaptic(h.transcended ? [80, 35, 120, 35, 160] : [55, 25, 95]);
    GameVoice.playUlt(h.id, !!h.transcended);
    if (h.id === 'medusa') {
      SFX.medusaSnakeFreeze();
    }

    const cutin = document.getElementById('ultCutin');
    const stripBox = document.getElementById('cutinStripBox');
    const bannerContent = document.getElementById('cutinBannerContent');

    stripBox.classList.remove('cutin-elem-fire', 'cutin-elem-ice', 'cutin-elem-bolt', 'cutin-elem-leaf', 'cutin-elem-dark');
    stripBox.classList.add(`cutin-elem-${h.elem || 'fire'}`);

    document.getElementById('cutinTitle').textContent = `${h.ult}!`;
    // cutinDesc hidden to keep HP bar visible

    if (h.id === 'lucifer' && h.transcended && window.TranscendLuciferFX) {
      await window.TranscendLuciferFX.playUltimateCutin(h.ult, h.ultDesc, true);
    } else if (h.id === 'zeus' && h.transcended && window.TranscendZeusFX) {
      await window.TranscendZeusFX.playUltimateCutin(h.ult, h.ultDesc);
    } else if (h.cutinFrames === 2) {
      stripBox.classList.add('ssr-tier');
      document.getElementById('cutinTierTag').textContent = h.transcended ? 'USR TRANSCENDENT STRIKE!!' : 'SSR RIFT STRIKE!!';
      bannerContent.innerHTML = `<img src="images/cutins/${h.id}_cutin_1.webp" class="cutin-strip-img" decoding="sync" loading="eager" alt="" />`;
      cutin.classList.remove('hidden');
      void cutin.offsetWidth;
      void stripBox.offsetWidth;

      await sleep(680);

      bannerContent.innerHTML = `
        <img src="images/cutins/${h.id}_cutin_2.webp" class="cutin-strip-img frame2-burst" decoding="sync" loading="eager" alt="" />
        <div class="cutin-flash-bang"></div>
      `;
      await sleep(1040);
    } else {
      stripBox.classList.remove('ssr-tier');
      document.getElementById('cutinTierTag').textContent = 'OVERDRIVE!!';
      bannerContent.innerHTML = `<img src="images/cutins/${h.id}_cutin.webp" class="cutin-strip-img" decoding="sync" loading="eager" alt="" />`;
      cutin.classList.remove('hidden');
      void cutin.offsetWidth;
      void stripBox.offsetWidth;

      await sleep(1650);
    }

    cutin.classList.add('hidden');

    const spec = getScaledUltSpec(h);
    // 6성 초월 제우스는 자체 번개(playElementalUltVfx) 대신 전용 번개창 낙하 임팩트만 표시
    if (!(h.id === 'zeus' && h.transcended && window.TranscendZeusFX)) {
      await playElementalUltVfx(h.elem || 'fire', true);
    }
    isCutscenePlaying = false;

    let blastCount = 0;
    let boardUltNote = '';
    const activeBoardMode = spec.boardMode || spec.blastMode;
    if (activeBoardMode) {
      const bRes = await triggerUltBoardBlast(activeBoardMode);
      blastCount = (bRes && typeof bRes === 'object') ? (bRes.blasted || 0) : (bRes || 0);
      boardUltNote = (bRes && typeof bRes === 'object') ? (bRes.note || '') : '';
    }

    const advUltBoss = (activeBattleContext.mode === 'advent') ? ADVENT_RAIDS.find(a => a.id === activeBattleContext.adventId) : null;
    const stgUltObj = (activeBattleContext.mode === 'stage') ? ALL_STAGES[(activeBattleContext.stageNo || 1) - 1] : null;
    const enemyUltReduce = typeof enemy.dmgReduce === 'number' ? enemy.dmgReduce : (advUltBoss ? (advUltBoss.dmgReduce || 0) : (stgUltObj ? (stgUltObj.dmgReduce || 0) : 0));
    const trBonus = h.transcended ? 1.12 : 1.0;
    const blastBonusDmg = blastCount > 0 ? Math.round(ally.atk * 0.08 * blastCount) : 0;
    // Hades 6★ USR: Missing HP proportional execute bonus (up to +45%)
    const missingHpRatio = enemy.maxHp > 0 ? Math.max(0, Math.min(1, 1 - (enemy.hp / enemy.maxHp))) : 0;
    const missingHpMult = spec.missingHpBonusMax > 0 ? (1 + missingHpRatio * spec.missingHpBonusMax) : 1.0;
    // Poseidon 6★ USR: Frozen tiles on enemy board proportional amplification (up to +50%, 10% per frozen tile)
    const curEnemyFrozen = (enemy.boardDebuffs && enemy.boardDebuffs.frozen) ? enemy.boardDebuffs.frozen : 0;
    const frozenScaleMult = spec.frozenScaleBonusMax > 0 ? (1 + Math.min(spec.frozenScaleBonusMax, curEnemyFrozen * 0.10)) : 1.0;
    // Michael 6★ USR: Detonate existing enemy burn bombs immediately for bonus explosion damage
    let detonatedBombsCount = 0;
    let detonateBonusDmg = 0;
    if (spec.detonateEnemyBombs && enemy.boardDebuffs && (enemy.boardDebuffs.timebomb || 0) > 0) {
      detonatedBombsCount = enemy.boardDebuffs.timebomb;
      enemy.boardDebuffs.timebomb = 0;
      detonateBonusDmg = Math.round(ally.atk * 0.45 * detonatedBombsCount);
    }
    const ultAtkBuffMult = (ally.atkBuffTurns > 0 && ally.atkBuffPct > 0) ? (1 + ally.atkBuffPct) : 1.0;
    const baseUltCore = Math.round(ally.atk * ultAtkBuffMult * spec.mult * trBonus * missingHpMult * frozenScaleMult);
    const ultElemBonus = (ally.links && ally.links.elemBonus && h.elem) ? (ally.links.elemBonus[h.elem] || 0) : 0;
    const ultElemMult = 1 + ultElemBonus;
    const ultBonus = Math.max(40, Math.round((baseUltCore + blastBonusDmg + detonateBonusDmg) * 1.15 * ultElemMult * (1 - enemyUltReduce) * 1.0));

    await animateStrike(true, ultBonus, `${h.ult} -${ultBonus.toLocaleString()}`, true, h.elem);

    let purifiedMsg = '';
    if (spec.purifyKind) {
      const didPurify = purifySpecificDebuff(spec.purifyKind, 99);
      if (didPurify) {
        const pLabels = { poison: '독 정화', burn: '화상 해제', frozen: '빙결 정화', blind: '암흑 정화', shock: '전기 정화' };
        purifiedMsg = pLabels[spec.purifyKind] || '정화';
      }
    }

    enemy.hp = Math.max(0, enemy.hp - ultBonus);
    if (isSoloRaidMode()) soloRaidTotalDealt += ultBonus;

    if (spec.dotType === 'burn' && enemy.hp > 0) {
      if (isSoloRaidMode()) applySoloRealtimeDot('burn', ally.atk, 10);
      else applyCharDot(enemy, 'burn', ally.atk, turnBurnTurns || 2);
    }

    if (spec.hotPct && spec.hotPct > 0) {
      const hotPerTurn = Math.max(60, Math.round(ally.maxHp * spec.hotPct));
      applyCharHot(ally, hotPerTurn, 2);
    }

    if (spec.lifestealRatio && spec.lifestealRatio > 0) {
      const capPct = spec.lifestealCapPct || 0.07;
      ally.lifestealTurns = 1;
      ally.lifestealRatio = spec.lifestealRatio;
      ally.lifestealCapPct = capPct;
      const ultDrainCap = Math.round(ally.maxHp * capPct);
      const ultDrain = Math.min(ultDrainCap, Math.max(20, Math.round(ultBonus * spec.lifestealRatio)));
      ally.hp = Math.min(ally.maxHp, ally.hp + ultDrain);
      spawnHealFloat(ultDrain);
    }

    if (spec.atkDownPct && spec.atkDownPct > 0 && enemy.hp > 0) {
      applyUnitAtkDown(enemy, spec.atkDownPct, 1);
    }

    if (spec.healPct && spec.healPct > 0) {
      const healAmt = Math.round(ally.maxHp * spec.healPct);
      ally.hp = Math.min(ally.maxHp, ally.hp + healAmt);
      spawnHealFloat(healAmt);
    }

    const ultDebuff = spec.debuffType !== undefined ? spec.debuffType : (ELEM_DEFAULT_DEBUFF[h.elem] || null);
    const ultDebuffCnt = spec.debuffCount !== undefined ? spec.debuffCount : 2;
    const freezeCnt = spec.freezeExtra || 0;
    if (ultDebuff && ultDebuffCnt > 0) {
      grantEnemyBoardDebuff(ultDebuff, ultDebuffCnt, 0);
    }
    if (freezeCnt > 0) {
      grantEnemyBoardDebuff('frozen', freezeCnt, 0);
    }

    if (spec.silenceTurns > 0 && enemy.hp > 0) {
      enemy.silenceTurns = Math.max(enemy.silenceTurns || 0, spec.silenceTurns);
    }
    if (spec.shieldReducePct > 0 && spec.shieldTurns > 0) {
      ally.shieldReducePct = Math.max(ally.shieldReducePct || 0, spec.shieldReducePct);
      ally.shieldTurns = Math.max(ally.shieldTurns || 0, spec.shieldTurns);
    }
    if (spec.shieldHpPct > 0 && spec.shieldTurns > 0) {
      const shVal = Math.max(50, Math.round(ally.maxHp * spec.shieldHpPct));
      ally.shieldHp = Math.max(ally.shieldHp || 0, shVal);
      ally.shieldTurns = Math.max(ally.shieldTurns || 0, spec.shieldTurns);
    }
    if (spec.atkBuffPct > 0 && spec.atkBuffTurns > 0) {
      ally.atkBuffPct = Math.max(ally.atkBuffPct || 0, spec.atkBuffPct);
      ally.atkBuffTurns = Math.max(ally.atkBuffTurns || 0, spec.atkBuffTurns);
    }
    if (spec.feverGain > 0 && !isFeverActive) {
      feverChainCharge = Math.min(16, feverChainCharge + spec.feverGain);
      if (feverChainCharge >= 16) triggerMythicFeverMode();
      else updateFeverHUD();
    }

    if (spec.refundUlt) {
      ally.ult = Math.min(100, ally.ult + spec.refundUlt);
    }

    if (isMulti) {
      sendMultiRealtimePayload({
        type: 'ult_cast',
        dmg: ultBonus,
        freeze: ultDebuffCnt,
        debuffType: ultDebuff,
        freezeExtra: freezeCnt,
        silenceTurns: spec.silenceTurns || 0,
        detonateEnemyBombs: !!spec.detonateEnemyBombs,
        dotType: spec.dotType || null,
        atkDownPct: spec.atkDownPct || 0,
        ultName: h.ult
      });
    }

    updateBattleBars();
    updateTurnHUD();

    const extraNotes = [];
    if (boardUltNote) extraNotes.push(boardUltNote);
    else if (blastCount > 0) extraNotes.push(`블록 ${blastCount}칸 폭파`);
    if (purifiedMsg) extraNotes.push(purifiedMsg);
    if (spec.dotType === 'burn') extraNotes.push('화상 3턴');
    if (ultDebuff && ultDebuffCnt > 0) {
      const dbShort = { timebomb: '시한폭탄', frozen: '빙결', poison: '독블록', shock: '전기블록', blind: '암흑', }[ultDebuff] || ultDebuff;
      extraNotes.push(`적 ${dbShort} ${ultDebuffCnt}칸`);
    }
    if (freezeCnt > 0) extraNotes.push(`적 빙결 ${freezeCnt}칸`);
    if (spec.atkDownPct > 0) extraNotes.push(`적 공격력 -${Math.round(spec.atkDownPct * 100)}%`);
    if (spec.hotPct) extraNotes.push('도트힐 2턴');
    if (spec.lifestealRatio) extraNotes.push(`전용흡혈 ${Math.round(spec.lifestealRatio * 100)}%`);
    if (spec.healPct) extraNotes.push(`HP +${Math.round(ally.maxHp * spec.healPct)}`);
    if (detonatedBombsCount > 0) extraNotes.push(`기존 화염폭탄 ${detonatedBombsCount}칸 연쇄기폭(+${detonateBonusDmg.toLocaleString()})`);
    if (spec.silenceTurns > 0) extraNotes.push(`적 오버드라이브·피버 ${spec.silenceTurns}턴 침묵`);
    if (spec.feverGain > 0) extraNotes.push(`피버 +${spec.feverGain}칸`);
    if (spec.shieldReducePct > 0 && spec.shieldTurns > 0) extraNotes.push(`${spec.shieldTurns}턴간 피해 -${Math.round(spec.shieldReducePct * 100)}% 이지스 결계`);
    if (spec.missingHpBonusMax > 0) extraNotes.push(`잃은체력 비례 +${Math.round(missingHpRatio * spec.missingHpBonusMax * 100)}%`);
    if (spec.frozenScaleBonusMax > 0 && curEnemyFrozen > 0) extraNotes.push(`빙결비례 +${Math.round(Math.min(spec.frozenScaleBonusMax, curEnemyFrozen * 0.10) * 100)}%`);
    if (spec.refundUlt) extraNotes.push(`게이지 ${spec.refundUlt}% 반환`);
    toast(`${h.ult}! 피해 ${ultBonus.toLocaleString()}${extraNotes.length ? ` (${extraNotes.join(' · ')})` : ''}`);

    if (enemy.hp <= 0) {
      finishBattle(true);
    }
    } finally {
      isCutscenePlaying = false;
      if (inBattle && isMyTurn) {
        await resolveLeftoverMatchesNow(true);
      }
      resolving = false;
      updateTurnHUD();
    }
  }

  (function bindUltCastButton() {
    const btn = document.getElementById('btnCastUlt');
    if (!btn) return;
    let lastUltTapAt = 0;
    const onUltPress = (e) => {
      if (e) e.preventDefault();
      const now = Date.now();
      if (now - lastUltTapAt < 220) return;
      lastUltTapAt = now;
      triggerAllyOverdrive();
    };
    btn.addEventListener('pointerdown', onUltPress);
    btn.addEventListener('click', onUltPress);
  })();

  function triggerHaptic(pattern) {
    if (typeof SFX !== 'undefined' && SFX.isVibEnabled && !SFX.isVibEnabled()) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch (_) {}
  }

  function triggerFullAppShake(isUlt = false, isAllyHurt = false) {
    const appEl = document.getElementById('app');
    if (!appEl) return;
    appEl.classList.remove('app-ult-quake', 'app-hit-shake');
    void appEl.offsetWidth;
    appEl.classList.add(isUlt ? 'app-ult-quake' : 'app-hit-shake');

    if (isUlt) {
      const vig = document.createElement('div');
      vig.className = 'ult-vignette-pulse';
      if (isAllyHurt) {
        vig.style.boxShadow = 'inset 0 0 75px rgba(220, 38, 38, 0.95), inset 0 0 120px rgba(127, 29, 29, 0.85)';
      }
      appEl.appendChild(vig);
      setTimeout(() => vig.remove(), 700);
    }
  }

  async function animateStrike(isAllyAttacking, dmg, label, isUltMotion = false, elemOverride = null) {
    const arena = document.getElementById('arenaTop');
    const attacker = document.getElementById(isAllyAttacking ? 'allySdUnit' : 'enemySdUnit');
    const defender = document.getElementById(isAllyAttacking ? 'enemySdUnit' : 'allySdUnit');
    const elem = elemOverride || (isAllyAttacking ? ally.hero?.elem : enemy.hero?.elem) || 'fire';

    attacker.classList.remove('sd-idle', 'atk-r', 'atk-l', 'ult-motion');
    void attacker.offsetWidth;

    const isGuest2P = !!(activeBattleContext.mode === 'multi' && activeBattleContext.isGuestSlot);
    const attackerOnLeft = isGuest2P ? !isAllyAttacking : isAllyAttacking;
    const atkHero = isAllyAttacking ? ally.hero : enemy.hero;
    const isLuciferAtk = !!(atkHero && atkHero.id === 'lucifer' && window.TranscendLuciferFX);
    const isTrLucifer = !!(atkHero && atkHero.id === 'lucifer' && atkHero.transcended && window.TranscendLuciferFX);
    const isTrZeus = !!(atkHero && atkHero.id === 'zeus' && atkHero.transcended && window.TranscendZeusFX);

    if (isLuciferAtk && !isUltMotion) {
      window.TranscendLuciferFX.playBasicAttack(isAllyAttacking, attackerOnLeft);
      if (!isAllyAttacking && activeBattleContext && activeBattleContext.mode === 'transcend_raid') {
        setTimeout(() => triggerBoardRaidSlashImpact(false), 310);
      }
      await sleep(330);
    } else if (isTrZeus && !isUltMotion) {
      window.TranscendZeusFX.playBasicAttack(isAllyAttacking, attackerOnLeft);
      await sleep(360);
    } else if (isTrZeus && isUltMotion) {
      window.TranscendZeusFX.playUltimateVolley(isAllyAttacking, attackerOnLeft);
      await sleep(420);
    } else if (isUltMotion && isAllyAttacking) {
      attacker.classList.add('ult-motion');
      if (isTrLucifer) window.TranscendLuciferFX.playUltimateBlackhole(true);
      await sleep(110);
    } else {
      attacker.classList.add(attackerOnLeft ? 'atk-r' : 'atk-l');
      if (isTrLucifer && isUltMotion) window.TranscendLuciferFX.playUltimateBlackhole(isAllyAttacking);
      await sleep(330);
    }

    arena.classList.remove('screen-shake', 'ult-heavy-shake');
    void arena.offsetWidth;
    arena.classList.add(isUltMotion ? 'ult-heavy-shake' : 'screen-shake');
    triggerFullAppShake(isUltMotion, !isAllyAttacking);
    const isSpecialDungeonMode = activeBattleContext && (
      activeBattleContext.mode === 'advent' ||
      activeBattleContext.mode === 'gold_dungeon' ||
      activeBattleContext.mode === 'transcend_raid'
    );
    if (isUltMotion) {
      triggerHaptic(isAllyAttacking ? [110, 45, 220] : [170, 55, 140]);
    } else if (isSpecialDungeonMode) {
      triggerHaptic(isAllyAttacking ? [55, 25, 85] : [75, 30, 95]);
    } else if (dmg >= 350) {
      triggerHaptic(42);
    }
    SFX.hit(isUltMotion || dmg >= 350);

    defender.classList.remove('hit-fx');
    void defender.offsetWidth;
    defender.classList.add('hit-fx');

    const elemSlashColors = {
      fire: 'linear-gradient(90deg, transparent, #ffffff, #fde047, #ef4444, transparent)',
      ice:  'linear-gradient(90deg, transparent, #ffffff, #bae6fd, #0284c7, transparent)',
      bolt: 'linear-gradient(90deg, transparent, #ffffff, #fef08a, #38bdf8, transparent)',
      leaf: 'linear-gradient(90deg, transparent, #ffffff, #bbf7d0, #16a34a, transparent)',
      dark: 'linear-gradient(90deg, transparent, #ffffff, #f5d0fe, #9333ea, transparent)'
    };
    const elemTheme = {
      fire: { primary: '#ef4444', secondary: '#fde047', glow: 'rgba(239, 68, 68, 0.85)', shard: '#fb923c' },
      ice:  { primary: '#0284c7', secondary: '#bae6fd', glow: 'rgba(56, 189, 248, 0.85)', shard: '#7dd3fc' },
      bolt: { primary: '#eab308', secondary: '#fef9c3', glow: 'rgba(250, 204, 21, 0.90)', shard: '#fde047' },
      leaf: { primary: '#16a34a', secondary: '#bbf7d0', glow: 'rgba(34, 197, 94, 0.85)', shard: '#4ade80' },
      dark: { primary: '#7e22ce', secondary: '#f5d0fe', glow: 'rgba(192, 132, 252, 0.90)', shard: '#e879f9' }
    }[elem] || { primary: '#ef4444', secondary: '#fde047', glow: 'rgba(239, 68, 68, 0.85)', shard: '#fb923c' };

    const isGuest2P_tx = !!(activeBattleContext.mode === 'multi' && activeBattleContext.isGuestSlot);
    const isSoloTx = isSoloRaidMode();
    const targetOnRight = isGuest2P_tx ? !isAllyAttacking : isAllyAttacking;
    const targetX = isSoloTx ? '50%' : (targetOnRight ? '76%' : '24%');

    if (isUltMotion) {
      const lbTop = document.createElement('div');
      lbTop.className = 'ult-cinema-letterbox-top';
      const lbBot = document.createElement('div');
      lbBot.className = 'ult-cinema-letterbox-bot';
      arena.appendChild(lbTop);
      arena.appendChild(lbBot);
      setTimeout(() => { lbTop.remove(); lbBot.remove(); }, 780);

      const slashAngles = [-34, 34];
      slashAngles.forEach((ang, idx) => {
        const ms = document.createElement('div');
        ms.className = 'ult-mega-slash';
        ms.style.left = targetX;
        ms.style.setProperty('--ang', `${ang}deg`);
        ms.style.background = elemSlashColors[elem] || elemSlashColors.fire;
        ms.style.boxShadow = `0 0 18px ${elemTheme.primary}`;
        ms.style.animationDelay = `${idx * 0.05}s`;
        arena.appendChild(ms);
        setTimeout(() => ms.remove(), 520);
      });
    } else {
      const slashVfx = document.createElement('div');
      slashVfx.className = 'slash-impact-vfx';
      slashVfx.style.left = targetX;
      slashVfx.style.borderColor = elemTheme.primary;
      arena.appendChild(slashVfx);

      const sc1 = document.createElement('div');
      sc1.className = 'slash-cross-1';
      sc1.style.left = targetX;
      sc1.style.background = elemSlashColors[elem] || elemSlashColors.fire;
      arena.appendChild(sc1);

      const sc2 = document.createElement('div');
      sc2.className = 'slash-cross-2';
      sc2.style.left = targetX;
      sc2.style.background = elemSlashColors[elem] || elemSlashColors.fire;
      arena.appendChild(sc2);

      setTimeout(() => { slashVfx.remove(); sc1.remove(); sc2.remove(); }, 480);
    }

    const pop = document.createElement('div');
    pop.className = isUltMotion ? 'dmg-float ult-dmg-crit' : 'dmg-float';
    pop.style.left = targetX;
    pop.textContent = label;
    arena.appendChild(pop);
    setTimeout(() => pop.remove(), isUltMotion ? 1680 : 1550);

    await sleep(isUltMotion ? 620 : 450);
    attacker.classList.remove('atk-r', 'atk-l', 'ult-motion');
    attacker.classList.add('sd-idle');
  }

  function updateBattleBars() {
    const isGuest2P = !!(activeBattleContext.mode === 'multi' && activeBattleContext.isGuestSlot);
    const mySlotTag = activeBattleContext.mode === 'multi' ? (isGuest2P ? '[2P 나] ' : '[1P 방장] ') : '';
    const myCleanNick = sanitizeDisplayNickname(save.nickname);
    document.getElementById('bAllyName').textContent = activeBattleContext.mode === 'multi'
      ? `${mySlotTag}${myCleanNick}`
      : ally.hero.name.split(' ').pop();
    document.getElementById('bAllyHpTxt').textContent = `${ally.hp}/${ally.maxHp}`;
    document.getElementById('bAllyHpBar').style.width = `${(ally.hp / ally.maxHp) * 100}%`;
    const sHpTxt = document.getElementById('soloAllyHpTxt');
    const sHpBar = document.getElementById('soloAllyHpBar');
    if (sHpTxt) sHpTxt.textContent = `${ally.hp.toLocaleString()}/${ally.maxHp.toLocaleString()}`;
    if (sHpBar) sHpBar.style.width = `${Math.max(0, (ally.hp / ally.maxHp) * 100)}%`;

    document.getElementById('bEnemyName').textContent = (enemy.name || '').replace(/:/g, ' ');
    if (isSoloRaidMode()) {
      const pct = Math.max(0, Math.ceil((enemy.hp / Math.max(1, enemy.maxHp)) * 100));
      document.getElementById('bEnemyHpTxt').textContent = `${enemy.hp.toLocaleString()} / ${enemy.maxHp.toLocaleString()} (${pct}%)`;
    } else {
      document.getElementById('bEnemyHpTxt').textContent = `${enemy.hp}/${enemy.maxHp}`;
    }
    document.getElementById('bEnemyHpBar').style.width = `${(enemy.hp / enemy.maxHp) * 100}%`;

    renderStatusPills('bAllyStatusRow', ally);
    renderStatusPills('bEnemyStatusRow', enemy);
  }

  function scanAllyBoardDebuffsFromGrid() {
    const counts = { frozen: 0, blind: 0, timebomb: 0, poison: 0, shock: 0 };
    if (!Array.isArray(grid) || grid.length === 0) return counts;
    for (let r = 0; r < ROWS; r++) {
      if (!grid[r]) continue;
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        if (!cell) continue;
        if (cell.frozen) counts.frozen++;
        if (cell.debuff && counts.hasOwnProperty(cell.debuff)) {
          counts[cell.debuff]++;
        }
      }
    }
    return counts;
  }

  function renderStatusPills(domId, unitObj) {
    const el = document.getElementById(domId);
    if (!el || !unitObj) return;
    const pills = [];
    const pillBase = 'font-size:0.58rem; font-weight:900; padding:0px 5px; height:14px; line-height:13px; border-radius:99px; display:inline-flex; align-items:center; gap:1px; white-space:nowrap; flex-shrink:0;';

    (unitObj.dots || []).forEach(d => {
      const durBadge = (typeof d.remSec === 'number' && d.remSec > 0) ? `${Math.ceil(d.remSec)}s` : `${d.turns}`;
      const stacks = d.stacks || 1;
      const stackTag = stacks > 1 ? `×${stacks}` : '';
      if (d.type === 'poison') {
        pills.push(`<span style="background:#14532d; border:1px solid #4ade80; color:#bbf7d0; ${pillBase}" title="맹독 ${durBadge} (-${d.dmg})">☠${durBadge}${stackTag}</span>`);
      } else {
        pills.push(`<span style="background:#7f1d1d; border:1px solid #f97316; color:#fed7aa; ${pillBase}" title="화상 누적 ${stacks}중첩 (${durBadge}, -${d.dmg})">🔥×${stacks}</span>`);
      }
    });

    (unitObj.hots || []).forEach(h => {
      pills.push(`<span style="background:#0c4a6e; border:1px solid #38bdf8; color:#bae6fd; ${pillBase}" title="재생 ${h.turns}턴 (+${h.heal})">💧${h.turns}</span>`);
    });
    if (unitObj.lifestealTurns > 0) {
      pills.push(`<span style="background:#4c1d95; border:1px solid #c084fc; color:#f3e8ff; ${pillBase}" title="흡혈 ${Math.round(unitObj.lifestealRatio * 100)}%">🦇${unitObj.lifestealTurns}</span>`);
    }
    if (unitObj.atkDownTurns > 0 && unitObj.atkDownPct > 0) {
      pills.push(`<span style="background:#312e81; border:1px solid #818cf8; color:#e0e7ff; ${pillBase}" title="공격력 -${Math.round(unitObj.atkDownPct * 100)}%">⚔-${Math.round(unitObj.atkDownPct * 100)}%</span>`);
    }
    if (unitObj.silenceTurns > 0) {
      pills.push(`<span style="background:#581c87; border:1px solid #f472b6; color:#fdf4ff; ${pillBase}" title="침묵 ${unitObj.silenceTurns}턴">🔇${unitObj.silenceTurns}</span>`);
    }
    if (unitObj.atkBuffTurns > 0 && unitObj.atkBuffPct > 0) {
      pills.push(`<span style="background:#7c2d12; border:1px solid #fde047; color:#fef08a; ${pillBase}" title="공격력 +${Math.round(unitObj.atkBuffPct * 100)}%">⚔+${Math.round(unitObj.atkBuffPct * 100)}%</span>`);
    }
    if (unitObj.shieldHp > 0) {
      pills.push(`<span style="background:#0c4a6e; border:1px solid #bae6fd; color:#e0f2fe; ${pillBase}" title="방어막 ${unitObj.shieldHp}">🛡️+${unitObj.shieldHp}</span>`);
    }
    if (unitObj === ally) {
      const passRed = Math.min(0.40, (unitObj.links && unitObj.links.dmgReduce) ? unitObj.links.dmgReduce : 0);
      const actRed = (unitObj.shieldTurns > 0 && unitObj.shieldReducePct > 0) ? unitObj.shieldReducePct : 0;
      const totRed = Math.min(0.65, passRed + actRed);
      if (totRed > 0) {
        const turnTag = unitObj.shieldTurns > 0 ? `(${unitObj.shieldTurns})` : '';
        pills.push(`<span style="background:#0369a1; border:1px solid #fde047; color:#fef08a; ${pillBase}" title="피해 경감 -${Math.round(totRed * 100)}%">🛡️-${Math.round(totRed * 100)}%${turnTag}</span>`);
      }
    } else if (unitObj === enemy) {
      const advBoss = (activeBattleContext.mode === 'advent') ? ADVENT_RAIDS.find(a => a.id === activeBattleContext.adventId) : null;
      const stgObj = (activeBattleContext.mode === 'stage') ? ALL_STAGES[(activeBattleContext.stageNo || 1) - 1] : null;
      const eRed = typeof unitObj.dmgReduce === 'number' ? unitObj.dmgReduce : (advBoss ? (advBoss.dmgReduce || 0) : (stgObj ? (stgObj.dmgReduce || 0) : 0));
      if (eRed > 0) {
        pills.push(`<span style="background:#334155; border:1px solid #94a3b8; color:#e2e8f0; ${pillBase}" title="결계 경감 -${Math.round(eRed * 100)}%">🛡️-${Math.round(eRed * 100)}%</span>`);
      }
    }

    const dbSource = (unitObj === ally) ? scanAllyBoardDebuffsFromGrid() : (unitObj.boardDebuffs || {});
    const dbMeta = {
      frozen:    { icon: '❄',  style: 'background:#0c4a6e; border:1px solid #7dd3fc; color:#e0f2fe;' },
      blind:     { icon: '🌑', style: 'background:#1e293b; border:1px solid #94a3b8; color:#f1f5f9;' },
      timebomb:  { icon: '💣', style: 'background:#7f1d1d; border:1px solid #fb923c; color:#ffedd5;' },
      poison:    { icon: '🧪', style: 'background:#14532d; border:1px solid #4ade80; color:#dcfce7;' },
      shock:     { icon: '⚡', style: 'background:#713f12; border:1px solid #fde047; color:#fef9c3;' }
    };
    ['frozen', 'blind', 'timebomb', 'poison', 'shock'].forEach(k => {
      const cnt = Math.floor(dbSource[k] || 0);
      if (cnt > 0 && dbMeta[k]) {
        pills.push(`<span style="${dbMeta[k].style} ${pillBase}">${dbMeta[k].icon}${cnt}</span>`);
      }
    });

    el.innerHTML = pills.join('');
  }

  function grantEnemyBoardDebuff(kind, count, freezeExtra = 0) {
    count = Math.floor(count || 0);
    freezeExtra = Math.floor(freezeExtra || 0);
    if (!enemy) return;
    if (!enemy.boardDebuffs) enemy.boardDebuffs = {};
    if (kind && count > 0) {
      if (kind === 'random') {
        const rPool = ['frozen', 'blind', 'timebomb', 'poison', 'shock'];
        for (let i = 0; i < count; i++) {
          const rk = rPool[Math.floor(Math.random() * rPool.length)];
          enemy.boardDebuffs[rk] = (enemy.boardDebuffs[rk] || 0) + 1;
        }
      } else {
        enemy.boardDebuffs[kind] = (enemy.boardDebuffs[kind] || 0) + count;
      }
    }
    if (freezeExtra > 0) {
      enemy.boardDebuffs.frozen = (enemy.boardDebuffs.frozen || 0) + freezeExtra;
    }
    updateBattleBars();
    const arena = document.getElementById('arenaTop');
    const isGuest2P = !!(activeBattleContext.mode === 'multi' && activeBattleContext.isGuestSlot);
    const enemyOnRight = !isGuest2P;
    if (arena && ((kind && count > 0) || freezeExtra > 0)) {
      const iconMap = { timebomb: '💣 시한폭탄', frozen: '❄ 빙결', poison: '☠ 독블록', shock: '⚡ 전기블록', blind: '🌑 암흑', };
      const parts = [];
      if (kind && count > 0) parts.push(`${iconMap[kind] || kind} +${count}칸`);
      if (freezeExtra > 0) parts.push(`🗿 빙결 +${freezeExtra}칸`);
      const tag = document.createElement('div');
      tag.className = 'dot-float-mini';
      tag.style.left = enemyOnRight ? '75%' : '25%';
      tag.style.top = '23%';
      tag.style.color = '#fde68a';
      tag.style.fontSize = '0.78rem';
      tag.style.letterSpacing = '0.2px';
      tag.textContent = parts.join(' · ');
      arena.appendChild(tag);
      setTimeout(() => tag.remove(), 1300);
    }
  }

  function applyUnitAtkDown(targetObj, pct, turns = 1) {
    if (!targetObj || pct <= 0) return;
    targetObj.atkDownPct = Math.max(targetObj.atkDownPct || 0, pct);
    targetObj.atkDownTurns = Math.max(targetObj.atkDownTurns || 0, turns);
  }

  function applyCharDot(targetObj, dotType, attackerAtk, turns = 2) {
    if (!targetObj || !dotType) return null;
    const isBurn = (dotType === 'burn');
    const effTurns = isBurn ? 3 : turns;
    const meta = dotType === 'poison'
      ? { label: '☠맹독', mult: 0.34 }
      : { label: '🔥화상', mult: 0.38 };
    const dmg = Math.max(45, Math.round(attackerAtk * meta.mult));
    if (!Array.isArray(targetObj.dots)) targetObj.dots = [];
    const existing = targetObj.dots.find(d => d.type === dotType);
    if (existing) {
      existing.turns = Math.max(existing.turns, effTurns);
      if (isBurn) {
        existing.stacks = (existing.stacks || 1) + 1;
        existing.dmg = existing.dmg + dmg;
      } else {
        existing.dmg = Math.max(existing.dmg, dmg);
      }
    } else {
      targetObj.dots.push({ type: dotType, label: meta.label, turns: effTurns, stacks: 1, dmg });
    }
    const curDot = targetObj.dots.find(d => d.type === dotType);
    return { label: meta.label, dmg: curDot ? curDot.dmg : dmg, turns: curDot ? curDot.turns : effTurns, stacks: curDot ? (curDot.stacks || 1) : 1 };
  }

  function applyCharHot(targetObj, healPerTurn, turns = 2) {
    if (!targetObj || healPerTurn <= 0) return;
    if (!Array.isArray(targetObj.hots)) targetObj.hots = [];
    const existing = targetObj.hots[0];
    if (existing) {
      existing.turns = Math.max(existing.turns, turns);
      existing.heal = Math.max(existing.heal, healPerTurn);
    } else {
      targetObj.hots.push({ turns, heal: healPerTurn });
    }
  }

  function purifySpecificDebuff(kind, maxTiles = 99) {
    let clearedAny = false;
    if (kind === 'poison') {
      if (ally.dots && ally.dots.some(d => d.type === 'poison')) {
        ally.dots = ally.dots.filter(d => d.type !== 'poison');
        clearedAny = true;
      }
    } else if (kind === 'burn') {
      if (ally.dots && ally.dots.some(d => d.type === 'burn')) {
        ally.dots = ally.dots.filter(d => d.type !== 'burn');
        clearedAny = true;
      }
      let clearedTiles = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (grid[r][c] && grid[r][c].debuff === 'timebomb' && clearedTiles < maxTiles) {
            grid[r][c].debuff = null;
            clearedTiles++;
            clearedAny = true;
          }
        }
      }
      if (clearedTiles > 0) renderPuzzleBoard();
    }

    const targets = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        if (!cell) continue;
        if (kind === 'frozen' && cell.frozen) targets.push([r, c]);
        else if (kind !== 'frozen' && cell.debuff === kind) targets.push([r, c]);
      }
    }
    if (targets.length > 0) {
      for (let i = targets.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [targets[i], targets[j]] = [targets[j], targets[i]];
      }
      targets.slice(0, maxTiles).forEach(([rr, cc]) => {
        if (kind === 'frozen') grid[rr][cc].frozen = false;
        else grid[rr][cc].debuff = null;
      });
      clearedAny = true;
      renderPuzzleBoard();
    }
    if (clearedAny) updateBattleBars();
    return clearedAny;
  }

  function getComboScaledDebuffCount(comboCnt, baseCount, bonusTiles) {
    // 3~4콤보: 기본(1칸), 5~6콤보: +1칸(2칸), 7~8콤보: +2칸(3칸), 9콤보+: +3칸(4칸) (최대 6칸 상한)
    const comboStepBonus = Math.min(3, Math.floor((comboCnt - 3) / 2));
    return Math.min(6, baseCount + comboStepBonus + bonusTiles);
  }

  function purifyAnyBoardDebuffs(maxTiles = 1) {
    const targets = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        if (!cell) continue;
        if (cell.frozen || cell.debuff) targets.push([r, c]);
      }
    }
    if (targets.length === 0) return 0;
    for (let i = targets.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [targets[i], targets[j]] = [targets[j], targets[i]];
    }
    const chosen = targets.slice(0, maxTiles);
    chosen.forEach(([rr, cc]) => {
      grid[rr][cc].frozen = false;
      grid[rr][cc].debuff = null;
      grid[rr][cc].blindTurns = 0;
      grid[rr][cc].debuffTurns = 0;
    });
    renderPuzzleBoard();
    updateBattleBars();
    return chosen.length;
  }

  function smashFrozenBlocks(maxTiles = 2) {
    const targets = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        if (!cell) continue;
        if (cell.frozen) targets.push([r, c]);
      }
    }
    if (targets.length === 0) return 0;
    for (let i = targets.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [targets[i], targets[j]] = [targets[j], targets[i]];
    }
    const chosen = targets.slice(0, maxTiles);
    chosen.forEach(([rr, cc]) => {
      grid[rr][cc].frozen = false;
    });
    renderPuzzleBoard();
    updateBattleBars();
    return chosen.length;
  }

  function spawnRandomSpecialTilesOnBoard(count = 1, allowNova = true) {
    const cands = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c] && !grid[r][c].special && !grid[r][c].frozen) {
          cands.push([r, c]);
        }
      }
    }
    if (cands.length === 0) return 0;
    for (let i = cands.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cands[i], cands[j]] = [cands[j], cands[i]];
    }
    const chosen = cands.slice(0, count);
    const pool = allowNova ? ['line', 'bomb', 'nova'] : ['line', 'bomb'];
    chosen.forEach(([rr, cc]) => {
      const spType = pool[Math.floor(Math.random() * pool.length)];
      grid[rr][cc].special = spType;
      grid[rr][cc].isNew = true;
      grid[rr][cc].justSpawnedSpecial = true;
      PuzzleVFX.spawnSpecialVfx(rr, cc, spType);
    });
    renderPuzzleBoard();
    return chosen.length;
  }

  function triggerElementalComboTrait(elem, comboCnt, isFirstTrigger = true) {
    const notes = [];
    const bonusTiles = (ally.links && ally.links.extraDebuff) ? ally.links.extraDebuff : 0;

    // 1. Simplified Elemental Basic Rule (3-Combo+ -> 1 clean elemental effect)
    if (isFirstTrigger) {
      if (elem === 'fire') {
        turnDotType = 'burn';
        turnBurnTurns = Math.max(turnBurnTurns || 1, 2);
        notes.push('🔥 화상(2턴)');
      } else if (elem === 'ice') {
        turnDebuffType = 'frozen';
        turnFreezeSend = Math.max(turnFreezeSend, 1 + bonusTiles);
        notes.push(`❄ 빙결 ${turnFreezeSend}칸`);
      } else if (elem === 'leaf') {
        turnDebuffType = 'poison';
        turnFreezeSend = Math.max(turnFreezeSend, 1 + bonusTiles);
        notes.push(`☠ 독 블록 ${turnFreezeSend}칸`);
      } else if (elem === 'bolt') {
        turnDebuffType = 'shock';
        turnFreezeSend = Math.max(turnFreezeSend, 1 + bonusTiles);
        notes.push(`⚡ 전기 블록 ${turnFreezeSend}칸`);
      } else if (elem === 'dark') {
        turnDebuffType = 'blind';
        turnFreezeSend = Math.max(turnFreezeSend, 1 + bonusTiles);
        notes.push(`🌑 암흑 ${turnFreezeSend}칸`);
      }

      // 2. 3-Combo Hero Signature Passives (Zeus, Poseidon Sub, Raphael, Hephaestus)
      if (ally.links) {
        if (ally.links.combo3UltGain > 0 && ally.hero && ally.hero.hasUlt) {
          ally.ult = Math.min(100, ally.ult + ally.links.combo3UltGain);
          updateTurnHUD();
          notes.push(`게이지 +${ally.links.combo3UltGain}%`);
        }
        if (ally.links.extraShockCombo3 > 0) {
          turnExtraShock = (turnExtraShock || 0) + ally.links.extraShockCombo3;
          notes.push(`전기 +${ally.links.extraShockCombo3}칸`);
        }
        if (ally.links.extraFreezeCombo3 > 0) {
          turnExtraFreeze = (turnExtraFreeze || 0) + ally.links.extraFreezeCombo3;
          notes.push(`빙결 +${ally.links.extraFreezeCombo3}칸`);
        }
        if (ally.links.combo3HealPct > 0 && ally.hp < ally.maxHp) {
          const hAmt = Math.round(ally.maxHp * ally.links.combo3HealPct);
          ally.hp = Math.min(ally.maxHp, ally.hp + hAmt);
          spawnHealFloat(hAmt);
          notes.push(`HP +${hAmt}`);
        }
        if (ally.links.combo3ClearDot > 0 && ally.dots && ally.dots.length > 0) {
          ally.dots.shift();
          notes.push('도트 1종 해제');
        }
        if (ally.links.spawnSpecialOnCombo3 > 0) {
          const spCreated = spawnRandomSpecialTilesOnBoard(ally.links.spawnSpecialOnCombo3);
          if (spCreated > 0) notes.push(`특수블록 +${spCreated}`);
        }
      }
    }

    // 3. 4-Combo+ Hero Signature Passives (Michael: every 4 combos, Medusa: 4-combo+)
    if (comboCnt >= 3 && comboCnt % 3 === 0 && ally.links && ally.links.enemyFireBombCombo3 > 0) {
      turnEnemyFireBombs = (turnEnemyFireBombs || 0) + ally.links.enemyFireBombCombo3;
      notes.push(`🔥 적 화염폭탄 +${ally.links.enemyFireBombCombo3}칸`);
    }
    if (comboCnt >= 3 && comboCnt % 3 === 0 && ally.links && ally.links.purifyOnCombo3 > 0) {
      const purified = purifyBoardDebuffs(ally.links.purifyOnCombo3);
      if (purified > 0) notes.push(`✨ 정화 ${purified}칸`);
    }
    if (comboCnt >= 3 && comboCnt % 3 === 0 && ally.links && ally.links.burnOnCombo3 > 0) {
      if (isSoloRaidMode()) applySoloRealtimeDot('burn', ally.atk, 10);
      else applyCharDot(enemy, 'burn', ally.atk, 2);
      notes.push(`🔥 화상 즉시 부여(2턴)`);
    }
    if (comboCnt >= 4 && comboCnt % 4 === 0 && ally.links && ally.links.enemyFireBombCombo4 > 0) {
      grantEnemyBoardDebuff('timebomb', ally.links.enemyFireBombCombo4, 0);
      notes.push(`💣 적 시한폭탄 +${ally.links.enemyFireBombCombo4}칸`);
    }
    if (comboCnt >= 4 && comboCnt % 4 === 0 && ally.links && ally.links.combo4UltGain > 0) {
      ally.ult = Math.min(100, ally.ult + ally.links.combo4UltGain);
      updateTurnHUD();
      notes.push(`⚡ 오버드라이브 +${ally.links.combo4UltGain}%`);
    }
    if (comboCnt >= 4 && comboCnt % 4 === 0 && ally.links && ally.links.extraShockCombo4 > 0) {
      grantEnemyBoardDebuff('shock', ally.links.extraShockCombo4, 0);
      notes.push(`⚡ 적 전기블록 +${ally.links.extraShockCombo4}칸`);
    }
    if (comboCnt >= 4 && comboCnt % 4 === 0 && ally.links && ally.links.purifyOnCombo4 > 0) {
      const pf = purifyPlayerDebuffs(ally.links.purifyOnCombo4);
      if (pf > 0) notes.push(`☀️ 디버프 ${pf}칸 정화`);
    }
    if (comboCnt >= 4 && comboCnt % 4 === 0 && ally.links && ally.links.burnOnCombo4 > 0) {
      const bTurns = ally.links.burnOnCombo4;
      if (isSoloRaidMode()) applySoloRealtimeDot('burn', ally.atk, bTurns * 5);
      else applyCharDot(enemy, 'burn', ally.atk, bTurns);
      notes.push(`🔥 적 화상 즉시 부여(${bTurns}턴)`);
    }
    if (comboCnt >= 4 && !turnCombo4Triggered) {
      turnCombo4Triggered = true;
      if (ally.links) {
        if (ally.links.extraFreezeCombo4 > 0) {
          grantEnemyBoardDebuff('frozen', ally.links.extraFreezeCombo4, 0);
          notes.push(`❄ 적 빙결 +${ally.links.extraFreezeCombo4}칸`);
        }
        if (ally.links.extraPoisonCombo4 > 0) {
          grantEnemyBoardDebuff('poison', ally.links.extraPoisonCombo4, 0);
          if (isSoloRaidMode()) applySoloRealtimeDot('poison', ally.atk, 10);
          notes.push(`☠ 독 블록 +${ally.links.extraPoisonCombo4}칸`);
        }
      }
    }

    // 4. Common Cumulative Chain Milestone Bonuses (5 / 7 / 9 / 10+ Combos)
    if (comboCnt >= 5 && !turnCombo5Triggered) {
      turnCombo5Triggered = true;
      if (ally.hero && ally.hero.hasUlt) {
        ally.ult = Math.min(100, ally.ult + 10);
        updateTurnHUD();
      }
      const sp5 = spawnRandomSpecialTilesOnBoard(1, true);
      notes.push(`⚡ 5콤보: 게이지 +10%${sp5 > 0 ? ' · 랜덤 버프블록 +1' : ''}`);
    }
    if (comboCnt >= 7 && !turnCombo7Triggered) {
      turnCombo7Triggered = true;
      const defaultHazard = ELEM_DEFAULT_DEBUFF[elem] || 'frozen';
      if (defaultHazard === 'frozen') turnExtraFreeze = (turnExtraFreeze || 0) + 1;
      else if (defaultHazard === 'poison') turnExtraPoison = (turnExtraPoison || 0) + 1;
      else if (defaultHazard === 'shock') turnExtraShock = (turnExtraShock || 0) + 1;
      else if (defaultHazard === 'blind') {
        turnDebuffType = 'blind';
        turnFreezeSend = Math.max(1, (turnFreezeSend || 0) + 1);
      } else {
        turnExtraFreeze = (turnExtraFreeze || 0) + 1;
      }
      notes.push(`💥 7콤보: 적 방해 +1칸`);
    }
    if (comboCnt >= 9 && !turnCombo9Triggered) {
      turnCombo9Triggered = true;
      const sp9 = spawnRandomSpecialTilesOnBoard(1, true);
      if (sp9 > 0) notes.push(`🌟 9콤보: 랜덤 버프블록 +1`);
      if (!isFeverActive) {
        const FEVER_TARGET = 16;
        feverChainCharge = Math.min(FEVER_TARGET, feverChainCharge + 2);
        if (feverChainCharge >= FEVER_TARGET) triggerMythicFeverMode();
        else updateFeverHUD();
      }
      const defaultHazard9 = ELEM_DEFAULT_DEBUFF[elem] || 'frozen';
      if (defaultHazard9 === 'frozen') turnExtraFreeze = (turnExtraFreeze || 0) + 1;
      else if (defaultHazard9 === 'poison') turnExtraPoison = (turnExtraPoison || 0) + 1;
      else if (defaultHazard9 === 'shock') turnExtraShock = (turnExtraShock || 0) + 1;
      else if (defaultHazard9 === 'blind') {
        turnDebuffType = 'blind';
        turnFreezeSend = Math.max(1, (turnFreezeSend || 0) + 1);
      } else {
        turnExtraFreeze = (turnExtraFreeze || 0) + 1;
      }
      notes.push('🔥 9콤보: 피버 +2 · 적 방해 +1칸');
    }
    if (comboCnt >= 10 && !turnCombo10Triggered) {
      turnCombo10Triggered = true;
      turnCombo10BonusMult = 0.10;
      const defaultHazard10 = ELEM_DEFAULT_DEBUFF[elem] || 'frozen';
      if (defaultHazard10 === 'frozen') turnExtraFreeze = (turnExtraFreeze || 0) + 1;
      else if (defaultHazard10 === 'poison') turnExtraPoison = (turnExtraPoison || 0) + 1;
      else if (defaultHazard10 === 'shock') turnExtraShock = (turnExtraShock || 0) + 1;
      else if (defaultHazard10 === 'blind') {
        turnDebuffType = 'blind';
        turnFreezeSend = Math.max(1, (turnFreezeSend || 0) + 1);
      } else {
        turnExtraFreeze = (turnExtraFreeze || 0) + 1;
      }
      const sp10 = spawnRandomSpecialTilesOnBoard(1, true);
      notes.push(`👑 10콤보+: 최종 데미지 +10% · 적 방해 +1칸${sp10 > 0 ? ' · 랜덤 버프블록 +1' : ''}`);
    }

    updateBattleBars();
    if (notes.length > 0) {
      toast(`${comboCnt}콤보 발동! ${notes.join(' · ')}`);
    }
  }

  function spawnUnitTickVisual(isAllyUnit, kind, textStr) {
    const arena = document.getElementById('arenaTop');
    const unitEl = document.getElementById(isAllyUnit ? 'allySdUnit' : 'enemySdUnit');
    const isGuest2P = !!(activeBattleContext.mode === 'multi' && activeBattleContext.isGuestSlot);
    const onLeft = isGuest2P ? !isAllyUnit : isAllyUnit;
    const xPct = onLeft ? '24%' : '76%';

    if (unitEl) {
      const animCls = kind === 'hot' ? 'hot-tick-heal' : (kind === 'poison' ? 'dot-tick-poison' : 'dot-tick-burn');
      unitEl.classList.remove('dot-tick-burn', 'dot-tick-poison', 'hot-tick-heal');
      void unitEl.offsetWidth;
      unitEl.classList.add(animCls);
    }
    if (arena && textStr) {
      const f = document.createElement('div');
      f.className = 'dot-float-mini';
      f.style.left = xPct;
      f.style.color = kind === 'hot' ? '#7dd3fc' : (kind === 'poison' ? '#4ade80' : '#fb923c');
      f.textContent = textStr;
      arena.appendChild(f);
      setTimeout(() => f.remove(), 980);
    }
  }

  function processTurnTickEffects(isAllyTurnStart) {
    const unit = isAllyTurnStart ? ally : enemy;
    if (!unit) return;

    if (unit.hots && unit.hots.length > 0) {
      let totalHeal = 0;
      unit.hots.forEach(h => {
        totalHeal += h.heal;
        h.turns -= 1;
      });
      unit.hots = unit.hots.filter(h => h.turns > 0);
      if (totalHeal > 0 && unit.hp < unit.maxHp) {
        unit.hp = Math.min(unit.maxHp, unit.hp + totalHeal);
        spawnUnitTickVisual(isAllyTurnStart, 'hot', `💧 +${totalHeal}`);
        if (isAllyTurnStart) {
          toast(`💧 도트 힐링 발동! HP +${totalHeal} 회복!`);
        }
      }
    }

    if (unit.dots && unit.dots.length > 0) {
      let totalDot = 0;
      let primaryKind = 'burn';
      const labels = [];
      unit.dots.forEach(d => {
        totalDot += d.dmg;
        primaryKind = d.type;
        labels.push(`${d.label}(-${d.dmg})`);
        d.turns -= 1;
      });
      unit.dots = unit.dots.filter(d => d.turns > 0);
      if (isAllyTurnStart) {
        unit.hp = Math.max(1, unit.hp - totalDot);
        spawnUnitTickVisual(true, primaryKind, `${primaryKind === 'poison' ? '☠' : '🔥'} -${totalDot}`);
        toast(`지속 도트 피해! ${labels.join(' · ')}`);
      } else {
        unit.hp = Math.max(0, unit.hp - totalDot);
        spawnUnitTickVisual(false, primaryKind, `${primaryKind === 'poison' ? '☠' : '🔥'} -${totalDot}`);
        toast(`적 지속 도트 피해! ${labels.join(' · ')}`);
      }
    }
    updateBattleBars();
  }

  function triggerStrikeShotReadyImpact(heroObj) {
    const arenaEl = document.getElementById('arenaTop');
    const ultBtn = document.getElementById('btnCastUlt');
    if (ultBtn) {
      ultBtn.classList.remove('ready-pop-bang');
      void ultBtn.offsetWidth;
      ultBtn.classList.add('ready-pop-bang');
    }
    if (arenaEl) {
      const oldCallout = arenaEl.querySelector('.ss-ready-callout');
      if (oldCallout) oldCallout.remove();
      const callout = document.createElement('div');
      callout.className = 'ss-ready-callout';
      callout.innerHTML = `
        <div class="ss-ready-ring"></div>
        <div class="ss-ready-pill">⚡ OVERDRIVE READY! · ${heroObj ? heroObj.ult : '오버드라이브 충전 완료'}</div>
      `;
      arenaEl.appendChild(callout);
      setTimeout(() => { if (callout.parentNode) callout.remove(); }, 1350);
    }
  }

  function updateTurnHUD() {
    const btn = document.getElementById('btnCastUlt');
    const fillEl = document.getElementById('barUltFill');
    const veilEl = document.getElementById('veilUltMask');
    const chargeEl = document.getElementById('txtTurnCharge');
    if (chargeEl) {
      if (isSoloRaidMode()) {
        chargeEl.style.color = '#fde047';
        chargeEl.textContent = `총 누적 피해: ${soloRaidTotalDealt.toLocaleString()}`;
      } else if (isMyTurn) {
        chargeEl.style.color = '#fde047';
        chargeEl.textContent = `내 누적 공격: ${turnScoreDmg.toLocaleString()}`;
      } else {
        chargeEl.style.color = '#fb923c';
        chargeEl.textContent = `상대 누적 공격: ${(enemyTurnScoreDmg || 0).toLocaleString()}`;
      }
    }
    if (!ally.hero.hasUlt) {
      btn.classList.remove('is-ready', 'is-charged-100');
      btn.classList.add('no-skill');
      if (fillEl) fillEl.style.width = '0%';
      if (veilEl) veilEl.style.width = '100%';
      document.getElementById('txtUltTitle').textContent = `오버드라이브 미보유 (${ally.hero.rarity})`;
      document.getElementById('txtUltPct').textContent = `-`;
      return;
    }

    btn.classList.remove('no-skill');
    const pct = Math.min(100, Math.floor(ally.ult));
    const isFull = pct >= 100;
    const ready = isFull && isMyTurn;
    const wasFull = btn.classList.contains('is-charged-100');
    btn.classList.toggle('is-charged-100', isFull);
    btn.classList.toggle('is-ready', ready);
    if (isFull && !wasFull) {
      SFX.gachaSrOrb ? SFX.gachaSrOrb() : SFX.select();
      triggerHaptic([45, 30, 85]);
      triggerStrikeShotReadyImpact(ally.hero);
    }
    if (veilEl) veilEl.style.width = `${Math.max(0, 100 - pct)}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    document.getElementById('txtUltTitle').textContent = ready
      ? `🔥 터치하여 [${ally.hero.ult}] 발동!`
      : (isFull ? `⚡ [${ally.hero.ult}] 충전 완료! (내 턴 발동)` : `${ally.hero.ult}`);
    document.getElementById('txtUltPct').textContent = isFull ? 'OK! 100%' : `${pct}%`;
  }

  let currentRewardChestItems = [];

  const REWARD_CHEST_DATA_URI = "images/ui/reward_chest.webp";

  function renderChestSvgIcon(tierCls = '') {
    const glowStyle = tierCls === 'tier-prism'
      ? 'filter: hue-rotate(24deg) saturate(1.28) drop-shadow(0 0 12px rgba(244,114,182,0.95)) drop-shadow(0 4px 8px rgba(0,0,0,0.9));'
      : (tierCls === 'tier-gold'
          ? 'filter: hue-rotate(-28deg) saturate(1.22) brightness(1.08) drop-shadow(0 0 11px rgba(250,204,21,0.95)) drop-shadow(0 4px 8px rgba(0,0,0,0.9));'
          : 'filter: drop-shadow(0 0 9px rgba(168,85,247,0.75)) drop-shadow(0 4px 8px rgba(0,0,0,0.9));');
    return `<img src="images/ui/reward_chest.webp?v=50" onerror="this.onerror=null;this.src=REWARD_CHEST_DATA_URI;" style="width:62px; height:62px; object-fit:contain; ${glowStyle}" alt="보물상자" />`;
  }

  function renderRewardItemCard(iconHtml, label, valueText, tierCls = '', tagText = '', delayIdx = 0) {
    return {
      iconHtml,
      valueText,
      tierCls,
      delayIdx,
      opened: false
    };
  }

  function renderSingleRewardSlotHtml(item, idx) {
    if (!item.opened) {
      return `
        <div class="reward-chest-slot" id="rewardChestSlot_${idx}" style="animation-delay:${idx * 0.08}s;" onclick="openAllRewardChests()">
          <div class="reward-chest-closed ${item.tierCls}">
            ${renderChestSvgIcon(item.tierCls)}
            <span class="chest-tap-pill">TOUCH!</span>
          </div>
        </div>
      `;
    }
    return `
      <div class="reward-item-card chest-opened-pop ${item.tierCls}">
        <div class="reward-item-icon">${item.iconHtml}</div>
        <div class="reward-item-val">${item.valueText}</div>
      </div>
    `;
  }

  window.openSingleRewardChest = function(idx) {
    const item = currentRewardChestItems[idx];
    if (!item || item.opened || item.opening) return;
    item.opening = true;

    const slotEl = document.getElementById(`rewardChestSlot_${idx}`);
    const boxEl = slotEl ? slotEl.querySelector('.reward-chest-closed') : null;
    SFX.select();
    triggerHaptic([35, 25, 65]);
    if (boxEl) {
      boxEl.classList.add('is-shaking');
    }

    setTimeout(() => {
      item.opened = true;
      item.opening = false;
      const isRare = item.tierCls === 'tier-prism' || item.tierCls === 'tier-gold';
      if (isRare) {
        SFX.gachaReveal('SSR');
        triggerHaptic([55, 30, 95]);
      } else {
        SFX.upgrade();
      }
      if (slotEl) {
        slotEl.outerHTML = renderSingleRewardSlotHtml(item, idx);
      }
      updateOpenAllChestsBtnState();
    }, 420);
  };

  window.openAllRewardChests = function() {
    let anyClosed = false;
    currentRewardChestItems.forEach((item, idx) => {
      if (!item.opened && !item.opening) {
        anyClosed = true;
        setTimeout(() => openSingleRewardChest(idx), idx * 45);
      }
    });
    if (!anyClosed) {
      const btn = document.getElementById('btnOpenAllRewardChests');
      if (btn) btn.classList.add('hidden');
    }
  };

  function updateOpenAllChestsBtnState() {
    const btn = document.getElementById('btnOpenAllRewardChests');
    if (!btn) return;
    const hasClosed = currentRewardChestItems.some(x => !x.opened);
    btn.classList.toggle('hidden', !hasClosed);
  }

  function finishBattle(victory) {
    if (!inBattle) return;
    clearSoloUrgentVisuals();
    inBattle = false;
    isMyTurn = false;
    resolving = false;
    isCutscenePlaying = false;
    pendingUltCast = false;
    isBattlePaused = false;
    pauseStartedAtMs = 0;
    cleanupDragState();
    clearEnemySpectatorState();
    clearInterval(turnInterval);
    turnInterval = null;
    const cutinEl = document.getElementById('ultCutin');
    if (cutinEl) cutinEl.classList.add('hidden');
    const lockMaskEl = document.getElementById('boardLockMask');
    if (lockMaskEl) lockMaskEl.classList.add('hidden');
    const confirmEl = document.getElementById('mythicConfirmModal');
    if (confirmEl) confirmEl.classList.add('hidden');
    isFeverActive = false;
    const auraFrame = document.getElementById('screenFeverAuraFrame');
    if (auraFrame) auraFrame.classList.add('hidden');

    const goldMult = 1 + (ally.links.goldBonus || 0);
    const title = document.getElementById('endTitle');
    const subEl = document.getElementById('endSubtitle');
    const gridEl = document.getElementById('endRewardGrid');
    const extraEl = document.getElementById('endExtraBanner');
    const desc = document.getElementById('endDesc');
    const rewardCards = [];
    let extraHtml = '';
    const isPvpMode = activeBattleContext.mode === 'multi' || activeBattleContext.mode === 'async_pvp';

    if (isPvpMode) {
      checkDailyReset();
      if (victory) {
        save.arenaStreak++;
        const streakBonusRp = Math.min(20, (save.arenaStreak - 1) * 5);
        const rpGain = (activeBattleContext.mode === 'multi' ? 35 : 28) + streakBonusRp;
        save.arenaRp += rpGain;

        const rGems = activeBattleContext.mode === 'multi' ? 15 : 10;
        const rGold = Math.round((450 + save.arenaStreak * 80) * goldMult);
        save.gems += rGems;
        save.gold += rGold;
        const rankedUp = grantAccountExp(110);

        const newTier = getTierByRp(save.arenaRp);
        const newTierIdx = ARENA_TIERS.findIndex(t => t.id === newTier.id);

        title.textContent = '1:1 아레나 승리!';
        if (subEl) subEl.textContent = `${activeBattleContext.mode === 'multi' ? '실시간 유저 대전' : '랭커 라이벌 대전'} · ${save.arenaStreak}연승 달성!`;
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_crown.webp" alt="" />`, '레이팅 점수', `+${rpGain} RP`, 'tier-gold', `${save.arenaRp} RP`, 0));
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gem.webp" alt="" />`, '차원석', `+${rGems}개`, 'tier-prism', '승리 보상', 1));
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gold.webp" alt="" />`, '골드', `+${rGold.toLocaleString()}`, '', '', 2));

        if (newTierIdx > save.highestTierIdx) {
          save.highestTierIdx = newTierIdx;
          save.gems += newTier.promoGems;
          persist();
          extraHtml += `<div style="background:linear-gradient(90deg,rgba(180,83,9,0.85),rgba(190,24,93,0.85)); border:1.5px solid #fde047; border-radius:12px; padding:8px; font-size:0.78rem; font-weight:900; color:#fef08a;">
            🎉 [${newTier.icon} ${newTier.name}] 최초 승급 보너스! 차원석 +${newTier.promoGems}개 지급!
          </div>`;
        }
        if (rankedUp) {
          extraHtml += `<div style="margin-top:6px; background:rgba(6,78,59,0.85); border:1.5px solid #4ade80; border-radius:10px; padding:6px; font-size:0.74rem; font-weight:900; color:#86efac;">
            ⬆ 계정 LV.${save.accountLv} 달성! 스태미나 가득 충전!
          </div>`;
        }
        desc.innerHTML = '';
      } else {
        save.arenaStreak = 0;
        const rpLoss = 14;
        save.arenaRp = Math.max(800, save.arenaRp - rpLoss);
        save.gold += 180;
        grantAccountExp(35);
        title.textContent = '아레나 석패...';
        if (subEl) subEl.textContent = '아쉽게 패배했습니다 · 참가 위로 보상 지급';
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_crown.webp" alt="" />`, '레이팅 변동', `-${rpLoss} RP`, '', `${save.arenaRp} RP`, 0));
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gold.webp" alt="" />`, '참가 골드', `+180G`, '', '', 1));
        desc.innerHTML = '영웅을 강화하거나 서포트 덱 조합을 변경해 다시 도전해 보세요!';
      }
      cleanupMultiplayerRoom(true);
    } else if (victory) {
      if (activeBattleContext.mode === 'gold_dungeon') {
        const tier = GOLD_DUNGEON_TIERS.find(t => t.key === activeBattleContext.tierKey) || GOLD_DUNGEON_TIERS[0];
        if (!save.goldDungeonCleared) save.goldDungeonCleared = {};
        const brokeGolem = enemy.hp <= 0;
        const wasClearedBefore = !!save.goldDungeonCleared[tier.key];
        if (brokeGolem) {
          save.goldDungeonCleared[tier.key] = true;
          save.totalGoldDungeonClears = (save.totalGoldDungeonClears || 0) + 1;
        }

        const firstGoldGems = (brokeGolem && !wasClearedBefore) ? (tier.firstClearGems || 20) : 0;
        const firstGoldBonus = (brokeGolem && !wasClearedBefore) ? (tier.firstClearGold || 2000) : 0;
        if (firstGoldGems > 0) save.gems += firstGoldGems;
        if (firstGoldBonus > 0) save.gold += firstGoldBonus;

        const clearBonusMult = brokeGolem ? 1.20 : 1.00;
        const earnedGold = Math.max(500, Math.round(soloRaidTotalDealt * tier.goldRatio * clearBonusMult * goldMult));
        save.gold += earnedGold;
        const rankedUp = grantAccountExp(25);

        title.textContent = brokeGolem ? `황금 거신골렘 완파! (보너스 +20%)` : `골드 던전 정산 완료! (미완파)`;
        if (subEl) subEl.textContent = `[${tier.label}] 120초 누적 데미지 정산 결과`;

        if (firstGoldGems > 0) {
          rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gem.webp" alt="" />`, '첫 완파 보너스', `+${firstGoldGems}개`, 'tier-gold', 'FIRST CLEAR', 0));
        }
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_sword.webp" alt="" />`, '총 누적 데미지', `${soloRaidTotalDealt.toLocaleString()}`, 'tier-prism', `배율 ×${Math.round(tier.goldRatio * 100)}%`, 1));
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gold.webp" alt="" />`, '획득 골드', `+${(earnedGold + firstGoldBonus).toLocaleString()} G`, 'tier-gold', firstGoldBonus > 0 ? '첫완파 보너스 포함' : (brokeGolem ? '완파 +20%' : '정산 완료'), 2));

        extraHtml = `<div style="background:linear-gradient(90deg,rgba(120,53,15,0.9),rgba(180,83,9,0.9)); border:1.5px solid #fde047; border-radius:12px; padding:8px; font-size:0.74rem; font-weight:900; color:#fef08a;">
          💰 누적 데미지 <b>${soloRaidTotalDealt.toLocaleString()}</b> × ${Math.round(tier.goldRatio * 100)}%${brokeGolem ? ' × 1.2(완파)' : ''} = <b>+${earnedGold.toLocaleString()} 골드</b> 획득!
        </div>`;
        if (brokeGolem && !wasClearedBefore && tier.key !== 'hard') {
          extraHtml += `<div style="margin-top:6px; background:rgba(30,58,138,0.88); border:1.5px solid #38bdf8; border-radius:10px; padding:6px; font-size:0.72rem; font-weight:900; color:#bae6fd;">
            🔓 황금 거신골렘 격파 성공! 다음 난이도 [${tier.key === 'easy' ? 'NORMAL' : 'HARD'}] 던전이 해금되었습니다!
          </div>`;
        } else if (!brokeGolem && !wasClearedBefore && tier.key !== 'hard') {
          extraHtml += `<div style="margin-top:6px; background:rgba(51,65,85,0.88); border:1.5px solid #94a3b8; border-radius:10px; padding:6px; font-size:0.72rem; font-weight:900; color:#e2e8f0;">
            💡 골렘 HP를 0으로 완파하면 다음 난이도 [${tier.key === 'easy' ? 'NORMAL' : 'HARD'}]가 해금됩니다!
          </div>`;
        }
        if (rankedUp) {
          extraHtml += `<div style="margin-top:6px; background:rgba(6,78,59,0.85); border:1.5px solid #4ade80; border-radius:10px; padding:6px; font-size:0.74rem; font-weight:900; color:#86efac;">
            ⬆ 계정 LV.${save.accountLv} 달성! 스태미나 가득 충전!
          </div>`;
        }
        desc.innerHTML = '';
      } else if (activeBattleContext.mode === 'transcend_raid') {
        const cfg = TRANSCEND_RAID_CONFIG;
        const firstTrClear = !save.transcendRaidCleared;
        save.transcendRaidCleared = true;
        save.totalTranscendRaidClears = (save.totalTranscendRaidClears || 0) + 1;

        let gainedStones = 0;
        if (Math.random() < (cfg.repeatStoneChance || 0.50)) {
          const w = Math.random() * 50; // 3개(5%) : 2개(15%) : 1개(30%) = 총 50%
          gainedStones = w < 5 ? 3 : (w < 20 ? 2 : 1);
        }
        if (firstTrClear && gainedStones < 1) {
          gainedStones = cfg.firstClearStones || 1;
        }
        if (gainedStones > 0) {
          save.transcendStones = (save.transcendStones || 0) + gainedStones;
        }

        let luciferShardsWon = 0;
        if (Math.random() < (cfg.luciferShardChance || 0.03)) {
          luciferShardsWon = Math.floor(Math.random() * 3) + 1; // 1~3 random shards (3%)
          addSpecialDungeonShards('lucifer', luciferShardsWon);
        }

        const rGold = Math.round(6500 * goldMult);
        save.gold += rGold;
        const firstGems = firstTrClear ? (cfg.firstClearGems || 300) : 0;
        if (firstGems > 0) save.gems += firstGems;
        const rankedUp = grantAccountExp(190);

        title.textContent = `극악 초월 레이드 토벌!`;
        if (subEl) subEl.textContent = firstTrClear ? `첫 토벌 달성 · 초월의 보상 획득!` : `6성 초월 루시퍼 격파 전리품`;

        let cardIdx = 0;
        if (firstGems > 0) {
          rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gem.webp" alt="" />`, '첫 토벌 차원석', `+${firstGems}개`, 'tier-gold', 'FIRST CLEAR', cardIdx++));
        }
        if (gainedStones > 0) {
          rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_stone.webp" alt="" />`, '초월석', `+${gainedStones}개`, 'tier-prism', firstTrClear ? '첫 토벌 확정' : `보유 ${save.transcendStones}개`, cardIdx++));
        }
        if (luciferShardsWon > 0) {
          const lucHero = HEROES.find(x => x.id === 'lucifer') || HEROES[0];
          const lucPortrait = `<div style="width:46px; height:46px; border-radius:10px; overflow:hidden; border:2px solid #f43f5e;">${renderMSBoxPortraitSVG(lucHero)}</div>`;
          rewardCards.push(renderRewardItemCard(lucPortrait, '루시퍼 조각', `+${luciferShardsWon}개`, 'tier-prism', '3% 대박 드랍!', cardIdx++));
        }
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gold.webp" alt="" />`, '레이드 골드', `+${rGold.toLocaleString()} G`, '', '', cardIdx++));

        const notes = [];
        if (firstTrClear) notes.push(`첫 토벌 보상으로 <b>차원석 +${firstGems}개</b>와 <b>초월석 +${gainedStones}개</b>를 획득했습니다!`);
        else if (gainedStones > 0) notes.push(`낮은 확률을 뚫고 <b>초월석 +${gainedStones}개</b>를 획득했습니다! (보유 ${save.transcendStones}개)`);
        else notes.push(`초월석이 드랍되지 않았습니다 (50% 확률로 1~3개 획득).`);
        if (luciferShardsWon > 0) notes.push(`✨ <b>[3% 극악 확률 당첨] 루시퍼 조각 +${luciferShardsWon}개</b> 획득!`);

        extraHtml = `<div style="background:linear-gradient(90deg,rgba(136,19,55,0.92),rgba(76,29,149,0.92)); border:1.5px solid #f472b6; border-radius:12px; padding:8px; font-size:0.74rem; font-weight:900; color:#fbcfe8;">
          ${notes.join('<br/>')}
        </div>`;
        if (rankedUp) {
          extraHtml += `<div style="margin-top:6px; background:rgba(6,78,59,0.85); border:1.5px solid #4ade80; border-radius:10px; padding:6px; font-size:0.74rem; font-weight:900; color:#86efac;">
            ⬆ 계정 LV.${save.accountLv} 달성! 스태미나 가득 충전!
          </div>`;
        }
        desc.innerHTML = '';
      } else if (activeBattleContext.mode === 'advent') {
        if (!Array.isArray(save.adventCleared)) save.adventCleared = [];
        save.totalAdventClears = (save.totalAdventClears || 0) + 1;
        const adv = ADVENT_RAIDS.find(a => a.id === activeBattleContext.adventId) || ADVENT_RAIDS[0];
        const dObj = ADVENT_DIFFS[activeBattleContext.diffKey] || ADVENT_DIFFS.normal;
        const h = HEROES.find(x => x.id === adv.heroId);
        const cKey = getAdventClearKey(adv.id, dObj.key);
        const firstAdvClear = !save.adventCleared.includes(cKey);
        if (firstAdvClear) save.adventCleared.push(cKey);
        const bonusGems = firstAdvClear ? dObj.firstClearGems : 0;
        if (bonusGems > 0) save.gems += bonusGems;

        const rGold = Math.round(adv.gold * dObj.goldMult * goldMult);
        const dropRate = dObj.shardChance;
        const gotShard = Math.random() < dropRate;
        if (gotShard) {
          addSpecialDungeonShards(adv.heroId, 1);
        }
        save.gold += rGold;
        const rankedUp = grantAccountExp(adv.exp);
        title.textContent = `${dObj.label} 강림 토벌 성공!`;
        if (subEl) subEl.textContent = `[${h.name}] (${dObj.label}) 강림 던전 전리품`;

        if (bonusGems > 0) {
          rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gem.webp" alt="" />`, '첫 클리어 보너스', `+${bonusGems}개`, 'tier-gold', 'FIRST CLEAR', 0));
        }
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gold.webp" alt="" />`, '획득 골드', `+${rGold.toLocaleString()}`, '', '', 1));
        if (gotShard) {
          const portraitHtml = `<div style="width:46px; height:46px; border-radius:10px; overflow:hidden; border:2px solid #f472b6;">${renderMSBoxPortraitSVG(h)}</div>`;
          rewardCards.push(renderRewardItemCard(portraitHtml, `${h.name.split(' ').pop()} 조각`, `+1개`, 'tier-prism', `5★ SSR 드랍!`, 3));
        }
        extraHtml = gotShard
          ? `<div style="background:linear-gradient(90deg,rgba(131,24,67,0.9),rgba(76,29,149,0.9)); border:1.5px solid #f472b6; border-radius:12px; padding:7px; font-size:0.74rem; font-weight:900; color:#fbcfe8;">
              ✨ [${Math.round(dropRate * 100)}% 확률 당첨] 5성 ${h.name} 조각을 획득했습니다!
             </div>`
          : `<div style="background:rgba(15,23,42,0.85); border:1px solid #334155; border-radius:10px; padding:6px; font-size:0.70rem; color:#94a3b8;">
              이번 전투에서는 영웅 조각이 드랍되지 않았습니다 (드랍 확률 ${Math.round(dropRate * 100)}%)
             </div>`;
        if (rankedUp) {
          extraHtml += `<div style="margin-top:6px; background:rgba(6,78,59,0.85); border:1.5px solid #4ade80; border-radius:10px; padding:6px; font-size:0.74rem; font-weight:900; color:#86efac;">
            ⬆ 계정 LV.${save.accountLv} 달성! 스태미나 가득 충전!
          </div>`;
        }
        desc.innerHTML = '';
      } else {
        const st = ALL_STAGES[activeBattleContext.stageNo - 1] || ALL_STAGES[0];
        const enemyHero = HEROES.find(x => x.id === st.bossId) || HEROES[0];
        const firstClear = st.stageNo > save.maxClearedStage;
        if (firstClear) save.maxClearedStage = st.stageNo;
        const rGems = firstClear ? st.gems : 0;
        const rGold = Math.round(st.gold * goldMult);
        save.gems += rGems;
        save.gold += rGold;
        const rankedUp = grantAccountExp(st.exp);

        // Very low-chance hero shard drop from stage enemy (4% regular, 8% boss)
        const dropRate = st.shardChance || (st.isBoss ? 0.08 : 0.04);
        const gotShard = Math.random() < dropRate;
        if (gotShard) {
          addSpecialDungeonShards(enemyHero.id, 1);
        }

        title.textContent = `STAGE ${st.stageNo} 클리어!`;
        if (subEl) subEl.textContent = firstClear ? '최초 클리어 전리품 획득!' : '스테이지 반복 토벌 전리품';

        if (rGems > 0) {
          rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gem.webp" alt="" />`, '첫클 차원석', `+${rGems}개`, 'tier-gold', 'FIRST CLEAR', 0));
        }
        rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gold.webp" alt="" />`, '전투 골드', `+${rGold.toLocaleString()}`, '', '', 1));

        if (gotShard) {
          const isSr = enemyHero.rarity === 'SR';
          const portraitHtml = `<div style="width:46px; height:46px; border-radius:10px; overflow:hidden; border:2px solid ${isSr ? '#facc15' : '#38bdf8'};">${renderMSBoxPortraitSVG(enemyHero)}</div>`;
          rewardCards.push(renderRewardItemCard(
            portraitHtml,
            `${enemyHero.name.split(' ').pop()} 조각`,
            `+1개`,
            isSr ? 'tier-prism' : 'tier-gold',
            `${enemyHero.starsDisp} 조각 드랍!`,
            3
          ));
          extraHtml = `<div style="background:linear-gradient(90deg,rgba(30,58,138,0.9),rgba(88,28,135,0.9)); border:1.5px solid #fde047; border-radius:12px; padding:7px; font-size:0.74rem; font-weight:900; color:#fef08a;">
            🎁 적 처치 전리품! [${enemyHero.starsDisp}] ${enemyHero.name} 조각 +1개 획득!
          </div>`;
        } else {
          extraHtml = `<div style="background:rgba(15,23,42,0.82); border:1px solid #334155; border-radius:10px; padding:6px; font-size:0.68rem; color:#94a3b8;">
            출현 적 [${enemyHero.starsDisp} ${enemyHero.name.split(' ').pop()}] 조각 드랍 확률: ${Math.round(dropRate * 100)}%
          </div>`;
        }

        if (rankedUp) {
          extraHtml += `<div style="margin-top:6px; background:rgba(6,78,59,0.85); border:1.5px solid #4ade80; border-radius:10px; padding:6px; font-size:0.74rem; font-weight:900; color:#86efac;">
            ⬆ 계정 LV.${save.accountLv} 달성! 스태미나 가득 충전!
          </div>`;
        }
        desc.innerHTML = '';
      }
    } else {
      save.gold += 100;
      grantAccountExp(15);
      title.textContent = '퀘스트 실패...';
      if (subEl) subEl.textContent = '전투 패배 · 최소 참가 보상 지급';
      rewardCards.push(renderRewardItemCard(`<img src="images/icons/ico_gold.webp" alt="" />`, '위로 골드', `+100G`, '', '', 0));
      desc.innerHTML = `내 캐릭터에서 영웅을 강화하거나 서포트 덱을 재편성해 보세요!`;
    }

    currentRewardChestItems = rewardCards.map((rc, idx) => (typeof rc === 'object' ? { ...rc, delayIdx: idx } : { iconHtml: rc, valueText: '', tierCls: '', delayIdx: idx, opened: true }));
    if (gridEl) {
      gridEl.innerHTML = currentRewardChestItems.map((item, idx) => renderSingleRewardSlotHtml(item, idx)).join('');
    }
    updateOpenAllChestsBtnState();
    if (extraEl) extraEl.innerHTML = '';

    const crestEl = document.getElementById('endCrestImg');
    if (crestEl) crestEl.classList.toggle('hidden', !victory);
    if (victory) { save.dailyBattleWins = (save.dailyBattleWins || 0) + 1; persist(); SFX.victory(); } else { SFX.defeat(); }
    document.getElementById('endModal').classList.remove('hidden');
  }

  window.finishBattleToHome = function() {
    document.getElementById('endModal').classList.add('hidden');
    const lastStageNo = activeBattleContext && activeBattleContext.stageNo;
    const isBossCleared = (activeBattleContext && activeBattleContext.mode === 'stage' && lastStageNo && lastStageNo % 10 === 0 && save.maxClearedStage >= lastStageNo);
    const chClearKey = isBossCleared ? `ch${Math.floor((lastStageNo - 1) / 10)}_clear` : null;

    const proceedNav = () => {
      if (activeBattleContext.mode === 'advent' || activeBattleContext.mode === 'gold_dungeon' || activeBattleContext.mode === 'transcend_raid') openSubScreen('adventScreen');
      else if (activeBattleContext.mode === 'stage') openSubScreen('campaignScreen');
      else if (activeBattleContext.mode === 'multi' || activeBattleContext.mode === 'async_pvp') {
        goHome();
        openMultiArenaModal();
      } else goHome();
      setTimeout(() => checkPendingLevelUnlockGuides(), 220);
    };

    if (chClearKey && save.storySeen && !save.storySeen[chClearKey]) {
      playStoryById(chClearKey, false, proceedNav);
    } else {
      proceedNav();
    }
  };

  document.getElementById('btnSurrender').addEventListener('click', () => {
    if (!inBattle) return;
    SFX.click();
    const pauseNote = isMulti ? '' : ' [일시정지됨]';
    setSinglePlayerPause(true);
    showMythicConfirm(
      `전투 항복 확인${pauseNote}`,
      isMulti
        ? '정말 항복하시겠습니까? (실시간 대전은 일시정지되지 않으며 즉시 패배 처리됩니다)'
        : '게임이 일시정지되었습니다. 정말 항복하시겠습니까? (취소 시 이어서 진행합니다)',
      () => {
        setSinglePlayerPause(false);
        if (!inBattle) return;
        if (isMulti) sendMultiRealtimePayload({ type: 'surrender' });
        finishBattle(false);
      },
      () => {
        setSinglePlayerPause(false);
      }
    );
  });

  function sleep(ms) {
    return new Promise(resolve => {
      let rem = Math.max(0, ms);
      if (rem === 0) { resolve(); return; }
      let last = Date.now();
      const iv = setInterval(() => {
        const now = Date.now();
        const dt = now - last;
        last = now;
        if (inBattle && !isMulti && isBattlePaused) return;
        rem -= dt;
        if (rem <= 0) {
          clearInterval(iv);
          resolve();
        }
      }, 40);
    });
  }

  ['pointerdown', 'touchstart', 'click'].forEach(evtName => {
    document.addEventListener(evtName, () => {
      SFX.unlock();
    }, { passive: true });
  });

  ['pointerdown', 'touchstart', 'touchend', 'click'].forEach(evt => {
    document.addEventListener(evt, () => {
      requestImmersiveModeSilent();
    }, { passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) requestImmersiveModeSilent();
  });
  window.addEventListener('resize', () => {
    window.scrollTo(0, 1);
  }, { passive: true });
  document.addEventListener('fullscreenchange', () => {
    pushNavGuardState(true);
    if (!document.fullscreenElement) {
      setTimeout(requestImmersiveModeSilent, 150);
    }
  });
  window.addEventListener('focus', () => {
    requestImmersiveModeSilent();
    syncInGameBackButtons();
  });

  document.getElementById('btnResetGuestData').addEventListener('click', () => {
    if (currentUser) {
      toast('로그아웃 후 게스트 상태에서만 초기화할 수 있습니다.');
      return;
    }
    showMythicConfirm('게스트 데이터 초기화', '현재 게스트 데이터를 초기화하고 우편함 환영 선물(소환권 20장+차원석 300개)부터 다시 시작할까요?', () => {
      localStorage.removeItem(SAVE_KEY);
      location.reload();
    });
  });

  // =========================================================================
  // 12. ORIGINAL STORY CUTSCENES, OPERATOR TUTORIAL & LEVEL UNLOCK ENGINE
  // =========================================================================
  if (!save.storySeen || typeof save.storySeen !== 'object') save.storySeen = {};
  if (!save.unlockGuideSeen || typeof save.unlockGuideSeen !== 'object') save.unlockGuideSeen = {};

  const FEATURE_UNLOCK_RULES = {
    collectionScreen: {
      minLv: 5,
      title: '컬렉션 도감 해금!',
      guideKey: 'unlock_collection',
      lines: [
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '지휘관님, 계정 LV.5 달성 축하드려요! 방금 본부의 [차원 컬렉션 도감] 시스템이 가동되었습니다!' },
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '여러 차원에서 영입한 영웅들을 도감에 등록하기만 해도 아군 전체의 HP와 공격력이 영구 상승해요!' }
      ]
    },
    alchemyScreen: {
      minLv: 10,
      title: '차원 조각 연성소 해금!',
      guideKey: 'unlock_alchemy',
      lines: [
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '계정 LV.10 돌파! 이제 [차원 조각 연성소]에서 남는 영웅 조각을 상위 등급 조각이나 초월석으로 변환할 수 있어요!' },
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '재료가 부족할 때 연성소를 적극 활용하면 최정예 영웅도 훨씬 빠르게 각성시킬 수 있답니다!' }
      ]
    },
    transcendScreen: {
      minLv: 5,
      title: '초월 제단 & 골드 던전 해금!',
      guideKey: 'unlock_transcend',
      lines: [
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '대단해요, 지휘관님! 계정 LV.5에 도달해 [차원 초월 제단]과 이벤트 던전의 [💰 골드 던전]이 개방되었습니다!' },
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '골드 던전에서 황금 거신골렘을 공략해 대량의 골드를 확보하고, 영웅을 한계 돌파시켜 보세요!' }
      ]
    },
    transcendRaidTab: {
      minLv: 10,
      title: '극악 초월 던전 해금!',
      guideKey: 'unlock_transcend_raid',
      lines: [
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '지휘관님, 계정 LV.10 돌파를 축하드립니다! 이벤트 던전의 최상위 콘텐츠 [💀 초월 던전]이 해금되었어요!' },
        { speaker: '오퍼레이터 루나', side: 'left', bg: 'images/ui/story_hq_bg.webp', text: '6성 초월 루시퍼를 토벌하고 초월석을 획득해 최강의 파티를 완성해 보세요!' }
      ]
    }
  };

  function syncFeatureLockBadges() {
    const lv = save.accountLv || 1;
    const alcBtn = document.getElementById('btnNavAlchemy');
    const alcLock = document.getElementById('lockBadgeAlchemy');
    if (alcBtn) {
      const alcLocked = lv < FEATURE_UNLOCK_RULES.alchemyScreen.minLv;
      alcBtn.classList.toggle('is-locked-feature', alcLocked);
      if (alcLock) {
        if (alcLocked) {
          alcLock.classList.remove('hidden');
          alcLock.style.display = 'inline-block';
          alcLock.textContent = `🔒 LV.${FEATURE_UNLOCK_RULES.alchemyScreen.minLv}`;
        } else {
          alcLock.remove();
        }
      }
      // Clean any hardcoded lock icon inside button text once unlocked
      if (!alcLocked) {
        alcBtn.innerHTML = alcBtn.innerHTML.replace(/🔒\s*/g, '');
      }
    }
    const colBtn = document.getElementById('btnNavCollection');
    const colLock = document.getElementById('lockBadgeCollection');
    if (colBtn) {
      const colLocked = lv < FEATURE_UNLOCK_RULES.collectionScreen.minLv;
      colBtn.classList.toggle('is-locked-feature', colLocked);
      if (colLock) {
        if (colLocked) {
          colLock.classList.remove('hidden');
          colLock.style.display = 'inline-block';
          colLock.textContent = `🔒 LV.${FEATURE_UNLOCK_RULES.collectionScreen.minLv}`;
        } else {
          colLock.remove();
        }
      }
      if (!colLocked) {
        colBtn.innerHTML = colBtn.innerHTML.replace(/🔒\s*/g, '');
      }
    }
    const trBtn = document.getElementById('btnRosterTranscend');
    if (trBtn) {
      const locked = lv < 5;
      trBtn.classList.toggle('is-locked-feature', locked);
      trBtn.innerHTML = locked ? '🔒 LV.5 초월' : '🔥 초월';
    }
  }

  function checkFeatureUnlockGate(screenId) {
    const rule = FEATURE_UNLOCK_RULES[screenId];
    if (!rule) return true;
    const lv = save.accountLv || 1;
    if (lv < rule.minLv) {
      SFX.invalid();
      toast(`🔒 계정 LV.${rule.minLv} 달성 시 해금됩니다! (현재 LV.${lv})`);
      return false;
    }
    return true;
  }

  function checkPendingLevelUnlockGuides() {
    const lv = save.accountLv || 1;
    for (const [screenId, rule] of Object.entries(FEATURE_UNLOCK_RULES)) {
      if (lv >= rule.minLv && !save.unlockGuideSeen[rule.guideKey]) {
        save.unlockGuideSeen[rule.guideKey] = true;
        persist(false);
        syncFeatureLockBadges();
        playCustomStoryLines(`UNLOCK · ${rule.title}`, rule.lines, () => {
          if (screenId === 'alchemyScreen' && typeof startGuidedTrack === 'function') {
            startGuidedTrack('alchemy', false);
          } else if (screenId === 'transcendScreen' && typeof startGuidedTrack === 'function') {
            startGuidedTrack('transcend', false);
          }
        });
        return;
      }
    }
    syncFeatureLockBadges();
  }

  const STORY_SCRIPTS = {
    prologue: {
      badge: 'PROLOGUE · 차원 균열 경보',
      lines: [
        {
          speaker: '긴급 차원 경보', warn: true, side: 'none',
          bg: 'images/ui/arena_bg.webp', shake: true, flash: true,
          comicSfx: '콰아아앙——!!', comicWarn: true,
          text: '콰아아앙——!! 평화롭던 신전의 상공이 거대한 굉음과 함께 갈라지며 시공의 경계가 찢어졌다!'
        },
        {
          speaker: '차원 관측 시스템', warn: true, side: 'none',
          bg: 'images/ui/story_gate_rift.webp', shake: true, flash: true,
          comicSfx: '우르르르——!!', comicWarn: true,
          propHtml: `<div class="story-anim-bounce" style="display:flex; gap:10px; align-items:flex-end;">${renderCharacterArtSVG(HEROES.find(h=>h.id==='slime'), 96)}${renderCharacterArtSVG(HEROES.find(h=>h.id==='minotaur'), 128)}${renderCharacterArtSVG(HEROES.find(h=>h.id==='goblin'), 100)}</div>`,
          text: '보랏빛 차원 게이트가 열리자 정체불명의 몬스터 군단이 우르르 쏟아져 내리며, 서로 다른 세계가 하나로 뒤섞이기 시작한다!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', leftAnim: 'story-anim-slide-left',
          leftEmote: '무사하셨군요!!',
          bg: 'images/ui/story_hq_bg.webp',
          text: '지휘관님, 무사하셨군요! 저는 차원 방위본부 오퍼레이터 [루나]예요! 방금 하늘이 찢어지면서 신화·역사·이세계 차원이 통째로 충돌해 버렸어요!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', leftAnim: 'story-anim-bounce',
          bg: 'images/ui/story_hq_bg.webp',
          propHtml: `<img src="images/icons/ico_rift_core.webp" style="width:94px;height:94px;object-fit:contain;filter:drop-shadow(0 0 18px #c084fc);" alt="" />`,
          text: '게이트에서 흩어진 [차원 균열 코어]를 회수해 봉인하지 않으면 세계가 완전히 붕괴해요! 먼저 우측 상단 [우편함]에서 환영 보급품(소환권 20장+차원석 300개)부터 수령하죠!'
        }
      ]
    },
    ch0_intro: {
      badge: '1장 시작 · 잊혀진 숲의 게이트',
      lines: [
        {
          speaker: '오퍼레이터 루나', side: 'left', leftAnim: 'story-anim-slide-left',
          leftEmote: '긴장하세요!!',
          bg: 'images/ui/map_ch1.webp?v=38',
          text: '지휘관님, 차원 균열의 첫 관문 [잊혀진 숲]입니다! 긴장하세요! 이 숲의 지배자가 곧—'
        },
        {
          speaker: '푸른 초원 슬라임', side: 'right', rightHeroId: 'slime',
          rightAnim: 'story-anim-bounce', rightEmote: '(...?)',
          comicSfx: '뽀잉...?',
          bg: 'images/ui/map_ch1.webp?v=38',
          text: '(...?) — 1성짜리 말랑한 푸른 슬라임 한 마리가 자기가 최종 보스인 줄 알고 비장하게 쳐다보고 있다.'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'slime',
          leftAnim: 'story-anim-shake-actor', leftEmote: '....슬라임이자나?!',
          bg: 'images/ui/map_ch1.webp?v=38',
          text: ''
        }
      ]
    },
    ch0_clear: {
      badge: '1장 클리어 · 첫 번째 균열 코어 회수',
      lines: [
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'slime',
          leftAnim: 'story-anim-bounce', rightEmote: '내가 보스였는데...',
          bg: 'images/ui/story_hq_bg.webp',
          propHtml: `<img src="images/icons/ico_rift_core.webp" style="width:88px;height:88px;object-fit:contain;filter:drop-shadow(0 0 18px #38bdf8);" alt="" />`,
          text: '1장 클리어 축하드려요, 지휘관님! 아, 참고로 방금 전투 데이터 분석 결과... 1-1에 나왔던 그 슬라임, 본인이 최종 보스인 줄 알고 비장하게 서 있었던 거랍니다!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left',
          bg: 'images/ui/story_hq_bg.webp',
          text: '다음 2장부터는 진짜 강적들이 등장하니 방심 금물이에요!'
        }
      ]
    },
    ch1_intro: {
      badge: '2장 시작 · 고대 미궁의 심연',
      lines: [
        {
          speaker: '미궁의 괴수 미노타우로스', side: 'right', rightHeroId: 'minotaur',
          rightAnim: 'story-anim-slide-right', rightEmote: '영원히 헤매라!',
          comicSfx: '쿠웅——!!',
          bg: 'images/ui/map_ch2.webp?v=38',
          text: '크르르... 이 복잡한 고대 미궁에서 출구를 찾을 수 있을까? 한 번 발을 들이면 영원히 헤매게 될 것이다!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'minotaur',
          leftAnim: 'story-anim-bounce', leftEmote: '일직선 외길인데?',
          bg: 'images/ui/map_ch2.webp?v=38',
          text: '지휘관님, 걱정 마세요. 어차피 스테이지가 11번부터 20번까지 일직선 외길이라 길 잃을 일은 절대 없습니다!'
        }
      ]
    },
    ch1_clear: {
      badge: '2장 클리어 · 날개 신발 탈출 작전',
      lines: [
        {
          speaker: '신속의 전령신 헤르메스', side: 'right', rightHeroId: 'hermes',
          rightAnim: 'story-anim-shake-actor', rightEmote: '포위당할 걸?!',
          bg: 'images/ui/map_ch2.webp?v=38',
          text: '크윽... 내가 턴제 퍼즐에 패배하다니! 하지만 미궁의 몬스터 군단이 몰려오고 있다, 빠져나갈 수 없을 걸!'
        },
        {
          speaker: '긴급 경보', warn: true, side: 'left', rightHeroId: 'hermes',
          shake: true, comicSfx: '우르르르——!!', comicWarn: true,
          bg: 'images/ui/map_ch2.webp?v=38',
          text: '우르르르——!! 사방에서 몬스터 무리가 떼로 몰려오기 시작한다!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'hermes',
          leftAnim: 'story-anim-dash-out-left', leftEmote: '신발 겟! 슈웅~!',
          rightEmote: '어?! 내 날개 신발!!',
          comicSfx: '슈우웅——!!', flash: true,
          bg: 'images/ui/story_hq_bg.webp',
          propHtml: `<img src="images/icons/ico_rift_core.webp" style="width:88px;height:88px;object-fit:contain;" alt="" />`,
          text: '지휘관님, 꽉 잡으세요! 제가 방금 쓰러진 헤르메스님한테서 날개 신발을 슬쩍했거든요! 신발 가속 효과로 순식간에 탈출합니다— 슈웅!!'
        }
      ]
    },
    ch2_intro: {
      badge: '3장 시작 · 저주받은 신전',
      lines: [
        {
          speaker: '지옥의 파수견 케르베로스', side: 'right', rightHeroId: 'cerberus',
          rightAnim: 'story-anim-slide-right', rightEmote: '크르르릉!!',
          comicSfx: '크르르릉!!', comicWarn: true,
          bg: 'images/ui/map_ch3.webp?v=38',
          text: '크르르릉——!! (지옥의 수문장 케르베로스가 세 머리로 으르렁거리며 신전 입구를 가로막았다!)'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'cerberus',
          leftAnim: 'story-anim-bounce', rightAnim: 'story-anim-dash-out-right',
          rightEmote: '멍! 공이다!! 🐶',
          comicSfx: '휙—— 멍멍!!',
          propHtml: `<div class="story-ball-throw"><img src="images/icons/orb_bolt.webp" style="width:58px;height:58px;object-fit:contain;filter:drop-shadow(0 0 12px #fde047);" alt="" /></div>`,
          bg: 'images/ui/map_ch3.webp?v=38',
          text: '지휘관님, 저 빛나는 오브를 저 멀리 공처럼 던져보시죠!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left',
          leftAnim: 'story-anim-bounce', leftEmote: '결국 댕댕이였군!',
          bg: 'images/ui/map_ch3.webp?v=38',
          text: '역시 지옥의 케르베로스도 결국 댕댕이였군요! 지금 틈을 타 신전 안쪽으로 진입해요!'
        }
      ]
    },
    ch2_clear: {
      badge: '3장 클리어 · 빙결의 마안 파훼',
      lines: [
        {
          speaker: '저주받은 고르곤 메두사', side: 'right', rightHeroId: 'medusa',
          rightAnim: 'story-anim-shake-actor', rightEmote: '자존심 상해...',
          comicSfx: '충격...',
          bg: 'images/ui/map_ch3.webp?v=38',
          text: '아니 진짜로 한 번도 눈을 안 마주치고 블록만 터뜨리다니... 자존심 상해...'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'medusa',
          leftAnim: 'story-anim-bounce', leftEmote: '퍼즐 보느라 바빠서!',
          bg: 'images/ui/story_hq_bg.webp',
          propHtml: `<img src="images/icons/ico_rift_core.webp" style="width:88px;height:88px;object-fit:contain;" alt="" />`,
          text: '아래쪽 퍼즐 보드 보느라 바빠서 고개를 들 틈이 없었거든요! 세 번째 균열 코어까지 깔끔하게 회수했습니다!'
        }
      ]
    },
    ch3_intro: {
      badge: '4장 시작 · 차원 교차의 성벽',
      lines: [
        {
          speaker: '불굴의 반신 헤라클레스', side: 'right', rightHeroId: 'heracles',
          rightAnim: 'story-anim-slide-right', rightEmote: '천하무적 근육!!',
          comicSfx: '번쩍——!!',
          bg: 'images/ui/map_ch4.webp?v=38',
          text: '크하하! 나를 뚫고 지나갈 자는 없다! 천하무적의 근육을 맛보아라!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'heracles',
          leftAnim: 'story-anim-bounce', leftEmote: '불속성 약점 포착!',
          bg: 'images/ui/map_ch4.webp?v=38',
          text: '지휘관님, 저분 불 속성이라 수속성으로 때리면 상성 배율로 살살 녹습니다! 대놓고 약점 찔러주죠!'
        }
      ]
    },
    ch3_clear: {
      badge: '4장 클리어 · 불굴의 성벽 돌파',
      lines: [
        {
          speaker: '불굴의 반신 헤라클레스', side: 'right', rightHeroId: 'heracles',
          rightAnim: 'story-anim-dash-out-right', rightEmote: '물속성 전직한다!!',
          comicSfx: '후다닥——!!',
          bg: 'images/ui/map_ch4.webp?v=38',
          text: '치사하게 속성 상성을 찌르다니... 다음엔 나도 물속성으로 전직해서 온다!'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left',
          leftAnim: 'story-anim-bounce',
          bg: 'images/ui/story_hq_bg.webp',
          propHtml: `<img src="images/icons/ico_rift_core.webp" style="width:88px;height:88px;object-fit:contain;" alt="" />`,
          text: '네 번째 코어 확보 완료! 이제 최상층 [5장 · 신들의 왕좌]만 남았습니다!'
        }
      ]
    },
    ch4_intro: {
      badge: '5장 시작 · 신들의 왕좌 (최종 결전)',
      lines: [
        {
          speaker: '천공의 패왕 제우스', side: 'right', rightHeroId: 'zeus',
          rightAnim: 'story-anim-slide-right', rightEmote: '천공의 패왕이—',
          comicSfx: '우르릉 쾅!!',
          bg: 'images/ui/map_ch5.webp?v=38',
          text: '드디어 여기까지 왔군. 천공의 패왕이 직접 상대—'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left', rightHeroId: 'zeus',
          leftAnim: 'story-anim-bounce', leftEmote: '대사 컷! 전투 개시!',
          rightEmote: '어?! 말 안 끝났는데?!',
          comicSfx: '스킵 방지 컷!!', flash: true,
          bg: 'images/ui/map_ch5.webp?v=38',
          text: '잠깐만요, 보스님 대사 길어서 지휘관님이 스킵 버튼 누르실 것 같은데 전투부터 하시죠!'
        }
      ]
    },
    ch4_clear: {
      badge: '5장 클리어 · 차원 균열 완전 봉인!',
      lines: [
        {
          speaker: '천공의 패왕 제우스', side: 'right', rightHeroId: 'zeus',
          rightAnim: 'story-anim-bounce', rightEmote: '파티 자리 남나...?',
          bg: 'images/ui/map_ch5.webp?v=38',
          text: '훌륭하다 지휘관. 이 차원의 평화는 너에게 맡기마... 그러니 이제 나 좀 메인 파티에 편성해 줄 생각 없나?'
        },
        {
          speaker: '오퍼레이터 루나', side: 'left',
          leftAnim: 'story-anim-bounce', leftEmote: '차원 봉인 대성공!!',
          comicSfx: 'MISSION CLEAR!!', flash: true,
          bg: 'images/ui/story_hq_bg.webp',
          propHtml: `<img src="images/icons/ico_rift_core.webp" style="width:104px;height:104px;object-fit:contain;filter:drop-shadow(0 0 24px #fde047);" alt="" />`,
          text: '다섯 개의 균열 코어가 모두 공명하며 찢어졌던 하늘이 닫혔어요! 세계를 구해내셨습니다, 지휘관님!'
        }
      ]
    }
  };

  let activeStoryQueue = [];
  let activeStoryIdx = 0;
  let activeStoryOnDone = null;
  let storyTypewriterTimer = null;
  let storyIsTyping = false;
  let storyFullLineText = '';

  function stopStoryTypewriter(revealAll = false) {
    if (storyTypewriterTimer) {
      clearInterval(storyTypewriterTimer);
      storyTypewriterTimer = null;
    }
    storyIsTyping = false;
    if (revealAll) {
      const txtEl = document.getElementById('storyTextBody');
      const hintEl = document.getElementById('storyNextHint');
      if (txtEl) txtEl.textContent = storyFullLineText;
      if (hintEl) {
        hintEl.textContent = (activeStoryIdx >= activeStoryQueue.length - 1)
          ? '터치하여 완료 ▶'
          : `터치하여 계속 (${activeStoryIdx + 1}/${activeStoryQueue.length}) ▼`;
      }
    }
  }

  function startStoryTypewriter(fullText) {
    stopStoryTypewriter(false);
    storyFullLineText = fullText || '';
    const txtEl = document.getElementById('storyTextBody');
    const hintEl = document.getElementById('storyNextHint');
    if (!txtEl) return;

    if (storyFullLineText.length <= 2) {
      txtEl.textContent = storyFullLineText;
      if (hintEl) {
        hintEl.textContent = (activeStoryIdx >= activeStoryQueue.length - 1)
          ? '터치하여 완료 ▶'
          : `터치하여 계속 (${activeStoryIdx + 1}/${activeStoryQueue.length}) ▼`;
      }
      return;
    }

    storyIsTyping = true;
    txtEl.textContent = '';
    if (hintEl) hintEl.textContent = '터치 시 전체 문장 표시 ⏩';

    let charIdx = 0;
    storyTypewriterTimer = setInterval(() => {
      charIdx += 2;
      if (charIdx >= storyFullLineText.length) {
        stopStoryTypewriter(true);
      } else {
        txtEl.textContent = storyFullLineText.slice(0, charIdx);
      }
    }, 22);
  }

  function renderCurrentStoryFrame() {
    const overlay = document.getElementById('storySceneOverlay');
    if (!overlay) return;
    stopStoryTypewriter(false);

    if (activeStoryIdx >= activeStoryQueue.length) {
      overlay.classList.add('hidden');
      const cb = activeStoryOnDone;
      activeStoryOnDone = null;
      if (typeof cb === 'function') cb();
      return;
    }

    const line = activeStoryQueue[activeStoryIdx];
    const bgEl = document.getElementById('storyBgLayer');
    const leftEl = document.getElementById('storyActorLeft');
    const rightEl = document.getElementById('storyActorRight');
    const propEl = document.getElementById('storyCenterProp');
    const spkEl = document.getElementById('storySpeakerTag');

    // Clean up transient comic SFX / flash overlays
    overlay.querySelectorAll('.story-comic-sfx, .story-flash-overlay').forEach(el => el.remove());

    if (line.flash) {
      const fl = document.createElement('div');
      fl.className = 'story-flash-overlay';
      overlay.appendChild(fl);
      setTimeout(() => fl.remove(), 400);
    }

    if (line.comicSfx) {
      const sfxTag = document.createElement('div');
      sfxTag.className = `story-comic-sfx ${line.comicWarn ? 'warn' : ''}`;
      sfxTag.textContent = line.comicSfx;
      overlay.appendChild(sfxTag);
    }

    if (bgEl && line.bg) {
      bgEl.style.backgroundImage = `url('${line.bg}')`;
      bgEl.classList.remove('sky-tear-shake');
      if (line.shake) {
        void bgEl.offsetWidth;
        bgEl.classList.add('sky-tear-shake');
        SFX.specialBomb();
        triggerHaptic([65, 30, 95]);
      } else if (line.comicSfx || line.flash) {
        SFX.click();
        triggerHaptic([45, 25, 70]);
      } else {
        SFX.click();
      }
    }

    if (leftEl) {
      if (line.side === 'left' || line.showOperator || line.leftEmote) {
        const emoteHtml = line.leftEmote ? `<div class="story-emote-bubble">${line.leftEmote}</div>` : '';
        leftEl.innerHTML = `${emoteHtml}<img src="images/characters/guide_luna.webp" onerror="this.style.display='none'" style="height:265px; width:auto; object-fit:contain; filter:drop-shadow(0 8px 18px rgba(0,0,0,0.9));" alt="" />`;
        leftEl.className = `story-actor-left ${line.side === 'left' ? 'story-actor-active' : 'story-actor-dim'} ${line.leftAnim || ''}`;
      } else {
        leftEl.innerHTML = '';
        leftEl.className = 'story-actor-left';
      }
    }

    if (rightEl) {
      const rHero = line.rightHeroId ? HEROES.find(h => h.id === line.rightHeroId) : null;
      if (rHero) {
        const emoteHtml = line.rightEmote ? `<div class="story-emote-bubble">${line.rightEmote}</div>` : '';
        rightEl.innerHTML = `${emoteHtml}${renderCharacterArtSVG(rHero, 235, true)}`;
        rightEl.className = `story-actor-right ${line.side === 'right' ? 'story-actor-active' : 'story-actor-dim'} ${line.rightAnim || ''}`;
      } else {
        rightEl.innerHTML = '';
        rightEl.className = 'story-actor-right';
      }
    }

    if (propEl) {
      if (line.propHtml) {
        propEl.innerHTML = line.propHtml;
        propEl.classList.remove('hidden');
      } else {
        propEl.innerHTML = '';
        propEl.classList.add('hidden');
      }
    }

    if (spkEl) {
      spkEl.textContent = line.speaker || '오퍼레이터 루나';
      spkEl.className = `story-speaker-tag ${line.warn ? 'warn' : ''}`;
    }

    startStoryTypewriter(line.text || '');
  }

  window.advanceStoryLine = function() {
    if (storyIsTyping) {
      stopStoryTypewriter(true);
      SFX.click();
      return;
    }
    activeStoryIdx++;
    renderCurrentStoryFrame();
  };

  window.skipCurrentStoryScene = function() {
    SFX.click();
    stopStoryTypewriter(false);
    activeStoryIdx = activeStoryQueue.length;
    renderCurrentStoryFrame();
  };

  function playCustomStoryLines(badgeText, lines, onDone = null) {
    const overlay = document.getElementById('storySceneOverlay');
    const badgeEl = document.getElementById('storyEpBadge');
    if (!overlay || !lines || lines.length === 0) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    if (badgeEl) badgeEl.textContent = badgeText;
    activeStoryQueue = lines;
    activeStoryIdx = 0;
    activeStoryOnDone = onDone;
    overlay.classList.remove('hidden');
    renderCurrentStoryFrame();
  }

  window.playStoryById = function(storyId, forceReplay = false, onDone = null) {
    const script = STORY_SCRIPTS[storyId];
    if (!script) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    if (!forceReplay && save.storySeen[storyId]) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    save.storySeen[storyId] = true;
    persist(false);
    playCustomStoryLines(script.badge, script.lines, onDone);
  };

  // ---------------- DIMENSIONAL MAILBOX (WELCOME GIFT + LIVE FIREBASE SERVER MAIL) ----------------
  if (!save.claimedMails || typeof save.claimedMails !== 'object') {
    save.claimedMails = {};
  }

  const BUILTIN_MAILS = [
    {
      id: 'welcome_commander_gift_v1',
      sender: '차원 방위본부 · 오퍼레이터 루나',
      title: '🎉 신규 지휘관 환영 특별 보급품',
      body: '차원 균열 방위본부에 합류하신 것을 환영합니다! 전력 보강을 위한 무료 소환권 20장과 차원석 300개를 보내드립니다.',
      expiresText: '상시 수령 가능',
      rewards: { tickets: 20, gems: 300 }
    },
    {
      id: 'summon_tickets_10_gift_v73',
      sender: '차원 소환 제단 수호자',
      title: '🎫 차원 소환권 10장 특별 우편 지급!',
      body: '영웅 소환에 바로 사용할 수 있는 [소환권 10장]을 우편함에 넣어드렸습니다!',
      expiresText: '상시 수령 가능',
      rewards: { tickets: 10 }
    },
    {
      id: 'gold_dungeon_ticket_gift_v42',
      sender: '황금 보물고 관리단',
      title: '💰 골드 던전 입장권 3장 특별 지급!',
      body: '황금 거신골렘의 보물고에 즉시 입장할 수 있는 [골드 던전 입장권 3장]을 우편으로 보내드립니다! (일일 횟수와 무관하게 추가 입장 가능)',
      expiresText: '상시 수령 가능',
      rewards: { goldTickets: 3 }
    }
  ];

  let liveServerMails = [];
  let firebaseMailBound = false;

  function bindFirebaseMailboxListeners() {
    if (firebaseMailBound || !fbDb) return;
    firebaseMailBound = true;
    try {
      fbDb.ref('globalMails').on('value', (snap) => {
        const val = snap.val();
        const parsed = [];
        if (val && typeof val === 'object') {
          Object.entries(val).forEach(([k, item]) => {
            if (!item || typeof item !== 'object') return;
            if (item.expiresAt && Number(item.expiresAt) < Date.now()) return;
            parsed.push({
              id: String(item.id || k),
              sender: item.sender || '운영팀 공지',
              title: item.title || '차원 본부 우편',
              body: item.body || '',
              expiresText: item.expiresText || (item.expiresAt ? new Date(Number(item.expiresAt)).toLocaleDateString('ko-KR') + ' 까지' : '기간 내 수령'),
              rewards: item.rewards || {}
            });
          });
        }
        liveServerMails = parsed;
        syncMailboxBadge();
        const mbModal = document.getElementById('mailboxModal');
        if (mbModal && !mbModal.classList.contains('hidden')) {
          renderMailboxModal();
        }
      }, () => {});
    } catch (_) {}
  }

  function getAllMailboxItems() {
    return [...liveServerMails, ...BUILTIN_MAILS];
  }

  function getUnclaimedMailCount() {
    return getAllMailboxItems().filter(m => !save.claimedMails[m.id]).length;
  }

  function syncMailboxBadge() {
    bindFirebaseMailboxListeners();
    const badge = document.getElementById('mailUnreadBadge');
    if (!badge) return;
    const cnt = getUnclaimedMailCount();
    if (cnt > 0) {
      badge.textContent = cnt > 9 ? '9+' : String(cnt);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function grantMailRewards(rew) {
    if (!rew || typeof rew !== 'object') return [];
    const gained = [];
    if (rew.tickets && rew.tickets > 0) {
      save.summonTickets = (save.summonTickets || 0) + Number(rew.tickets);
      gained.push(`소환권 +${rew.tickets}장`);
    }
    if (rew.gems && rew.gems > 0) {
      save.gems = (save.gems || 0) + Number(rew.gems);
      gained.push(`차원석 +${Number(rew.gems).toLocaleString()}개`);
    }
    if (rew.gold && rew.gold > 0) {
      save.gold = (save.gold || 0) + Number(rew.gold);
      gained.push(`골드 +${Number(rew.gold).toLocaleString()}G`);
    }
    if (rew.stones && rew.stones > 0) {
      save.transcendStones = (save.transcendStones || 0) + Number(rew.stones);
      gained.push(`초월석 +${rew.stones}개`);
    }
    if (rew.goldTickets && rew.goldTickets > 0) {
      save.goldDungeonTickets = (save.goldDungeonTickets || 0) + Number(rew.goldTickets);
      gained.push(`골드던전 입장권 +${rew.goldTickets}장`);
    }
    if (rew.stamina && rew.stamina > 0) {
      save.stamina = (save.stamina || 0) + Number(rew.stamina);
      gained.push(`행동력 +${rew.stamina}`);
    }
    return gained;
  }

  function renderMailRewardChips(rew) {
    if (!rew || typeof rew !== 'object') return '';
    const chips = [];
    if (rew.tickets > 0) chips.push(`<span class="mail-rew-chip">${ICO.ticket} 소환권 ×${rew.tickets}</span>`);
    if (rew.goldTickets > 0) chips.push(`<span class="mail-rew-chip">${ICO.gold} 골드던전 입장권 ×${rew.goldTickets}</span>`);
    if (rew.gems > 0) chips.push(`<span class="mail-rew-chip">${ICO.gem} 차원석 ×${Number(rew.gems).toLocaleString()}</span>`);
    if (rew.gold > 0) chips.push(`<span class="mail-rew-chip">${ICO.gold} 골드 ×${Number(rew.gold).toLocaleString()}</span>`);
    if (rew.stones > 0) chips.push(`<span class="mail-rew-chip">${ICO.stone} 초월석 ×${rew.stones}</span>`);
    if (rew.stamina > 0) chips.push(`<span class="mail-rew-chip">${ICO.stam} 행동력 ×${rew.stamina}</span>`);
    return chips.length > 0 ? `<div class="mail-reward-chips">${chips.join('')}</div>` : '';
  }

  function renderMailboxModal() {
    const listEl = document.getElementById('mailboxList');
    const subEl = document.getElementById('txtMailboxSub');
    const claimAllBtn = document.getElementById('btnClaimAllMail');
    if (!listEl) return;

    const mails = getAllMailboxItems();
    const unclaimedCnt = mails.filter(m => !save.claimedMails[m.id]).length;
    if (subEl) {
      subEl.textContent = unclaimedCnt > 0
        ? `미수령 우편 ${unclaimedCnt}통이 도착해 있습니다.`
        : '모든 우편 보상을 수령했습니다.';
    }
    if (claimAllBtn) {
      claimAllBtn.disabled = unclaimedCnt === 0;
    }

    if (mails.length === 0) {
      listEl.innerHTML = `<div style="padding:24px; color:#94a3b8; font-size:0.78rem;">도착한 우편이 없습니다.</div>`;
      return;
    }

    // Sort unclaimed first, claimed below
    const sorted = [...mails].sort((a, b) => {
      const ca = save.claimedMails[a.id] ? 1 : 0;
      const cb = save.claimedMails[b.id] ? 1 : 0;
      return ca - cb;
    });

    listEl.innerHTML = sorted.map(m => {
      const isClaimed = !!save.claimedMails[m.id];
      const hasRewards = m.rewards && Object.values(m.rewards).some(v => Number(v) > 0);
      return `
        <div class="mail-row-card ${isClaimed ? 'claimed' : 'unread'}">
          <div style="flex:1; min-width:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:2px;">
              <span style="font-size:0.62rem; font-weight:900; color:#38bdf8;">${m.sender}</span>
              <span style="font-size:0.58rem; color:#94a3b8; font-weight:800;">${m.expiresText || ''}</span>
            </div>
            <div style="font-size:0.82rem; font-weight:900; color:#fff;">${m.title}</div>
            <div style="font-size:0.68rem; color:#cbd5e1; line-height:1.4; margin-top:2px;">${m.body}</div>
            ${renderMailRewardChips(m.rewards)}
          </div>
          <div style="flex-shrink:0;">
            ${isClaimed
              ? `<button type="button" class="c-btn" disabled style="padding:7px 11px; font-size:0.68rem;">수령 완료</button>`
              : `<button type="button" class="s-btn x5" style="padding:8px 12px; font-size:0.72rem; min-height:36px;" onclick="claimSingleMail('${m.id}')">${hasRewards ? '받기' : '확인'}</button>`
            }
          </div>
        </div>
      `;
    }).join('');
  }

  window.openMailboxModal = function() {
    SFX.click();
    bindFirebaseMailboxListeners();
    renderMailboxModal();
    document.getElementById('mailboxModal').classList.remove('hidden');
    if (typeof tutActive !== 'undefined' && tutActive) {
      const tutLayer = document.getElementById('tutorialGuideLayer');
      if (tutLayer) tutLayer.classList.add('hidden');
    }
  };

  window.claimSingleMail = function(mailId) {
    const mail = getAllMailboxItems().find(m => m.id === mailId);
    if (!mail || save.claimedMails[mailId]) return;
    save.claimedMails[mailId] = Date.now();
    const gained = grantMailRewards(mail.rewards);
    SFX.victory();
    persist();
    syncMailboxBadge();
    renderMailboxModal();
    if (typeof renderHomeLobby === 'function') renderHomeLobby();
    toast(gained.length > 0 ? `✉️ 우편 수령 완료! (${gained.join(', ')})` : '✉️ 공지 우편을 확인했습니다.');
    if (typeof onTutorialMailboxClaimed === 'function') onTutorialMailboxClaimed();
  };

  window.claimAllMailboxItems = function() {
    const unclaimed = getAllMailboxItems().filter(m => !save.claimedMails[m.id]);
    if (unclaimed.length === 0) return;
    let totTickets = 0, totGoldTickets = 0, totGems = 0, totGold = 0, totStones = 0, totStam = 0;
    unclaimed.forEach(m => {
      save.claimedMails[m.id] = Date.now();
      const r = m.rewards || {};
      totTickets += Number(r.tickets || 0);
      totGoldTickets += Number(r.goldTickets || 0);
      totGems += Number(r.gems || 0);
      totGold += Number(r.gold || 0);
      totStones += Number(r.stones || 0);
      totStam += Number(r.stamina || 0);
    });
    const gained = grantMailRewards({ tickets: totTickets, goldTickets: totGoldTickets, gems: totGems, gold: totGold, stones: totStones, stamina: totStam });
    SFX.victory();
    persist();
    syncMailboxBadge();
    renderMailboxModal();
    if (typeof renderHomeLobby === 'function') renderHomeLobby();
    toast(gained.length > 0 ? `🎉 우편 ${unclaimed.length}통 일괄 수령! (${gained.join(', ')})` : `✉️ 우편 ${unclaimed.length}통 확인 완료!`);
    if (typeof onTutorialMailboxClaimed === 'function') onTutorialMailboxClaimed();
  };

  window.closeMailboxModal = function() {
    const mb = document.getElementById('mailboxModal');
    if (mb) mb.classList.add('hidden');
    if (typeof tutActive !== 'undefined' && tutActive) {
      const steps = getActiveTutorialSteps();
      const cur = steps[tutStepIdx];
      if (cur && cur.waitAction === 'mailClaim' && getUnclaimedMailCount() === 0) {
        advanceTutorialStep();
      } else {
        renderTutorialStep();
      }
    }
  };

  window.onTutorialMailboxClaimed = function() {
    if (typeof tutActive !== 'undefined' && tutActive) {
      const steps = getActiveTutorialSteps();
      const cur = steps[tutStepIdx];
      if (cur && cur.waitAction === 'mailClaim' && getUnclaimedMailCount() === 0) {
        setTimeout(() => {
          const mb = document.getElementById('mailboxModal');
          if (mb) mb.classList.add('hidden');
          if (tutActive) advanceTutorialStep();
        }, 420);
      }
    }
  };

  // ---------------- PURE SPOTLIGHT TUTORIAL (SINGLE CLICK TARGET PER STEP, ZERO DUPLICATE BUTTONS) ----------------
  let tutActive = false;
  let tutTrackKey = 'main';
  let tutStepIdx = 0;

  if (!save.tutGuidesDone || typeof save.tutGuidesDone !== 'object') {
    save.tutGuidesDone = {};
  }

  const TUTORIAL_TRACKS = {
    main: [
      {
        screen: 'homeScreen',
        targetId: 'btnMailboxBadge',
        cardPos: 'pos-bottom',
        badge: '튜토리얼 1/7 · 우편함 환영 선물',
        msg: '우측 상단에 빛나는 [✉️ 우편함]을 터치해 환영 보급품(소환권 20장 + 차원석 300개)을 받아주세요!',
        waitAction: 'mailClaim'
      },
      {
        screen: 'homeScreen',
        targetId: 'btnNavGacha',
        cardPos: 'pos-top',
        badge: '튜토리얼 2/7 · 영웅 소환 이동',
        msg: '보급품 수령 완료! 이제 하단에 빛나는 [영웅 소환] 버튼을 직접 터치하세요!',
        waitScreen: 'shopScreen'
      },
      {
        screen: 'shopScreen',
        targetId: 'btnGacha10',
        cardPos: 'pos-top',
        badge: '튜토리얼 3/7 · 10연속 소환 실행',
        msg: '빛나는 [10연속 소환] 버튼을 터치해 첫 동료들을 영입해 보세요! (소환 결과 확인 후 자동으로 다음 단계로 넘어갑니다)',
        waitAction: 'gachaDone'
      },
      {
        screen: 'homeScreen',
        targetId: 'btnNavRoster',
        cardPos: 'pos-top',
        badge: '튜토리얼 4/7 · 캐릭터 보관함 이동',
        msg: '영입한 영웅을 확인하고 파티를 편성할 차례예요! 하단의 [캐릭터] 버튼을 터치하세요!',
        waitScreen: 'rosterScreen'
      },
      {
        screen: 'rosterScreen',
        targetSelector: '.party-mode-toggle-btn',
        targetId: 'btnRosterTranscend',
        cardPos: 'pos-bottom',
        badge: '튜토리얼 5/7 · 파티 편성 모드',
        msg: '우측 상단의 빛나는 [⚔️ 파티 편성] 버튼을 터치해 메인 출격과 서브 슬롯 편성 기능을 확인해 보세요!',
        waitAction: 'partyMode'
      },
      {
        screen: 'homeScreen',
        targetSelector: '.ms-quest-btn.single',
        cardPos: 'pos-top',
        badge: '튜토리얼 6/7 · 퀘스트 출격 이동',
        msg: '이제 출격할 준비가 끝났어요! 빛나는 [PLAY · 퀘스트] 버튼을 터치해 스테이지 맵으로 이동하세요!',
        waitScreen: 'campaignScreen'
      },
      {
        screen: 'campaignScreen',
        cardPos: 'pos-top',
        badge: '튜토리얼 7/8 · 지휘관 브리핑 완료 보상',
        msg: '모든 준비를 마쳤어요! 먼저 아래 [완료 보상 받기 🎁] 버튼을 눌러 차원석 100개 + 2,000G를 수령하세요!',
        isInfoStep: true,
        claimMainRewardStep: true,
        nextBtnLabel: '완료 보상 받기 🎁'
      },
      {
        screen: 'campaignScreen',
        targetSelector: '.map-node-btn.current .map-circle',
        cardPos: 'pos-top',
        badge: '튜토리얼 8/8 · 1-1 스테이지 출격!',
        msg: '보상 수령 완료! 이제 하단에 빛나는 [1-1] 스테이지를 터치해 첫 번째 차원 균열 전투를 시작하세요!'
      }
    ],
    battle: [
      {
        screen: 'battleScreen',
        targetId: 'puzzleGrid',
        cardPos: 'pos-top',
        badge: '퍼즐 전투 1/3 · 블록 드래그 & 3매치',
        msg: '내 공격 턴(10초)입니다! 보드에서 같은 속성 블록 3개 이상을 손가락으로 드래그해 연결하면 적을 공격해요!',
        isInfoStep: true,
        nextBtnLabel: '다음 ▶'
      },
      {
        screen: 'battleScreen',
        targetId: 'btnCastUlt',
        cardPos: 'pos-top',
        badge: '퍼즐 전투 2/3 · 오버드라이브 & 피버 게이지',
        msg: '블록을 터뜨려 게이지가 100%가 되면 [OVERDRIVE]과 [RIFT FEVER] 버튼을 눌러 오버드라이브를 발동할 수 있어요!',
        isInfoStep: true,
        nextBtnLabel: '다음 ▶'
      },
      {
        screen: 'battleScreen',
        targetId: 'arenaTop',
        cardPos: 'pos-bottom',
        badge: '퍼즐 전투 3/3 · 속성 상성 & 실전 개시!',
        msg: '불 → 풀 → 물 → 불, 번개 ↔ 어둠 상성을 노리면 추가 피해가 들어갑니다! 이제 실전 전투를 시작하세요!',
        isFinal: true
      }
    ],
    alchemy: [
      {
        screen: 'alchemyScreen',
        targetId: 'alchemyScreenBody',
        cardPos: 'pos-bottom',
        badge: '연성소 가이드 1/2 · 잉여 조각 변환',
        msg: '[차원 조각 연성소]에서는 남는 영웅 조각을 모아 상위 등급 조각이나 돌파 재료로 합성할 수 있어요!',
        isInfoStep: true,
        nextBtnLabel: '다음 ▶'
      },
      {
        screen: 'alchemyScreen',
        targetId: 'txtAlchemyStoneHeader',
        cardPos: 'pos-bottom',
        badge: '연성소 가이드 2/2 · 초월석 연성',
        msg: '4성·5성 잉여 조각을 연성하면 6성 한계 돌파 재료인 [초월석]을 확정 획득할 수 있습니다!',
        isFinal: true
      }
    ],
    transcend: [
      {
        screen: 'transcendScreen',
        targetId: 'transcendScreenBody',
        cardPos: 'pos-bottom',
        badge: '초월 가이드 1/2 · 6성 차원 초월 제단',
        msg: '5성 SSR 영웅을 최고 각성(★5)까지 육성하면 이곳에서 6성 초월 등급으로 한계 돌파할 수 있어요!',
        isInfoStep: true,
        nextBtnLabel: '다음 ▶'
      },
      {
        screen: 'transcendScreen',
        targetId: 'txtTranscendStoneHeader',
        cardPos: 'pos-bottom',
        badge: '초월 가이드 2/2 · 초월석 투입',
        msg: '상단의 [초월석]을 투입해 초월 의식을 실행하면 기본 능력치와 전용 각성 패시브가 개방됩니다!',
        isFinal: true
      }
    ]
  };

  function getActiveTutorialSteps() {
    return TUTORIAL_TRACKS[tutTrackKey] || TUTORIAL_TRACKS.main;
  }

  window.onBlockedTutorialTap = function(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    SFX.invalid();
    toast('💡 노란색으로 빛나는 버튼만 터치할 수 있어요!');
  };

  function updateTutorialClickShield(layerRect, holeRect) {
    const bTop = document.getElementById('tutBlockTop');
    const bBot = document.getElementById('tutBlockBottom');
    const bLeft = document.getElementById('tutBlockLeft');
    const bRight = document.getElementById('tutBlockRight');
    if (!bTop || !bBot || !bLeft || !bRight) return;

    const W = layerRect.width;
    const H = layerRect.height;

    if (!holeRect) {
      bTop.style.cssText = `display:block; left:0; top:0; width:${W}px; height:${H}px;`;
      bBot.style.cssText = 'display:none;';
      bLeft.style.cssText = 'display:none;';
      bRight.style.cssText = 'display:none;';
      return;
    }

    const x1 = Math.max(0, holeRect.left);
    const y1 = Math.max(0, holeRect.top);
    const x2 = Math.min(W, holeRect.right);
    const y2 = Math.min(H, holeRect.bottom);

    bTop.style.cssText = `display:block; left:0; top:0; width:${W}px; height:${y1}px;`;
    bBot.style.cssText = `display:block; left:0; top:${y2}px; width:${W}px; height:${Math.max(0, H - y2)}px;`;
    bLeft.style.cssText = `display:block; left:0; top:${y1}px; width:${x1}px; height:${Math.max(0, y2 - y1)}px;`;
    bRight.style.cssText = `display:block; left:${x2}px; top:${y1}px; width:${Math.max(0, W - x2)}px; height:${Math.max(0, y2 - y1)}px;`;
  }

  function positionTutorialSpotlight(step) {
    const ringEl = document.getElementById('tutSpotlightRing');
    const cardEl = document.getElementById('tutOperatorCard');
    const layerEl = document.getElementById('tutorialGuideLayer');
    if (!ringEl || !cardEl || !layerEl) return;

    cardEl.className = `tut-operator-card ${step.cardPos || 'pos-bottom'}`;
    let targetEl = step.targetSelector ? document.querySelector(step.targetSelector) : null;
    if (!targetEl && step.targetId) {
      targetEl = document.getElementById(step.targetId);
    }

    const layerRect = layerEl.getBoundingClientRect();
    if (targetEl) {
      const scrollParent = targetEl.closest('.scroll-area');
      if (scrollParent) {
        const spRect = scrollParent.getBoundingClientRect();
        const elRect = targetEl.getBoundingClientRect();
        if (elRect.top < spRect.top + 12 || elRect.bottom > spRect.bottom - 12) {
          scrollParent.scrollTop += (elRect.top - spRect.top) - (spRect.height * 0.35);
        }
      }
      const rect = targetEl.getBoundingClientRect();
      const inBounds = rect.width > 0 && rect.height > 0 && rect.bottom > layerRect.top && rect.top < layerRect.bottom;
      if (inBounds) {
        const relLeft = Math.max(2, rect.left - layerRect.left - 4);
        const relTop = Math.max(2, rect.top - layerRect.top - 4);
        const relRight = Math.min(layerRect.width - 2, rect.right - layerRect.left + 4);
        const relBottom = Math.min(layerRect.height - 2, rect.bottom - layerRect.top + 4);
        const hole = {
          left: relLeft,
          top: relTop,
          right: relRight,
          bottom: relBottom
        };
        ringEl.style.left = `${hole.left}px`;
        ringEl.style.top = `${hole.top}px`;
        ringEl.style.width = `${Math.max(12, hole.right - hole.left)}px`;
        ringEl.style.height = `${Math.max(12, hole.bottom - hole.top)}px`;
        ringEl.classList.remove('hidden');
        updateTutorialClickShield(layerRect, step.isInfoStep ? null : hole);
        return;
      }
    }
    ringEl.classList.add('hidden');
    updateTutorialClickShield(layerRect, null);
  }

  window.addEventListener('resize', () => {
    const steps = getActiveTutorialSteps();
    if (tutActive && tutStepIdx < steps.length) {
      positionTutorialSpotlight(steps[tutStepIdx]);
    }
  });

  function ensureStepScreenVisible(step) {
    if (!step || !step.screen) return;
    const screenEl = document.getElementById(step.screen);
    if (screenEl && screenEl.classList.contains('hidden')) {
      if (step.screen === 'battleScreen') return;
      openSubScreen(step.screen);
    }
  }

  function renderTutorialStep() {
    const layer = document.getElementById('tutorialGuideLayer');
    const appEl = document.getElementById('app');
    if (!layer) return;
    const steps = getActiveTutorialSteps();
    if (!tutActive || tutStepIdx >= steps.length) {
      tutActive = false;
      layer.classList.add('hidden');
      if (appEl) appEl.classList.remove('is-tutorial-running');
      return;
    }
    if (appEl) appEl.classList.add('is-tutorial-running');

    const step = steps[tutStepIdx];
    ensureStepScreenVisible(step);

    const gAnim = document.getElementById('gachaAnimOverlay');
    const gStage = document.getElementById('gachaStageModal');
    const mbModal = document.getElementById('mailboxModal');
    const storyOv = document.getElementById('storySceneOverlay');
    if ((gAnim && !gAnim.classList.contains('hidden')) ||
        (gStage && !gStage.classList.contains('hidden')) ||
        (mbModal && !mbModal.classList.contains('hidden')) ||
        (storyOv && !storyOv.classList.contains('hidden'))) {
      layer.classList.add('hidden');
      return;
    }

    layer.classList.remove('hidden');
    document.getElementById('tutStepBadge').textContent = step.badge;
    document.getElementById('tutMessageTxt').textContent = step.msg;

    // IMPORTANT: For action steps, NO button is rendered in the operator card so there is ONLY ONE clickable target on screen!
    const actRow = document.getElementById('tutActionRow');
    if (actRow) {
      if (step.claimMainRewardStep) {
        actRow.innerHTML = `<button type="button" class="s-btn x5" style="padding:7px 16px; font-size:0.76rem; min-height:36px;" onclick="claimMainTutorialRewardAndNext()">${step.nextBtnLabel || '완료 보상 받기 🎁'}</button>`;
      } else if (step.isFinal) {
        const doneLabel = tutTrackKey === 'battle' ? '퍼즐 전투 시작! ⚔️' : '확인 완료! ✔';
        actRow.innerHTML = `<button type="button" class="s-btn x5" style="padding:7px 15px; font-size:0.75rem; min-height:34px;" onclick="completeInteractiveTutorial(false)">${doneLabel}</button>`;
      } else if (step.isInfoStep) {
        actRow.innerHTML = `<button type="button" class="c-btn deck" style="padding:5px 13px; font-size:0.72rem;" onclick="advanceTutorialStep()">${step.nextBtnLabel || '다음 ▶'}</button>`;
      } else {
        const arrowHint = step.cardPos === 'pos-top' ? '👇 아래 반짝이는 버튼을 터치하세요' : '👆 위 반짝이는 버튼을 터치하세요';
        actRow.innerHTML = `<span style="font-size:0.66rem; font-weight:900; color:#fde047;">${arrowHint}</span>`;
      }
    }

    requestAnimationFrame(() => {
      positionTutorialSpotlight(step);
      setTimeout(() => {
        if (tutActive && getActiveTutorialSteps()[tutStepIdx] === step) {
          positionTutorialSpotlight(step);
        }
      }, 140);
    });
  }

  window.advanceTutorialStep = function() {
    const steps = getActiveTutorialSteps();
    tutStepIdx++;
    if (tutStepIdx >= steps.length) {
      completeInteractiveTutorial(false);
      return;
    }
    if (tutTrackKey === 'main') {
      save.mainTutSavedStep = Math.max(save.mainTutSavedStep || 0, tutStepIdx);
      persist(false);
    }
    const nextStep = steps[tutStepIdx];
    if (nextStep && nextStep.screen && nextStep.screen !== 'battleScreen') {
      const targetScreenEl = document.getElementById(nextStep.screen);
      if (targetScreenEl && targetScreenEl.classList.contains('hidden')) {
        openSubScreen(nextStep.screen);
      }
    }
    renderTutorialStep();
  };

  // Alias for closeGachaStageModal compatibility
  window.advanceTutorialStepManual = window.advanceTutorialStep;

  window.claimMainTutorialRewardAndNext = function() {
    SFX.victory();
    if (!save.tutorialRewardClaimed) {
      save.tutorialRewardClaimed = true;
      save.gems = (save.gems || 0) + 100;
      save.gold = (save.gold || 0) + 2000;
      persist();
      renderCampaignScreen();
      toast('🎉 튜토리얼 완료 보상! 차원석 +100개 & 2,000G 지급!');
    }
    advanceTutorialStep();
  };

  window.completeInteractiveTutorial = function(autoLaunchStage1 = false) {
    SFX.victory();
    tutActive = false;
    const appEl = document.getElementById('app');
    if (appEl) appEl.classList.remove('is-tutorial-running');
    const layer = document.getElementById('tutorialGuideLayer');
    if (layer) layer.classList.add('hidden');

    if (tutTrackKey === 'main') {
      if (!save.tutorialRewardClaimed) {
        save.tutorialRewardClaimed = true;
        save.gems = (save.gems || 0) + 100;
        save.gold = (save.gold || 0) + 2000;
        toast('🎉 튜토리얼 완료 보상! 차원석 +100개 & 2,000G 지급!');
      }
      save.tutorialDone = true;
      save.tutGuidesDone.main = true;
      persist();
      const campEl = document.getElementById('campaignScreen');
      if (campEl && !campEl.classList.contains('hidden')) {
        renderCampaignScreen();
      } else {
        renderHomeLobby();
      }
      if (autoLaunchStage1 && !inBattle) {
        setTimeout(() => {
          if (!inBattle) startSingleStage(1);
        }, 320);
      }
    } else {
      save.tutGuidesDone[tutTrackKey] = true;
      persist(false);
    }
  };

  window.skipInteractiveTutorial = function() {
    SFX.click();
    tutActive = false;
    const appEl = document.getElementById('app');
    if (appEl) appEl.classList.remove('is-tutorial-running');
    const layer = document.getElementById('tutorialGuideLayer');
    if (layer) layer.classList.add('hidden');
    if (tutTrackKey === 'main') {
      save.tutorialDone = true;
    }
    save.tutGuidesDone[tutTrackKey] = true;
    persist(false);
  };

  window.startGuidedTrack = function(trackKey = 'main', forceReplay = false) {
    if (!TUTORIAL_TRACKS[trackKey]) trackKey = 'main';
    if (!forceReplay) {
      if (trackKey === 'main' && save.tutorialDone) return;
      if (save.tutGuidesDone && save.tutGuidesDone[trackKey]) return;
    }
    tutTrackKey = trackKey;
    tutActive = true;
    tutStepIdx = 0;

    if (trackKey === 'main' && !forceReplay) {
      let resumeIdx = save.mainTutSavedStep || 0;
      if (resumeIdx < 1 && getUnclaimedMailCount() === 0) resumeIdx = 1;
      if (resumeIdx < 3 && (save.tutGachaCompleted || (save.gachaHistory && save.gachaHistory.length > 0) || Object.keys(save.owned || {}).length > 5)) {
        resumeIdx = 3;
      }
      const maxIdx = TUTORIAL_TRACKS.main.length - 1;
      tutStepIdx = Math.max(0, Math.min(maxIdx, resumeIdx));
      if ((save.mainTutSavedStep || 0) !== tutStepIdx) {
        save.mainTutSavedStep = tutStepIdx;
        persist(false);
      }
    }

    const firstStep = TUTORIAL_TRACKS[trackKey][tutStepIdx];
    if (firstStep && firstStep.screen && firstStep.screen !== 'battleScreen') {
      const targetScreenEl = document.getElementById(firstStep.screen);
      if (targetScreenEl && targetScreenEl.classList.contains('hidden')) {
        openSubScreen(firstStep.screen);
      }
    }
    renderTutorialStep();
  };

  window.startInteractiveTutorial = function(forceReplay = false) {
    startGuidedTrack('main', forceReplay);
  };

  window.maybeStartBattleTutorial = function() {
    if (tutActive) return;
    if (isMulti) return;
    if (save.tutGuidesDone && save.tutGuidesDone.battle) return;
    if ((save.maxClearedStage || 0) > 0) return;
    if (activeBattleContext && activeBattleContext.mode === 'stage' && activeBattleContext.stageNo === 1) {
      setTimeout(() => {
        if (inBattle && !tutActive) {
          startGuidedTrack('battle', false);
        }
      }, 280);
    }
  };

  function onTutorialScreenChanged(screenId) {
    if (!tutActive) return;
    const steps = getActiveTutorialSteps();
    const step = steps[tutStepIdx];
    if (step && step.waitScreen === screenId) {
      tutStepIdx++;
      if (tutTrackKey === 'main') {
        save.mainTutSavedStep = Math.max(save.mainTutSavedStep || 0, tutStepIdx);
        persist(false);
      }
      setTimeout(() => {
        if (tutActive) {
          renderTutorialStep();
        }
      }, 240);
    }
  }

  function onTutorialPartyModeToggled() {
    if (!tutActive) return;
    const steps = getActiveTutorialSteps();
    const step = steps[tutStepIdx];
    if (step && step.waitAction === 'partyMode') {
      setTimeout(() => {
        if (tutActive) {
          advanceTutorialStep();
        }
      }, 360);
    }
  }

  function onEnterLobbyStoryAndTutorial() {
    try {
      if (typeof syncFeatureLockBadges === 'function') syncFeatureLockBadges();
    } catch (_) {}
    if (!save.storySeen || typeof save.storySeen !== 'object') save.storySeen = {};
    if (!save.storySeen.prologue) {
      try {
        playStoryById('prologue', false, () => {
          if (!save.tutorialDone && typeof startInteractiveTutorial === 'function') {
            startInteractiveTutorial(false);
          }
        });
      } catch (_) {
        save.storySeen.prologue = true;
        try { persist(false); } catch (_) {}
      }
    } else if (!save.tutorialDone && (save.maxClearedStage || 0) === 0) {
      try {
        if (typeof startInteractiveTutorial === 'function') startInteractiveTutorial(false);
      } catch (_) {}
    }
  }

  try { syncStaminaRegen(); } catch (_) {}
  try { persist(false); } catch (_) {}
  try { renderHomeLobby(); } catch (_) {}
  runTitleResourcePatcher();
})();
