const modals = document.querySelectorAll('[data-modal]');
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
  const closeButtons = modal.querySelectorAll('[data-modal-close]');

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => closeModal(modal));
  });
});

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-modal-open]');
  if (!trigger) {
    return;
  }
  const modalName = trigger.getAttribute('data-modal-open');
  const modal = getModalByName(modalName);
  if (!modal) {
    return;
  }
  event.preventDefault();
  const openModalElement = document.querySelector('.modal.is-open');
  if (openModalElement && openModalElement !== modal) {
    closeModal(openModalElement);
  }
  openModal(modal, trigger);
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
