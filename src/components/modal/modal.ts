import '@/components/container/container';
import '@/components/icon/icon';
import modalStyles from '@/components/modal/modal.scss?inline';
import { ModalProperties } from '@/enums/propertyEnums';
import { ModalWidths } from '@/enums/propertyOptionsEnums';
import { getSlotContents, isValidValue } from '@/utilities/helpers';
import { html, unsafeCSS } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '@/components/icon-button/icon-button';
import { classMap } from 'lit/directives/class-map.js';
import { ClassMapReturnType } from '@/types/returnTypes';
import IconButton from '@/components/icon-button/icon-button';
import Dialog from '@/utilities/base-classes/dialog';

/**
 * Modal is used to create a dialog box that is displayed over page content.
 * [Documentation](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-modal--overview)
 *
 * @slot (default) - The content of the modal.
 * @slot footer - The footer content of the modal.
 * @slot header-action - The action button slot of the modal. Accepts either lh-button or lh-icon-button.
 *
 * @event lh-hide - Dispatched when the modal is hidden. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, id: String }}) => void`
 * @event lh-show - Dispatched when the modal is shown. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview">Events documentation</a> for more info on event usage. `({...event, detail: { analyticsId: String, id: String }}) => void`
 */

export default class Modal extends Dialog {
  static override styles = unsafeCSS(modalStyles);

  /**
   * **DEPRECATED - This attribute is deprecated and will be removed in v5.0.0. Please use the attribute `open` instead** The show state of the modal.
   *
   * @type { boolean }
   * @default false
   * @deprecated
   */
  @property({ type: Boolean, attribute: 'show', reflect: true })
  isShowing?: boolean = false;

  /**
   * The width of the modal.
   * @type { 'sm' | 'md' | 'lg' }
   * @default 'md'
   */
  @property({ type: String, reflect: true, useDefault: true })
  width?: ModalWidths = ModalWidths.MD;

  /**
   * The height of the modal.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  height?: string = '';

  /**
   * Disables the modal's default behavior of closing when clicking outside of the modal.
   *
   * @type { boolean }
   * @default false
   */
  @property({ type: Boolean, reflect: true, attribute: 'disable-backdrop-close' })
  disableBackdropClose?: boolean = false;

  /**
   * The header text for the modal. If set, will be displayed in the header area.
   * May be used in place of the `accessible-label` attribute for accessibility labeling.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true, useDefault: true })
  header?: string = '';

  /**
   * The accessible label for the modal dialog.
   * **Required** for accessibility labeling **UNLESS the `header` attribute is defined.**
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'accessible-label' })
  override accessibleLabel?: string = '';

  /**
   *  @internal
   */
  @state()
  hasFooter: boolean = false;

  /**
   *  @internal
   */
  @state()
  hasHeaderAction: boolean = false;

  /**
   *  @internal
   */
  @state()
  hasVisibleScroll: boolean = false;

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

  /**
   *  @internal
   */
  @query('.lh-modal__header-action')
  headerActionDiv: HTMLDivElement;

  override async connectedCallback() {
    if (super.connectedCallback) {
      super.connectedCallback();
    }

    if (this.isShowing || this.open) {
      this.show();
    }

    this.addAnalyticsIds(this.header);

    await this.updateComplete;

    this.setContentSpacing();
    this.setHasVisibleScroll();

    const observer = new ResizeObserver(() => {
      this.setHasVisibleScroll();
    });
    observer.observe(this.dialog);
  }

  override async attributeChangedCallback(name: string, oldVal?: string, newVal?: string): Promise<void> {
    if (super.attributeChangedCallback) {
      super.attributeChangedCallback(name, oldVal, newVal);
    }

    await this.updateComplete;

    // If the open attribute is set to null, close the modal. Else, show the modal.
    if (name === ModalProperties.Open && newVal === null) {
      this.dialog.close();
    } else if (name === ModalProperties.Open && newVal !== null) {
      this.dialog.showModal();
    }
  }

  override updated: any = () => {
    this.getHeight();
    this.getHeaderActionWidth();
  };

  private getHeight = (): void => {
    if (ifDefined(this.height)) {
      this.dialog.style.setProperty('--modal-height', this.height);
    }
  };

  private getHeaderActionWidth = (): void => {
    if (this.hasHeaderAction) {
      this.dialog.style.setProperty('--modal-header-action-width', this.headerActionDiv.offsetWidth + 'px');
    }
  };

  private headerIsEmpty = (): boolean => {
    return !this.header || !this.header.trim().length;
  };

  /**
   * Resetting the gap for the first element in the default slot.
   */
  private setContentSpacing = () => {
    const defaultSlotContent = getSlotContents('', this);
    if (defaultSlotContent.length > 0) {
      defaultSlotContent[0].style.setProperty('--gap', '0');
    }
  };

  /**
   * Checks if the Scrollbar is visible
   * @internal
   */
  setHasVisibleScroll = () => {
    const dialogWidth = this.dialog?.clientWidth;
    const contentWidth = this.dialog?.querySelector('.lh-modal__content lh-container')?.clientWidth;

    this.hasVisibleScroll = dialogWidth - contentWidth !== 48;
  };

  /**
   * Handles clicks outside the modal content to hide the modal.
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
    this.isShowing = true;

    if (!this.disableBackdropClose) {
      window.addEventListener('click', this.handleOutsideClick, true);
    }
  }

  /** Hides the dialog. */
  async hide(): Promise<void> {
    await this.updateComplete;

    this.hideDialog(this);
    this.isShowing = false;

    if (!this.disableBackdropClose) {
      window.removeEventListener('click', this.handleOutsideClick, true);
    }
  }

  /**
   * Renders the header action slot.
   */
  private renderHeaderAction() {
    this.hasHeaderAction = getSlotContents('header-action', this).length > 0;
    if (!this.hasHeaderAction) return html``;
    return html`
      <div class="lh-modal__header-action">
        <slot name="header-action"></slot>
      </div>
    `;
  }

  /**
   * Renders the header.
   */
  private renderHeader() {
    if (this.headerIsEmpty()) return html``;
    return html`
      <div class="lh-modal__title-container">
        <lh-container theme="white" content-width="fluid" spacing="none" gutters="none">
          <h2 class="lh-modal__title" id="modal-title">${this.header}</h2>
        </lh-container>
      </div>
      <lh-divider class="lh-modal__divider"></lh-divider>
    `;
  }

  /**
   * Renders the footer slot.
   */
  private renderFooter() {
    this.hasFooter = getSlotContents('footer', this).length > 0;
    if (!this.hasFooter) return html``;
    return html`
      <lh-divider class="lh-modal__divider"></lh-divider>
      <div class="lh-modal__footer">
        <lh-container gutters="none" theme="white" content-width="fluid" spacing="none">
          <slot name="footer"></slot>
        </lh-container>
      </div>
    `;
  }

  private getClasses = (): ClassMapReturnType =>
    classMap({
      'lh-modal': true,
      'lh-modal--open': this.isShowing || this.open,
      [`lh-modal--width-${this.width}`]: isValidValue(this.width, ModalWidths),
      'lh-modal--has-header': !this.headerIsEmpty(),
      'lh-modal--visible-scroll': this.hasVisibleScroll,
    });

  override render() {
    let ariaLabel = this.accessibleLabel || 'modal';
    let ariaLabelledby = 'modal-title';
    let ariaModal = 'true';

    if (!!this.accessibleLabel || this.headerIsEmpty()) {
      ariaLabelledby = undefined;
    } else if (!this.accessibleLabel && !this.headerIsEmpty()) {
      ariaLabel = undefined;
    }

    if (!this.open) {
      ariaModal = undefined;
    }

    return html`
      <dialog
        class="${this.getClasses()}"
        aria-label=${ifDefined(ariaLabel)}
        aria-labelledby=${ifDefined(ariaLabelledby)}
        aria-modal=${ifDefined(ariaModal)}
        @keydown=${(event: KeyboardEvent) => this.handleDialogKeyDown(event, this)}
      >
        ${this.renderHeaderAction()} ${this.renderHeader()}
        <lh-icon-button
          class="lh-modal__dismiss"
          icon="x"
          size="md"
          @click=${this.hide}
          @keydown=${(event: KeyboardEvent) => this.handleKeyDown(event, this)}
          accessible-label="Close modal"
        ></lh-icon-button>
        <div class="lh-modal__content">
          <lh-container gutters="none" theme="white" content-width="fluid">
            <slot></slot>
          </lh-container>
        </div>
        ${this.renderFooter()}
      </dialog>
    `;
  }
}
customElements.get('lh-modal') || customElements.define('lh-modal', Modal);
