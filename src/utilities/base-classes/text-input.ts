import { property } from 'lit/decorators.js';
import FormControl from '@/utilities/base-classes/form-control';
import { TextInputWidths } from '@/enums/propertyOptionsEnums';
import { FormValidationMessages } from '@/enums/textConstantEnums';

/**
 * Base class used for text input components; i.e. Input and Textarea.
 */
class TextInput extends FormControl {
  /**
   * Specifies what permission the browser has to provide assistance in filling out form field values.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  autocomplete?: string = 'on';

  /**
   * Sets the initial value of the form control.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'default-value' })
  defaultValue?: string = '';

  /**
   * Assistive text that can provide additional aid or context to the user.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'help-text' })
  helpText?: string = '';

  /**
   * The maximum number of characters for the form control value (applicable for text types only).
   * @type {number}
   * @default ''
   */
  @property({ type: Number, attribute: 'max-count' })
  maxCount?: number;

  /**
   * The minimum number of characters for the form control value (applicable for text types only).
   * @type {number}
   * @default ''
   */
  @property({ type: Number, attribute: 'min-count' })
  minCount?: number;

  /**
   * The name of the form control.
   * @type {string}
   * @default ''
   * @required
   */
  @property({ type: String, reflect: true, useDefault: true })
  name: string = '';

  /**
   * The placeholder of the form control.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  placeholder?: string = '';

  /**
   * **Read-only:** The value of the form control.
   * @type {string}
   * @default ''
   */
  @property({ type: String })
  value?: string = '';

  /**
   * The width of the form control, as a percentage value.
   * @type {'50' | '75' | '100'}
   * @default '100'
   */
  @property({ type: String, reflect: true, useDefault: true })
  width?: TextInputWidths = TextInputWidths.Full;

  override validityCallback(key: keyof ValidityState): string | void {
    if (key === 'valueMissing') {
      return FormValidationMessages.Required;
    }
  }

  override resetFormControl(): void {
    this.value = this.hasAttribute('default-value') ? this.defaultValue : '';
    this.setValue(this.value);
  }

  /**
   * @internal
   */
  resetUnnecessaryAttributes(): void {
    // enforce no errors nor required if is disabled
    if (this.disabled) {
      this.required = false;
      this.resetErrorMessage();
    }
  }

  /**
   * @internal
   */
  protected setDefaultValue = (): void => {
    this.value = this.defaultValue;
    this.setValue(this.value);
  };

  /**
   * @internal
   */
  protected updateValue = (value: string): void => {
    this.value = value;
    this.setValue(value);
  };
}

export default TextInput;
