const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});
const revealElements = document.querySelectorAll(
  '.skill-card, .project-card, .service-card, .stat-item, .about-text, .about-details'
);
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});
const sendBtn  = document.getElementById('send-btn');
const formNote = document.getElementById('form-note');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      formNote.textContent = 'Please fill in all fields.';
      formNote.style.color = '#fc5c5c';
      return;
    }
    formNote.textContent = "Message sent! I'll get back to you soon.";
    formNote.style.color = '#7c5cfc';
    document.getElementById('name').value    = '';
    document.getElementById('email').value   = '';
    document.getElementById('message').value = '';
  });
}
alert("This is a portfolio website created by Dauntlessdd667. All the content, design, and code are original and created by me. Please do not copy or use any part of this website without my permission. Thank you for respecting my work!");