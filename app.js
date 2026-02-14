document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');
const header = document.querySelector('.site-header');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (event) => {
    const isNavTarget = navList.contains(event.target);
    const isToggleTarget = navToggle.contains(event.target);
    if (!isNavTarget && !isToggleTarget) {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const links = Array.from(document.querySelectorAll('.nav-list a'));
const sections = links
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

links.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || !targetId.startsWith('#')) return;

    event.preventDefault();
    const target = document.querySelector(targetId);
    if (!target) return;

    const y = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 0) - 8;
    window.scrollTo({ top: y, behavior: 'smooth' });

    navList?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

function syncActiveLink() {
  const position = window.scrollY + (header?.offsetHeight ?? 0) + 70;
  let activeId = null;

  for (const section of sections) {
    if (section.offsetTop <= position && section.offsetTop + section.offsetHeight > position) {
      activeId = section.id;
      break;
    }
  }

  links.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
  });

  sections.forEach((section) => {
    section.classList.toggle('is-active', section.id === activeId);
  });
}

window.addEventListener('scroll', syncActiveLink, { passive: true });
syncActiveLink();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
  observer.observe(el);
});

const popTargets = document.querySelectorAll(
  '.hero-summary, .hero-actions, .impact-grid li, .contact-strip li, .section h2'
);

popTargets.forEach((el, index) => {
  el.classList.add('pop-item');
  el.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
});

const popObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('is-popped', entry.isIntersecting);
  });
}, { threshold: 0.2 });

popTargets.forEach((el) => popObserver.observe(el));

const typedEl = document.getElementById('typed');
if (typedEl && window.Typed) {
  new Typed('#typed', {
    strings: [
      'Incident-Ready Production Engineer',
      'Cloud, DevOps & SRE Engineer',
      'Kubernetes and Platform Reliability Builder',
      'CI/CD and Infrastructure Automation Specialist',
      'Observability-First Systems Engineer'
    ],
    typeSpeed: 45,
    backSpeed: 24,
    backDelay: 1800,
    loop: true
  });
}
