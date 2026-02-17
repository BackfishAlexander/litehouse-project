import IconButton from '@/components/icon-button/icon-button';
import Modal from '@/components/modal/modal';
import Slideout from '@/components/slideout/slideout';
import { EventTypes } from '@/enums/eventEnums';
import MonitoredComponent from '@/utilities/base-classes/monitored-component';
import { generateControlID } from '@/utilities/helpers';
import { addAnalyticsToNestedAnchors } from '@/utilities/analyticsHelpers';
import { property } from 'lit/decorators.js';

/**
 * Base class used for dialog components; i.e. Modal and Slideout.
 */
class Dialog extends MonitoredComponent {
  /**
   * Renders the component as open by default.
   *
   * @type { boolean }
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  open?: boolean = false;

  /**
   * The accessible label for the dialog, which is required for accessibility purposes. This label helps screen readers to describe the dialog to users.
   * @type {string}
   * @default ''
   * @required
   */
  @property({ type: String, attribute: 'accessible-label' })
  accessibleLabel?: string = '';

  /**
   * @internal
   *
   * Dismiss the component via keyboard from the dismiss button
   */
  handleKeyDown = (event: KeyboardEvent, component: Modal | Slideout): void => {
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Escape') {
      event.preventDefault();
      component.hide();
    }
  };

  /**
   * @internal
   *
   * Dismiss the component via keyboard
   */
  handleDialogKeyDown = (event: KeyboardEvent, component: Modal | Slideout): void => {
    if (event.key === 'Escape') {
      event.preventDefault();
      component.hide();
    }
  };

  /**
   * @internal
   */
  checkIfClickIsInDialog = (event: MouseEvent, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    const isInDialog =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    return isInDialog;
  };

  /**
   * @internal
   */
  showDialog = (component: Modal | Slideout) => {
    const dialog = component.shadowRoot.querySelector('dialog');
    const closeButton = component.shadowRoot.querySelector('lh-icon-button') as IconButton;
    const componentID = component.getAttribute('id');

    if (!this.open) {
      dialog.showModal();
    }
    closeButton.focus();

    this.open = true;

    this.emitEvent(EventTypes.Show, {
      id: generateControlID('modal', componentID),
      analyticsId: this.analyticsId,
    });
  };

  /**
   * @internal
   */
  hideDialog = (component: Modal | Slideout) => {
    const dialog = component.shadowRoot.querySelector('dialog');
    const componentID = component.getAttribute('id');

    dialog.close();

    this.open = false;

    this.emitEvent(EventTypes.Hide, {
      id: generateControlID('modal', componentID),
      analyticsId: this.analyticsId,
    });
  };

  /**
   * @internal
   * Adds analytics IDs to the dialog.
   * If the analytics-id attribute is not set, it generates one based on the accessibleLabel.
   */
  addAnalyticsIds(header?: string): void {
    if (this.analyticsId === null) {
      const label = this.accessibleLabel || header || 'invalid';
      this.generateAnalyticsId(label, label);
    }

    addAnalyticsToNestedAnchors(this);
  }
}

export default Dialog;
