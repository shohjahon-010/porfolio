document.addEventListener('DOMContentLoaded', function () {
  const burgerMenu = document.getElementById('burger-menu');
  const navLinks = document.querySelector('.nav-links');
  burgerMenu.addEventListener('click', function () {
      navLinks.classList.toggle('active');
  });

  // Calculate and show age
  function calculateAge(birthDate) {
      const today = new Date();
      const birth = new Date(birthDate);
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
          age--;
      }
      return age;
  }
  document.getElementById('age').textContent = calculateAge('2010-05-09') + " yosh";

  // Smooth scrolling for navigation links
  document.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', function (e) {
          const href = link.getAttribute('href');
          if (href.startsWith('#')) {
              e.preventDefault();
              document.querySelector(href).scrollIntoView({
                  behavior: 'smooth'
              });
              navLinks.classList.remove('active');
          }
      });
  });

  // Contact form submit (demo)
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const formMsg = document.getElementById('form-msg');
      if (!name || !email || !message) {
          formMsg.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
          formMsg.style.color = "#e53935";
          return;
      }
      setTimeout(function () {
          formMsg.textContent = "Xabaringiz muvaffaqiyatli yuborildi!";
          formMsg.style.color = "#1976d2";
          contactForm.reset();
      }, 700);
  });

  // Animate skills on scroll
  function isInViewport(el) {
      const rect = el.getBoundingClientRect();
      return (
          rect.top >= 0 &&
          rect.left >= 0 &&
          rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
          rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      );
  }
  const skillCards = document.querySelectorAll('.skill-card');
  function animateSkills() {
      skillCards.forEach(card => {
          if (isInViewport(card)) {
              card.style.transform = "scale(1.05)";
              card.style.boxShadow = "0 5px 28px rgba(25, 118, 210, 0.09)";
          } else {
              card.style.transform = "";
              card.style.boxShadow = "";
          }
      });
  }
  window.addEventListener('scroll', animateSkills);

  // Project cards hover effect for touch screens
  document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('touchstart', function () {
          card.classList.toggle('hover');
      });
  });
});