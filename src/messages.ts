type ValidityField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type ValidityStateKey = {
  [K in keyof ValidityState]: ValidityState[K] extends boolean ? K : never;
}[keyof ValidityState];
const VALIDITY_KEYS: readonly ValidityStateKey[] = [
  'valueMissing',
  'tooShort',
  'tooLong',
  'rangeUnderflow',
  'rangeOverflow',
  'stepMismatch',
  'patternMismatch',
  'typeMismatch',
  'badInput',
];
const PATTERN_MESSAGES: Record<string, string> = {
  '^(images\\/)?[\\w\\-.]+\\.(webp|png|jpg|jpeg)$':
    'Вкажіть шлях до зображення у форматі images/name.webp (або .png, .jpg, .jpeg)',
};
const VALIDITY_MESSAGES: Partial<Record<ValidityStateKey, (field: ValidityField) => string>> = {
  valueMissing: () => 'Заповніть це поле',
  tooShort: (field) => {
    const minLength = field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement
      ? field.minLength
      : 0;
    return `Введіть щонайменше ${minLength} символів`;
  },
  tooLong: (field) => {
    const maxLength = field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement
      ? field.maxLength
      : 0;
    return `Введіть не більше ${maxLength} символів`;
  },
  rangeUnderflow: (field) => {
    const min = field instanceof HTMLInputElement ? field.min : '';
    return `Значення має бути не менше ${min}`;
  },
  rangeOverflow: (field) => {
    const max = field instanceof HTMLInputElement ? field.max : '';
    return `Значення має бути не більше ${max}`;
  },
  stepMismatch: (field) => {
    const step = field instanceof HTMLInputElement ? field.step : '';
    return `Вкажіть значення з кроком ${step}`;
  },
  patternMismatch: (field) => {
    const pattern = field instanceof HTMLInputElement ? field.pattern : '';
    return field.dataset.patternMessage
      || PATTERN_MESSAGES[pattern]
      || 'Введіть значення у потрібному форматі';
  },
  typeMismatch: (field) => (field instanceof HTMLInputElement && field.type === 'email'
    ? 'Введіть електронну адресу у форматі name@example.com'
    : 'Введіть значення у коректному форматі'),
  badInput: () => 'Введіть коректне числове значення',
};
export function getNativeMessage(field: ValidityField): string {
  const failedKey = VALIDITY_KEYS.find((key) => field.validity[key]);
  if (failedKey === undefined) {
    return '';
  }
  const formatter = VALIDITY_MESSAGES[failedKey];
  return formatter ? formatter(field) : '';
}