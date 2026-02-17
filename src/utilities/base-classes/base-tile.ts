import { EventTypes } from '@/enums/eventEnums';
import { HrefTargets } from '@/enums/propertyOptionsEnums';
import MonitoredComponent from '@/utilities/base-classes/monitored-component';
import { property, query } from 'lit/decorators.js';

/**
 * Base class used for tile components; i.e. Tile and Media Button.
 */
class BaseTile extends MonitoredComponent {
  /**
   * The URL to link to when the component is clicked.
   * @type {string}
   * @default ''
   * @required
   */
  @property({ type: String, reflect: true })
  href: string;

  /**
   * Applies the target attribute to the anchor tag.
   *
   * @type {'_self' | '_parent' | '_top' | '_blank'}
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

  /**
   *  @internal
   */
  @query('a')
  anchorElement: HTMLAnchorElement;

  /** Clicks the tile. */
  override click(): void {
    this.anchorElement.click();
  }

  /** @internal */
  protected handleClick = (e: Event) => {
    if (this.preventDefaultNavigation) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }

    this.emitEvent(EventTypes.Click, { analyticsId: this.analyticsId, href: this.href });
  };
}

export default BaseTile;
