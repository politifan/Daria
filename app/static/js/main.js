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
