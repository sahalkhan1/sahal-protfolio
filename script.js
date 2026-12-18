
// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});


// Animated role text.
const roles = [
  'Mobile App Developer',
  'Flutter Developer',
  'Software Engineering Student'
];

const roleEl = document.getElementById('typedRole');

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];

  roleEl.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeRole, 85);
  }
  else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1400);
  }
  else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 38);
  }
  else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 250);
  }
}

typeRole();


// Mobile navigation.
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});


// Scroll progress.
const progress = document.getElementById('scrollProgress');

const sections = [
  ...document.querySelectorAll('main section[id]')
];

function updateScroll() {
  const max =
    document.documentElement.scrollHeight - window.innerHeight;

  progress.style.width =
    `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}

window.addEventListener('scroll', updateScroll, {
  passive: true
});

updateScroll();


// Active navigation section.
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle(
          'active',
          a.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, {
  rootMargin: '-35% 0px -55% 0px'
});

sections.forEach(section => {
  sectionObserver.observe(section);
});


// Contact form.
// Opens the visitor's email application.
document.getElementById('contactForm').addEventListener(
  'submit',
  event => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const subject = encodeURIComponent(
      `Portfolio message from ${data.get('name')}`
    );

    const body = encodeURIComponent(
      `Name: ${data.get('name')}\n` +
      `Email: ${data.get('email')}\n\n` +
      `${data.get('message')}`
    );

    window.location.href =
      `mailto:sahal7788.com@gmail.com?subject=${subject}&body=${body}`;

    document.getElementById('formNote').textContent =
      'Your email app should open with the message prepared.';
  }
);


// Automatically update copyright year.
document.getElementById('year').textContent =
  new Date().getFullYear();
                  