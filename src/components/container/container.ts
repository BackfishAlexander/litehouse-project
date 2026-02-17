import { html, unsafeCSS } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import containerStyles from '@/components/container/container.scss?inline';
import {
  Alignments,
  ContainerContentWidths,
  ContainerSpacings,
  ContainerWidths,
  GutterSpacings,
  Themes,
  VerticalSpacings,
} from '@/enums/propertyOptionsEnums';
import { isValidValue } from '@/utilities/helpers';
import { ContainerProperties } from '@/enums/propertyEnums';
import { classMap } from 'lit/directives/class-map.js';
import { ClassMapReturnType } from '@/types/returnTypes';
import { addAnalyticsToNestedAnchors } from '@/utilities/analyticsHelpers';
import LitehouseComponent from '@/utilities/base-classes/litehouse-component';

/**
 *
 * Container provides a layout wrapper for other Litehouse components.
 * [Documentation](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-container--overview)
 *
 * @slot (default) - Any Litehouse component or HTML markup.
 */

export default class Container extends LitehouseComponent {
  static override styles = unsafeCSS(containerStyles);

  /**
   * The alignment of the container.
   * @type {'left' | 'center' | 'right'}
   * @default 'left'
   */
  @property({ type: String })
  get alignment(): Alignments {
    return this._alignment;
  }

  set alignment(value: Alignments) {
    if (value !== this.getAttribute('alignment')) {
      this.setAttribute('alignment', value);
    }
    if (value !== this._alignment) {
      this._alignment = value;
    }
  }

  /**
   * @internal
   */
  @state()
  _alignment: Alignments = Alignments.Left;

  /**
   * The maximum the width of the content within the container.
   * @type {'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'fluid'}
   * @default 'md'
   */
  @property({ type: String, attribute: 'content-width' })
  contentWidth?: ContainerContentWidths = ContainerContentWidths.M;

  /**
   * **Read the Deprecation Notice below to learn about changes to this attribute in v5.0.0.** The left and right padding of the container.
   * @type { 'default' | 'tight' | 'medium' | 'loose' | 'none' }
   * @default 'default'
   */
  @property({ type: String })
  get gutters(): GutterSpacings {
    return this._gutters;
  }

  set gutters(value: GutterSpacings) {
    if (value !== this.getAttribute('gutters')) {
      this.setAttribute('gutters', value);
    }
    if (value !== this._gutters) {
      this._gutters = value;
    }
  }

  /**
   * @internal
   */
  @state()
  _gutters: GutterSpacings = GutterSpacings.Default;

  /**
   * Inherits all attributes from the closest parent container.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  inherit?: boolean = false;

  /**
   * **Read the Deprecation Notice below to learn about changes to this attribute in v5.0.0.** The bottom margin of the container.
   * @type {'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none'}
   * @default 'none'
   */
  @property({ type: String, attribute: 'margin-bottom' })
  marginBottom?: VerticalSpacings = VerticalSpacings.None;

  /**
   * **Read the Deprecation Notice below to learn about changes to this attribute in v5.0.0.** The top margin of the container.
   * @type {'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none'}
   * @default 'none'
   */
  @property({ type: String, attribute: 'margin-top' })
  marginTop?: VerticalSpacings = VerticalSpacings.None;

  /**
   * **Read the Deprecation Notice below to learn about changes to this attribute in v5.0.0.** The bottom padding of the container.
   * @type {'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none'}
   * @default 'none'
   */
  @property({ type: String, attribute: 'padding-bottom' })
  paddingBottom?: VerticalSpacings = VerticalSpacings.None;

  /**
   * **Read the Deprecation Notice below to learn about changes to this attribute in v5.0.0.** The top padding of the container.
   * @type {'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none'}
   * @default 'none'
   */
  @property({ type: String, attribute: 'padding-top' })
  paddingTop?: VerticalSpacings = VerticalSpacings.None;

  /**
   * The theme of the container (sets the background and foreground colors). **DEPRECATED OPTIONS - Gradient themes will be removed in v5.0.0.**
   * @type {'white' | 'transparent' | 'neutral-light' | 'primary-light-gradient' | 'primary-light-gradient-bottom' | 'primary-light' | 'primary-dark' | 'primary-extra-dark' | 'secondary-light-gradient' | 'secondary-light' | 'secondary-dark' | 'brand-one-dark' | 'brand-two-dark'}
   * @default 'white'
   */
  @property({ type: String })
  get theme(): Themes {
    return this._theme;
  }

  set theme(value: Themes) {
    if (value !== this.getAttribute('theme')) {
      this.setAttribute('theme', value);
    }
    if (value !== this._theme) {
      this._theme = value;
    }
  }

  /**
   * @internal
   */
  @state()
  _theme: Themes = Themes.White;

  /**
   * **DEPRECATED - This attribute is deprecated and will be removed in v5.0.0. Please use the attribute `content-width` instead, as well as the new values.** The maximum width of the container.
   * @type {'full' | 'medium' | 'narrow' | 'fluid'}
   * @default 'medium'
   * @deprecated
   */
  @property({ type: String })
  get width(): ContainerWidths {
    return this._width;
  }

  set width(value: ContainerWidths) {
    if (value !== this.getAttribute('width')) {
      this.setAttribute('width', value);
    }
    if (value !== this._width) {
      this._width = value;
    }
  }

  /**
   * @internal
   */
  @state()
  _width: ContainerWidths = ContainerWidths.Medium;

  /**
   * **Read the Deprecation Notice below to learn about changes to this attribute in v5.0.0.** The spacing value for the components placed inside the container.
   * @type {'default' | 'extra-tight' | 'tight' | 'loose' | 'none' }
   * @default 'default'
   */
  @property({ type: String })
  get spacing(): ContainerSpacings {
    return this._spacing;
  }

  set spacing(value: ContainerSpacings) {
    if (value !== this.getAttribute('spacing')) {
      this.setAttribute('spacing', value);
    }
    if (value !== this._spacing) {
      this._spacing = value;
    }
  }

  /**
   * @internal
   */
  @state()
  _spacing: ContainerSpacings = ContainerSpacings.Default;

  /**
   * Defines the minimum height of the container on desktop.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'min-height' })
  minHeight?: string;

  /**
   * Defines the context ID for analytics tracking.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'context-id' })
  contextId?: string = '';

  /**
   * Adds a pattern overlay to the container's background.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  overlay?: boolean = false;

  /** @internal */
  @query('.lh-container')
  container: HTMLDivElement;

  override async connectedCallback(): Promise<void> {
    if (super.connectedCallback) {
      super.connectedCallback();
    }

    await this.updateComplete;

    this.setInheritableAttributes();

    if (this.contextId) {
      this.addAnalyticsIds();
    }
  }

  override attributeChangedCallback(name: string, oldVal: string, newVal: string): void {
    super.attributeChangedCallback(name, oldVal, newVal);

    if (name === 'inherit' && this.isConnected) {
      this.setInheritableAttributes();
    }
  }

  override updated: any = () => {
    this.setMinHeight();
  };

  private addAnalyticsIds(): void {
    addAnalyticsToNestedAnchors(this);
  }

  /**
   * @internal
   */
  setMinHeight = (): void => {
    if (this.minHeight) {
      this.container.style.setProperty('--container-min-height', this.minHeight);
    }
  };

  private setInheritableAttributes = async (): Promise<void> => {
    const parentContainer = (this.parentElement as HTMLElement)?.closest('lh-container') as Container;

    // NOTE: choosing not to create a loop because this is cleaner and much easier to read

    // if inherit is true, has parent container, and attribute is not declared on this container: then update the attribute to match the parent container's
    if (this.inherit && parentContainer) {
      await parentContainer.updateComplete;

      if (!this.getAttribute(ContainerProperties.Alignment)) {
        this._alignment = parentContainer.alignment;
      }

      // "content-width" specific: make sure parent container's content-width attribute is declared and then also set it on this container (so it can be detected by further nested children)
      if (
        !this.getAttribute(ContainerProperties.ContentWidth) &&
        parentContainer.getAttribute(ContainerProperties.ContentWidth)
      ) {
        this.contentWidth = parentContainer.contentWidth;
        this.setAttribute(ContainerProperties.ContentWidth, parentContainer.contentWidth);
      }

      if (!this.getAttribute(ContainerProperties.Gutters)) {
        this._gutters = parentContainer.gutters;
      }

      if (!this.getAttribute(ContainerProperties.MarginBottom)) {
        this.marginBottom = parentContainer.marginBottom;
      }

      if (!this.getAttribute(ContainerProperties.MarginTop)) {
        this.marginTop = parentContainer.marginTop;
      }

      if (!this.getAttribute(ContainerProperties.PaddingBottom)) {
        this.paddingBottom = parentContainer.paddingBottom;
      }

      if (!this.getAttribute(ContainerProperties.PaddingTop)) {
        this.paddingTop = parentContainer.paddingTop;
      }

      if (!this.getAttribute(ContainerProperties.Theme)) {
        // if parent container's theme is a gradient, make this theme transparent so it doesn't disrupt the gradient color flow
        if (
          parentContainer.theme === Themes.PrimaryLightGradient ||
          parentContainer.theme === Themes.PrimaryLightGradientBottom ||
          parentContainer.theme === Themes.SecondaryLightGradient
        ) {
          this._theme = Themes.Transparent;
        } else {
          this._theme = parentContainer.theme;
        }
      }

      // "width" specific: make sure parent container's width attribute is declared and then also set it on this container (so it can be detected by further nested children)
      if (!this.getAttribute(ContainerProperties.Width) && parentContainer.getAttribute(ContainerProperties.Width)) {
        this.width = parentContainer.width;
        this.setAttribute(ContainerProperties.Width, parentContainer.width);
      }

      if (!this.getAttribute(ContainerProperties.Spacing)) {
        this._spacing = parentContainer.spacing;
      }

      if (!this.getAttribute(ContainerProperties.MinHeight)) {
        this.minHeight = parentContainer.minHeight;
      }
    }
  };

  private getWidthClass = (): string => {
    let widthClassName = `lh-container--content-width-${ContainerContentWidths.M}`;

    const widthSet = this.getAttribute(ContainerProperties.Width);
    const contentWidthSet = this.getAttribute(ContainerProperties.ContentWidth);
    const validWidth = isValidValue(this.width, ContainerWidths);
    const validContentWidth = isValidValue(this.contentWidth, ContainerContentWidths);

    if (contentWidthSet && validContentWidth) {
      widthClassName = `lh-container--content-width-${this.contentWidth}`;
    }

    if (widthSet && !contentWidthSet && validWidth) {
      widthClassName = `lh-container--width-${this.width}`;
    }

    return widthClassName;
  };

  private getClasses = (): ClassMapReturnType =>
    classMap({
      'lh-container': true,
      [`lh-container--alignment-${this.alignment}`]: isValidValue(this.alignment, Alignments),
      [`lh-container--gutters-${this.gutters}`]: isValidValue(this.gutters, GutterSpacings),
      [`lh-container--margin-bottom-${this.marginBottom}`]: isValidValue(this.marginBottom, VerticalSpacings),
      [`lh-container--margin-top-${this.marginTop}`]: isValidValue(this.marginTop, VerticalSpacings),
      [`lh-container--padding-bottom-${this.paddingBottom}`]: isValidValue(this.paddingBottom, VerticalSpacings),
      [`lh-container--padding-top-${this.paddingTop}`]: isValidValue(this.paddingTop, VerticalSpacings),
      [`lh-container--theme-${this.theme}`]: isValidValue(this.theme, Themes),
      [`lh-container--spacing-${this.spacing}`]: isValidValue(this.spacing, ContainerSpacings),
      [this.getWidthClass()]: true,
      'lh-container--overlay':
        this.overlay && (this.theme === Themes.PrimaryDark || this.theme === Themes.PrimaryExtraDark),
    });

  override render() {
    return html`
      <div class="${this.getClasses()}">
        <div class="lh-container__content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}
customElements.get('lh-container') || customElements.define('lh-container', Container);
