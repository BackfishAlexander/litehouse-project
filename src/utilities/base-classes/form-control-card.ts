import { FormControlMixin } from '@open-wc/form-control';
import { SelectableCardControlPositions, SelectableCardLayouts } from '@/enums/propertyOptionsEnums';
import LitehouseComponent from '@/utilities/base-classes/litehouse-component';
import { property } from 'lit/decorators.js';

/**
 * Mixin for the base class used for Checkbox and Radio Cards.
 */
export class FormControlCard extends FormControlMixin(LitehouseComponent) {
  /**
   * The position of the form control within the card.
   * @type {'top-left' | 'top-right'}
   * @default 'top-left'
   */
  @property({ type: String, attribute: 'control-position', reflect: true })
  controlPosition?: string = SelectableCardControlPositions.TopLeft;
  /**
   * The vertical/horizontal layout of the content slots relative to the form control and media.
   * @type {'vertical' | 'horizontal'}
   * @default 'vertical'
   */
  @property({ type: String, reflect: true })
  layout?: SelectableCardLayouts = SelectableCardLayouts.Vertical;

  /**
   * Changes the layout to vertical on mobile breakpoints.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, attribute: 'stack-on-mobile', reflect: true })
  stackMobile?: boolean = false;

  /**
   * The value of the form control.
   * @type {string}
   * @default ''
   * @required
   */
  @property({ type: String, reflect: true, useDefault: true })
  value: string = '';

  /**
   * **Read-only:** Checked status of the form control card. This attribute is not intended to be set by user; it will only be shown when checking/unchecking the card.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  checked?: boolean = false;
}

export default FormControlCard;
