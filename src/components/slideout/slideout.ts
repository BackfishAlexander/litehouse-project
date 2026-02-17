import '@/components/container/container';
import '@/components/icon/icon';
import slideoutStyles from '@/components/slideout/slideout.scss?inline';
import { SlideoutProperties } from '@/enums/propertyEnums';
import { html, unsafeCSS } from 'lit';
import { query } from 'lit/decorators.js';
import '@/components/icon-button/icon-button';
import IconButton from '@/components/icon-button/icon-button';
import Dialog from '@/utilities/base-classes/dialog';

/**
 * Slideout is used to create a dialog box that is hidden on page load and slides in, over the content, from the right side of the screen when opened.
 * [Documentation](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-slideout--overview)
 *
 * @slot (default) - The content of the slideout.
 *
 * @event lh-hide - Dispatched when the slideout is hidden. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, id: String }}) => void`
 * @event lh-show - Dispatched when the slideout is shown. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, id: String }}) => void`
 */

export default class Slideout extends Dialog {
  static override styles = unsafeCSS(slideoutStyles);

  /**
   *  @internal
   */
  @query('dialog')
  dialog: HTMLDialogElement;

  /**
   *  @internal
   */
  @query('lh-icon-button')
  closeButton: IconButton;

  override connectedCallback() {
    if (super.connectedCallback) {
      super.connectedCallback();
    }

    if (this.open) {
      this.show();
    }

    this.addAnalyticsIds();
  }

  override async attributeChangedCallback(name: string, oldVal?: string, newVal?: string): Promise<void> {
    if (super.attributeChangedCallback) {
      super.attributeChangedCallback(name, oldVal, newVal);
    }

    await this.updateComplete;

    // If the open attribute is set to null, close the slideout. Else, show the slideout.
    if (name === SlideoutProperties.Open && newVal === null) {
      this.dialog.close();
    } else if (name === SlideoutProperties.Open && newVal !== null) {
      this.dialog.showModal();
    }
  }

  /**
   * Handles clicks outside the slideout content to hide the slideout.
   */
  private handleOutsideClick = (event: MouseEvent): void => {
    if (event.target === this && !this.checkIfClickIsInDialog(event, this.dialog)) {
      this.hide();
    }
  };

  /** Shows the dialog. */
  async show(): Promise<void> {
    await this.updateComplete;

    this.showDialog(this);

    window.addEventListener('click', this.handleOutsideClick, true);
  }

  /** Hides the dialog. */
  async hide(): Promise<void> {
    await this.updateComplete;

    this.dialog.classList.add('lh-slideout--closing');

    // add timeout for 250ms to allow animation to complete
    setTimeout(() => {
      this.dialog.classList.remove('lh-slideout--closing');

      this.hideDialog(this);

      window.removeEventListener('click', this.handleOutsideClick, true);
    }, 250);
  }

  override render() {
    return html`
      <dialog
        class="lh-slideout"
        aria-label=${this.accessibleLabel || 'slideout'}
        @keydown=${(event: KeyboardEvent) => this.handleDialogKeyDown(event, this)}
      >
        <lh-icon-button
          class="lh-slideout__dismiss"
          icon="x"
          size="md"
          @click=${this.hide}
          @keydown=${(event: KeyboardEvent) => this.handleKeyDown(event, this)}
          accessible-label="Close slideout"
        ></lh-icon-button>
        <div class="lh-slideout__content">
          <lh-container theme="white" content-width="fluid" padding-top="md" padding-bottom="md">
            <slot></slot>
          </lh-container>
        </div>
      </dialog>
    `;
  }
}
customElements.get('lh-slideout') || customElements.define('lh-slideout', Slideout);
