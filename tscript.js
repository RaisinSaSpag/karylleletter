// ============================================================
// ZOOMING SVG HEARTS - SAME AS OTHER PAGES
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
// SPAWN FLOATING HEART ON CLICK
// ============================================================
window.addEventListener('click', (e) => {
  if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.gift-box')) return;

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

// Add click-heart styles dynamically
const heartStyle = document.createElement('style');
heartStyle.textContent = `
  .click-heart {
    position: fixed;
    pointer-events: none;
    font-size: 1.5rem;
    z-index: 99999;
    transform: translate(-50%, -50%);
    animation: popAndFloat 0.75s ease-out forwards;
  }
  @keyframes popAndFloat {
    0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5); }
    50% { transform: translate(-50%, -100%) scale(1.3); }
    100% { opacity: 0; transform: translate(-50%, -150%) scale(1); }
  }
`;
document.head.appendChild(heartStyle);

// ============================================================
// GIFT BOX LOGIC
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  const giftBox = document.getElementById('giftBox');
  const giftHint = document.getElementById('giftHint');
  const finalMessage = document.getElementById('typedText');
  
  let isOpen = false;
  let isRevealed = false;

  // The secret message
  const secretMessage = "You are my greatest adventure, my safest place, and my favorite person. Here's to forever, my love. ❤️";

  if (giftBox) {
    // Click to open
    giftBox.addEventListener('click', function(e) {
      e.stopPropagation();
      openGift();
    });

    // Keyboard support
    giftBox.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGift();
      }
    });
  }

  function openGift() {
    if (isOpen) return;
    isOpen = true;
    
    // Open the box
    giftBox.classList.add('open');
    
    // Hide hint
    if (giftHint) {
      giftHint.classList.add('hidden');
    }
    
    // Show message after animation
    setTimeout(() => {
      if (finalMessage) {
        finalMessage.textContent = secretMessage;
        finalMessage.classList.add('show');
        
        // Create floating hearts celebration
        createCelebration();
      }
    }, 800);
  }

  function createCelebration() {
    const emojis = ['💖', '❤️', '💕', '💗', '✨', '🎉', '🥂', '💝'];
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `
          position: fixed;
          pointer-events: none;
          font-size: ${Math.random() * 2 + 1}rem;
          left: ${Math.random() * 100}vw;
          top: -20px;
          z-index: 9999;
          animation: floatDown ${Math.random() * 3 + 2}s linear forwards;
        `;
        document.body.appendChild(el);
        
        setTimeout(() => el.remove(), 5000);
      }, i * 100);
    }
  }

  // Add floatDown animation
  const floatStyle = document.createElement('style');
  floatStyle.textContent = `
    @keyframes floatDown {
      0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
      100% { transform: translateY(110vh) rotate(720deg) scale(0.3); opacity: 0; }
    }
  `;
  document.head.appendChild(floatStyle);

  // ============================================================
  // PHOTO ALBUM ANIMATION - Intersection Observer
  // ============================================================
  const photoItems = document.querySelectorAll('.photo-item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  photoItems.forEach(item => {
    // Set initial state
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(item);
  });

  console.log('Photo Album page loaded! ❤️');
});

// ============================================================
// MUSIC PLAYER - Mobile Optimized (WORKS ON ALL DEVICES)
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