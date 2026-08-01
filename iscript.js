// ============================================================
// 1. BACKGROUND SVG HEARTS ANIMATION
// ============================================================
const colors = ["#C41E3A", "#E63B63", "#C2277B", "#F4A94A", "#3A0D22"];
const SVG_NS = 'http://www.w3.org/2000/svg';
const SVG_XLINK = "http://www.w3.org/1999/xlink";
const hearts = document.getElementById('hearts');

if (hearts) {
  let heartsRy = [];

  function useTheHeart(n) {
    let use = document.createElementNS(SVG_NS, 'use');
    use.n = n;
    use.setAttributeNS(SVG_XLINK, 'xlink:href', '#heart');
    use.setAttributeNS(null, 'transform', `scale(${use.n})`);
    use.setAttributeNS(null, 'fill', colors[n % colors.length]);
    use.setAttributeNS(null, 'x', -69);
    use.setAttributeNS(null, 'y', -69);
    use.setAttributeNS(null, 'width', 138);
    use.setAttributeNS(null, 'height', 138);
    
    heartsRy.push(use);
    hearts.appendChild(use);
  }

  for (let n = 18; n >= 0; n--) {
    useTheHeart(n);
  }

  function Frame() {
    window.requestAnimationFrame(Frame);
    for (let i = 0; i < heartsRy.length; i++) {
      if (heartsRy[i].n < 18) {
        heartsRy[i].n += 0.01;
      } else {
        heartsRy[i].n = 0;
        hearts.appendChild(heartsRy[i]);
      }
      heartsRy[i].setAttributeNS(null, 'transform', `scale(${heartsRy[i].n})`);
    }
  }

  Frame();
}

// ============================================================
// 2. SPAWN FLOATING HEART ON CLICK
// ============================================================
window.addEventListener('click', (e) => {
  // Prevent effect if clicking directly on buttons or links
  if (e.target.closest('a') || e.target.closest('button')) return;

  const heart = document.createElement('div');
  heart.className = 'click-heart';
  heart.innerHTML = '💖';
  heart.style.left = `${e.clientX}px`;
  heart.style.top = `${e.clientY}px`;
  
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 750);
});

// ============================================================
// 3. INTERACTIVE FLOWER MODAL LOGIC (HIDDEN COUNTER)
// ============================================================
(function() {
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const modalTitle = document.getElementById('modalTitle');
  const flowerModal = document.getElementById('flowerModal');
  const mainContent = document.getElementById('flowerMainContent');
  const modalIcon = document.getElementById('modalIcon');

  let yesClickCount = 0;
  const REQUIRED_CLICKS = 10;
  let currentScale = 1;

  // Messages that change as she clicks YES (no numbers shown)
  const yesMessages = [
    "💕 Almost there...",
    "💖 Just a little more...",
    "✨ You're doing great!",
    "🌹 Keep going...",
    "💗 One more time!",
    "🌸 You're almost there!",
    "💝 So close...",
    "🌺 Just a few more...",
    "💖 Last one!",
    "🌹 Here they come!"
  ];

  // Function to move No button to random screen coordinates
  function moveNoButtonAllOverScreen() {
    const btnWidth = noBtn.offsetWidth || 100;
    const btnHeight = noBtn.offsetHeight || 45;

    const padding = 20;
    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.zIndex = '100005';
  }

  // No button runs away on hover/touch
  if (noBtn) {
    noBtn.addEventListener('mouseover', function(e) {
      moveNoButtonAllOverScreen();
    });
    
    noBtn.addEventListener('touchstart', function(e) {
      e.preventDefault();
      moveNoButtonAllOverScreen();
    });
  }

  // Yes button logic - hidden counter
  if (yesBtn) {
    yesBtn.addEventListener('click', function() {
      yesClickCount++;
      
      if (yesClickCount < REQUIRED_CLICKS) {
        // Change the title to encourage her (no numbers shown)
        modalTitle.textContent = yesMessages[yesClickCount - 1];
        
        // Make the Yes button grow slightly
        currentScale += 0.08;
        yesBtn.style.transform = `scale(${currentScale})`;
        
        // Change icon occasionally for fun
        if (yesClickCount === 3) modalIcon.textContent = '💖';
        if (yesClickCount === 5) modalIcon.textContent = '✨';
        if (yesClickCount === 7) modalIcon.textContent = '🌹';
        if (yesClickCount === 9) modalIcon.textContent = '💗';
        
        // Small pop effect on the button
        yesBtn.style.transition = 'transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        
      } else {
        // REACHED 10 CLICKS - OPEN THE FLOWERS!
        yesBtn.textContent = '🌸 Opening...';
        yesBtn.style.transform = 'scale(0.95)';
        
        // Hide modal with animation
        flowerModal.style.opacity = '0';
        
        setTimeout(() => {
          flowerModal.style.display = 'none';
          mainContent.classList.remove('hidden');
          mainContent.classList.add('fade-in');
          
          // Create celebration
          createCelebration();
        }, 400);
      }
    });
  }

  // Celebration function
  function createCelebration() {
    const emojis = ['🌸', '🌺', '🌷', '🌹', '💐', '✨', '💖', '🌻', '🌼'];
    for (let i = 0; i < 40; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `
          position: fixed;
          pointer-events: none;
          font-size: ${Math.random() * 2.5 + 1.5}rem;
          left: ${Math.random() * 100}vw;
          top: -20px;
          z-index: 9999;
          animation: floatDown ${Math.random() * 4 + 2}s linear forwards;
        `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 6000);
      }, i * 80);
    }
  }

  // Add floatDown animation if not exists
  if (!document.getElementById('floatDownStyle')) {
    const style = document.createElement('style');
    style.id = 'floatDownStyle';
    style.textContent = `
      @keyframes floatDown {
        0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
        100% { transform: translateY(110vh) rotate(720deg) scale(0.3); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

})();

// ============================================================
// 4. MUSIC PLAYER - Mobile Optimized (WORKS ON ALL DEVICES)
// ============================================================
(function() {
  const audio = document.getElementById('bgMusic');
  const toggleBtn = document.getElementById('musicToggle');
  const musicIcon = document.getElementById('musicIcon');
  
  if (!audio || !toggleBtn) {
    console.error('Music elements not found');
    return;
  }
  
  let isPlaying = false;
  let isReady = false;
  let musicStarted = false;
  let restoreAttempted = false;
  let playAttempts = 0;
  const MAX_ATTEMPTS = 5;

  // ============================================================
  // FORCE AUDIO TO LOAD ON MOBILE
  // ============================================================
  function forceLoadAudio() {
    audio.load();
    audio.volume = 1.0;
    
    try {
      const silentBuffer = audio.cloneNode();
      silentBuffer.volume = 0;
      silentBuffer.play().then(() => {
        silentBuffer.pause();
        console.log('🔊 Audio context awakened');
      }).catch(() => {});
    } catch(e) {}
  }

  // ============================================================
  // CHECK IF AUDIO IS READY
  // ============================================================
  function checkAudioReady() {
    if (audio.readyState >= 2) {
      isReady = true;
      console.log('✅ Audio loaded and ready');
      return true;
    }
    return false;
  }

  audio.addEventListener('canplaythrough', function() {
    isReady = true;
    console.log('✅ Audio can play through');
  });

  audio.addEventListener('loadeddata', function() {
    isReady = true;
    console.log('✅ Audio data loaded');
  });

  audio.addEventListener('error', function(e) {
    console.error('❌ Audio error:', e);
    if (musicIcon) musicIcon.textContent = '⚠️';
  });

  // ============================================================
  // PLAY MUSIC - Multiple attempts
  // ============================================================
  function playMusic() {
    if (musicStarted) {
      console.log('🎵 Music already started');
      return true;
    }
    
    if (!isReady) {
      console.log('⏳ Audio not ready, attempting to load...');
      forceLoadAudio();
      setTimeout(() => {
        if (!musicStarted) playMusic();
      }, 500);
      return false;
    }

    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise.then(() => {
        isPlaying = true;
        musicStarted = true;
        toggleBtn.classList.add('playing');
        toggleBtn.classList.remove('muted');
        if (musicIcon) musicIcon.textContent = '🔊';
        
        localStorage.setItem('musicStarted', 'true');
        localStorage.setItem('musicPlaying', 'true');
        localStorage.setItem('musicTime', '0');
        
        console.log('🎵 Music started successfully!');
        return true;
      }).catch(e => {
        console.log('❌ Playback error:', e.name, e.message);
        
        if (playAttempts < MAX_ATTEMPTS) {
          playAttempts++;
          console.log(`🔄 Retry ${playAttempts}/${MAX_ATTEMPTS}`);
          
          if (e.name === 'NotAllowedError') {
            console.log('👆 User interaction needed');
            musicIcon.textContent = '🎵';
            toggleBtn.classList.add('pulse');
          } else if (e.name === 'AbortError') {
            audio.load();
            setTimeout(playMusic, 300);
          } else {
            setTimeout(playMusic, 500);
          }
        } else {
          console.log('❌ Max attempts reached');
          musicIcon.textContent = '🔇';
        }
        return false;
      });
    }
    return false;
  }

  // ============================================================
  // START ON USER INTERACTION (CLICK OR TOUCH)
  // ============================================================
  function startMusicOnUserInteraction() {
    if (musicStarted) return;
    
    console.log('👆 User interaction detected - starting music');
    
    if (!isReady) {
      forceLoadAudio();
      setTimeout(() => {
        if (!musicStarted) playMusic();
      }, 300);
    } else {
      playMusic();
    }
  }

  // ============================================================
  // TOGGLE MUSIC
  // ============================================================
  function toggleMusic() {
    if (!isReady) {
      forceLoadAudio();
      setTimeout(toggleMusic, 300);
      return;
    }

    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      toggleBtn.classList.remove('playing');
      toggleBtn.classList.add('muted');
      if (musicIcon) musicIcon.textContent = '🔇';
      localStorage.setItem('musicPlaying', 'false');
      localStorage.setItem('musicTime', audio.currentTime);
      console.log('⏸️ Music paused');
    } else {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          isPlaying = true;
          toggleBtn.classList.add('playing');
          toggleBtn.classList.remove('muted');
          if (musicIcon) musicIcon.textContent = '🔊';
          localStorage.setItem('musicPlaying', 'true');
          console.log('▶️ Music resumed');
        }).catch(e => {
          console.log('❌ Playback error:', e);
        });
      }
    }
  }

  // ============================================================
  // RESTORE MUSIC STATE
  // ============================================================
  function restoreMusicState() {
    const savedStarted = localStorage.getItem('musicStarted');
    const savedPlaying = localStorage.getItem('musicPlaying');
    const savedTime = parseFloat(localStorage.getItem('musicTime')) || 0;
    
    console.log('🔄 Restoring music state:', { savedStarted, savedPlaying, savedTime });

    if (savedStarted === 'true') {
      musicStarted = true;
      audio.currentTime = savedTime;
      
      if (savedPlaying === 'true') {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            isPlaying = true;
            toggleBtn.classList.add('playing');
            toggleBtn.classList.remove('muted');
            if (musicIcon) musicIcon.textContent = '🔊';
            console.log('🔄 Music restored and playing at:', savedTime);
          }).catch(() => {
            console.log('⏳ Waiting for user interaction to resume');
            toggleBtn.classList.add('muted');
            if (musicIcon) musicIcon.textContent = '🔇';
          });
        }
      } else {
        isPlaying = false;
        toggleBtn.classList.add('muted');
        if (musicIcon) musicIcon.textContent = '🔇';
        console.log('🔄 Music restored in paused state at:', savedTime);
      }
    } else {
      console.log('🎵 Music not started yet - waiting for first click');
      toggleBtn.classList.add('muted');
      if (musicIcon) musicIcon.textContent = '🔊';
    }
  }

  // ============================================================
  // SAVE STATE PERIODICALLY
  // ============================================================
  setInterval(() => {
    if (isPlaying && isReady) {
      localStorage.setItem('musicTime', audio.currentTime);
    }
  }, 1000);

  window.addEventListener('beforeunload', function() {
    if (isReady) {
      localStorage.setItem('musicTime', audio.currentTime);
    }
    localStorage.setItem('musicPlaying', isPlaying ? 'true' : 'false');
  });

  // ============================================================
  // EVENT LISTENERS - Multiple triggers for mobile
  // ============================================================
  
  forceLoadAudio();
  
  setTimeout(() => {
    if (!restoreAttempted) {
      restoreAttempted = true;
      restoreMusicState();
    }
  }, 500);

  const interactionEvents = ['click', 'touchstart', 'touchend', 'scroll'];
  
  interactionEvents.forEach(eventType => {
    document.addEventListener(eventType, function(e) {
      if (e.target.closest('.back-btn')) return;
      if (e.target.closest('.music-toggle')) return;
      if (e.target.closest('a')) return;
      if (e.target.closest('button')) return;
      
      if (!musicStarted) {
        startMusicOnUserInteraction();
      }
    }, { passive: true });
  });

  toggleBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    e.preventDefault();
    
    if (!musicStarted) {
      startMusicOnUserInteraction();
    } else {
      toggleMusic();
    }
  });

  let scrollTriggered = false;
  document.addEventListener('scroll', function() {
    if (!scrollTriggered && !musicStarted) {
      scrollTriggered = true;
      startMusicOnUserInteraction();
    }
  }, { passive: true, once: true });

  if (!localStorage.getItem('musicStarted')) {
    toggleBtn.classList.add('pulse');
  }

  console.log('🎵 Music player initialized - Mobile optimized');

})();