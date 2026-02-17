import { html, TemplateResult, unsafeCSS } from 'lit';
import { property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import iconStyles from '@/components/icon/icon.scss?inline';
import icons, { LitehouseIcon } from '@/components/icon/icons-list';
import { IconSizes } from '@/enums/propertyOptionsEnums';
import { isValidValue } from '@/utilities/helpers';
import { classMap } from 'lit/directives/class-map.js';
import { ClassMapReturnType } from '@/types/returnTypes';
import LitehouseComponent from '@/utilities/base-classes/litehouse-component';

/**
 * Icon is used to display an icon from the Litehouse icon set.
 * [Documentation](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-icon--overview)
 */
export default class Icon extends LitehouseComponent {
  static override styles = unsafeCSS(iconStyles);

  private iconName: LitehouseIcon;

  /**
   * The name of the icon to display
   * @type {string}
   * @default ''
   * @required
   */
  @property({ type: String, reflect: true })
  get name(): LitehouseIcon {
    return this.iconName;
  }

  set name(value: LitehouseIcon) {
    if (value !== this.iconName) {
      this.iconName = value;
      this.load();
    }
  }

  /**
   * If provided, the icon will have a circular background.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, attribute: 'background-fill', reflect: true })
  backgroundFill?: boolean = false;

  /**
   * The size of the icon.
   * @type {'xxl' | 'xl' | 'lg' | 'md' | 'sm' | 'xs'}
   * @default 'md'
   */
  @property({ type: String, reflect: true, useDefault: true })
  size?: IconSizes = IconSizes.MD;

  /**
   * Indicates whether or not the icon should have a gradient.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  gradient?: boolean = false;

  /**
   * The accessible label for the icon. Maximum length is 125 characters.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'accessible-label' })
  accessibleLabel?: string = '';
  /**
   * @ignore - don't want this to be in component documentation
   */
  @state()
  svg: string;

  // Create and return the <defs> markup with linearGradient
  private createDefsMarkup(): string {
    return `
      <defs><linearGradient id="gradient" x2="1" y2="1"><stop offset="0%" stop-color="var(--gradientStopOne)" /><stop offset="50%" stop-color="var(--gradientStopTwo)"></stop><stop offset="100%" stop-color="var(--gradientStopThree)"></stop></linearGradient></defs>
    `;
  }

  private setSvgModifier = (svg: string) => {
    const svgElement = document.createElement('div');
    svgElement.innerHTML = svg;
    const svgNode = svgElement.querySelector('svg');

    // Inserts the <defs> inside the svg so that the gradient can be applied later
    svgNode?.insertAdjacentHTML('afterbegin', this.createDefsMarkup());

    // Set the aria-label of the svg to the name of the icon
    svgElement.getElementsByTagName('svg')[0].setAttribute('aria-label', this.name);

    return svgElement.innerHTML;
  };

  private getClasses = (): ClassMapReturnType =>
    classMap({
      'lh-icon': true,
      [`lh-icon--size-${this.size}`]: isValidValue(this.size, IconSizes),
      'lh-icon--gradient': this.gradient,
      'lh-icon--currentcolor': !this.gradient,
      [`lh-icon--background-fill`]: this.backgroundFill,
    });

  private load() {
    const getIcon = (name: keyof typeof icons) => {
      return icons[name];
    };
    const svgString = getIcon(`${this.name}`);

    // if the name of the icon is invalid, set the svg to an empty string so that the wrapper is rendering nothing
    this.svg = svgString ? this.setSvgModifier(svgString) : '';
  }

  // icons is hidden by default, but if an accessible label or aria-hidden=false is provided, it will be narrated
  private isAccessible = (): Boolean => this.getAttribute('aria-hidden') == 'false' || !!this.accessibleLabel;

  private renderHidden = (): TemplateResult<1> => html`
    <div class="${this.getClasses()}" aria-hidden="true" role="img">${unsafeSVG(this.svg)}</div>
  `;

  private renderNarrated = (): TemplateResult<1> => html`
    <div class="${this.getClasses()}" aria-hidden="false" aria-labelledby="icon-button-label" role="img">
      <span id="icon-button-label" hidden>${(this.accessibleLabel ?? '').slice(0, 125) || this.name}</span>
      ${unsafeSVG(this.svg)}
    </div>
  `;

  override render() {
    return this.isAccessible() ? this.renderNarrated() : this.renderHidden();
  }
}

customElements.get('lh-icon') || customElements.define('lh-icon', Icon);
