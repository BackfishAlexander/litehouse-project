import { FormControlMixin } from '@open-wc/form-control';
import { property, state } from 'lit/decorators.js';
import LitehouseComponent from '@/utilities/base-classes/litehouse-component';
import { setErrorMessageValidity } from '../helpers';

/**
 * A form control is a component that allows users to interact with a form.
 */
class FormControl extends FormControlMixin(LitehouseComponent) {
  /**
   * Visually and functionally disables the form control.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  disabled?: boolean = false;

  /**
   * Renders the form control with this error message text and error styles.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'error-message' })
  errorMessage?: string = '';

  /**
   * Renders the form control as required.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  required?: boolean = false;

  /**
   * @internal
   */
  @state()
  currentErrorMessage: string | undefined = this.errorMessage;

  /**
   * @internal
   */
  @state()
  get isRequired(): boolean {
    return this.required && !this.disabled;
  }

  override validationMessageCallback(message: string): void {
    this.currentErrorMessage = message || this.errorMessage;
  }

  /** Public method to check if the form control is valid */
  isValid(): boolean {
    return this.internals.checkValidity();
  }

  /** @internal */
  resetErrorMessage = (): void => {
    this.errorMessage = '';
    this.currentErrorMessage = '';
  };

  attributeChangedCallbackDefaults(properties: any, name: string, _oldVal: string, newVal: string): void {
    if (name === properties.ErrorMessage && !this.disabled) {
      this.currentErrorMessage = newVal;
      setErrorMessageValidity(this, this.currentErrorMessage);
    }

    if (name === properties.Disabled) {
      // if radio-group is updated to be disabled, remove required
      if (newVal === '') {
        this.currentErrorMessage = '';
      }
      // if updated to NOT be disabled, add back original required state
      else {
        this.currentErrorMessage = this.errorMessage;
      }
    }
  }
}

export default FormControl;
