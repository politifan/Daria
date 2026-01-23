const modals = document.querySelectorAll('[data-modal]');
const modalFocusMap = new Map();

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

const closeModal = (modal) => {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  const lastFocusedElement = modalFocusMap.get(modal);
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
  modalFocusMap.delete(modal);
};

modals.forEach((modal) => {
  const modalName = modal.getAttribute('data-modal');
  if (!modalName) {
    return;
  }

  const openButtons = document.querySelectorAll(`[data-modal-open="${modalName}"]`);
  const closeButtons = modal.querySelectorAll('[data-modal-close]');

  openButtons.forEach((button) => {
    button.addEventListener('click', () => openModal(modal, button));
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => closeModal(modal));
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') {
    return;
  }
  const openModalElement = document.querySelector('.modal.is-open');
  if (openModalElement) {
    closeModal(openModalElement);
  }
});
