import { LitElement, TemplateResult, html } from 'lit';
import Radio from '@/components/radio/radio';
import { InputPatternType } from '@/types/inputTypes';
import { InputPatterns } from '@/enums/propertyOptionsEnums';
import { FormValidationMessages } from '@/enums/textConstantEnums';

type validationPattern = {
  name: InputPatterns;
  pattern: RegExp;
  errorMessage: string;
};

export const regexPatterns = {
  alphanumeric: /^[A-Za-z0-9]*$/,
  numbersOnly: /^[0-9]*$/,
  blueConnectPassword: /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[@&_.-]).{8,}$/,
  // uses same regex pattern as seen in native email input - https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/email#basic_validation
  email:
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  dob: /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/(19|20)\d{2}$/,
};

export const validationPatterns: validationPattern[] = [
  {
    name: InputPatterns.Alphanumeric,
    pattern: regexPatterns.alphanumeric,
    errorMessage: FormValidationMessages.Alphanumeric,
  },
  {
    name: InputPatterns.NumbersOnly,
    pattern: regexPatterns.numbersOnly,
    errorMessage: FormValidationMessages.NumbersOnly,
  },
  {
    name: InputPatterns.BlueConnectPassword,
    pattern: regexPatterns.blueConnectPassword,
    errorMessage: FormValidationMessages.BlueConnectPassword,
  },
];

export const isValidValue = (value: string, list: object) => value && Object.values(list).includes(value);

export const renderErrorMessage = (errorMessage: string, component: string): TemplateResult<1> | string =>
  errorMessage &&
  html`
    <span class="${component}__error-message" id="error-message-id" aria-live="assertive">${errorMessage}</span>
  `;

export const renderErrorMessageTrue = (errorMessage: string, component: string): TemplateResult<1> | string => html`
  <span class="${component}__error-message" id="error-message-id" role="alert">${errorMessage}</span>
`;

export const generateAriaDescribedBy = (errorMessage: string): string | null =>
  errorMessage ? 'error-message-id' : null;

export const generateAriaDescribedByWithIds = (errorMessage: string, helpText: string): string | null => {
  if (errorMessage && helpText) {
    return 'error-message-id help-text-id';
  }
  if (errorMessage) {
    return 'error-message-id';
  }
  if (helpText) {
    return 'help-text-id';
  }
  return null;
};

export const getNativeRadio = (radio: Radio): HTMLInputElement => radio.shadowRoot.querySelector('input');

export const renderHelpText = (helpText: string, component: string): TemplateResult<1> | null =>
  helpText &&
  html`
    <p class=${`${component}__help-text`}>${helpText}</p>
  `;

export const renderHelpTextWithId = (helpText: string, component: string): TemplateResult<1> | null =>
  helpText &&
  html`
    <p class=${`${component}__help-text`} id="help-text-id">${helpText}</p>
  `;

export const generateControlID = (name: string, id: string): string => id || name;

export const getPredefinedPattern = (patternName: InputPatternType): validationPattern | undefined =>
  validationPatterns.find(({ name }) => name === patternName);

export const setValidity = (component: any, componentValidator: boolean): void => {
  let flags = {
    valueMissing: false,
    valid: true,
  };

  if (component.required && componentValidator) {
    flags = {
      valueMissing: true,
      valid: false,
    };
  }

  component.internals.setValidity(flags, FormValidationMessages.Required);
};

export const setErrorMessageValidity = (component: any, message?: string): void => {
  if (component.errorMessage) {
    component.internals.setValidity(
      {
        customError: true,
        valid: false,
      },
      message,
    );
  }
};

/**
 * Creates a debounced function that delays invoking the provided function until after the specified wait time has elapsed
 * since the last time the debounced function was invoked.
 *
 * @param func - The function to debounce.
 * @param wait - The number of milliseconds to delay.
 * @returns A new debounced function.
 */
export const debounce = (func: Function, wait: number): Function => {
  let timeout: number | undefined;
  return () => {
    clearTimeout(timeout);
    timeout = window.setTimeout(() => func(), wait);
  };
};

// The default hasChanged function checks for strict inequality which will always return true for arrays.
export const stringArrayHasChanged = (newVal: string[], oldVal: string[]): boolean => {
  return JSON.stringify(newVal) !== JSON.stringify(oldVal);
};

// Wait for fonts to load
export const waitForFonts = (callback: () => void) => {
  // if fonts are available, wait for them to load before running the callback
  if (document.fonts?.ready) {
    document.fonts.ready.then(callback);
  } else {
    // if fonts are not available (such as when testing), run the callback immediately
    callback();
  }
};

/**
 * Returns the contents of the slot element with the given name.
 */
export const getSlotContents = (slotName: string, component: LitElement): HTMLElement[] => {
  if (slotName === '') {
    const defaultSlot = component.shadowRoot.querySelector('slot:not([name])');
    if (defaultSlot instanceof HTMLSlotElement && defaultSlot.assignedElements) {
      return defaultSlot.assignedElements() as HTMLElement[];
    } else {
      return [];
    }
  }
  return Array.from(component.querySelectorAll(`[slot="${slotName}"]`)) as HTMLElement[];
};
