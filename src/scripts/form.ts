/**
 * Demo waitlist (INTERACTION_SPECIFICATION §11 INT-FORM-01 – 13; ACCESSIBILITY §11; DEVELOPER_HANDOFF §13).
 * DEMONSTRATION ONLY (D9-08): the value is read for validation and never leaves the input.
 * No network API, no storage, no serialisation. Each form instance is independent.
 */
import { nextFrame, token } from './util';

const COPY = {
  submit: 'Join the waitlist',
  submitting: 'Joining…',
  retry: 'Try again',
  errorEmpty: 'Enter your email address.',
  errorInvalid: 'Enter an email address like name@example.com.',
  submitError: 'Something went wrong. Please try again.',
  status: 'Joining the waitlist demo…',
} as const;

export function initForms(): void {
  document.querySelectorAll<HTMLElement>('.fd-form').forEach(initForm);
}

function initForm(root: HTMLElement): void {
  const input = root.querySelector<HTMLInputElement>('.fd-form__input');
  const button = root.querySelector<HTMLButtonElement>('.fd-form__submit');
  const label = button?.querySelector<HTMLElement>('.fd-btn__label');
  const fieldError = root.querySelector<HTMLElement>('p.fd-form__error');
  const alertBox = root.querySelector<HTMLElement>('.fd-form__submit-error');
  const body = root.querySelector<HTMLElement>('.fd-form__body');
  const success = root.querySelector<HTMLElement>('.fd-form__success');
  const successHeading = success?.querySelector<HTMLElement>('[tabindex="-1"]');
  const validation = root.querySelector<HTMLElement>('[data-fd-validation]');
  const status = root.querySelector<HTMLElement>('[data-fd-status]');
  const iconTpl = root.querySelector<HTMLTemplateElement>('template[data-fd-icon-alert]');
  if (!input || !button || !label || !fieldError || !alertBox || !body || !success || !successHeading || !validation || !status || !iconTpl) {
    throw new Error('Waitlist form markup incomplete');
  }

  let busy = false;
  let hasFieldError = false;
  let hasSubmitError = false;

  const message = (el: HTMLElement, text: string) => {
    el.replaceChildren(iconTpl.content.firstElementChild!.cloneNode(true), Object.assign(document.createElement('span'), { textContent: text }));
    el.classList.remove('fd-msg-in');
    void el.offsetWidth; // restart the 200 ms rise
    el.classList.add('fd-msg-in');
  };

  const clearFieldError = () => {
    if (!hasFieldError) return;
    hasFieldError = false;
    input.setAttribute('aria-invalid', 'false');
    fieldError.replaceChildren();
    validation.textContent = '';
  };

  const clearSubmitError = () => {
    if (!hasSubmitError) return;
    hasSubmitError = false;
    alertBox.replaceChildren(); // removed immediately, no fade (INT-FORM-12)
    label.textContent = COPY.submit;
  };

  const showFieldError = async (text: string, focusOnInput: boolean) => {
    hasFieldError = true;
    input.setAttribute('aria-invalid', 'true');
    message(fieldError, text);
    if (focusOnInput) {
      // Focus was already in the field: announce through the validation live region (cleared, then refilled).
      validation.textContent = '';
      await nextFrame();
      validation.textContent = text;
    } else {
      input.focus(); // label + invalid state + error via aria-describedby; no live message
    }
  };

  const setBusy = (on: boolean) => {
    busy = on;
    if (on) root.setAttribute('aria-busy', 'true');
    else root.removeAttribute('aria-busy');
    root.setAttribute('data-state', on ? 'busy' : 'ready');
    input.readOnly = on;
    if (on) {
      button.style.minWidth = `${button.getBoundingClientRect().width}px`; // no reflow while "Joining…"
      button.setAttribute('data-loading', 'true');
      button.setAttribute('aria-disabled', 'true');
      label.textContent = COPY.submitting;
      status.textContent = COPY.status;
    } else {
      button.removeAttribute('data-loading');
      button.removeAttribute('aria-disabled');
      button.style.minWidth = '';
    }
  };

  const failureRequested = (value: string) =>
    new URLSearchParams(location.search).get('demo') === 'error' || value.toLowerCase() === 'error@example.com';

  const handleSubmit = async (fromInput: boolean) => {
    if (busy) return; // INT-FORM-08
    const value = input.value.trim();
    if (value !== input.value) input.value = value;
    if (!value) return showFieldError(COPY.errorEmpty, fromInput);
    if (!input.checkValidity()) return showFieldError(COPY.errorInvalid, fromInput);
    clearFieldError();
    clearSubmitError();
    setBusy(true);
    await new Promise((r) => setTimeout(r, token('--fd-demo-submit-delay') || 800));
    const fail = failureRequested(value);
    setBusy(false);
    status.textContent = '';
    if (fail) {
      hasSubmitError = true;
      label.textContent = COPY.retry;
      message(alertBox, COPY.submitError); // role="alert" announces once
      return;
    }
    // INT-FORM-09: swap to the success message; focus moves when the delay ends, not after the crossfade.
    body.hidden = true;
    success.hidden = false;
    success.classList.add('fd-msg-in');
    root.setAttribute('data-state', 'success');
    successHeading.focus();
  };

  button.addEventListener('click', () => void handleSubmit(false));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      void handleSubmit(true);
    }
  });
  input.addEventListener('input', () => {
    if (busy) return;
    clearSubmitError();
    if (hasFieldError && input.value.trim() && input.checkValidity()) clearFieldError();
  });

  button.removeAttribute('aria-disabled');
  root.setAttribute('data-state', 'ready');
  root.setAttribute('data-fd-ready', '');
}
