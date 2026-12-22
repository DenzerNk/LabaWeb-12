import type { FieldRulesMap, ValidationContext } from './validators.js';
import { getNativeMessage } from './messages.js';
import { FIELD_RULES, runCustomRules } from './validators.js';
export interface FormValidationError {
  fieldName: string;
  fieldId: string;
  label: string;
  message: string;
}
export interface BindFormValidationOptions {
  summaryEl?: Element | null;
  getContext?: () => ValidationContext;
  rulesMap?: FieldRulesMap;
  onValidSubmit?: ((formData: FormData, form: HTMLFormElement) => void) | null;
  onReset?: ((event: Event, form: HTMLFormElement) => void) | null;
}
type FormFieldControl =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;
function isFormFieldControl(element: Element): element is FormFieldControl {
  return (
    element instanceof HTMLInputElement
    || element instanceof HTMLSelectElement
    || element instanceof HTMLTextAreaElement
  );
}
function getErrorElement(field: Element, form: HTMLFormElement): Element | null {
  const describedBy = (field.getAttribute('aria-describedby') ?? '')
    .split(/\s+/)
    .filter(Boolean);
  const errorId = describedBy.find((id) => id.endsWith('-error'));
  if (errorId) {
    return form.querySelector(`#${CSS.escape(errorId)}`) ?? document.getElementById(errorId);
  }
  const fieldset = field.closest('fieldset');
  return fieldset?.querySelector('[data-error-for]') ?? null;
}
export function showFieldError(
  field: Element,
  message: string,
  form: HTMLFormElement,
): void {
  const fieldType = field instanceof HTMLInputElement ? field.type : '';
  const target = fieldType === 'radio' || fieldType === 'checkbox'
    ? field.closest('fieldset') ?? field
    : field;
  const errorEl = getErrorElement(field, form);
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (target instanceof HTMLElement) {
    target.setAttribute('aria-invalid', 'true');
    target.classList.add('is-invalid');
  }
}
export function clearFieldError(field: Element, form: HTMLFormElement): void {
  const fieldType = field instanceof HTMLInputElement ? field.type : '';
  const target = fieldType === 'radio' || fieldType === 'checkbox'
    ? field.closest('fieldset') ?? field
    : field;
  const errorEl = getErrorElement(field, form);
  if (errorEl) {
    errorEl.textContent = '';
  }
  if (target instanceof HTMLElement) {
    target.removeAttribute('aria-invalid');
    target.classList.remove('is-invalid');
  }
}
export function validateField(
  field: Element,
  _form: HTMLFormElement,
  context: ValidationContext = {},
  rulesMap: FieldRulesMap = FIELD_RULES,
): string {
  if (!isFormFieldControl(field) || field.disabled) {
    return '';
  }
  field.setCustomValidity('');
  const nativeMessage = getNativeMessage(field);
  if (nativeMessage !== '') {
    field.setCustomValidity(nativeMessage);
    return nativeMessage;
  }
  const customMessage = runCustomRules(field.name, field.value, context, rulesMap);
  if (customMessage !== '') {
    field.setCustomValidity(customMessage);
    return customMessage;
  }
  return '';
}
export function renderErrorSummary(
  summaryEl: Element | null | undefined,
  errors: readonly FormValidationError[],
  form: HTMLFormElement,
): void {
  if (!(summaryEl instanceof HTMLElement)) {
    return;
  }
  if (errors.length === 0) {
    summaryEl.hidden = true;
    summaryEl.replaceChildren();
    return;
  }
  const heading = document.createElement('h2');
  heading.textContent = `У формі є помилки: ${errors.length}`;
  const list = document.createElement('ul');
  for (const item of errors) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${item.fieldId}`;
    link.textContent = `${item.label}: ${item.message}`;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetField = form.elements.namedItem(item.fieldName);
      const focusTarget = targetField instanceof RadioNodeList
        ? targetField[0]
        : targetField;
      if (focusTarget instanceof HTMLElement) {
        focusTarget.focus();
      }
    });
    li.append(link);
    list.append(li);
  }
  summaryEl.hidden = false;
  summaryEl.replaceChildren(heading, list);
  summaryEl.tabIndex = -1;
  summaryEl.focus();
}
function getFieldLabelText(field: FormFieldControl, form: HTMLFormElement): string {
  if (field.id) {
    const label = form.querySelector(`label[for="${CSS.escape(field.id)}"]`);
    if (label?.textContent) {
      return label.textContent.trim();
    }
  }
  const legend = field.closest('fieldset')?.querySelector('legend');
  if (legend?.textContent) {
    return legend.textContent.trim();
  }
  return field.name;
}
export function validateForm(
  form: HTMLFormElement,
  context: ValidationContext = {},
  rulesMap: FieldRulesMap = FIELD_RULES,
): FormValidationError[] {
  const errors: FormValidationError[] = [];
  const seenNames = new Set<string>();
  for (const element of Array.from(form.elements)) {
    if (!isFormFieldControl(element)) {
      continue;
    }
    if (!element.name || element.disabled || element.type === 'hidden') {
      continue;
    }
    if (seenNames.has(element.name)) {
      continue;
    }
    seenNames.add(element.name);
    const message = validateField(element, form, context, rulesMap);
    if (message !== '') {
      showFieldError(element, message, form);
      errors.push({
        fieldName: element.name,
        fieldId: element.id || element.name,
        label: getFieldLabelText(element, form),
        message,
      });
    } else {
      clearFieldError(element, form);
    }
  }
  return errors;
}
export function bindFormValidation(
  form: HTMLFormElement,
  {
    summaryEl = null,
    getContext = () => ({}),
    rulesMap = FIELD_RULES,
    onValidSubmit = null,
    onReset = null,
  }: BindFormValidationOptions = {},
): void {
  form.noValidate = true;
  const shownErrors = new Set<string>();
  function checkAndDisplay(field: Element, forceShow: boolean): string {
    if (!isFormFieldControl(field) || !field.name) {
      return '';
    }
    const context = getContext();
    const message = validateField(field, form, context, rulesMap);
    if (message !== '') {
      if (forceShow || shownErrors.has(field.name)) {
        showFieldError(field, message, form);
        shownErrors.add(field.name);
      }
    } else {
      clearFieldError(field, form);
      shownErrors.delete(field.name);
    }
    return message;
  }
  form.addEventListener('focusout', (event) => {
    const field = event.target;
    if (field instanceof Element) {
      checkAndDisplay(field, true);
    }
  });
  form.addEventListener('input', (event) => {
    const field = event.target;
    if (field instanceof Element && isFormFieldControl(field) && field.name && shownErrors.has(field.name)) {
      checkAndDisplay(field, false);
    }
  });
  form.addEventListener('change', (event) => {
    const field = event.target;
    if (!(field instanceof Element) || !isFormFieldControl(field) || !field.name) {
      return;
    }
    const isDiscrete = field.type === 'radio'
      || field.type === 'checkbox'
      || field.tagName === 'SELECT';
    if (isDiscrete || shownErrors.has(field.name)) {
      checkAndDisplay(field, isDiscrete || shownErrors.has(field.name));
    }
    const priceControl = form.elements.namedItem('price');
    if (field.name === 'category' && priceControl instanceof Element) {
      checkAndDisplay(priceControl, shownErrors.has('price'));
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const context = getContext();
    const errors = validateForm(form, context, rulesMap);
    shownErrors.clear();
    for (const err of errors) {
      shownErrors.add(err.fieldName);
    }
    renderErrorSummary(summaryEl, errors, form);
    if (errors.length === 0 && typeof onValidSubmit === 'function') {
      onValidSubmit(new FormData(form), form);
    }
  });
  form.addEventListener('reset', (event) => {
    shownErrors.clear();
    renderErrorSummary(summaryEl, [], form);
    for (const element of Array.from(form.elements)) {
      if (isFormFieldControl(element) && element.name) {
        element.setCustomValidity('');
        clearFieldError(element, form);
      }
    }
    if (typeof onReset === 'function') {
      onReset(event, form);
    }
  });
}