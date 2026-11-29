import { mkdir, writeFile } from 'node:fs/promises';
import { contact, courses, prizes, services, work } from './content.mjs';

const sections = [
  ['', 'Главная'],
  ['services', 'Услуги'],
  ['portfolio', 'Портфолио'],
  ['training', 'Обучение'],
  ['studio', 'Студия'],
  ['contacts', 'Контакты'],
];

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const linkTo = (base, page, fragment = '') => base + page + fragment;
const images = {
  'daria.jpg': '1.jpg',
  'color-texture.jpg': '2.jpg',
  'pigments.jpg': 'img1.jpg',
  'care.jpg': 'img3.jpg',
  'color-swatches.jpg': 'img4.jpg',
  'length-before.jpg': 'before_after/hairs_before.jpg',
  'length-after.jpg': 'before_after/hairs_after.jpg',
  'care-before.png': 'before_after/before_botox.png',
  'care-after.png': 'before_after/botox_after.PNG',
};
const photo = (base, image, alt = '', attributes = 'loading="lazy"') => `<img src="${base}static/img/${images[image]}" alt="${escape(alt)}" ${attributes}>`;
const button = (text, href, secondary = false) => `<a class="button${secondary ? ' button--secondary' : ''}" href="${escape(href)}">${escape(text)}</a>`;
const book = (base, topic = '', label = 'Записаться') => button(label, linkTo(base, 'contacts') + (topic ? '?service=' + encodeURIComponent(topic) : '') + '#booking');
const external = (title, url) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(title)}</a>`;

function nav(page, base) {
  return sections.slice(1).map(([id, title]) => `<a href="${linkTo(base, id)}"${id === page ? ' aria-current="page"' : ''}>${title}</a>`).join('');
}

function top(label, title, description) {
  return `<section class="page-intro wrap enter">
    <p class="eyebrow">${label}</p><h1>${title}</h1><p class="lead">${description}</p>
  </section>`;
}

function comparison(base, item, priority = false) {
  const label = `${item.name}: сравнение до и после`;
  const attributes = priority ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<figure class="comparison" data-reveal id="${item.id}">
    <div class="comparison-stage" style="--split: 50%">
      ${photo(base, item.after, `${item.name}: после`, attributes)}
      ${photo(base, item.before, `${item.name}: до`, `${attributes} class="comparison-before"`)}
      <span class="compare-label compare-label--before" aria-hidden="true">До</span>
      <span class="compare-label compare-label--after" aria-hidden="true">После</span>
      <span class="compare-divider" aria-hidden="true"><span class="compare-grip"><svg viewBox="0 0 28 20" width="26" height="19" fill="none"><path d="m10 5-5 5 5 5m8-10 5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>
      <input class="comparison-range" type="range" min="0" max="100" value="50" aria-label="${escape(label)}" aria-valuetext="До: 50%, после: 50%">
    </div>
    <figcaption><strong>${item.name}</strong><span>${item.note}</span></figcaption>
  </figure>`;
}

function home(base) {
  return `<section class="hero" data-hero>
    <div class="hero-light" aria-hidden="true"></div>
    <div class="hero-picture">${photo(base, 'daria.jpg', 'Дарья Павлова', 'fetchpriority="high" width="1320" height="1717"')}</div>
    <div class="hero-content wrap">
      <p class="eyebrow enter" style="--delay: 40ms">Дарья Павлова · Волгоград</p>
      <h1 class="enter" style="--delay: 110ms">Цвет, который<br>идёт вам.</h1>
      <p class="lead enter" style="--delay: 175ms">Окрашивание, наращивание и восстановление волос. Подберу оттенок и уход под ваши волосы.</p>
      <div class="actions enter" style="--delay: 240ms">${book(base)}${button('Смотреть работы', linkTo(base, 'portfolio'), true)}</div>
    </div>
  </section>
  <section class="wrap section">
    <div class="section-head" data-reveal><h2>Новый образ<br>в деталях.</h2><p>Сравните результат, перетаскивая ползунок.</p></div>
    <div class="home-feature">
      ${comparison(base, work[1])}
      <a class="feature cover-link" href="${linkTo(base, 'services')}" data-reveal>
        ${photo(base, 'pigments.jpg')}
        <div><p class="eyebrow">Услуги</p><h3>От оттенка<br>до ухода.</h3><span class="pill">Смотреть цены</span></div>
      </a>
    </div>
    <p class="more" data-reveal>${button('Все работы', linkTo(base, 'portfolio'), true)}</p>
  </section>
  <section class="wrap section">
    <a class="editorial-banner cover-link" href="${linkTo(base, 'training')}" data-reveal>
      <div>${photo(base, 'color-texture.jpg')}</div>
      <section><p class="eyebrow">Обучение</p><h2>От первого оттенка<br>до своей практики.</h2><p>Три курса с Дарьей. Колористика, реконструкция и наращивание.</p><span class="pill">Программы курсов</span></section>
    </a>
  </section>
  <div class="wrap section home-more">
    <a class="quiet-card" href="${linkTo(base, 'studio', '#shop')}" data-reveal><h3>Что есть в студии</h3><p>Уход, шоурум и волосы для наращивания.</p></a>
    <a class="quiet-card" href="${linkTo(base, 'studio', '#gifts')}" data-reveal><h3>Подарки</h3><p>Колесо фортуны и условия студии.</p></a>
    <a class="quiet-card" href="${linkTo(base, 'contacts', '#location')}" data-reveal><h3>Как добраться</h3><p>Волгоград, проспект Ленина, 102.</p></a>
  </div>`;
}

function servicesPage(base) {
  return `${top('Услуги', 'Ваш цвет.<br>Ваш уход.', 'Окрашивание, наращивание и восстановление. Точную стоимость Дарья подскажет на консультации.')}
  <section class="wrap service-grid" aria-label="Услуги и цены">${services.map((item) => `
    <article class="service-card${item.image ? ' with-photo' : ''}" id="${item.id}" data-reveal>
      ${item.image ? `<div class="service-image">${photo(base, item.image)}</div>` : ''}
      <div class="service-body"><h2>${item.name}</h2><p>${item.text}</p>${item.note ? `<p class="service-note">${item.note}</p>` : ''}
      <div class="service-end"><strong>от ${item.price}</strong>${book(base, item.name)}</div></div>
    </article>`).join('')}
  </section>`;
}

function portfolio(base) {
  return `${top('Портфолио', 'До и после.', 'Перетащите ползунок по фотографии. На клавиатуре используйте стрелки.')}
  <section class="wrap comparison-grid" aria-label="Работы до и после">${work.map((item, i) => comparison(base, item, i === 0)).join('')}</section>
  <section class="section wrap low-cta" data-reveal><h2>Обсудим ваш образ?</h2><div class="actions">${book(base)}${button('Посмотреть услуги', linkTo(base, 'services'), true)}</div></section>`;
}

function training(base) {
  return `${top('Обучение', 'Учиться у Дарьи.', 'Три курса по работе с волосами. После обучения вы получите сертификат.')}
  <div class="wrap courses">
    ${courses.map((course) => `
      <article class="course-card" id="${course.id}" data-reveal>
        <div class="course-picture">${photo(base, course.image)}</div>
        <div class="course-content">
          <h2>${course.name}</h2><p>${course.text}</p>
          <div class="course-meta"><strong>${course.price}</strong><span>${course.duration}</span></div>
          <details><summary>Программа курса</summary><ul>${course.program.map((part) => `<li>${part}</li>`).join('')}</ul></details>
          ${book(base, 'Курс «' + course.name + '»', 'Узнать даты')}
        </div>
      </article>`).join('')}
  </div>`;
}

function studio(base) {
  return `${top('В студии', 'Для ваших волос.', 'Средства для ухода, срезы для наращивания и шоурум на проспекте Ленина.')}
  <section class="wrap shop-grid" id="shop" aria-label="Ассортимент">
    <article class="quiet-card" data-reveal><h2>Профессиональный уход</h2><p>Шампуни, маски и средства, подобранные под ваши волосы.</p></article>
    <article class="quiet-card" data-reveal><h2>Шоурум вещей</h2><p>Наличие и ассортимент можно уточнить у Дарьи.</p></article>
    <article class="quiet-card" data-reveal><h2>Срезы для наращивания</h2><p>Подбор оттенка, текстуры и длины прядей.</p></article>
  </section>
  <div class="wrap more">${book(base, 'Ассортимент студии', 'Уточнить наличие')}</div>
  <section class="wrap section" id="gifts">
    <div class="gift-panel" data-reveal>
      <div class="wheel-wrap" aria-hidden="true"><div class="wheel-pointer"></div><div class="wheel"></div><span>P.</span></div>
      <div><p class="eyebrow">Подарки</p><h2>Колесо фортуны.</h2><p>Покажите результат Дарье. Условия и возможность применить подарок уточняйте в студии.</p>
        <button class="button" data-spin type="button">Крутить колесо</button>
        <p class="gift-result" aria-live="polite" role="status"></p>
        <details class="gift-list"><summary>Какие подарки можно получить</summary><ul>${prizes.map((gift) => `<li>${gift}</li>`).join('')}</ul></details>
      </div>
    </div>
  </section>`;
}

function contacts(base) {
  return `${top('Контакты', 'Увидимся<br>в студии.', 'Волгоград, проспект Ленина, 102. Ежедневно с 10:00 до 20:00.')}
  <section class="wrap contact-grid">
    <div class="contact-card" id="location" data-reveal>
      <p class="eyebrow">Как добраться</p><h2>Проспект Ленина, 102</h2>
      <p>Волгоград · 10:00–20:00</p>
      <div class="actions">${button('Открыть карту', contact.map, true)}${button(contact.displayPhone, contact.phone, true)}</div>
      <div class="contact-links">${external('Telegram', contact.telegram)}${external('MAX', contact.max)}${external('WhatsApp', contact.whatsapp)}${external('ВКонтакте', contact.vk)}${external('Instagram', contact.instagram)}</div>
    </div>
    <div class="contact-card" id="booking" data-reveal>
      <h2>Онлайн-запись</h2><p>Укажите, что вас интересует, и отправьте сообщение Дарье.</p>
      <form class="booking-form">
        <div class="form-row">
          <label>Имя<input name="name" autocomplete="name" placeholder="Ваше имя" maxlength="80"></label>
          <label>Телефон<input name="phone" type="tel" autocomplete="tel" placeholder="+7 …" maxlength="32"></label>
        </div>
        <label>Услуга или курс<select name="service"><option value="">Выберите услугу или курс</option>
          ${services.map((service) => `<option>${service.name}</option>`).join('')}
          <option>Консультация по уходу</option>
          <option>Ассортимент студии</option>
          ${courses.map((course) => `<option>Курс «${course.name}»</option>`).join('')}
        </select></label>
        <label>Комментарий<textarea name="note" rows="3" placeholder="Пожелания по времени или образу" maxlength="600"></textarea></label>
        <button type="submit" class="button" disabled>Подготовить сообщение</button>
        <noscript>Для подготовки сообщения включите JavaScript или свяжитесь с Дарьей напрямую.</noscript>
      </form>
    </div>
  </section>
  <section class="wrap section" id="reviews">
    <div class="section-head" data-reveal><h2>Отзывы.</h2><p>Впечатления клиентов студии.</p></div>
    <div class="review-grid">
      <figure class="quiet-card" data-reveal><blockquote>«Волосы мягкие, тон ровный. Получила подробный план ухода».</blockquote><figcaption>Марина · окрашивание</figcaption></figure>
      <figure class="quiet-card" data-reveal><blockquote>«Брови держатся аккуратно, форма именно моя».</blockquote><figcaption>Екатерина · брови</figcaption></figure>
      <figure class="quiet-card" data-reveal><blockquote>«Наращивание комфортное, капсулы почти не ощущаются».</blockquote><figcaption>Ольга · наращивание</figcaption></figure>
    </div>
    <div class="contact-links">${external('Яндекс Карты', contact.map)}${external('Instagram', contact.instagram)}</div>
  </section>
  <dialog class="message-dialog" aria-labelledby="message-title">
    <form method="dialog"><button type="submit" class="close-button" aria-label="Закрыть">×</button></form>
    <p class="eyebrow">Онлайн-запись</p><h2 id="message-title">Сообщение Дарье</h2>
    <p>Откройте черновик в мессенджере, проверьте его и отправьте.</p>
    <div class="actions">
      <a class="button" data-telegram href="${contact.telegram}" target="_blank" rel="noopener noreferrer">Telegram</a>
      <a class="button button--secondary" data-whatsapp href="${contact.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a class="button button--secondary" href="${contact.max}" target="_blank" rel="noopener noreferrer">MAX</a>
      ${button('Позвонить', contact.phone, true)}
    </div>
  </dialog>`;
}

const pages = {
  '': ['Дарья Павлова · колорист в Волгограде', home],
  services: ['Услуги и цены', servicesPage],
  portfolio: ['Портфолио · до и после', portfolio],
  training: ['Обучение у Дарьи', training],
  studio: ['Ассортимент и подарки', studio],
  contacts: ['Контакты и запись', contacts],
};

function layout(page, title, content, base) {
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#08090b">
  <meta name="description" content="Pavlova Studio. Дарья Павлова, колорист в Волгограде. Окрашивание, наращивание, восстановление волос и обучение.">
  <title>${escape(title)} | Pavlova Studio</title>
  <link rel="icon" href="${base}static/noir/studio.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}static/noir/noir.css">
  <script src="${base}static/noir/noir.js" defer></script>
</head>
<body data-page="${page || 'home'}">
  <a class="skip-link" href="#main">К содержанию</a>
  ${page === '' ? '<div class="welcome" aria-hidden="true" hidden><span class="welcome-symbol">P.</span><span>Pavlova Studio</span></div>' : ''}
  <header class="site-header">
    <div class="wrap header-content">
      <a class="brand" href="${base}"${page === '' ? ' aria-current="page"' : ''}><span aria-hidden="true">P.</span>Pavlova Studio</a>
      <nav aria-label="Разделы сайта">${nav(page, base)}</nav>
      ${book(base)}
    </div>
  </header>
  <main id="main">${content(base)}</main>
  <footer class="footer">
    <div class="wrap footer-content">
      <a href="${base}" class="brand"><span aria-hidden="true">P.</span>Pavlova Studio</a>
      <p>Дарья Павлова · Волгоград</p>
      <nav aria-label="Страницы сайта">${nav(page, base)}</nav>
    </div>
  </footer>
</body>
</html>
`;
}

const directory = new URL('../app/noir_pages/', import.meta.url);
await mkdir(directory, { recursive: true });
for (const [page, [title, render]] of Object.entries(pages)) {
  const html = layout(page, title, render, '/').replace(/[ \t]+$/gm, '');
  await writeFile(new URL((page || 'index') + '.html', directory), html);
}
