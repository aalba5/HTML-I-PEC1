import Typed from 'typed.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTypedText();
  initFilterButtons();
  initNewsletterForm();
  initSmoothScroll();
  initAccessibilityFeatures();
});


function initNavigation() {
  const navToggle = document.querySelector('.navbar-toggle');
  const navMenu = document.querySelector('.navbar-menu');

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';

    navMenu.classList.toggle('active');

    navToggle.setAttribute('aria-expanded', !isExpanded);
  });

  document.addEventListener('click', (event) => {
    if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });
}

function initTypedText() {
  const typedElement = document.querySelector('.typed-text');

  if (!typedElement) return;

  const options = {
    strings: [
      'Descubre España',
      'Explora Barcelona',
      'Vive Sevilla',
      'Disfruta Madrid',
      'Siente la magia'
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 2000,
    loop: true,
    showCursor: true,
    cursorChar: '|'
  };

  new Typed(typedElement, options);
}

function initFilterButtons() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const destinationItems = document.querySelectorAll('.destination-item');

  if (!filterButtons.length || !destinationItems.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      destinationItems.forEach(item => {
        const categories = item.dataset.category?.split(' ') || [];

        if (filter === 'all' || categories.includes(filter)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailInput = form.querySelector('input[type="email"]');
    const submitButton = form.querySelector('button[type="submit"]');

    if (!emailInput || !submitButton) return;

    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
      showNotification('Por favor, introduce un email válido', 'error');
      emailInput.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    setTimeout(() => {
      showNotification('¡Gracias por suscribirte! Te enviaremos las mejores ofertas.', 'success');
      form.reset();
      submitButton.disabled = false;
      submitButton.textContent = 'Suscribirse';
    }, 1500);
  });
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');

      if (href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        event.preventDefault();

        const offsetTop = target.offsetTop - 100;

        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });

        target.setAttribute('tabindex', '-1');
        target.focus();

        history.pushState(null, null, href);
      }
    });
  });
}

function initAccessibilityFeatures() {
  const skipLink = document.querySelector('.skip-link');

  if (skipLink) {
    skipLink.addEventListener('click', (event) => {
      event.preventDefault();
      const mainContent = document.querySelector('#main-content');

      if (mainContent) {
        mainContent.setAttribute('tabindex', '-1');
        mainContent.focus();
        mainContent.scrollIntoView();
      }
    });
  }

  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        validateInput(input);
      });
    });
  });
}

function validateInput(input) {
  if (input.hasAttribute('required') && !input.value.trim()) {
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.classList.remove('error');
    input.removeAttribute('aria-invalid');
  }
}

function showNotification(message, type = 'info') {
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.setAttribute('role', 'alert');
  notification.textContent = message;

  document.body.appendChild(notification);

  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 4px;
    z-index: 10000;
    max-width: 300px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    ${type === 'success' ? 'background: #27ae60; color: white;' : ''}
    ${type === 'error' ? 'background: #e74c3c; color: white;' : ''}
    ${type === 'info' ? 'background: #3498db; color: white;' : ''}
  `;

  setTimeout(() => {
    notification.remove();
  }, 5000);
}

if ('loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.dataset.src || img.src;
  });
} else {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        observer.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imageObserver.observe(img));
}