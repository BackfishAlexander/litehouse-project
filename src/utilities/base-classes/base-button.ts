import Modal from '@/components/modal/modal';
import Slideout from '@/components/slideout/slideout';
import { HrefTargets } from '@/enums/propertyOptionsEnums';
import MonitoredComponent from '@/utilities/base-classes/monitored-component';
import { property } from 'lit/decorators.js';

/**
  Base class used for button components; i.e. Button, Icon Button, and Avatar.
 */
class BaseButton extends MonitoredComponent {
  /**
   * Renders as an anchor tag and links to the given `href` string.
   * @type {string}
   * @default ''
   */
  @property({ type: String, reflect: true })
  href?: string;

  /**
   * The ID of a modal if this triggers the opening of a modal. The target attribute must also be set to `_modal` and clickable must be true.
   * @type {string}
   */
  @property({ type: String, attribute: 'modal-id' })
  modalId?: string = '';

  /**
   * The ID of a slideout if this triggers the opening of a slideout. The target attribute must also be set to `_slideout` and clickable must be true.
   * @type {string}
   */
  @property({ type: String, attribute: 'slideout-id' })
  slideoutId?: string = '';

  /**
   * Applies the target attribute to the anchor tag.
   * `_self`, `_parent`, `_top`, and `_blank` are used only if `href` attribute is provided.
   * `_modal` is used only if `modal-id` attribute is provided.
   * `_slideout` is used only if `slideout-id` attribute is provided.
   *
   * @type @type {'_self' | '_parent' | '_top' | '_blank' | '_modal' | '_slideout'}
   * @default '_self'
   */
  @property({ type: String, reflect: true, useDefault: true })
  target?: HrefTargets = HrefTargets.Self;

  /**
   * If specified, the link's default click behavior will be suppressed. Expects the parent application to manage the navigation logic. See [client-side routing docs](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/getting-started-vue-applications--overview#client-side-routing) for more information.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true, attribute: 'prevent-default-navigation' })
  preventDefaultNavigation?: boolean = false;

  /** @internal */
  showModal = (): void => {
    const modal = document.getElementById(this.modalId) as Modal;

    if (modal) {
      modal.show();
    }
  };

  /** @internal */
  showSlideout = (): void => {
    const slideout = document.getElementById(this.slideoutId) as Slideout;

    if (slideout) {
      slideout.show();
    }
  };
}

export default BaseButton;
