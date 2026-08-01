// ============================================================
// ZOOMING SVG HEARTS - EXACT SAME AS LANDING PAGE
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
// SPAWN FLOATING HEART ON CLICK - SAME AS LANDING PAGE
// ============================================================
window.addEventListener('click', (e) => {
  // Prevent effect if clicking directly on buttons or links
  if (e.target.closest('a') || e.target.closest('button')) return;
  // Prevent on back button
  if (e.target.closest('.back-btn')) return;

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
// PASSWORD PROTECTION LOGIC
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
  console.log("Letter page loaded!");

  // Password elements
  const passwordOverlay = document.getElementById("passwordOverlay");
  const passwordInput = document.getElementById("passwordInput");
  const unlockBtn = document.getElementById("unlockBtn");
  const passwordError = document.getElementById("passwordError");
  
  // Envelope elements
  const envelopeModal = document.getElementById("envelopeModal");
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const envelope = document.getElementById("envelope");
  const letterMainContent = document.getElementById("letterMainContent");
  const closeLetterBtn = document.getElementById("closeLetterBtn");
  
  // The secret password (our special date)
  const CORRECT_PASSWORD = "073125";
  
  let isUnlocked = false;
  let isOpened = false;
  
  // Check if password was already entered in this session
  if (sessionStorage.getItem('letterUnlocked') === 'true') {
    isUnlocked = true;
    if (passwordOverlay) {
      passwordOverlay.classList.add('hidden');
    }
    // Show envelope immediately
    if (envelopeModal) {
      envelopeModal.style.display = 'flex';
    }
    initializeLetter();
  } else {
    // Initially hide envelope until password is entered
    if (envelopeModal) {
      envelopeModal.style.display = 'none';
    }
  }
  
  // UNLOCK FUNCTION
  function tryUnlock() {
    const enteredPassword = passwordInput.value.trim();
    
    if (enteredPassword === CORRECT_PASSWORD) {
      // Correct password!
      isUnlocked = true;
      passwordError.classList.remove('show');
      passwordInput.classList.remove('error');
      
      // Store in session so they don't have to re-enter
      sessionStorage.setItem('letterUnlocked', 'true');
      
      // Animate success
      passwordInput.classList.add('password-success');
      unlockBtn.textContent = '✨ Opening...';
      
      setTimeout(() => {
        if (passwordOverlay) {
          passwordOverlay.classList.add('hidden');
        }
        // Show the envelope after password is correct
        if (envelopeModal) {
          envelopeModal.style.display = 'flex';
          envelopeModal.classList.add('fade-in');
        }
        initializeLetter();
      }, 600);
      
    } else {
      // Wrong password
      passwordError.classList.add('show');
      passwordInput.classList.add('error');
      passwordInput.value = '';
      passwordInput.focus();
      
      // Shake animation handled by CSS
      setTimeout(() => {
        passwordInput.classList.remove('error');
      }, 500);
    }
  }
  
  // UNLOCK BUTTON CLICK
  if (unlockBtn) {
    unlockBtn.addEventListener('click', tryUnlock);
  }
  
  // ENTER KEY ON PASSWORD INPUT
  if (passwordInput) {
    passwordInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        tryUnlock();
      }
    });
    
    // Auto-focus the password input
    setTimeout(() => {
      passwordInput.focus();
    }, 500);
  }
  
  // ============================================================
  // LETTER FUNCTION (called after password is correct)
  // ============================================================
  function initializeLetter() {
    console.log("Letter unlocked!");

    // ENVELOPE OPEN LOGIC
    if (envelope) {
      envelope.addEventListener("click", function(e) {
        e.stopPropagation();
        e.preventDefault();
        console.log("Envelope clicked!");
        
        if (isOpened) {
          console.log("Already opened");
          return;
        }
        
        if (!envelopeWrapper) {
          console.log("No wrapper found");
          return;
        }
        
        console.log("Opening envelope...");
        isOpened = true;
        envelopeWrapper.classList.add("open");

        setTimeout(function() {
          console.log("Showing letter...");
          if (envelopeModal) {
            envelopeModal.style.display = 'none';
          }
          if (letterMainContent) {
            letterMainContent.classList.add("visible");
            letterMainContent.classList.add("fade-in");
          }
        }, 2000);
      });
    }

    // CLOSE LETTER BUTTON
    if (closeLetterBtn) {
      closeLetterBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        console.log("Closing letter...");
        
        if (letterMainContent) {
          letterMainContent.classList.remove("visible");
          letterMainContent.classList.remove("fade-in");
        }
        if (envelopeModal) {
          envelopeModal.style.display = 'flex';
          envelopeModal.classList.remove('hidden');
        }
        if (envelopeWrapper) {
          envelopeWrapper.classList.remove("open");
        }
        isOpened = false;
      });
    }

    // ============================================================
    // BACK BUTTON - FIXED: Ensures navigation works
    // ============================================================
    const backButton = document.getElementById("backButton");
    if (backButton) {
      backButton.addEventListener("click", function(e) {
        // Don't prevent default - let the link work naturally
        console.log("🔙 Back button clicked - navigating to index.html");
        // Reset the unlock status when going back
        sessionStorage.removeItem('letterUnlocked');
        // The href="index.html" will handle navigation
      });
    }

    console.log("Letter page ready!");
  }
});

// ============================================================
// PHOTO FRAME - Handle missing image with placeholder
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  const photo = document.getElementById('letterPhoto');
  if (photo) {
    // Check if image failed to load
    photo.addEventListener('error', function() {
      // Hide the broken image
      this.style.display = 'none';
      
      // Find the container
      const container = this.closest('.photo-frame-border');
      if (container) {
        // Check if placeholder already exists
        let placeholder = container.querySelector('.photo-placeholder-fallback');
        if (!placeholder) {
          // Create placeholder
          placeholder = document.createElement('div');
          placeholder.className = 'photo-placeholder-fallback';
          placeholder.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 200px; background: linear-gradient(135deg, #f5f0eb, #e8ddd0); border-radius: 15px; padding: 30px 20px; color: #666; gap: 10px; width: 100%;">
              <span style="font-size: 3rem; display: block;">💕</span>
              <span style="font-family: 'Dancing Script', cursive; font-size: 1.2rem; color: #C41E3A;">Our Beautiful Memory</span>
              <span style="font-size: 0.85rem; opacity: 0.6;">Add your photo here</span>
              <span style="font-size: 0.75rem; opacity: 0.4; margin-top: 4px;">📸 images/your-photo.jpg</span>
            </div>
          `;
          container.appendChild(placeholder);
        }
      }
    });

    // If the image has no src or empty src, trigger error
    if (!photo.src || photo.src === '' || photo.src === window.location.href) {
      photo.dispatchEvent(new Event('error'));
    }
  }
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
    // This trick works on Safari and Chrome mobile
    audio.load();
    audio.volume = 1.0;
    
    // Try to play a silent buffer to "wake up" the audio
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
      // Try again after a short delay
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
        
        // Retry with different approach
        if (playAttempts < MAX_ATTEMPTS) {
          playAttempts++;
          console.log(`🔄 Retry ${playAttempts}/${MAX_ATTEMPTS}`);
          
          // Try different approaches based on browser
          if (e.name === 'NotAllowedError') {
            // User must interact first - this is normal on mobile
            console.log('👆 User interaction needed');
            musicIcon.textContent = '🎵';
            toggleBtn.classList.add('pulse');
          } else if (e.name === 'AbortError') {
            // Try reloading
            audio.load();
            setTimeout(playMusic, 300);
          } else {
            // Generic retry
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
    
    // Force audio to be ready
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
          // Retry on next click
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

  // Save on page unload
  window.addEventListener('beforeunload', function() {
    if (isReady) {
      localStorage.setItem('musicTime', audio.currentTime);
    }
    localStorage.setItem('musicPlaying', isPlaying ? 'true' : 'false');
  });

  // ============================================================
  // EVENT LISTENERS - Multiple triggers for mobile
  // ============================================================
  
  // Force load audio on page load
  forceLoadAudio();
  
  // Try to restore state after a moment
  setTimeout(() => {
    if (!restoreAttempted) {
      restoreAttempted = true;
      restoreMusicState();
    }
  }, 500);

  // START ON ANY USER INTERACTION
  const interactionEvents = ['click', 'touchstart', 'touchend', 'scroll'];
  
  interactionEvents.forEach(eventType => {
    document.addEventListener(eventType, function(e) {
      // Don't trigger on interactive elements
      if (e.target.closest('.back-btn')) return;
      if (e.target.closest('.music-toggle')) return;
      if (e.target.closest('a')) return;
      if (e.target.closest('button')) return;
      
      if (!musicStarted) {
        startMusicOnUserInteraction();
      }
    }, { passive: true });
  });

  // Toggle button - always works
  toggleBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    e.preventDefault();
    
    if (!musicStarted) {
      startMusicOnUserInteraction();
    } else {
      toggleMusic();
    }
  });

  // Also listen for the first scroll (common on mobile)
  let scrollTriggered = false;
  document.addEventListener('scroll', function() {
    if (!scrollTriggered && !musicStarted) {
      scrollTriggered = true;
      startMusicOnUserInteraction();
    }
  }, { passive: true, once: true });

  // ============================================================
  // VISUAL INDICATOR - Show that music is waiting
  // ============================================================
  if (!localStorage.getItem('musicStarted')) {
    toggleBtn.classList.add('pulse');
  }

  console.log('🎵 Music player initialized - Mobile optimized');

})();