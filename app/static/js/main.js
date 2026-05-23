const modalFocusMap = new Map();

const getModalByName = (name) =>
  document.querySelector(`[data-modal="${name}"]`);

const openModal = (modal, trigger) => {
  modalFocusMap.set(modal, document.activeElement);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  if (trigger) {
    const contentKey = trigger.getAttribute('data-modal-content');
    const modalBody = modal.querySelector('.modal__body');
    if (contentKey && modalBody) {
      const template = document.querySelector(
        `template[data-modal-content="${contentKey}"]`
      );
      modalBody.innerHTML = '';
      if (template) {
        modalBody.appendChild(template.content.cloneNode(true));
      }
    }
  }
  const focusTarget = modal.querySelector('[data-modal-close]');
  if (focusTarget) {
    focusTarget.focus();
  }
};

const closeModal = (modal, options = {}) => {
  const { restoreFocus = true } = options;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal.is-open')) {
    document.body.classList.remove('modal-open');
  }
  if (restoreFocus) {
    const lastFocusedElement = modalFocusMap.get(modal);
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }
  modalFocusMap.delete(modal);
};

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element
    ? event.target
    : event.target.parentElement;
  if (!target) {
    return;
  }

  const closeTrigger = target.closest('[data-modal-close]');
  if (closeTrigger) {
    const modal = closeTrigger.closest('[data-modal]');
    if (modal) {
      event.preventDefault();
      closeModal(modal);
    }
    return;
  }

  const openTrigger = target.closest('[data-modal-open]');
  if (!openTrigger) {
    return;
  }
  const modalName = openTrigger.getAttribute('data-modal-open');
  const modal = getModalByName(modalName);
  if (!modal) {
    return;
  }
  event.preventDefault();
  document.querySelectorAll('.modal.is-open').forEach((openModalElement) => {
    if (openModalElement !== modal) {
      closeModal(openModalElement, { restoreFocus: false });
    }
  });
  openModal(modal, openTrigger);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') {
    return;
  }
  const openModals = document.querySelectorAll('.modal.is-open');
  const openModalElement = openModals[openModals.length - 1];
  if (openModalElement) {
    closeModal(openModalElement);
  }
});

const initPromoCountdown = () => {
  const countdowns = document.querySelectorAll('[data-promo-countdown]');
  if (!countdowns.length) {
    return;
  }

  const storageKey = 'dariaPromoEndsAt';
  const getStoredDeadline = () => {
    try {
      return Number(window.localStorage.getItem(storageKey));
    } catch (error) {
      return 0;
    }
  };
  const setStoredDeadline = (deadline) => {
    try {
      window.localStorage.setItem(storageKey, String(deadline));
    } catch (error) {
      // localStorage can be unavailable in private browsing modes.
    }
  };

  const firstCountdown = countdowns[0];
  const durationHours = Number(firstCountdown.getAttribute('data-duration-hours')) || 24;
  const durationMs = durationHours * 60 * 60 * 1000;
  let deadline = getStoredDeadline();

  if (!deadline || Number.isNaN(deadline)) {
    deadline = Date.now() + durationMs;
    setStoredDeadline(deadline);
  }

  const formatNumber = (value) => String(value).padStart(2, '0');

  const render = () => {
    const remainingMs = Math.max(0, deadline - Date.now());
    const totalSeconds = Math.floor(remainingMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countdowns.forEach((countdown) => {
      const section = countdown.closest('.promo_countdown');
      const text = section ? section.querySelector('.promo_countdown__text') : null;
      const hoursElement = countdown.querySelector('[data-countdown-hours]');
      const minutesElement = countdown.querySelector('[data-countdown-minutes]');
      const secondsElement = countdown.querySelector('[data-countdown-seconds]');

      if (hoursElement) {
        hoursElement.textContent = formatNumber(hours);
      }
      if (minutesElement) {
        minutesElement.textContent = formatNumber(minutes);
      }
      if (secondsElement) {
        secondsElement.textContent = formatNumber(seconds);
      }
      if (remainingMs === 0 && section) {
        section.classList.add('is-expired');
      }
      if (remainingMs === 0 && text) {
        text.textContent = 'Акция завершена.';
      }
    });

    if (remainingMs === 0) {
      window.clearInterval(timerId);
    }
  };

  const timerId = window.setInterval(render, 1000);
  render();
};

initPromoCountdown();
