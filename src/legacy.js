import * as THREE from 'three';

/* ========================================================================
       1. MEMORY METADATA & PHOTO PLACEHOLDERS
       ======================================================================== */
    const MEMORIES = [
      {
        id: 0,
        sources: ["/photos/birthday/memory-01.jpg"],
        caption: "Birthday Memory 01",
        theme: ["#3b0a24", "#180515", "#fbbf24"]
      },
      {
        id: 1,
        sources: ["/photos/birthday/memory-02.jpg"],
        caption: "Birthday Memory 02",
        theme: ["#500724", "#160412", "#fb7185"]
      },
      {
        id: 2,
        sources: ["/photos/birthday/memory-03.jpg"],
        caption: "Birthday Memory 03",
        theme: ["#4c1d24", "#1a0616", "#fde68a"]
      },
      {
        id: 3,
        sources: ["/photos/birthday/memory-04.jpg"],
        caption: "Birthday Memory 04",
        theme: ["#2e1026", "#0e0412", "#fcd34d"]
      }
    ];

    const ANNIVERSARY_MEMORIES = [
      {
        id: 0,
        sources: ["/photos/anniversary/IMG_20261226_193035_448.jpg"],
        caption: "Anniversary Memory 01",
        theme: ["#14284c", "#080f22", "#7dd3fc"]
      },
      {
        id: 1,
        sources: ["/photos/anniversary/IMG_20261226_193047_723.JPG"],
        caption: "Anniversary Memory 02",
        theme: ["#253050", "#0c1326", "#f5d380"]
      }
    ];

    function createMemoryPlaceholderDataURL(mem) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 680;
      const ctx = c.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 512, 680);
      grad.addColorStop(0, mem.theme[0]);
      grad.addColorStop(0.58, mem.theme[1]);
      grad.addColorStop(1, '#07030a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 680);

      const glow = ctx.createRadialGradient(256, 310, 12, 256, 310, 250);
      glow.addColorStop(0, `${mem.theme[2]}28`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 512, 680);

      ctx.strokeStyle = 'rgba(253, 230, 138, 0.62)';
      ctx.lineWidth = 2;
      ctx.strokeRect(34, 34, 444, 612);
      ctx.strokeStyle = 'rgba(255, 241, 242, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(48, 48, 416, 584);

      ctx.strokeStyle = 'rgba(253, 230, 138, 0.72)';
      ctx.lineWidth = 3;
      ctx.strokeRect(196, 244, 120, 92);
      ctx.beginPath();
      ctx.moveTo(211, 320);
      ctx.lineTo(245, 286);
      ctx.lineTo(266, 306);
      ctx.lineTo(286, 285);
      ctx.lineTo(301, 320);
      ctx.stroke();

      ctx.fillStyle = '#fde68a';
      ctx.font = '600 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('YOUR PHOTO HERE', 256, 390);
      ctx.fillStyle = 'rgba(255, 241, 242, 0.62)';
      ctx.font = '500 17px sans-serif';
      ctx.fillText(`Replace with ${mem.sources[0].split('/').pop()}`, 256, 422);
      ctx.fillStyle = '#fde68a';
      ctx.font = 'italic 600 26px Georgia, serif';
      ctx.fillText(mem.caption, 256, 565);

      return c.toDataURL('image/png');
    }

    /* ========================================================================
       2. BACKGROUND STARFIELD & CONFETTI FX CANVASES
       ======================================================================== */
    const starCanvas = document.getElementById('starlight-canvas');
    const starCtx = starCanvas.getContext('2d');
    const fxCanvas = document.getElementById('fx-canvas');
    const fxCtx = fxCanvas.getContext('2d');
    let stars = [];
    let particles = [];
    let fxAnimId = null;

    function initStars() {
      starCanvas.width = window.innerWidth;
      starCanvas.height = window.innerHeight;
      const count = Math.min(95, Math.floor((starCanvas.width * starCanvas.height) / 10500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        r: Math.random() * 1.5 + 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() > 0.68
      }));
    }

    function animateStars(time) {
      starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      for (const s of stars) {
        const twinkle = 0.4 + 0.6 * Math.sin(time * s.speed * 0.08 + s.phase);
        starCtx.beginPath();
        starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        starCtx.fillStyle = s.gold
          ? `rgba(253, 230, 138, ${s.alpha * twinkle})`
          : `rgba(255, 241, 242, ${s.alpha * twinkle})`;
        starCtx.fill();
      }
      requestAnimationFrame(animateStars);
    }

    function resizeOverlays() {
      initStars();
      fxCanvas.width = window.innerWidth;
      fxCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeOverlays);
    resizeOverlays();

    function launchConfetti(count = 145, originYRatio = 0.45) {
      const colors = ['#f43f5e', '#fbbf24', '#fda4af', '#fde68a', '#ffffff', '#fb7185'];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: window.innerWidth / 2 + (Math.random() - 0.5) * 140,
          y: window.innerHeight * originYRatio,
          vx: (Math.random() - 0.5) * 13,
          vy: (Math.random() - 0.85) * 14,
          size: Math.random() * 7 + 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 12,
          gravity: 0.26,
          opacity: 1
        });
      }
      if (!fxAnimId) updateConfetti();
    }

    function updateConfetti() {
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      particles = particles.filter(p => p.opacity > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.vRot;
        p.opacity -= 0.0085;

        fxCtx.save();
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate((p.rotation * Math.PI) / 180);
        fxCtx.globalAlpha = Math.max(0, p.opacity);
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        fxCtx.restore();
      }
      if (particles.length > 0) {
        fxAnimId = requestAnimationFrame(updateConfetti);
      } else {
        fxAnimId = null;
        fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      }
    }

    function spawnHearts(count = 14) {
      const icons = ['❤️', '💖', '✨', '💛', '🎂'];
      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'floating-heart';
        el.textContent = icons[Math.floor(Math.random() * icons.length)];
        el.style.left = (Math.random() * 90 + 5) + 'vw';
        el.style.fontSize = (Math.random() * 1 + 1.05) + 'rem';
        const duration = Math.random() * 2.2 + 2.8;
        el.style.animationDuration = duration + 's';
        el.style.animationDelay = (Math.random() * 0.5) + 's';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), (duration + 0.7) * 1000);
      }
    }

    /* ========================================================================
       3. AUTOMATIC CELESTA / MUSIC BOX (2 MELODIES, STARTS AFTER UNLOCK)
       ======================================================================== */
    const musicToggle = document.getElementById('music-toggle');
    let audioCtx = null;
    let delayNode = null;
    let masterGain = null;
    let userMuted = false;
    let videoDuckingMusic = false;
    let musicLoopActive = false;
    let musicTimer = null;
    let noteStep = 0;
    let activeMode = 'birthday'; // 'birthday' (Tahsas 19) | 'anniversary' (Tahsas 21)

    // Gentle waltz-timed "Happy Birthday" melody (Hz, duration in beats, soft bass Hz)
    const HBD_WALTZ = [
      [392.00, 0.75, 196.00], [392.00, 0.25, 0], [440.00, 1, 246.94], [392.00, 1, 293.66], [523.25, 1, 261.63], [493.88, 2, 196.00],
      [392.00, 0.75, 196.00], [392.00, 0.25, 0], [440.00, 1, 246.94], [392.00, 1, 293.66], [587.33, 1, 293.66], [523.25, 2, 261.63],
      [392.00, 0.75, 261.63], [392.00, 0.25, 0], [783.99, 1, 329.63], [659.25, 1, 261.63], [523.25, 1, 220.00], [493.88, 1, 196.00], [440.00, 1.5, 174.61],
      [698.46, 0.75, 174.61], [698.46, 0.25, 0], [659.25, 1, 261.63], [523.25, 1, 196.00], [587.33, 1, 246.94], [523.25, 2.8, 261.63]
    ];

    // Romantic Harp / Eternity Canon melody for Tahsas 21 Anniversary
    const ANNIVERSARY_HARP = [
      [523.25, 1.2, 261.63], [659.25, 0.8, 0], [783.99, 1.2, 196.00], [659.25, 0.8, 0],
      [587.33, 1.2, 220.00], [659.25, 0.8, 0], [523.25, 1.8, 174.61],
      [440.00, 1.0, 174.61], [523.25, 1.0, 0], [659.25, 1.2, 261.63], [587.33, 0.8, 196.00],
      [523.25, 1.2, 220.00], [493.88, 0.8, 0], [440.00, 1.2, 174.61], [392.00, 1.8, 196.00],
      [523.25, 1.0, 261.63], [587.33, 1.0, 0], [659.25, 1.2, 220.00], [783.99, 1.0, 174.61],
      [880.00, 1.2, 174.61], [783.99, 0.8, 0], [659.25, 1.2, 196.00], [523.25, 2.4, 261.63]
    ];

    function initAudioGraph() {
      if (audioCtx) return;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.62, audioCtx.currentTime);

      delayNode = audioCtx.createDelay();
      delayNode.delayTime.setValueAtTime(0.34, audioCtx.currentTime);
      const feedbackGain = audioCtx.createGain();
      feedbackGain.gain.setValueAtTime(0.28, audioCtx.currentTime);

      const delayFilter = audioCtx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.setValueAtTime(1750, audioCtx.currentTime);

      delayNode.connect(delayFilter);
      delayFilter.connect(feedbackGain);
      feedbackGain.connect(delayNode);
      delayFilter.connect(masterGain);
      masterGain.connect(audioCtx.destination);
    }

    function playCelestaNote(freq, durationSec, bassFreq) {
      if (!audioCtx || userMuted || audioCtx.state !== 'running') return;
      const now = audioCtx.currentTime;

      const osc = audioCtx.createOscillator();
      const overtone = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      const overtoneGain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);
      overtoneGain.gain.setValueAtTime(0.055, now);

      noteGain.gain.setValueAtTime(0.0008, now);
      noteGain.gain.exponentialRampToValueAtTime(0.13, now + 0.025);
      noteGain.gain.exponentialRampToValueAtTime(0.0006, now + durationSec + 0.95);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);

      noteGain.connect(masterGain);
      noteGain.connect(delayNode);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + durationSec + 1.0);
      overtone.stop(now + durationSec + 1.0);

      // Soft warm waltz accompaniment tone
      if (bassFreq) {
        const bassOsc = audioCtx.createOscillator();
        const bassGain = audioCtx.createGain();
        bassOsc.type = 'sine';
        bassOsc.frequency.setValueAtTime(bassFreq, now);
        bassGain.gain.setValueAtTime(0.0005, now);
        bassGain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
        bassGain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec + 0.6);
        bassOsc.connect(bassGain);
        bassGain.connect(masterGain);
        bassOsc.start(now);
        bassOsc.stop(now + durationSec + 0.65);
      }
    }

    function scheduleNextNote() {
      if (!isUnlocked || userMuted || videoDuckingMusic || !musicLoopActive) return;
      const melody = activeMode === 'anniversary' ? ANNIVERSARY_HARP : HBD_WALTZ;
      const [freq, beats, bassFreq] = melody[noteStep % melody.length];
      const beatMs = activeMode === 'anniversary' ? 540 : 490;
      playCelestaNote(freq, (beats * beatMs) / 1000, bassFreq);
      noteStep++;
      musicTimer = setTimeout(scheduleNextNote, beats * beatMs);
    }

    function ensureMusicPlaying() {
      if (!isUnlocked || userMuted || videoDuckingMusic) return;
      try {
        initAudioGraph();
        if (!audioCtx) return;
        const startLoop = () => {
          if (!isUnlocked || userMuted || videoDuckingMusic || musicLoopActive) return;
          musicLoopActive = true;
          scheduleNextNote();
        };
        if (audioCtx.state === 'suspended') {
          audioCtx.resume().then(startLoop).catch((err) => {
            console.warn('Unable to resume keepsake music:', err);
          });
        } else {
          startLoop();
        }
      } catch (err) {
        console.warn('Web Audio unavailable:', err);
      }
    }

    function updateMusicToggle() {
      const action = userMuted ? 'Play' : 'Mute';
      const mode = activeMode === 'anniversary' ? 'anniversary' : 'birthday';
      musicToggle.classList.toggle('muted', userMuted);
      musicToggle.textContent = userMuted ? '🔇 Play Music' : '🔊 Mute Music';
      musicToggle.setAttribute('aria-label', `${action} ${mode} music`);
    }

    function pauseMusic() {
      musicLoopActive = false;
      clearTimeout(musicTimer);
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.suspend().catch((err) => {
          console.warn('Unable to pause keepsake music:', err);
        });
      }
    }

    function switchMelodyForMode(mode) {
      activeMode = mode;
      noteStep = 0;
      clearTimeout(musicTimer);
      musicLoopActive = false;
      musicToggle.hidden = false;
      updateMusicToggle();
      ensureMusicPlaying();
    }

    musicToggle.addEventListener('click', () => {
      userMuted = !userMuted;
      if (userMuted) {
        pauseMusic();
      } else {
        ensureMusicPlaying();
      }
      updateMusicToggle();
    });

    /* ========================================================================
       4. MIDNIGHT LOCK SCREEN LOGIC (TAHSAS 19 = BIRTHDAY, TAHSAS 21 = ANNIVERSARY)
       ======================================================================== */
    const lockScreen = document.getElementById('lock-screen');
    const lockCard = document.getElementById('lock-card');
    const lockReturnBtn = document.getElementById('lock-return-btn');
    const dateInput = document.getElementById('date-input');
    const unlockBtn = document.getElementById('unlock-btn');
    const errorMsg = document.getElementById('error-msg');
    const mainContent = document.getElementById('main-content');
    const anniversaryContent = document.getElementById('anniversary-content');
    let isUnlocked = false;

    function detectSpecialDate(raw) {
      const normalized = (raw || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const birthdayKeys = new Set([
        '19', '19th', 'tahsas 19', '19 tahsas', 'ታኅሣሥ 19', 'ታህሳስ 19', '19 ታኅሣሥ', '19 ታህሳስ',
        'dec 19', 'dec. 19', 'december 19', '19 dec', '19 december', '12/19', '19/12', '12-19', '19-12'
      ]);
      const anniversaryKeys = new Set([
        '21', '21st', 'tahsas 21', '21 tahsas', 'ታኅሣሥ 21', 'ታህሳስ 21', '21 ታኅሣሥ', '21 ታህሳስ',
        'dec 21', 'dec. 21', 'december 21', '21 dec', '21 december', '12/21', '21/12', '12-21', '21-12'
      ]);
      if (birthdayKeys.has(normalized)) return 'birthday';
      if (anniversaryKeys.has(normalized)) return 'anniversary';
      return null;
    }

    function checkUnlock() {
      const targetMode = detectSpecialDate(dateInput.value);
      if (targetMode === 'birthday') {
        isUnlocked = true;
        switchMelodyForMode('birthday');
        errorMsg.classList.remove('visible');
        document.body.classList.remove('anniversary-mode');
        stopAnniversaryVideoIfPlaying();

        anniversaryContent.classList.remove('visible', 'active');
        lockScreen.classList.add('unlocked');
        lockReturnBtn.classList.add('visible');
        mainContent.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'instant' });

        requestAnimationFrame(() => {
          mainContent.classList.add('visible');
          resizeThreeStage();
          setupScrollObservers();
        });
        launchConfetti(155, 0.45);
        spawnHearts(18);
      } else if (targetMode === 'anniversary') {
        isUnlocked = true;
        errorMsg.classList.remove('visible');
        document.body.classList.add('anniversary-mode');

        mainContent.classList.remove('visible', 'active');
        lockScreen.classList.add('unlocked');
        lockReturnBtn.classList.add('visible');
        anniversaryContent.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'instant' });

        switchMelodyForMode('anniversary');
        requestAnimationFrame(() => {
          anniversaryContent.classList.add('visible');
          initAnniversaryExperience();
        });
        launchAnniversaryConfetti(150);
        spawnAnniversarySparkles(18);
      } else {
        errorMsg.classList.add('visible');
        lockCard.classList.remove('shake');
        void lockCard.offsetWidth;
        lockCard.classList.add('shake');
        dateInput.focus();
      }
    }

    lockReturnBtn.addEventListener('click', () => {
      isUnlocked = false;
      stopAnniversaryVideoIfPlaying();
      pauseMusic();
      musicToggle.hidden = true;
      lockReturnBtn.classList.remove('visible');
      mainContent.classList.remove('visible', 'active');
      anniversaryContent.classList.remove('visible', 'active');
      document.body.classList.remove('anniversary-mode');
      lockScreen.classList.remove('unlocked');
      dateInput.value = '';
      errorMsg.classList.remove('visible');
      setTimeout(() => dateInput.focus(), 250);
    });

    unlockBtn.addEventListener('click', checkUnlock);
    dateInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkUnlock();
    });

    /* ========================================================================
       5. SCROLL-TRIGGERED MAP JOURNEY (CIRO ASEBE -> HAWASSA)
       ======================================================================== */
    const mapSection = document.getElementById('map-section');
    const routeTrail = document.getElementById('route-trail');
    const mapStardust = document.getElementById('map-stardust');
    const travelingHeart = document.getElementById('traveling-heart');
    const distanceReadout = document.getElementById('distance-readout');
    const hudDistanceBox = document.getElementById('hud-distance-box');
    const arrivalRing1 = document.getElementById('arrival-ring-1');
    const arrivalRing2 = document.getElementById('arrival-ring-2');
    const arrivalBadge = document.getElementById('arrival-badge');
    const mapArrivalCaption = document.getElementById('map-arrival-caption');

    let mapAnimId = null;
    let mapHasAutoPlayed = false;

    function spawnMapSparkle(x, y) {
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('cx', (x + (Math.random() - 0.5) * 10).toFixed(1));
      dot.setAttribute('cy', (y + (Math.random() - 0.5) * 10).toFixed(1));
      dot.setAttribute('r', (Math.random() * 1.8 + 0.8).toFixed(1));
      dot.setAttribute('fill', Math.random() > 0.45 ? '#fde68a' : '#fb7185');
      dot.setAttribute('opacity', '0.9');
      mapStardust.appendChild(dot);

      let op = 0.9;
      function fade() {
        op -= 0.025;
        if (op <= 0) {
          dot.remove();
        } else {
          dot.setAttribute('opacity', op.toFixed(2));
          requestAnimationFrame(fade);
        }
      }
      requestAnimationFrame(fade);
    }

    function startMapJourney() {
      if (mapAnimId) cancelAnimationFrame(mapAnimId);
      mapStardust.innerHTML = '';

      const totalLength = routeTrail.getTotalLength();
      routeTrail.style.strokeDasharray = totalLength;
      routeTrail.style.strokeDashoffset = totalLength;

      if (hudDistanceBox) hudDistanceBox.classList.remove('arrived');
      arrivalBadge.classList.remove('show');
      arrivalRing1.classList.remove('burst');
      arrivalRing2.classList.remove('burst');
      mapArrivalCaption.classList.remove('visible');
      if (distanceReadout) distanceReadout.textContent = 'Ciro Asebe → Hawassa';

      const travelDuration = 3600;
      const arrivalPause = 900;
      const cycleDuration = travelDuration + arrivalPause;
      const startTime = performance.now();
      let lastSparkleTime = 0;
      let currentCycle = 0;
      let arrivalShown = false;

      function step(now) {
        const elapsed = now - startTime;
        const cycle = Math.floor(elapsed / cycleDuration);
        const cycleTime = elapsed % cycleDuration;
        const rawT = Math.min(1, cycleTime / travelDuration);
        const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

        if (cycle !== currentCycle) {
          currentCycle = cycle;
          arrivalShown = false;
          if (hudDistanceBox) hudDistanceBox.classList.remove('arrived');
          arrivalBadge.classList.remove('show');
          arrivalRing1.classList.remove('burst');
          arrivalRing2.classList.remove('burst');
          mapArrivalCaption.classList.remove('visible');
          travelingHeart.style.opacity = '0';
          requestAnimationFrame(() => {
            travelingHeart.style.opacity = '1';
          });
        }

        const currentLen = t * totalLength;
        routeTrail.style.strokeDashoffset = totalLength - currentLen;

        const pt = routeTrail.getPointAtLength(currentLen);
        travelingHeart.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

        if (now - lastSparkleTime > 75 && cycleTime < travelDuration) {
          spawnMapSparkle(pt.x, pt.y);
          lastSparkleTime = now;
        }

        if (cycleTime >= travelDuration && !arrivalShown) {
          if (hudDistanceBox) hudDistanceBox.classList.add('arrived');
          arrivalBadge.classList.add('show');
          arrivalRing1.classList.add('burst');
          arrivalRing2.classList.add('burst');
          mapArrivalCaption.classList.add('visible');
          spawnHearts(3);
          arrivalShown = true;
        }

        mapAnimId = requestAnimationFrame(step);
      }

      mapAnimId = requestAnimationFrame(step);
    }

    /* ========================================================================
       5. BIRTHDAY GIFT REVEAL
       ======================================================================== */
    const openGiftBtn = document.getElementById('open-gift-btn');
    const giftCover = document.getElementById('gift-cover');
    const giftReveal = document.getElementById('gift-reveal');
    const giftRevealTitle = giftReveal.querySelector('.gift-reveal-title');

    openGiftBtn.addEventListener('click', () => {
      giftCover.classList.add('hidden');
      giftReveal.classList.add('open');
      giftReveal.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => {
        giftReveal.classList.add('revealed');
        giftRevealTitle.focus();
      });
      spawnHearts(10);
    });

    /* ========================================================================
       6. WAX-SEALED AMHARIC LETTER REVEAL
       ======================================================================== */
    const openLetterBtn = document.getElementById('open-letter-btn');
    const letterSealCover = document.getElementById('letter-seal-cover');
    const letterContent = document.getElementById('letter-content');

    openLetterBtn.addEventListener('click', () => {
      letterSealCover.classList.add('hidden');
      letterContent.classList.add('open');
      requestAnimationFrame(() => {
        letterContent.classList.add('revealed');
      });
      spawnHearts(10);
    });

    /* ========================================================================
       7. THREE.JS WEBGL LIFELIKE 3D HUMAN DANCING COUPLE + 4 ORBITING MEMORIES
       ======================================================================== */
    const memoriesSection = document.getElementById('memories-section');
    const stageWrap = document.getElementById('webgl-stage-wrap');
    const threeCanvas = document.getElementById('three-canvas');
    const webglFallback = document.getElementById('webgl-fallback');
    let renderer, scene, camera;
    let stageRoot, turntableGroup, coupleGroup, memoriesOrbitGroup;
    let himHeadGroup, herHeadGroup, hisHeadMat, herHeadMat;
    let spotlightCone, keySpotLight, stardustPoints, heartParticles = [];
    let memoryPlaques = [];
    let raycaster = null;
    let pointerNDC = null;
    let threeReady = false;
    let stageEntranceActive = false;
    let entranceStartTime = 0;
    let hisFaceMappedFromPhoto = false;
    let herFaceMappedFromPhoto = false;

    // Camera orbit interaction state (horizontal drag spins smoothly, vertical scrolls page)
    let cameraYaw = 0;
    let cameraVel = 0;
    let isStageDragging = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let lastPointerX = 0;
    let pointerMoveDist = 0;
    let dragAxisLocked = null;

    function applySRGB(tex) {
      if (THREE.SRGBColorSpace) {
        tex.colorSpace = THREE.SRGBColorSpace;
      }
      tex.needsUpdate = true;
    }

    /**
     * Builds a sculpted, anatomically realistic 3D human head mesh with custom
     * front-hemisphere UV projection so a 512x512 portrait texture maps cleanly
     * onto the face with zero polar pinching or distortion.
     */
    function createSculptedHumanHeadGeo(isFemale) {
      const geo = new THREE.SphereGeometry(0.115, 56, 44);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;

      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        const r = Math.hypot(x, y, z) || 1;
        const nx = x / r;
        const ny = y / r;
        const nz = z / r;

        // 1. Natural oval skull elongation
        x *= isFemale ? 0.86 : 0.90;
        y *= isFemale ? 1.14 : 1.18;
        z *= 0.96;

        // 2. Jawline tapering & chin sculpting
        if (ny < -0.1) {
          const jawT = Math.min(1, (-ny - 0.1) / 0.85);
          const taper = isFemale ? (1 - jawT * 0.34) : (1 - jawT * 0.24);
          x *= taper;
          if (nz > 0.2 && ny < -0.58) {
            const chin = Math.exp(-Math.pow(nx / 0.26, 2)) * Math.exp(-Math.pow((ny + 0.78) / 0.18, 2));
            z += chin * (isFemale ? 0.011 : 0.016);
          }
        }

        // 3. Facial features on front hemisphere (+Z)
        if (nz > 0.05) {
          const brow = Math.exp(-Math.pow((ny - 0.26) / 0.09, 2)) * Math.exp(-Math.pow(nx / 0.56, 2));
          z += brow * (isFemale ? 0.004 : 0.008);

          const eyeY = Math.exp(-Math.pow((ny - 0.10) / 0.10, 2));
          const leftEye = Math.exp(-Math.pow((nx + 0.30) / 0.14, 2));
          const rightEye = Math.exp(-Math.pow((nx - 0.30) / 0.14, 2));
          z -= eyeY * (leftEye + rightEye) * 0.008;

          const noseBridge = Math.exp(-Math.pow(nx / 0.11, 2)) * Math.exp(-Math.pow((ny - 0.01) / 0.20, 2));
          const noseTip = Math.exp(-Math.pow(nx / 0.13, 2)) * Math.exp(-Math.pow((ny + 0.12) / 0.09, 2));
          z += noseBridge * 0.014 + noseTip * 0.017;

          const cheekY = Math.exp(-Math.pow((ny + 0.06) / 0.16, 2));
          const cheekX = Math.exp(-Math.pow((Math.abs(nx) - 0.44) / 0.18, 2));
          z += cheekY * cheekX * (isFemale ? 0.008 : 0.006);

          const mouthX = Math.exp(-Math.pow(nx / 0.22, 2));
          const upperLip = Math.exp(-Math.pow((ny + 0.34) / 0.055, 2));
          const lowerLip = Math.exp(-Math.pow((ny + 0.43) / 0.06, 2));
          z += mouthX * (upperLip * 0.009 + lowerLip * 0.008);
        }

        pos.setXYZ(i, x, y, z);

        if (nz >= -0.08) {
          const u = 0.5 + (nx / 0.92) * 0.46;
          const v = 0.5 + (ny / 0.96) * 0.46;
          uv.setXY(i, Math.max(0.02, Math.min(0.98, u)), Math.max(0.02, Math.min(0.98, v)));
        } else {
          uv.setXY(i, 0.04, 0.04);
        }
      }

      geo.computeVertexNormals();
      return geo;
    }

    /**
     * Generates a shaded digital-portrait human face (512x512) matching their appearance
     * as a lifelike fallback before local image files are loaded.
     */
    function createRealisticFallbackFaceCanvas(isFemale) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');

      const baseSkin = isFemale ? '#9d6446' : '#965d3f';
      const shadowSkin = isFemale ? '#6e3f28' : '#683a24';
      const lightSkin = isFemale ? '#c48a68' : '#bd8260';

      ctx.fillStyle = baseSkin;
      ctx.fillRect(0, 0, 512, 512);

      const faceGrad = ctx.createRadialGradient(256, 232, 35, 256, 256, 240);
      faceGrad.addColorStop(0, lightSkin);
      faceGrad.addColorStop(0.58, baseSkin);
      faceGrad.addColorStop(1, shadowSkin);
      ctx.fillStyle = faceGrad;
      ctx.fillRect(0, 0, 512, 512);

      const drawSoftHighlight = (x, y, rx, ry, alpha) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(rx / 100, ry / 100);
        const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 100);
        g.addColorStop(0, `rgba(246, 206, 178, ${alpha})`);
        g.addColorStop(1, 'rgba(246, 206, 178, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, 100, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawSoftHighlight(256, 152, 74, 34, 0.24);
      drawSoftHighlight(182, 266, 44, 24, 0.22);
      drawSoftHighlight(330, 266, 44, 24, 0.22);
      drawSoftHighlight(256, 268, 15, 42, 0.26);

      if (isFemale) {
        const blush = (x) => {
          const g = ctx.createRadialGradient(x, 286, 4, x, 286, 42);
          g.addColorStop(0, 'rgba(196, 62, 82, 0.22)');
          g.addColorStop(1, 'rgba(196, 62, 82, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, 286, 42, 0, Math.PI * 2);
          ctx.fill();
        };
        blush(176);
        blush(336);
      }

      ctx.strokeStyle = '#1b110e';
      ctx.lineCap = 'round';
      ctx.lineWidth = isFemale ? 7 : 10;
      ctx.beginPath();
      ctx.moveTo(154, 198);
      ctx.quadraticCurveTo(192, isFemale ? 182 : 186, 228, 196);
      ctx.moveTo(358, 198);
      ctx.quadraticCurveTo(320, isFemale ? 182 : 186, 284, 196);
      ctx.stroke();

      const drawEye = (cx) => {
        ctx.save();
        ctx.strokeStyle = 'rgba(54, 26, 16, 0.55)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 32, 224);
        ctx.quadraticCurveTo(cx, 206, cx + 32, 224);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - 28, 232);
        ctx.quadraticCurveTo(cx, 214, cx + 28, 232);
        ctx.quadraticCurveTo(cx, 248, cx - 28, 232);
        ctx.closePath();
        ctx.fillStyle = '#f4ede8';
        ctx.fill();
        ctx.clip();

        const irisG = ctx.createRadialGradient(cx, 231, 3, cx, 231, 14);
        irisG.addColorStop(0, '#120a07');
        irisG.addColorStop(0.55, '#3b2116');
        irisG.addColorStop(1, '#1a0d09');
        ctx.fillStyle = irisG;
        ctx.beginPath();
        ctx.arc(cx, 231, 13.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.arc(cx - 4, 226, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + 4, 235, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#140c0a';
        ctx.lineWidth = isFemale ? 4.2 : 3.0;
        ctx.beginPath();
        ctx.moveTo(cx - 29, 232);
        ctx.quadraticCurveTo(cx, 213, cx + 29, 232);
        ctx.stroke();
      };
      drawEye(194);
      drawEye(318);

      ctx.strokeStyle = 'rgba(72, 38, 22, 0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(240, 294);
      ctx.quadraticCurveTo(256, 304, 272, 294);
      ctx.stroke();

      ctx.fillStyle = 'rgba(52, 26, 16, 0.65)';
      ctx.beginPath();
      ctx.ellipse(244, 294, 5.5, 3.2, 0.25, 0, Math.PI * 2);
      ctx.ellipse(268, 294, 5.5, 3.2, -0.25, 0, Math.PI * 2);
      ctx.fill();

      if (!isFemale) {
        ctx.fillStyle = 'rgba(28, 17, 14, 0.62)';
        ctx.beginPath();
        ctx.moveTo(214, 330);
        ctx.quadraticCurveTo(256, 316, 298, 330);
        ctx.quadraticCurveTo(256, 326, 214, 330);
        ctx.fill();

        const goateeGrad = ctx.createRadialGradient(256, 398, 6, 256, 398, 34);
        goateeGrad.addColorStop(0, 'rgba(28, 17, 14, 0.52)');
        goateeGrad.addColorStop(1, 'rgba(28, 17, 14, 0)');
        ctx.fillStyle = goateeGrad;
        ctx.beginPath();
        ctx.ellipse(256, 398, 34, 20, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(216, 344);
      ctx.quadraticCurveTo(240, 331, 256, 337);
      ctx.quadraticCurveTo(272, 331, 296, 344);
      ctx.quadraticCurveTo(256, 350, 216, 344);
      ctx.fillStyle = isFemale ? '#b91c3a' : '#6c3b2e';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(218, 345);
      ctx.quadraticCurveTo(256, 369, 294, 345);
      ctx.quadraticCurveTo(256, 351, 218, 345);
      ctx.fillStyle = isFemale ? '#dc264c' : '#854c3c';
      ctx.fill();

      ctx.fillStyle = isFemale ? 'rgba(255, 220, 228, 0.42)' : 'rgba(235, 190, 170, 0.22)';
      ctx.beginPath();
      ctx.ellipse(256, 354, 16, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      return c;
    }

    /**
     * Extracts a cropped real photographic face from an Image, samples its perimeter
     * skin tone, and blends it seamlessly onto a 512x512 head texture.
     */
    function createFaceTextureFromPhoto(img, cropNorm, isFemale) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');

      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const sx = Math.max(0, (cropNorm.cx - cropNorm.w / 2) * iw);
      const sy = Math.max(0, (cropNorm.cy - cropNorm.h / 2) * ih);
      const sw = Math.min(iw - sx, cropNorm.w * iw);
      const sh = Math.min(ih - sy, cropNorm.h * ih);

      const tmp = document.createElement('canvas');
      tmp.width = 128;
      tmp.height = 128;
      const tCtx = tmp.getContext('2d');
      tCtx.drawImage(img, sx, sy, sw, sh, 0, 0, 128, 128);

      let rSum = 0, gSum = 0, bSum = 0, count = 0;
      try {
        const samplePts = [
          [32, 64], [96, 64], [64, 30], [64, 98], [40, 82], [88, 82]
        ];
        samplePts.forEach(([px, py]) => {
          const d = tCtx.getImageData(px, py, 1, 1).data;
          rSum += d[0]; gSum += d[1]; bSum += d[2]; count++;
        });
      } catch (e) {
        count = 0;
      }

      const baseR = count ? Math.round(rSum / count) : (isFemale ? 157 : 148);
      const baseG = count ? Math.round(gSum / count) : (isFemale ? 100 : 92);
      const baseB = count ? Math.round(bSum / count) : (isFemale ? 70 : 64);

      const skinGrad = ctx.createRadialGradient(256, 256, 60, 256, 256, 260);
      skinGrad.addColorStop(0, `rgb(${baseR}, ${baseG}, ${baseB})`);
      skinGrad.addColorStop(1, `rgb(${Math.max(20, baseR - 36)}, ${Math.max(12, baseG - 28)}, ${Math.max(10, baseB - 22)})`);
      ctx.fillStyle = skinGrad;
      ctx.fillRect(0, 0, 512, 512);

      const faceLayer = document.createElement('canvas');
      faceLayer.width = 512;
      faceLayer.height = 512;
      const fCtx = faceLayer.getContext('2d');
      fCtx.drawImage(img, sx, sy, sw, sh, 108, 92, 296, 336);

      fCtx.globalCompositeOperation = 'destination-in';
      const mask = fCtx.createRadialGradient(256, 260, 74, 256, 260, 162);
      mask.addColorStop(0, 'rgba(255,255,255,1)');
      mask.addColorStop(0.68, 'rgba(255,255,255,0.92)');
      mask.addColorStop(1, 'rgba(255,255,255,0)');
      fCtx.fillStyle = mask;
      fCtx.fillRect(0, 0, 512, 512);

      ctx.drawImage(faceLayer, 0, 0);

      const tex = new THREE.CanvasTexture(c);
      applySRGB(tex);
      return tex;
    }

    function applyFaceToHead(img, isFemale, customCrop) {
      const crop = customCrop || { cx: 0.5, cy: 0.45, w: 0.68, h: 0.68 };
      const tex = createFaceTextureFromPhoto(img, crop, isFemale);
      if (isFemale && herHeadMat) {
        herHeadMat.map = tex;
        herHeadMat.needsUpdate = true;
        herFaceMappedFromPhoto = true;
      } else if (!isFemale && hisHeadMat) {
        hisHeadMat.map = tex;
        hisHeadMat.needsUpdate = true;
        hisFaceMappedFromPhoto = true;
      }
    }

    function initThreeStage() {
      if (!stageWrap || !threeCanvas) return;

      if (typeof THREE === 'undefined') {
        if (webglFallback) webglFallback.classList.add('visible');
        return;
      }

      raycaster = new THREE.Raycaster();
      pointerNDC = new THREE.Vector2();

      try {
        renderer = new THREE.WebGLRenderer({
          canvas: threeCanvas,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        if (THREE.SRGBColorSpace) {
          renderer.outputColorSpace = THREE.SRGBColorSpace;
        }
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
      } catch (err) {
        console.warn('WebGL init failed:', err);
        if (webglFallback) webglFallback.classList.add('visible');
        return;
      }

      scene = new THREE.Scene();

      const w = stageWrap.clientWidth || 360;
      const h = stageWrap.clientHeight || 510;
      camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 60);
      camera.position.set(0, 2.55, 7.2);
      camera.lookAt(0, 1.85, 0);

      const hemiLight = new THREE.HemisphereLight(0xfff1f2, 0x1a0616, 0.92);
      scene.add(hemiLight);

      keySpotLight = new THREE.SpotLight(0xfff3de, 2.35, 22, Math.PI / 4, 0.55, 1.1);
      keySpotLight.position.set(2.2, 7.8, 4.4);
      keySpotLight.castShadow = true;
      keySpotLight.shadow.mapSize.width = 1024;
      keySpotLight.shadow.mapSize.height = 1024;
      scene.add(keySpotLight);

      const faceFillLight = new THREE.PointLight(0xffe4e6, 1.15, 10);
      faceFillLight.position.set(-1.6, 2.2, 3.2);
      scene.add(faceFillLight);

      const roseRimLight = new THREE.PointLight(0xf43f5e, 1.85, 12);
      roseRimLight.position.set(-3.0, 2.5, -2.6);
      scene.add(roseRimLight);

      const goldUnderLight = new THREE.PointLight(0xfbbf24, 1.35, 9);
      goldUnderLight.position.set(0, 0.35, 1.6);
      scene.add(goldUnderLight);

      stageRoot = new THREE.Group();
      scene.add(stageRoot);

      const coneGeo = new THREE.ConeGeometry(2.5, 6.8, 36, 1, true);
      const coneMat = new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      spotlightCone = new THREE.Mesh(coneGeo, coneMat);
      spotlightCone.position.set(0, 3.3, 0);
      stageRoot.add(spotlightCone);

      buildTurntablePedestal();
      buildDancingCouple();
      buildOrbitingMemories();
      buildStardustAndHearts();

      // Pre-entrance state until scrolled into view
      coupleGroup.position.y = -1.8;
      coupleGroup.scale.set(0.01, 0.01, 0.01);
      memoriesOrbitGroup.position.y = 0.12;
      memoriesOrbitGroup.scale.set(0.01, 0.01, 0.01);

      threeReady = true;
      resizeThreeStage();
      animateThreeStage();
    }

    function buildTurntablePedestal() {
      turntableGroup = new THREE.Group();
      stageRoot.add(turntableGroup);

      const baseGeo = new THREE.CylinderGeometry(1.75, 1.98, 0.36, 48);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x120514,
        roughness: 0.22,
        metalness: 0.72
      });
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.y = -0.18;
      baseMesh.receiveShadow = true;
      turntableGroup.add(baseMesh);

      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        roughness: 0.25,
        metalness: 0.88,
        emissive: 0x78350f,
        emissiveIntensity: 0.28
      });
      const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.045, 16, 64), goldMat);
      rimTorus.rotation.x = Math.PI / 2;
      rimTorus.position.y = 0.01;
      turntableGroup.add(rimTorus);

      const lowerRim = new THREE.Mesh(new THREE.TorusGeometry(1.96, 0.035, 14, 64), goldMat);
      lowerRim.rotation.x = Math.PI / 2;
      lowerRim.position.y = -0.34;
      turntableGroup.add(lowerRim);

      const roseGlowMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.65 });
      const innerRing = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.11, 48), roseGlowMat);
      innerRing.rotation.x = -Math.PI / 2;
      innerRing.position.y = 0.012;
      turntableGroup.add(innerRing);

      const goldGlowMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.52 });
      const outerRing = new THREE.Mesh(new THREE.RingGeometry(1.42, 1.47, 48), goldGlowMat);
      outerRing.rotation.x = -Math.PI / 2;
      outerRing.position.y = 0.012;
      turntableGroup.add(outerRing);
    }

    function createHumanArm(upperLen, lowerLen, radiusTop, radiusMid, radiusWrist, sleeveMat, skinMat) {
      const armGroup = new THREE.Group();
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusMid, upperLen, 16), sleeveMat);
      upper.position.y = -upperLen / 2;
      upper.castShadow = true;
      armGroup.add(upper);

      const elbow = new THREE.Group();
      elbow.position.y = -upperLen;
      armGroup.add(elbow);

      const lower = new THREE.Mesh(new THREE.CylinderGeometry(radiusMid * 0.96, radiusWrist, lowerLen, 16), sleeveMat);
      lower.position.y = -lowerLen / 2;
      lower.castShadow = true;
      elbow.add(lower);

      const handGroup = new THREE.Group();
      handGroup.position.y = -lowerLen - 0.03;
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 0.024), skinMat);
      palm.castShadow = true;
      handGroup.add(palm);
      const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.055, 0.018), skinMat);
      fingers.position.set(0, -0.055, 0.004);
      fingers.rotation.x = 0.18;
      handGroup.add(fingers);
      elbow.add(handGroup);

      return { armGroup, elbow };
    }

    function buildDancingCouple() {
      coupleGroup = new THREE.Group();
      turntableGroup.add(coupleGroup);

      const skinHimMat = new THREE.MeshStandardMaterial({ color: 0x965d3f, roughness: 0.45, metalness: 0.04 });
      const skinHerMat = new THREE.MeshStandardMaterial({ color: 0x9d6446, roughness: 0.42, metalness: 0.04 });
      const hairHimMat = new THREE.MeshStandardMaterial({ color: 0x161110, roughness: 0.88, metalness: 0.04 });
      const hairHerMat = new THREE.MeshStandardMaterial({ color: 0x1a1110, roughness: 0.62, metalness: 0.12 });

      const creamSuitMat = new THREE.MeshStandardMaterial({ color: 0xe5dbc7, roughness: 0.52, metalness: 0.05 });
      const darkShirtMat = new THREE.MeshStandardMaterial({ color: 0x19181d, roughness: 0.58, metalness: 0.06 });
      const tieMat = new THREE.MeshStandardMaterial({ color: 0xc2b59b, roughness: 0.48, metalness: 0.12 });
      const beltMat = new THREE.MeshStandardMaterial({ color: 0x111014, roughness: 0.32, metalness: 0.25 });
      const silverMat = new THREE.MeshStandardMaterial({ color: 0xd8dce3, roughness: 0.22, metalness: 0.9 });
      const oxfordShoeMat = new THREE.MeshStandardMaterial({ color: 0x101014, roughness: 0.24, metalness: 0.35 });
      const blackBlazerMat = new THREE.MeshStandardMaterial({ color: 0x181922, roughness: 0.48, metalness: 0.1 });

      const hisFallbackTex = new THREE.CanvasTexture(createRealisticFallbackFaceCanvas(false));
      applySRGB(hisFallbackTex);
      hisHeadMat = new THREE.MeshStandardMaterial({ map: hisFallbackTex, roughness: 0.46, metalness: 0.04 });

      const herFallbackTex = new THREE.CanvasTexture(createRealisticFallbackFaceCanvas(true));
      applySRGB(herFallbackTex);
      herHeadMat = new THREE.MeshStandardMaterial({ map: herFallbackTex, roughness: 0.42, metalness: 0.04 });

      /* ==================== HIM (AMIRO, ~1.80 UNITS) ==================== */
      const him = new THREE.Group();
      him.position.set(-0.20, 0, 0.03);
      him.rotation.y = 0.34;
      coupleGroup.add(him);

      const himLegPts = [
        new THREE.Vector2(0.062, 0.05),
        new THREE.Vector2(0.072, 0.36),
        new THREE.Vector2(0.082, 0.62),
        new THREE.Vector2(0.095, 0.90)
      ];
      const himLegGeo = new THREE.LatheGeometry(himLegPts, 20);
      const himLeftLeg = new THREE.Mesh(himLegGeo, creamSuitMat);
      himLeftLeg.position.set(-0.105, 0, 0);
      himLeftLeg.castShadow = true;
      him.add(himLeftLeg);

      const himRightLeg = new THREE.Mesh(himLegGeo, creamSuitMat);
      himRightLeg.position.set(0.105, 0, 0.03);
      himRightLeg.rotation.x = -0.05;
      himRightLeg.castShadow = true;
      him.add(himRightLeg);

      const oxfordGeo = new THREE.BoxGeometry(0.10, 0.055, 0.22);
      const shoeL = new THREE.Mesh(oxfordGeo, oxfordShoeMat);
      shoeL.position.set(-0.105, 0.028, 0.04);
      him.add(shoeL);
      const shoeR = new THREE.Mesh(oxfordGeo, oxfordShoeMat);
      shoeR.position.set(0.105, 0.028, 0.07);
      him.add(shoeR);

      const himHips = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.175, 0.16, 22), creamSuitMat);
      himHips.position.set(0, 0.92, 0);
      himHips.scale.set(1.06, 1, 0.68);
      him.add(himHips);

      const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.184, 0.184, 0.042, 24), beltMat);
      belt.position.set(0, 0.97, 0);
      belt.scale.set(1.06, 1, 0.69);
      him.add(belt);

      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.044, 0.024), silverMat);
      buckle.position.set(0, 0.97, 0.13);
      him.add(buckle);

      const himTorsoPts = [
        new THREE.Vector2(0.175, 0.96),
        new THREE.Vector2(0.165, 1.14),
        new THREE.Vector2(0.215, 1.38),
        new THREE.Vector2(0.228, 1.50),
        new THREE.Vector2(0.095, 1.54)
      ];
      const himTorso = new THREE.Mesh(new THREE.LatheGeometry(himTorsoPts, 26), creamSuitMat);
      himTorso.scale.set(1.06, 1, 0.66);
      himTorso.castShadow = true;
      him.add(himTorso);

      const shirtV = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.045, 0.38, 14), darkShirtMat);
      shirtV.position.set(0, 1.34, 0.095);
      shirtV.scale.set(1, 1, 0.42);
      him.add(shirtV);

      const tieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.024), tieMat);
      tieKnot.position.set(0, 1.49, 0.125);
      him.add(tieKnot);
      const tieBlade = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.34, 8), tieMat);
      tieBlade.position.set(0, 1.31, 0.132);
      tieBlade.rotation.z = Math.PI;
      him.add(tieBlade);

      const lapelGeo = new THREE.BoxGeometry(0.048, 0.32, 0.022);
      const lapelL = new THREE.Mesh(lapelGeo, creamSuitMat);
      lapelL.position.set(-0.072, 1.36, 0.125);
      lapelL.rotation.z = -0.22;
      him.add(lapelL);
      const lapelR = new THREE.Mesh(lapelGeo, creamSuitMat);
      lapelR.position.set(0.072, 1.36, 0.125);
      lapelR.rotation.z = 0.22;
      him.add(lapelR);

      const himNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.068, 0.12, 16), skinHimMat);
      himNeck.position.set(0, 1.56, 0.01);
      him.add(himNeck);

      himHeadGroup = new THREE.Group();
      himHeadGroup.position.set(0.01, 1.70, 0.02);
      himHeadGroup.rotation.z = -0.09;
      himHeadGroup.rotation.y = 0.16;
      him.add(himHeadGroup);

      const himHeadMesh = new THREE.Mesh(createSculptedHumanHeadGeo(false), hisHeadMat);
      himHeadMesh.castShadow = true;
      himHeadGroup.add(himHeadMesh);

      const earGeo = new THREE.SphereGeometry(0.022, 10, 10);
      const earL = new THREE.Mesh(earGeo, skinHimMat);
      earL.scale.set(0.45, 1.15, 0.72);
      earL.position.set(-0.102, -0.005, -0.005);
      himHeadGroup.add(earL);
      const earR = earL.clone();
      earR.position.x = 0.102;
      himHeadGroup.add(earR);

      const afroCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.106, 0.102, 0.078, 22), hairHimMat);
      afroCrown.position.set(0, 0.115, -0.012);
      afroCrown.scale.set(0.95, 1, 1.02);
      himHeadGroup.add(afroCrown);

      const afroBack = new THREE.Mesh(
        new THREE.SphereGeometry(0.112, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
        hairHimMat
      );
      afroBack.position.set(0, 0.045, -0.022);
      afroBack.scale.set(0.94, 1.02, 0.98);
      himHeadGroup.add(afroBack);

      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = 0.065 + (i % 2) * 0.032;
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), hairHimMat);
        tuft.position.set(Math.cos(a) * r, 0.15 + (i % 3) * 0.006, Math.sin(a) * r - 0.012);
        himHeadGroup.add(tuft);
      }

      const himRightArm = createHumanArm(0.30, 0.27, 0.056, 0.048, 0.038, creamSuitMat, skinHimMat);
      himRightArm.armGroup.position.set(0.22, 1.46, 0.02);
      himRightArm.armGroup.rotation.z = 0.32;
      himRightArm.armGroup.rotation.x = -0.58;
      himRightArm.elbow.rotation.z = -0.78;
      himRightArm.elbow.rotation.x = -0.55;
      him.add(himRightArm.armGroup);

      const himLeftArm = createHumanArm(0.30, 0.27, 0.056, 0.048, 0.038, creamSuitMat, skinHimMat);
      himLeftArm.armGroup.position.set(-0.22, 1.46, 0.02);
      himLeftArm.armGroup.rotation.z = -0.82;
      himLeftArm.armGroup.rotation.x = -0.42;
      himLeftArm.elbow.rotation.z = -0.68;
      himLeftArm.elbow.rotation.x = -0.62;
      him.add(himLeftArm.armGroup);

      /* ==================== HER (~1.62 UNITS, SLEEK BLACK BLAZER & WIDE TROUSERS) ==================== */
      const her = new THREE.Group();
      her.position.set(0.19, 0, 0.16);
      her.rotation.y = -2.72;
      coupleGroup.add(her);

      const herLegPts = [
        new THREE.Vector2(0.095, 0.05),
        new THREE.Vector2(0.088, 0.35),
        new THREE.Vector2(0.082, 0.62),
        new THREE.Vector2(0.088, 0.84)
      ];
      const herLegGeo = new THREE.LatheGeometry(herLegPts, 22);
      const herLeftLeg = new THREE.Mesh(herLegGeo, blackBlazerMat);
      herLeftLeg.position.set(-0.088, 0, 0);
      herLeftLeg.castShadow = true;
      her.add(herLeftLeg);

      const herRightLeg = new THREE.Mesh(herLegGeo, blackBlazerMat);
      herRightLeg.position.set(0.088, 0, 0.04);
      herRightLeg.rotation.x = -0.06;
      herRightLeg.castShadow = true;
      her.add(herRightLeg);

      const heelGeo = new THREE.BoxGeometry(0.072, 0.048, 0.18);
      const heelL = new THREE.Mesh(heelGeo, silverMat);
      heelL.position.set(-0.088, 0.024, 0.04);
      her.add(heelL);
      const heelR = new THREE.Mesh(heelGeo, silverMat);
      heelR.position.set(0.088, 0.024, 0.08);
      her.add(heelR);

      const herTorsoPts = [
        new THREE.Vector2(0.165, 0.80),
        new THREE.Vector2(0.145, 0.96),
        new THREE.Vector2(0.128, 1.08),
        new THREE.Vector2(0.168, 1.26),
        new THREE.Vector2(0.175, 1.36),
        new THREE.Vector2(0.078, 1.40)
      ];
      const herTorso = new THREE.Mesh(new THREE.LatheGeometry(herTorsoPts, 26), blackBlazerMat);
      herTorso.scale.set(1.04, 1, 0.72);
      herTorso.castShadow = true;
      her.add(herTorso);

      const herVNeck = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.18, 10), skinHerMat);
      herVNeck.position.set(0, 1.30, 0.095);
      herVNeck.rotation.z = Math.PI;
      herVNeck.scale.set(1, 1, 0.35);
      her.add(herVNeck);

      const herNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.056, 0.11, 16), skinHerMat);
      herNeck.position.set(0, 1.42, 0.008);
      her.add(herNeck);

      herHeadGroup = new THREE.Group();
      herHeadGroup.position.set(-0.015, 1.54, 0.015);
      herHeadGroup.rotation.z = 0.14;
      herHeadGroup.rotation.x = 0.05;
      her.add(herHeadGroup);

      const herHeadMesh = new THREE.Mesh(createSculptedHumanHeadGeo(true), herHeadMat);
      herHeadMesh.castShadow = true;
      herHeadGroup.add(herHeadMesh);

      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.118, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
        hairHerMat
      );
      hairCap.position.set(0, 0.032, -0.022);
      hairCap.scale.set(0.98, 1.06, 1.02);
      herHeadGroup.add(hairCap);

      const curlClusters = [
        [-0.105, 0.03, -0.01, 0.052], [0.105, 0.03, -0.01, 0.052],
        [-0.122, -0.04, -0.015, 0.055], [0.122, -0.04, -0.015, 0.055],
        [-0.118, -0.11, -0.02, 0.056], [0.118, -0.11, -0.02, 0.056],
        [-0.105, -0.18, -0.025, 0.052], [0.105, -0.18, -0.025, 0.052],
        [0, -0.04, -0.105, 0.072], [-0.065, -0.12, -0.09, 0.062], [0.065, -0.12, -0.09, 0.062],
        [0, -0.17, -0.088, 0.066], [-0.06, 0.10, 0.01, 0.044], [0.06, 0.10, 0.01, 0.044],
        [0, 0.12, -0.01, 0.048]
      ];
      curlClusters.forEach(([cx, cy, cz, cr]) => {
        const lock = new THREE.Mesh(new THREE.SphereGeometry(cr, 12, 12), hairHerMat);
        lock.scale.set(0.95, 1.15, 0.95);
        lock.position.set(cx, cy, cz);
        herHeadGroup.add(lock);
      });

      const herLeftArm = createHumanArm(0.26, 0.23, 0.044, 0.038, 0.030, blackBlazerMat, skinHerMat);
      herLeftArm.armGroup.position.set(-0.17, 1.34, 0.01);
      herLeftArm.armGroup.rotation.z = -0.35;
      herLeftArm.armGroup.rotation.x = -0.78;
      herLeftArm.elbow.rotation.z = 0.45;
      herLeftArm.elbow.rotation.x = -0.62;
      her.add(herLeftArm.armGroup);

      const herRightArm = createHumanArm(0.26, 0.23, 0.044, 0.038, 0.030, blackBlazerMat, skinHerMat);
      herRightArm.armGroup.position.set(0.17, 1.34, 0.01);
      herRightArm.armGroup.rotation.z = 0.85;
      herRightArm.armGroup.rotation.x = -0.35;
      herRightArm.elbow.rotation.z = 0.58;
      herRightArm.elbow.rotation.x = -0.58;
      her.add(herRightArm.armGroup);
    }

    function loadMemoryTexture(mem, plaqueEntry) {
      const loader = new THREE.TextureLoader();

      const handleLoadedImage = (tex, resolvedUrl) => {
        applySRGB(tex);
        tex.anisotropy = 4;
        plaqueEntry.frontMat.map = tex;
        plaqueEntry.frontMat.needsUpdate = true;
        plaqueEntry.backMat.map = tex;
        plaqueEntry.backMat.needsUpdate = true;
        plaqueEntry.resolvedSrc = resolvedUrl;

        const img = tex.image;
        if (img && !resolvedUrl.startsWith('data:image/png')) {
          if (mem.id === 0) {
            if (!hisFaceMappedFromPhoto) {
              applyFaceToHead(img, false, { cx: 0.545, cy: 0.132, w: 0.155, h: 0.118 });
            }
            if (!herFaceMappedFromPhoto) {
              applyFaceToHead(img, true, { cx: 0.438, cy: 0.228, w: 0.145, h: 0.108 });
            }
          } else if (mem.id === 1) {
            if (!hisFaceMappedFromPhoto) {
              applyFaceToHead(img, false, { cx: 0.675, cy: 0.332, w: 0.18, h: 0.13 });
            }
            if (!herFaceMappedFromPhoto) {
              applyFaceToHead(img, true, { cx: 0.388, cy: 0.402, w: 0.17, h: 0.12 });
            }
          }
        }
      };

      const trySource = (idx) => {
        if (idx >= mem.sources.length) {
          const artUrl = createMemoryPlaceholderDataURL(mem);
          loader.load(artUrl, (tex) => handleLoadedImage(tex, artUrl));
          return;
        }
        const url = mem.sources[idx];
        loader.load(
          url,
          (tex) => handleLoadedImage(tex, url),
          undefined,
          () => trySource(idx + 1)
        );
      };
      trySource(0);
    }

    function buildOrbitingMemories() {
      memoriesOrbitGroup = new THREE.Group();
      stageRoot.add(memoriesOrbitGroup);

      const frameGoldMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        roughness: 0.22,
        metalness: 0.88,
        emissive: 0x78350f,
        emissiveIntensity: 0.35
      });

      const plaqueW = 0.82;
      const plaqueH = 1.08;

      MEMORIES.forEach((mem, idx) => {
        const plaqueGroup = new THREE.Group();

        const frameMesh = new THREE.Mesh(
          new THREE.BoxGeometry(plaqueW + 0.08, plaqueH + 0.08, 0.055),
          frameGoldMat
        );
        frameMesh.userData = { memId: mem.id };
        plaqueGroup.add(frameMesh);

        const frontMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const backMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

        const photoGeo = new THREE.PlaneGeometry(plaqueW, plaqueH);
        const frontPhoto = new THREE.Mesh(photoGeo, frontMat);
        frontPhoto.position.z = 0.032;
        frontPhoto.userData = { memId: mem.id };
        plaqueGroup.add(frontPhoto);

        const backPhoto = new THREE.Mesh(photoGeo, backMat);
        backPhoto.position.z = -0.032;
        backPhoto.rotation.y = Math.PI;
        backPhoto.userData = { memId: mem.id };
        plaqueGroup.add(backPhoto);

        const startAngle = (idx / MEMORIES.length) * Math.PI * 2;
        plaqueGroup.position.set(Math.cos(startAngle) * 2.2, 0.82, Math.sin(startAngle) * 2.2);
        memoriesOrbitGroup.add(plaqueGroup);

        const entry = {
          group: plaqueGroup,
          frontMat,
          backMat,
          mem,
          index: idx,
          resolvedSrc: mem.sources[0]
        };
        memoryPlaques.push(entry);
        loadMemoryTexture(mem, entry);
      });
    }

    function buildStardustAndHearts() {
      const dustCount = 120;
      const positions = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        const r = 1.1 + Math.random() * 2.4;
        const a = Math.random() * Math.PI * 2;
        positions[i * 3] = Math.cos(a) * r;
        positions[i * 3 + 1] = Math.random() * 4.4;
        positions[i * 3 + 2] = Math.sin(a) * r;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const dustMat = new THREE.PointsMaterial({
        color: 0xfde68a,
        size: 0.055,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      stardustPoints = new THREE.Points(dustGeo, dustMat);
      stageRoot.add(stardustPoints);

      const heartMat = new THREE.MeshBasicMaterial({
        color: 0xfb7185,
        transparent: true,
        opacity: 0.8
      });
      const heartGeo = new THREE.OctahedronGeometry(0.045, 0);
      for (let i = 0; i < 12; i++) {
        const hMesh = new THREE.Mesh(heartGeo, heartMat.clone());
        hMesh.position.set(
          (Math.random() - 0.5) * 0.55,
          0.9 + Math.random() * 1.8,
          (Math.random() - 0.5) * 0.55
        );
        hMesh.userData = {
          speed: 0.008 + Math.random() * 0.008,
          phase: Math.random() * Math.PI * 2
        };
        stageRoot.add(hMesh);
        heartParticles.push(hMesh);
      }
    }

    function resizeThreeStage() {
      if (!threeReady || !stageWrap) return;
      const w = stageWrap.clientWidth;
      const h = stageWrap.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener('resize', resizeThreeStage);

    function triggerStageEntrance() {
      if (stageEntranceActive) return;
      stageEntranceActive = true;
      entranceStartTime = performance.now();
    }

    let clockTime = 0;
    let lastFrameMs = performance.now();
    const tempTargetPos = new THREE.Vector3();

    function animateThreeStage() {
      requestAnimationFrame(animateThreeStage);
      if (!threeReady) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastFrameMs) / 1000);
      lastFrameMs = now;

      clockTime += dt;

      // Choreographed scroll-triggered entrance
      if (stageEntranceActive) {
        const elapsed = (now - entranceStartTime) / 1000;

        // 1) Spotlight blooms and the couple rises onto the pedestal (0.0s -> 1.4s)
        const cT = Math.min(1, elapsed / 1.4);
        const cEase = 1 - Math.pow(1 - cT, 3);
        const yOffset = -1.8 * (1 - cEase);
        const cScale = 0.01 + 0.99 * cEase;
        coupleGroup.position.y = yOffset;
        coupleGroup.scale.set(cScale, cScale, cScale);
        spotlightCone.material.opacity = 0.095 * cEase;

        // 2) The memory plaques settle into a gentle waist-level orbit.
        const mT = Math.max(0, Math.min(1, (elapsed - 0.55) / 1.55));
        const mEase = 1 - Math.pow(1 - mT, 3);
        memoriesOrbitGroup.position.y = 0.12 * (1 - mEase);
        const mScale = 0.01 + 0.99 * mEase;
        memoriesOrbitGroup.scale.set(mScale, mScale, mScale);
      }

      // Living Slow-Waltz Animation (3/4 waltz rhythm)
      turntableGroup.rotation.y += dt * 0.40;
      const waltzBeat = clockTime * 2.1;
      coupleGroup.rotation.z = Math.sin(waltzBeat) * 0.042;
      coupleGroup.rotation.x = Math.cos(waltzBeat * 0.5) * 0.022;

      if (stageEntranceActive && (now - entranceStartTime) > 1400) {
        const bounce = Math.abs(Math.sin(waltzBeat)) * 0.048;
        coupleGroup.position.y = bounce;
      }
      if (himHeadGroup && herHeadGroup) {
        himHeadGroup.rotation.z = -0.09 + Math.sin(waltzBeat * 0.5) * 0.03;
        herHeadGroup.rotation.z = 0.14 - Math.sin(waltzBeat * 0.5) * 0.03;
      }

      // Four memory plaques orbit around the couple at waist height.
      const orbitAngleBase = -clockTime * 0.34;
      memoryPlaques.forEach((plaque, idx) => {
        const angle = orbitAngleBase + (idx / memoryPlaques.length) * Math.PI * 2;
        const radius = 2.2;
        const targetY = 0.82 + Math.sin(clockTime * 1.45 + idx * 1.55) * 0.05;

        tempTargetPos.set(Math.cos(angle) * radius, targetY, Math.sin(angle) * radius);
        plaque.group.position.lerp(tempTargetPos, 0.08);
        plaque.group.rotation.y = Math.atan2(plaque.group.position.x, plaque.group.position.z);
        plaque.group.rotation.x = 0.10;
      });

      // Rising golden stardust
      if (stardustPoints) {
        const pos = stardustPoints.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) + dt * 0.28;
          if (y > 4.6) y = 0.05;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
        stardustPoints.rotation.y += dt * 0.08;
      }

      // Drifting heart particles rising from between the dancing couple
      heartParticles.forEach((h) => {
        h.position.y += h.userData.speed;
        h.position.x += Math.sin(clockTime * 2 + h.userData.phase) * 0.002;
        h.rotation.y += 0.03;
        if (h.position.y > 2.85) {
          h.position.y = 0.85;
          h.position.x = (Math.random() - 0.5) * 0.45;
          h.position.z = (Math.random() - 0.5) * 0.45;
        }
        const fade = Math.max(0, 1 - Math.abs(h.position.y - 1.85) / 1.05);
        h.material.opacity = fade * 0.82;
      });

      // Camera horizontal orbit with smooth inertia
      if (!isStageDragging) {
        cameraYaw += cameraVel;
        cameraVel *= 0.94;
      }
      const camRadius = 7.4;
      camera.position.x = Math.sin(cameraYaw) * camRadius;
      camera.position.z = Math.cos(cameraYaw) * camRadius;
      camera.lookAt(0, 1.95, 0);

      renderer.render(scene, camera);
    }

    // Touch & Mouse Orbit + Tap-to-Zoom Raycaster (preserving effortless vertical page scroll)
    if (stageWrap && threeCanvas) {
      stageWrap.addEventListener('pointerdown', (e) => {
        isStageDragging = true;
        pointerStartX = e.clientX;
        pointerStartY = e.clientY;
        lastPointerX = e.clientX;
        pointerMoveDist = 0;
        dragAxisLocked = null;
        cameraVel = 0;
      });

      stageWrap.addEventListener('pointermove', (e) => {
        if (!isStageDragging) return;
        const totalDx = Math.abs(e.clientX - pointerStartX);
        const totalDy = Math.abs(e.clientY - pointerStartY);

        if (!dragAxisLocked && (totalDx > 6 || totalDy > 6)) {
          dragAxisLocked = totalDx >= totalDy ? 'x' : 'y';
        }

        if (dragAxisLocked === 'x') {
          const dx = e.clientX - lastPointerX;
          pointerMoveDist += Math.abs(dx);
          cameraYaw -= dx * 0.0095;
          cameraVel = -dx * 0.0055;
        }
        lastPointerX = e.clientX;
      });

      stageWrap.addEventListener('pointerup', (e) => {
        if (!isStageDragging) return;
        isStageDragging = false;

        const totalDist = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
        if (totalDist < 10 && threeReady && raycaster && pointerNDC) {
          const rect = threeCanvas.getBoundingClientRect();
          pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerNDC, camera);
          const hits = raycaster.intersectObjects(memoriesOrbitGroup.children, true);
          if (hits.length > 0) {
            const memId = hits[0].object.userData.memId;
            const entry = memoryPlaques.find(p => p.mem.id === memId);
            if (entry) {
              openLightbox(entry.resolvedSrc, entry.mem.caption);
            }
          }
        }
      });

      stageWrap.addEventListener('pointercancel', () => {
        isStageDragging = false;
      });
    }

    /* ========================================================================
       8. SCROLL-TRIGGERED INTERSECTION OBSERVERS (GATED BY UNLOCK)
       ======================================================================== */
    function setupScrollObservers() {
      const mapObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && isUnlocked && !mapHasAutoPlayed) {
            mapHasAutoPlayed = true;
            startMapJourney();
            mapObserver.disconnect();
          }
        });
      }, { threshold: 0.35 });
      mapObserver.observe(mapSection);

      if (stageWrap && memoriesSection) {
        const stageObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && isUnlocked && !stageEntranceActive) {
              triggerStageEntrance();
              stageObserver.disconnect();
            }
          });
        }, { threshold: 0.25 });
        stageObserver.observe(memoriesSection);
      }
    }

    /* ========================================================================
       9. LIGHTBOX MODAL
       ======================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    function openLightbox(src, caption) {
      lightboxImg.src = src;
      lightboxCaption.textContent = caption;
      lightbox.classList.add('open');
    }

    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lightbox.classList.remove('open');
    });

    /* ========================================================================
       10. ANNIVERSARY EXPERIENCE MODULE (TAHSAS 21 — VIDEOS, LETTER & STARS)
       ======================================================================== */
    const annivVideoPlayer = document.getElementById('anniv-video-player');
    const annivFilmCanvas = document.getElementById('anniv-film-canvas');
    const annivFilmCtx = annivFilmCanvas.getContext('2d');
    const cinemaOverlayBar = document.getElementById('cinema-overlay-bar');
    const cinemaReelTag = document.getElementById('cinema-reel-tag');
    const cinemaReelTitle = document.getElementById('cinema-reel-title');
    const filmPlayToggle = document.getElementById('film-play-toggle');
    const reelStrip = document.getElementById('reel-strip');
    const loadVideosBtn = document.getElementById('load-videos-btn');
    const annivVideoInput = document.getElementById('anniv-video-input');
    const openAnnivLetterBtn = document.getElementById('open-anniv-letter-btn');
    const annivSealCover = document.getElementById('anniv-seal-cover');
    const annivLetterContent = document.getElementById('anniv-letter-content');
    const constellationWrap = document.getElementById('constellation-wrap');
    const constellationCanvas = document.getElementById('constellation-canvas');
    const constellationCtx = constellationCanvas.getContext('2d');
    const promiseStarLabel = document.getElementById('promise-star-label');
    const promiseStarText = document.getElementById('promise-star-text');

    let annivInitialized = false;
    let filmPlaying = true;
    let filmAnimId = null;
    let filmStartMs = performance.now();
    let filmElapsedSec = 0;
    let filmSlideImages = [];
    let activeReelIndex = 0;

    // 3 Video Reel Slots: checks local video files first, falls back to Ken-Burns Motion Film
    const VIDEO_REELS = [
      {
        title: 'Reel 1 — Our Story in Motion ✨',
        shortName: 'Our Motion Film',
        icon: '🎞️',
        candidates: ['/photos/anniversary/VID_20261226_193019_422.mp4', 'anniversary1.mp4', 'video1.mp4', 'our_video1.mp4'],
        customUrl: null,
        filmTheme: 'gold',
        subtitles: [
          'Tahsas 21 — The day my favorite forever began 💍',
          'Every smile of yours lights up my whole world ✨',
          'Somalia to Arba Minch — one heartbeat ❤️',
          'Still falling for you more every single day 💛'
        ]
      },
      {
        title: 'Reel 2 — Little Moments, Big Love 💫',
        shortName: 'Little Moments',
        icon: '💫',
        candidates: ['/photos/anniversary/VID_20261226_193050_639.mp4', 'anniversary2.mp4', 'video2.mp4', 'our_video2.mp4'],
        customUrl: null,
        filmTheme: 'sapphire',
        subtitles: [
          'Our laughter is my favorite melody 🎶',
          'Every moment beside you feels like home 🏡',
          'Distance is temporary — we are forever ✨',
          'Happy Anniversary, my love 💍'
        ]
      },
      {
        title: 'Reel 3 — Always Us 💍',
        shortName: 'Always Us',
        icon: '💍',
        candidates: ['/photos/anniversary/IMG_7659.MOV', 'anniversary3.mp4', 'video3.mp4', 'our_video3.mp4'],
        customUrl: null,
        filmTheme: 'rose',
        subtitles: [
          'From Tahsas 19 to Tahsas 21 — our sacred week ❤️',
          'Thank you for being my peace and my joy 🌹',
          'Counting the days until I hold you again 💫',
          'Forever yours, Somalia ♥ Arba Minch ✨'
        ]
      }
    ];

    function launchAnniversaryConfetti(count = 140) {
      const colors = ['#f5d380', '#7dd3fc', '#ffffff', '#e0f2fe', '#fbbf24', '#c084fc'];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: window.innerWidth / 2 + (Math.random() - 0.5) * 160,
          y: window.innerHeight * 0.42,
          vx: (Math.random() - 0.5) * 13,
          vy: (Math.random() - 0.85) * 14,
          size: Math.random() * 7 + 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 12,
          gravity: 0.24,
          opacity: 1
        });
      }
      if (!fxAnimId) updateConfetti();
    }

    function spawnAnniversarySparkles(count = 16) {
      const icons = ['💍', '✨', '💫', '💙', '💛'];
      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'floating-heart';
        el.textContent = icons[Math.floor(Math.random() * icons.length)];
        el.style.left = (Math.random() * 90 + 5) + 'vw';
        el.style.fontSize = (Math.random() * 0.95 + 1.05) + 'rem';
        const duration = Math.random() * 2.2 + 2.8;
        el.style.animationDuration = duration + 's';
        el.style.animationDelay = (Math.random() * 0.5) + 's';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), (duration + 0.7) * 1000);
      }
    }

    function stopAnniversaryVideoIfPlaying() {
      if (annivVideoPlayer && !annivVideoPlayer.paused) {
        annivVideoPlayer.pause();
      }
      videoDuckingMusic = false;
    }

    // Automatically pause background music when a real video plays so its audio is crystal clear
    annivVideoPlayer.addEventListener('play', () => {
      videoDuckingMusic = true;
      musicLoopActive = false;
      clearTimeout(musicTimer);
    });
    annivVideoPlayer.addEventListener('pause', () => {
      videoDuckingMusic = false;
      ensureMusicPlaying();
    });
    annivVideoPlayer.addEventListener('ended', () => {
      videoDuckingMusic = false;
      ensureMusicPlaying();
    });

    function loadFilmSlides() {
      if (filmSlideImages.length) return;
      ANNIVERSARY_MEMORIES.forEach((mem) => {
        const img = new Image();
        let srcIdx = 0;
        const tryNext = () => {
          if (srcIdx >= mem.sources.length) {
            img.src = createMemoryPlaceholderDataURL(mem);
            return;
          }
          img.src = mem.sources[srcIdx++];
        };
        img.onerror = tryNext;
        tryNext();
        filmSlideImages.push(img);
      });
    }

    function selectVideoReel(index) {
      activeReelIndex = index;
      const reel = VIDEO_REELS[index];
      document.querySelectorAll('.reel-chip').forEach((chip, i) => {
        chip.classList.toggle('active', i === index);
      });
      cinemaReelTitle.textContent = reel.title;

      // If user uploaded a custom video for this slot, play it immediately
      if (reel.customUrl) {
        showRealVideo(reel.customUrl, reel.title);
        return;
      }

      // Probe local candidate MP4s silently; if unavailable, run the Ken-Burns Romantic Motion Film
      let probeIdx = 0;
      const tryProbe = () => {
        if (probeIdx >= reel.candidates.length) {
          showMotionFilmFallback(reel);
          return;
        }
        const candidate = reel.candidates[probeIdx++];
        const testVid = document.createElement('video');
        testVid.preload = 'metadata';
        testVid.onloadedmetadata = () => {
          showRealVideo(candidate, reel.title);
        };
        testVid.onerror = tryProbe;
        testVid.src = candidate;
      };
      tryProbe();
    }

    function showRealVideo(url, title) {
      annivFilmCanvas.classList.add('hidden');
      cinemaOverlayBar.classList.add('hidden');
      annivVideoPlayer.classList.add('active');
      annivVideoPlayer.src = url;
      annivVideoPlayer.load();
      cinemaReelTag.textContent = 'Now Playing • Real Video';
      cinemaReelTitle.textContent = title;
    }

    function showMotionFilmFallback(reel) {
      stopAnniversaryVideoIfPlaying();
      annivVideoPlayer.classList.remove('active');
      annivVideoPlayer.removeAttribute('src');
      annivFilmCanvas.classList.remove('hidden');
      cinemaOverlayBar.classList.remove('hidden');
      cinemaReelTag.textContent = 'Now Playing • Motion Film';
      cinemaReelTitle.textContent = reel.title;
      filmStartMs = performance.now();
      filmElapsedSec = 0;
      filmPlaying = true;
      filmPlayToggle.textContent = '⏸ Pause';
      resizeFilmCanvas();
    }

    function resizeFilmCanvas() {
      const rect = annivFilmCanvas.parentElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      annivFilmCanvas.width = Math.floor(rect.width * dpr);
      annivFilmCanvas.height = Math.floor(rect.height * dpr);
    }

    function renderMotionFilmLoop(now) {
      filmAnimId = requestAnimationFrame(renderMotionFilmLoop);
      if (!anniversaryContent.classList.contains('active') || annivFilmCanvas.classList.contains('hidden')) return;

      const w = annivFilmCanvas.width;
      const h = annivFilmCanvas.height;
      if (!w || !h) return;

      const reel = VIDEO_REELS[activeReelIndex] || VIDEO_REELS[0];
      const elapsedSec = filmPlaying ? (now - filmStartMs) / 1000 : filmElapsedSec;
      if (filmPlaying) filmElapsedSec = elapsedSec;

      const slideDuration = 4.6;
      const totalSlides = Math.max(1, filmSlideImages.length);
      const slideFloat = (elapsedSec / slideDuration) % totalSlides;
      const idxA = Math.floor(slideFloat);
      const idxB = (idxA + 1) % totalSlides;
      const t = slideFloat - idxA;

      // Backdrop gradient matching reel mood
      const bg = annivFilmCtx.createLinearGradient(0, 0, w, h);
      if (reel.filmTheme === 'sapphire') {
        bg.addColorStop(0, '#0c1d4a');
        bg.addColorStop(1, '#040814');
      } else if (reel.filmTheme === 'rose') {
        bg.addColorStop(0, '#3a0d2a');
        bg.addColorStop(1, '#09071a');
      } else {
        bg.addColorStop(0, '#182447');
        bg.addColorStop(1, '#060814');
      }
      annivFilmCtx.fillStyle = bg;
      annivFilmCtx.fillRect(0, 0, w, h);

      const drawKenBurns = (img, progress, alpha) => {
        if (!img || !img.complete || !img.naturalWidth) return;
        annivFilmCtx.save();
        annivFilmCtx.globalAlpha = alpha;
        const scaleBase = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const zoom = 1.04 + progress * 0.11;
        const dw = img.naturalWidth * scaleBase * zoom;
        const dh = img.naturalHeight * scaleBase * zoom;
        const panX = (w - dw) / 2 + (progress - 0.5) * w * 0.04;
        const panY = (h - dh) / 2 - progress * h * 0.03;
        annivFilmCtx.drawImage(img, panX, panY, dw, dh);
        annivFilmCtx.restore();
      };

      const fadeWindow = 0.22;
      if (t > 1 - fadeWindow) {
        const blend = (t - (1 - fadeWindow)) / fadeWindow;
        drawKenBurns(filmSlideImages[idxA], t, 1 - blend);
        drawKenBurns(filmSlideImages[idxB], 0, blend);
      } else {
        drawKenBurns(filmSlideImages[idxA], t, 1);
      }

      // Romantic vignette & golden bokeh dust
      const vig = annivFilmCtx.createRadialGradient(w * 0.5, h * 0.48, w * 0.18, w * 0.5, h * 0.5, w * 0.72);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(3, 6, 18, 0.72)');
      annivFilmCtx.fillStyle = vig;
      annivFilmCtx.fillRect(0, 0, w, h);

      for (let i = 0; i < 18; i++) {
        const bx = ((Math.sin(i * 19.3 + elapsedSec * 0.35) * 0.5 + 0.5) * w);
        const by = ((h - ((elapsedSec * (18 + (i % 5) * 6) + i * 55) % (h + 40))) + 20);
        const br = (2.5 + (i % 4) * 1.8) * (w / 600);
        annivFilmCtx.fillStyle = i % 2 === 0 ? 'rgba(245, 211, 128, 0.42)' : 'rgba(186, 230, 253, 0.34)';
        annivFilmCtx.beginPath();
        annivFilmCtx.arc(bx, by, br, 0, Math.PI * 2);
        annivFilmCtx.fill();
      }

      // Poetic film subtitle above the control bar
      const subText = reel.subtitles[idxA % reel.subtitles.length];
      annivFilmCtx.save();
      const fontSize = Math.max(15, Math.round(w * 0.032));
      annivFilmCtx.font = `italic 600 ${fontSize}px Georgia, serif`;
      annivFilmCtx.textAlign = 'center';
      annivFilmCtx.shadowColor = 'rgba(0,0,0,0.9)';
      annivFilmCtx.shadowBlur = 10;
      annivFilmCtx.fillStyle = '#fef3c7';
      annivFilmCtx.fillText(subText, w / 2, h * 0.73);
      annivFilmCtx.restore();
    }

    filmPlayToggle.addEventListener('click', () => {
      filmPlaying = !filmPlaying;
      if (filmPlaying) {
        filmStartMs = performance.now() - filmElapsedSec * 1000;
        filmPlayToggle.textContent = '⏸ Pause';
      } else {
        filmElapsedSec = (performance.now() - filmStartMs) / 1000;
        filmPlayToggle.textContent = '▶ Play';
      }
    });

    reelStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('.reel-chip');
      if (!btn) return;
      selectVideoReel(Number(btn.dataset.reel) || 0);
    });

    loadVideosBtn.addEventListener('click', () => annivVideoInput.click());
    annivVideoInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []).slice(0, 3);
      if (!files.length) return;
      files.forEach((file, idx) => {
        const url = URL.createObjectURL(file);
        const cleanName = file.name.replace(/\.[^/.]+$/, '').slice(0, 24);
        VIDEO_REELS[idx].customUrl = url;
        VIDEO_REELS[idx].title = `🎬 ${cleanName}`;
        const chipName = reelStrip.querySelector(`.reel-chip[data-reel="${idx}"] .reel-name`);
        if (chipName) chipName.textContent = cleanName;
      });
      selectVideoReel(0);
    });

    // Golden Starlight Anniversary Letter Reveal
    openAnnivLetterBtn.addEventListener('click', () => {
      annivSealCover.classList.add('hidden');
      annivLetterContent.classList.add('open');
      requestAnimationFrame(() => {
        annivLetterContent.classList.add('revealed');
      });
      spawnAnniversarySparkles(12);
    });

    // Interactive Constellation of Promises (Somalia <-> Arba Minch Star Map)
    const PROMISE_STARS = [
      { nx: 0.16, ny: 0.30, label: 'Star I • Somalia', text: '"No matter how busy life gets, my thoughts always return to you first."' },
      { nx: 0.32, ny: 0.56, label: 'Star II • Patience', text: '"Every kilometer between us is only teaching us how unbreakable we are."' },
      { nx: 0.48, ny: 0.28, label: 'Star III • Laughter', text: '"I promise to always protect your smile and be your safe place."' },
      { nx: 0.64, ny: 0.62, label: 'Star IV • Devotion', text: '"Tahsas 21 is my favorite day — because choosing you changed my life."' },
      { nx: 0.82, ny: 0.36, label: 'Star V • Arba Minch ❤️', text: '"Until we celebrate every birthday and anniversary in each other\'s arms forever."' }
    ];
    let litStars = new Set([0]);
    let selectedStarIdx = 0;
    let shootingStars = [];
    let constellationAnimId = null;

    function resizeConstellationCanvas() {
      const rect = constellationWrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      constellationCanvas.width = Math.floor(rect.width * dpr);
      constellationCanvas.height = Math.floor(rect.height * dpr);
    }

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * 0.6 + 0.1,
        y: Math.random() * 0.3 + 0.05,
        vx: 0.014,
        vy: 0.008,
        life: 1
      });
    }

    function renderConstellation(time) {
      constellationAnimId = requestAnimationFrame(renderConstellation);
      if (!anniversaryContent.classList.contains('active')) return;
      const w = constellationCanvas.width;
      const h = constellationCanvas.height;
      if (!w || !h) return;

      constellationCtx.clearRect(0, 0, w, h);

      // Subtle background micro-stars
      for (let i = 0; i < 42; i++) {
        const sx = (Math.sin(i * 31.7) * 0.5 + 0.5) * w;
        const sy = (Math.cos(i * 17.9) * 0.5 + 0.5) * h;
        const tw = 0.3 + 0.7 * Math.abs(Math.sin(time * 0.0015 + i));
        constellationCtx.fillStyle = `rgba(226, 232, 240, ${0.35 * tw})`;
        constellationCtx.beginPath();
        constellationCtx.arc(sx, sy, 1.4, 0, Math.PI * 2);
        constellationCtx.fill();
      }

      // Shooting stars
      shootingStars = shootingStars.filter(s => s.life > 0.02);
      shootingStars.forEach(s => {
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.03;
        constellationCtx.strokeStyle = `rgba(254, 243, 199, ${s.life})`;
        constellationCtx.lineWidth = 2;
        constellationCtx.beginPath();
        constellationCtx.moveTo(s.x * w, s.y * h);
        constellationCtx.lineTo((s.x - s.vx * 5) * w, (s.y - s.vy * 5) * h);
        constellationCtx.stroke();
      });

      // Glowing constellation lines between stars
      for (let i = 0; i < PROMISE_STARS.length - 1; i++) {
        const a = PROMISE_STARS[i];
        const b = PROMISE_STARS[i + 1];
        const bothLit = litStars.has(i) && litStars.has(i + 1);
        constellationCtx.strokeStyle = bothLit
          ? 'rgba(245, 211, 128, 0.78)'
          : 'rgba(125, 211, 252, 0.22)';
        constellationCtx.lineWidth = bothLit ? 2.4 : 1.2;
        constellationCtx.setLineDash(bothLit ? [] : [5, 6]);
        constellationCtx.beginPath();
        constellationCtx.moveTo(a.nx * w, a.ny * h);
        constellationCtx.lineTo(b.nx * w, b.ny * h);
        constellationCtx.stroke();
      }
      constellationCtx.setLineDash([]);

      // Draw each interactive promise star
      PROMISE_STARS.forEach((star, idx) => {
        const x = star.nx * w;
        const y = star.ny * h;
        const isLit = litStars.has(idx);
        const isSelected = selectedStarIdx === idx;
        const pulse = 1 + Math.sin(time * 0.004 + idx) * 0.16;

        const haloR = (isSelected ? 26 : isLit ? 20 : 16) * pulse;
        const grad = constellationCtx.createRadialGradient(x, y, 2, x, y, haloR);
        grad.addColorStop(0, isLit ? 'rgba(254, 243, 199, 0.95)' : 'rgba(125, 211, 252, 0.65)');
        grad.addColorStop(0.45, isLit ? 'rgba(245, 211, 128, 0.32)' : 'rgba(125, 211, 252, 0.16)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        constellationCtx.fillStyle = grad;
        constellationCtx.beginPath();
        constellationCtx.arc(x, y, haloR, 0, Math.PI * 2);
        constellationCtx.fill();

        // Crisp 4-point star core
        constellationCtx.fillStyle = isLit ? '#fef3c7' : '#bae6fd';
        constellationCtx.beginPath();
        constellationCtx.arc(x, y, isSelected ? 6.5 : 5, 0, Math.PI * 2);
        constellationCtx.fill();
      });

      // City labels at start & end of constellation
      const fontPx = Math.max(12, Math.round(w * 0.025));
      constellationCtx.font = `600 ${fontPx}px "Plus Jakarta Sans", sans-serif`;
      constellationCtx.fillStyle = 'rgba(245, 211, 128, 0.85)';
      constellationCtx.textAlign = 'center';
      constellationCtx.fillText('Somalia', PROMISE_STARS[0].nx * w, PROMISE_STARS[0].ny * h + 28);
      constellationCtx.fillText('Arba Minch ❤️', PROMISE_STARS[4].nx * w, PROMISE_STARS[4].ny * h + 28);
    }

    constellationWrap.addEventListener('click', (e) => {
      const rect = constellationCanvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;

      let closestIdx = -1;
      let minDist = 0.16;
      PROMISE_STARS.forEach((star, idx) => {
        const d = Math.hypot(star.nx - nx, star.ny - ny);
        if (d < minDist) {
          minDist = d;
          closestIdx = idx;
        }
      });

      if (closestIdx === -1) {
        closestIdx = (selectedStarIdx + 1) % PROMISE_STARS.length;
      }

      selectedStarIdx = closestIdx;
      litStars.add(closestIdx);
      const chosen = PROMISE_STARS[closestIdx];
      promiseStarLabel.textContent = chosen.label;
      promiseStarText.textContent = chosen.text;
      spawnShootingStar();
    });

    function initAnniversaryExperience() {
      loadFilmSlides();
      resizeFilmCanvas();
      resizeConstellationCanvas();
      if (!annivInitialized) {
        annivInitialized = true;
        selectVideoReel(0);
        promiseStarLabel.textContent = PROMISE_STARS[0].label;
        promiseStarText.textContent = PROMISE_STARS[0].text;
        filmAnimId = requestAnimationFrame(renderMotionFilmLoop);
        constellationAnimId = requestAnimationFrame(renderConstellation);
      }
    }

    window.addEventListener('resize', () => {
      if (anniversaryContent.classList.contains('active')) {
        resizeFilmCanvas();
        resizeConstellationCanvas();
      }
    });

    export function initializeKeepsake() {
      requestAnimationFrame(animateStars);
      initThreeStage();
    }
