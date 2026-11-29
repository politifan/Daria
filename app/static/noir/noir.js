const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const welcome = document.querySelector('.welcome');

const legacySections = new Map([
  ['#services', '/services'],
  ['#portfolio', '/portfolio'],
  ['#training', '/training'],
  ['#contacts', '/contacts'],
  ['#booking', '/contacts#booking'],
  ['#reviews', '/contacts#reviews'],
  ['#shop', '/studio#shop'],
  ['#fortune', '/studio#gifts'],
]);
const movedSection = welcome && legacySections.get(location.hash);
if (movedSection) location.replace(movedSection);

if (welcome && !location.hash && !reducedMotion.matches) {
  let showWelcome = true;
  try {
    showWelcome = sessionStorage.getItem('pavlova-noir-welcomed') !== '1';
    sessionStorage.setItem('pavlova-noir-welcomed', '1');
  } catch {
    // Private browsing can block storage. The home screen still loads.
  }
  if (showWelcome) {
    welcome.hidden = false;
    window.setTimeout(() => { welcome.hidden = true; }, 1000);
  }
}

function initScrollReveals() {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('reveal-visible');
      observer.unobserve(target);
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('[data-reveal]').forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('reveal-armed');
    observer.observe(element);
  });
}

function initComparisons() {
  document.querySelectorAll('.comparison-range').forEach((range) => {
    const stage = range.closest('.comparison-stage');
    const update = () => {
      const split = range.valueAsNumber;
      stage.style.setProperty('--split', `${split}%`);
      range.setAttribute('aria-valuetext', `До: ${split}%, после: ${100 - split}%`);
    };
    range.addEventListener('input', update);
    range.addEventListener('change', update);
    window.addEventListener('pageshow', update);
    update();
  });
}

function initBooking() {
  const form = document.querySelector('.booking-form');
  if (!form) return;
  const channels = [...form.querySelectorAll('[data-draft]')].map((link) => [link, new URL(link.href)]);
  const select = form.elements.namedItem('service');
  const requested = new URLSearchParams(location.search).get('service');
  if (requested && Array.from(select.options).some(({ value }) => value === requested)) {
    select.value = requested;
  }

  const update = () => {
    const data = new FormData(form);
    const fields = [['name', 'Имя'], ['phone', 'Телефон'], ['service', 'Интересует'], ['note', 'Комментарий']];
    const message = ['Дарья, здравствуйте! Хочу обсудить запись.'];
    for (const [key, label] of fields) {
      const value = String(data.get(key) ?? '').trim();
      if (value) message.push(`${label}: ${value}`);
    }
    for (const [anchor, url] of channels) {
      url.searchParams.set('text', message.join('\n'));
      anchor.href = url.href;
    }
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  window.addEventListener('pageshow', update);
  update();
}

function initGiftWheel() {
  const button = document.querySelector('[data-spin]');
  if (!button) return;
  const wheel = document.querySelector('.wheel');
  const result = document.querySelector('.gift-result');
  const prizes = Array.from(document.querySelectorAll('.gift-list li'), (item) => item.textContent);
  const step = 360 / prizes.length;
  let angle = 0;

  button.addEventListener('click', () => {
    button.disabled = true;
    const index = Math.floor(Math.random() * prizes.length);
    const offset = (360 - (index + 0.5) * step - (angle % 360) + 360) % 360;
    angle += 4 * 360 + offset;
    wheel.style.transform = `rotate(${angle}deg)`;
    result.textContent = 'Колесо вращается…';

    window.setTimeout(() => {
      result.textContent = `Ваш подарок: ${prizes[index]}.`;
      button.disabled = false;
      button.textContent = 'Крутить ещё раз';
    }, reducedMotion.matches ? 0 : 1850);
  });
}

initScrollReveals();
initComparisons();
initBooking();
initGiftWheel();
