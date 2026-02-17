import buttonStyles from '@/components/button/button.scss?inline';
import iconsList from '@/components/icon/icons-list';
import {
  ButtonIconPositions,
  ButtonSizes,
  ButtonTypes,
  ButtonVariants,
  HrefTargets,
  IconSizes,
} from '@/enums/propertyOptionsEnums';
import { isValidValue } from '@/utilities/helpers';
import { FormControlMixin } from '@open-wc/form-control';
import { submit } from '@open-wc/form-helpers';
import 'element-internals-polyfill';
import { html, TemplateResult, unsafeCSS } from 'lit';
import { property, query } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { ClassMapReturnType } from '@/types/returnTypes';
import { EventTypes } from '@/enums/eventEnums';
import BaseButton from '@/utilities/base-classes/base-button';

/**
 *
 * Button is used to perform an action, such as submit a form or open a modal, or to navigate.
 * [Documentation](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-buttons-button--overview)
 *
 * @slot (default) - The text of the button label.
 * @slot badge - Optional area for displaying `lh-badge`.
 *
 * @event lh-click - Emitted when the button is clicked. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, bcncanalytics: String, href: String, id: String, name: String, value: String }}) => void`
 * @event lh-focus - Emitted when the button is focused. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, bcncanalytics: String, href: String, id: String, name: String, value: String }}) => void`
 * @event lh-blur - Emitted when the button is blurred. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, bcncanalytics: String, href: String, id: String, name: String, value: String }}) => void`
 */
export default class Button extends FormControlMixin(BaseButton) {
  static override styles = unsafeCSS(buttonStyles);

  /**
   * Visually and functionally disables a button.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  disabled?: boolean = false;

  /**
   * If the button links to an external (non-BCBSNC owned) page, then it will be rendered with an arrow-square-out icon. This only works if the `href` attribute is provided. Any icon attributes will be ignored.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  external?: boolean = false;

  /**
   * Makes button take up 100% of the parent container's width.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, attribute: 'full-width', reflect: true })
  fullWidth?: boolean = false;

  /**
   * Makes the button occupy the 100% of the parent container's width on mobile devices.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, attribute: 'full-width-on-mobile', reflect: true })
  fullWidthMobile?: boolean = false;

  /**
   * The name of the icon to adorn the button. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-icon--overview#all-icons-with-names">icon documentation</a> for a list of available icons to use.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  icon?: string = '';

  /**
   * The position of the icon relative to the button text. Icon attribute must also be provided.
   * @type {'right' | 'left'}
   * @default 'right'
   */
  @property({ type: String, attribute: 'icon-position' })
  iconPosition?: ButtonIconPositions = ButtonIconPositions.Right;

  /**
   * The language of the button.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  override lang: string = '';

  /**
   * The name of the button.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  name?: string = '';

  /**
   * The size of the button. **DEPRECATED OPTIONS - Sizes 'large', 'medium', and 'small' will be removed in v5.0.0. Please use sizes 'lg', 'md', and 'sm' instead.**
   * @type {'lg' | 'md' | 'sm' | 'large' | 'medium' | 'small'}
   * @default 'md'
   */
  @property({ type: String, reflect: true, useDefault: true })
  size?: ButtonSizes = ButtonSizes.MD;

  /**
   * The type of the button.
   * @type { 'submit' | 'reset' | 'button' }
   * @default 'button'
   */
  @property({ type: String, reflect: true, useDefault: true })
  type?: ButtonTypes = ButtonTypes.Button;

  /**
   * The value of the button.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  value?: string = '';

  /**
   * The variant of the button.
   * @type {'outlined' | 'filled' | 'text'}
   * @default 'outlined'
   */
  @property({ type: String, reflect: true, useDefault: true })
  variant?: ButtonVariants = ButtonVariants.Outlined;

  /**
   * Styles the button to be black and white (internal use only).
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  monochrome?: boolean = false;

  /**
   * **DEPRECATED - This attribute is deprecated and will be removed in v5.0.0. Please use the attribute `analytics-id` instead.** The id for the analytics tracking.
   * @type {string}
   * @default ''
   * @deprecated
   */
  @property({ type: String, reflect: true, useDefault: true })
  bcncanalytics?: string = '';

  /**
   * The accessible label for the button.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'accessible-label' })
  accessibleLabel?: string = '';

  /**
   *  @internal
   */
  @query('button, a')
  buttonElement: HTMLButtonElement;

  private handleFormBasedOnType = (): void => {
    if (this.type === ButtonTypes.Submit) {
      submit(this.internals.form);
    }

    if (this.type === ButtonTypes.Reset) {
      this.internals.form.reset();
    }
  };

  override async connectedCallback(): Promise<void> {
    if (super.connectedCallback) {
      super.connectedCallback();
    }
    await this.updateComplete;
    this.addAnalyticsIds();
  }

  private getEventDetail = (): Record<string, string> => ({
    name: this.name,
    value: this.value,
    analyticsId: this.analyticsId,
    bcncanalytics: this.bcncanalytics,
    id: this.getAttribute('id'),
    href: this.href,
  });

  private handleClick = (e: Event): void => {
    if (this.preventDefaultNavigation && this.href) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }

    if (this.modalId && this.target === HrefTargets.Modal) {
      this.showModal();
    } else if (this.slideoutId && this.target === HrefTargets.Slideout) {
      this.showSlideout();
    } else {
      this.handleFormBasedOnType();
    }

    this.emitEvent(EventTypes.Click, this.getEventDetail());
  };

  /** Clicks the button. */
  override click(): void {
    this.buttonElement.click();
  }

  /** Sets focus on the button. */
  override focus(): void {
    this.buttonElement.focus();
  }

  /** Removes the focus from the button. */
  override blur(): void {
    this.buttonElement.blur();
  }

  /**
   * Adds analytics-id to lh-button.
   * @private
   */
  private addAnalyticsIds(): void {
    // Traverse shadow DOM to check if the button is inside a lh-icon-button
    const parent = this.parentElement;
    const host = parent?.getRootNode() instanceof ShadowRoot ? (parent.getRootNode() as ShadowRoot).host : null;

    if (parent?.tagName === 'LH-ICON-BUTTON' || host?.tagName === 'LH-ICON-BUTTON') {
      return;
    }

    if (this.analyticsId === null) {
      const accessibleLabel = this.accessibleLabel || '';
      const itemText = this.textContent?.trim() || '';
      this.generateAnalyticsId(accessibleLabel || itemText, accessibleLabel + itemText);
    }
  }

  private getClasses = (): ClassMapReturnType =>
    classMap({
      'lh-button': true,
      [`lh-button--variant-${this.variant}`]: isValidValue(this.variant, ButtonVariants),
      [`lh-button--size-${this.size}`]: isValidValue(this.size, ButtonSizes),
      'lh-button--full-width': this.fullWidth,
      'lh-button--full-width-on-mobile': this.fullWidthMobile,
      [`lh-button--monochrome`]: this.monochrome,
      'lh-button--icon-button': this.parentElement?.className.includes('lh-icon-button'),
      [`lh-button--icon-position-${this.iconPosition}`]:
        isValidValue(this.iconPosition, ButtonIconPositions) && (this.icon !== '' || (this.external && this.href)),
    });

  private getButtonType = (): ButtonTypes => (isValidValue(this.type, ButtonTypes) ? this.type : ButtonTypes.Button);

  private getIconSize = (): IconSizes => {
    let iconSize = IconSizes.MD;
    switch (this.size) {
      case ButtonSizes.LG:
      case ButtonSizes.Large:
        iconSize = IconSizes.MD;
        break;
      case ButtonSizes.MD:
      case ButtonSizes.Medium:
        iconSize = IconSizes.SM;
        break;
      case ButtonSizes.SM:
      case ButtonSizes.Small:
        iconSize = IconSizes.XS;
        break;
      default:
        iconSize = IconSizes.SM;
    }

    return iconSize;
  };

  private renderWithIcon = (textElement: TemplateResult<1>): TemplateResult<1> => {
    // determine which icon to use - if external link, enforce arrow-square-out icon
    const isExternalLink = this.external && this.href;
    const iconName = isExternalLink ? 'arrow-square-out' : this.icon;
    const iconElement = html`
      <lh-icon name=${iconName} size=${this.getIconSize()}></lh-icon>
    `;

    // if external link OR icon position is right OR icon position is invalid, render icon to right of text
    if (
      isExternalLink ||
      this.iconPosition === ButtonIconPositions.Right ||
      !isValidValue(this.iconPosition, ButtonIconPositions)
    ) {
      return html`
        ${textElement} ${iconElement}
      `;
    }

    // otherwise, is assumed to be icon position left and render to left of text
    return html`
      ${iconElement} ${textElement}
    `;
  };

  // Add slotchange handler for badge slot
  private handleBadgeSlotChange = () => {
    const badge = this.querySelector('lh-badge');
    if (badge) {
      (badge as any).isInButton = true;
    }
  };

  private renderButtonContent = (): TemplateResult<1> => {
    const isExternalLink = this.external && this.href;
    let textElement = html`
      <span lang=${ifDefined(this.lang || undefined)}>
        <slot></slot>
      </span>
    `;

    // Always render badge slot for text variant, and use slotchange to set state
    if (this.variant === ButtonVariants.Text) {
      textElement = html`
        ${textElement}
        <slot name="badge" @slotchange=${this.handleBadgeSlotChange}></slot>
      `;
    }

    // if custom icon is provided and valid OR is external link, render with icon
    if (Object.keys(iconsList).includes(this.icon) || isExternalLink) {
      return this.renderWithIcon(textElement);
    }

    // otherwise, just render the text and badge (if present)
    return textElement;
  };

  private renderButton = (): TemplateResult<1> => html`
    <button
      type=${this.getButtonType()}
      ?disabled=${this.disabled}
      class=${this.getClasses()}
      name=${ifDefined(this.name ? this.name : null)}
      value=${ifDefined(this.value ? this.value : null)}
      aria-label=${ifDefined(this.accessibleLabel ? this.accessibleLabel : null)}
      @mousedown=${(event: Event) => this.delayCallbackAfterPositionChange(this.buttonElement, event, this.handleClick)}
      @click=${this.handleClick}
      @focus=${() => this.emitEvent(EventTypes.Focus, this.getEventDetail())}
      @blur=${() => this.emitEvent(EventTypes.Blur, this.getEventDetail())}
    >
      ${this.renderButtonContent()}
    </button>
  `;

  private renderButtonAsLink = (): TemplateResult<1> => html`
    <a
      href=${this.href}
      target=${this.target}
      class=${this.getClasses()}
      aria-label=${ifDefined(this.accessibleLabel ? this.accessibleLabel : null)}
      @mousedown=${(event: Event) => this.delayCallbackAfterPositionChange(this.buttonElement, event, this.click)}
      @click=${this.handleClick}
      @focus=${() => this.emitEvent(EventTypes.Focus, this.getEventDetail())}
      @blur=${() => this.emitEvent(EventTypes.Blur, this.getEventDetail())}
    >
      ${this.renderButtonContent()}
    </a>
  `;

  override render() {
    return this.href ? this.renderButtonAsLink() : this.renderButton();
  }
}

customElements.get('lh-button') || customElements.define('lh-button', Button);
