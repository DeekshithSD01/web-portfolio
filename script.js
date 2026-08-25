/* ==========================================================================
   DEEKSHITH S D - PORTFOLIO INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Theme Switcher (Dark / Light Mode)
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Check saved theme in localStorage
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('portfolio-theme', 'dark');
    }
  });

  // ------------------------------------------------------------------------
  // 2. Mobile Menu Toggle
  // ------------------------------------------------------------------------
  const mobileToggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  mobileToggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileToggleBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  });

  // Close mobile nav when clicking any nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = mobileToggleBtn.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  });

  // ------------------------------------------------------------------------
  // 3. Photo Upload / Replacement Preview
  // ------------------------------------------------------------------------
  const photoUploadInput = document.getElementById('photo-upload');
  const profileImg = document.getElementById('profile-img');

  if (photoUploadInput && profileImg) {
    photoUploadInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          profileImg.src = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // ------------------------------------------------------------------------
  // 4. Interactive Pomodoro Timer Widget
  // ------------------------------------------------------------------------
  const pomoTimerDisplay = document.getElementById('pomo-timer');
  const pomoStartBtn = document.getElementById('pomo-start');
  const pomoPauseBtn = document.getElementById('pomo-pause');
  const pomoResetBtn = document.getElementById('pomo-reset');
  const pomoModeBadge = document.getElementById('pomo-mode-badge');

  let pomoTimeLeft = 25 * 60; // 25 minutes in seconds
  let pomoInterval = null;
  let isWorkMode = true;

  function updatePomoDisplay() {
    const minutes = Math.floor(pomoTimeLeft / 60);
    const seconds = pomoTimeLeft % 60;
    pomoTimerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  function startPomoTimer() {
    if (pomoInterval !== null) return;
    
    pomoStartBtn.disabled = true;
    pomoPauseBtn.disabled = false;

    pomoInterval = setInterval(() => {
      if (pomoTimeLeft > 0) {
        pomoTimeLeft--;
        updatePomoDisplay();
      } else {
        clearInterval(pomoInterval);
        pomoInterval = null;
        // Toggle between Focus Work (25m) and Break (5m)
        isWorkMode = !isWorkMode;
        if (isWorkMode) {
          pomoTimeLeft = 25 * 60;
          pomoModeBadge.textContent = 'Focus Time';
          pomoModeBadge.style.backgroundColor = 'var(--accent-emerald)';
          alert('Break complete! Ready to focus again?');
        } else {
          pomoTimeLeft = 5 * 60;
          pomoModeBadge.textContent = 'Short Break';
          pomoModeBadge.style.backgroundColor = 'var(--accent-cyan)';
          alert('Pomodoro session completed! Time for a 5-minute break.');
        }
        updatePomoDisplay();
        pomoStartBtn.disabled = false;
        pomoPauseBtn.disabled = true;
      }
    }, 1000);
  }

  function pausePomoTimer() {
    clearInterval(pomoInterval);
    pomoInterval = null;
    pomoStartBtn.disabled = false;
    pomoPauseBtn.disabled = true;
  }

  function resetPomoTimer() {
    pausePomoTimer();
    isWorkMode = true;
    pomoTimeLeft = 25 * 60;
    pomoModeBadge.textContent = 'Focus Time';
    pomoModeBadge.style.backgroundColor = 'var(--accent-emerald)';
    updatePomoDisplay();
  }

  if (pomoStartBtn && pomoPauseBtn && pomoResetBtn) {
    pomoStartBtn.addEventListener('click', startPomoTimer);
    pomoPauseBtn.addEventListener('click', pausePomoTimer);
    pomoResetBtn.addEventListener('click', resetPomoTimer);
  }

  // ------------------------------------------------------------------------
  // 5. Contact Form Submission Handler
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      
      formStatus.className = 'form-status success';
      formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully. I will get back to you shortly.`;
      
      contactForm.reset();

      setTimeout(() => {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }, 6000);
    });
  }

  // ------------------------------------------------------------------------
  // 6. Active Nav Link on Scroll
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);
});
