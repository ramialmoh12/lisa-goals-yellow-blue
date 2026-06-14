const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const scrollTopButton = document.querySelector('.scroll-top');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 80));

    const update = () => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        return;
      }
      counter.textContent = current;
      requestAnimationFrame(update);
    };

    update();
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.35 });

document.querySelectorAll('[data-count]').forEach((counter) => counterObserver.observe(counter));

const sections = document.querySelectorAll('section[id]');
function setActiveLink() {
  let activeSection = null;
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 170 && rect.bottom >= 170) activeSection = section.id;
  });

  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeSection}`);
  });
}

const filters = document.querySelectorAll('.filter');
const galleryItems = document.querySelectorAll('.gallery-item');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;

    galleryItems.forEach((item) => {
      const show = selected === 'all' || item.dataset.category === selected;
      item.classList.toggle('hidden', !show);
    });
  });
});

const sparksContainer = document.querySelector('.stadium-sparks');
for (let i = 0; i < 34; i += 1) {
  const spark = document.createElement('span');
  spark.style.left = `${Math.random() * 100}%`;
  spark.style.animationDuration = `${7 + Math.random() * 10}s`;
  spark.style.animationDelay = `${Math.random() * 8}s`;
  spark.style.width = `${4 + Math.random() * 8}px`;
  spark.style.height = spark.style.width;
  sparksContainer.appendChild(spark);
}

window.addEventListener('scroll', () => {
  setActiveLink();
  scrollTopButton.classList.toggle('visible', window.scrollY > 550);
});

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

setActiveLink();
