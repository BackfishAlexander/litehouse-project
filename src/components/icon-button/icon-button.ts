import { html, unsafeCSS } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { customElement, property, query } from 'lit/decorators.js';
import iconButtonStyles from '@/components/icon-button/icon-button.scss?inline';
import { LitehouseIcon } from '@/components/icon/icons-list';
import { IconButtonSizes, HrefTargets } from '@/enums/propertyOptionsEnums';
import { isValidValue } from '@/utilities/helpers';
import Button from '@/components/button/button';
import { classMap } from 'lit/directives/class-map.js';
import { ClassMapReturnType } from '@/types/returnTypes';
import { EventTypes } from '@/enums/eventEnums';
import Icon from '@/components/icon/icon';
import BaseButton from '@/utilities/base-classes/base-button';

/**
 * Icon-Button is used for buttons that only contain an icon instead of a text label.
 * [Documentation](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-buttons-icon-button--overview)
 *
 * @slot badge - Optional area for displaying `lh-badge`.
 *
 * @event lh-click - Emitted when the icon button is clicked. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, bcncanalytics: String, href: String, id: String }}) => void`
 * @event lh-focus - Emitted when the icon button is focused. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, bcncanalytics: String, href: String, id: String }}) => void`
 * @event lh-blur - Emitted when the icon button is blurred. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, bcncanalytics: String, href: String, id: String }}) => void`
 */
@customElement('lh-icon-button')
export default class IconButton extends BaseButton {
  static override styles = unsafeCSS(iconButtonStyles);

  /**
   * **DEPRECATED - This attribute is deprecated and will be removed in v5.0.0. Please use the attribute `analytics-id` instead.** The id for the analytics tracking.
   * @type {string}
   * @default ''
   * @deprecated
   */
  @property({ type: String, reflect: true, useDefault: true })
  bcncanalytics?: string = '';

  /**
   * The name of the icon to display.
   * @type {string}
   * @default ''
   * @required
   */
  @property({ type: String, reflect: true })
  icon: LitehouseIcon;

  /**
   * The size of the icon-button.
   * @type {'lg' | 'md' | 'sm'}
   * @default 'md'
   */
  @property({ type: String, reflect: true, useDefault: true })
  size?: IconButtonSizes = IconButtonSizes.MD;

  /**
   * The accessible label for the icon button. Maximum length is 125 characters.
   * @type {string}
   * @default ''
   * @required
   */

  @property({ type: String, attribute: 'accessible-label' })
  accessibleLabel?: string = '';

  /**
   * @internal
   */
  @query('lh-button')
  buttonElement: Button;

  /**
   *  @internal
   */
  @query('lh-icon')
  iconElement: Icon;

  override async connectedCallback() {
    if (super.connectedCallback) {
      super.connectedCallback();
    }

    await this.updateComplete;
    this.addAnalyticsIds();

    // Disable lh-button events from propagating to the parent element and causing the icon-button to emit an event twice
    this.buttonElement.addEventListener('lh-click', (e: Event) => e.stopPropagation());
    this.buttonElement.addEventListener('lh-focus', (e: Event) => e.stopPropagation());
    this.buttonElement.addEventListener('lh-blur', (e: Event) => e.stopPropagation());

    if (this.querySelector('lh-badge')) {
      this.buttonElement.shadowRoot.querySelector('.lh-button').classList.add('lh-icon-button__button__with-badge');
    }
  }

  //  Clicks the icon button.
  override async click(): Promise<void> {
    await this.updateComplete;

    this.buttonElement.click();
  }

  // Sets focus on the icon button.
  override async focus(): Promise<void> {
    await this.updateComplete;

    this.buttonElement.focus();
  }

  // Removes focus from the icon button.
  override async blur(): Promise<void> {
    await this.updateComplete;

    this.buttonElement.blur();
  }

  private handleClick(e: Event): void {
    if (this.preventDefaultNavigation && this.href) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }

    if (this.modalId && this.target === HrefTargets.Modal) {
      this.showModal();
    } else if (this.slideoutId && this.target === HrefTargets.Slideout) {
      this.showSlideout();
    }

    this.emitEvent(EventTypes.Click, this.getEventDetail());
  }

  private getEventDetail = (): Record<string, string> => ({
    bcncanalytics: this.bcncanalytics,
    analyticsId: this.analyticsId,
    id: this.getAttribute('id'),
    href: this.href,
  });

  private getClasses = (): ClassMapReturnType =>
    classMap({
      'lh-icon-button': true,
      [`lh-icon-button--size-${this.size}`]: isValidValue(this.size, IconButtonSizes),
    });

  /**
   * Adds analytics IDs to the icon-button.
   *
   */
  private addAnalyticsIds(): void {
    if (this.analyticsId === null) {
      const hashText = this.accessibleLabel + this.icon;
      const itemText = this.accessibleLabel || this.icon;

      this.generateAnalyticsId(itemText, hashText);
    }
  }

  // Generates the accessible label with the badge number appended to it if a badge with a number is present
  private getAccessibleLabel(): string {
    const badge = this.querySelector('lh-badge');
    const badgeNumber = badge?.getAttribute('number') || '';

    // Remove any previously appended badge number from the label
    let label = this.accessibleLabel.replace(/\s\d+$/, '');

    if (badge?.getAttribute('number')) {
      if (label) {
        return `${label.slice(0, 123)} ${badgeNumber}`;
      }

      return `${badgeNumber}`;
    }

    return label.slice(0, 125) || this.icon;
  }

  override render() {
    return html`
      <div class="${this.getClasses()}">
        <lh-button
          variant="text"
          href="${ifDefined(this.href)}"
          target="${this.target}"
          accessible-label="${this.getAccessibleLabel()}"
          @click="${this.handleClick}"
          @focus="${() => this.emitEvent(EventTypes.Focus, this.getEventDetail())}"
          @blur="${() => this.emitEvent(EventTypes.Blur, this.getEventDetail())}"
        >
          <lh-icon name="${this.icon}" size="${this.size}"></lh-icon>
          <slot name="badge"></slot>
        </lh-button>
      </div>
    `;
  }
}
