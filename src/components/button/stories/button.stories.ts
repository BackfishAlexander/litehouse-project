import Button from '@/components/button/button';
import iconsList, { LitehouseIcon } from '@/components/icon/icons-list';
import { Components } from '@/enums/generalEnums';
import { ButtonProperties } from '@/enums/propertyEnums';
import {
  ButtonIconPositions,
  ButtonSizes,
  ButtonTypes,
  ButtonVariants,
  HrefTargets,
} from '@/enums/propertyOptionsEnums';
import { ComponentParameters, renderPropertyStories } from '@/utilities/storyHelpers';
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { action } from 'storybook/actions';
import '@/components/badge/badge';

type ButtonArgs = {
  disabled?: boolean;
  external?: boolean;
  'full-width'?: boolean;
  'full-width-on-mobile'?: boolean;
  icon?: LitehouseIcon;
  'icon-position'?: ButtonIconPositions;
  href?: string;
  lang?: string;
  name?: string;
  size?: ButtonSizes;
  target?: HrefTargets;
  type?: ButtonTypes;
  value?: string;
  variant?: ButtonVariants;
  'accessible-label'?: string;
  'analytics-id'?: string | null;
  'modal-id'?: string;
  modalId?: string;
  'slideout-id'?: string;
  slideoutId?: string;
  bcncanalytics?: string;
  monochrome?: boolean;
  'prevent-default-navigation'?: boolean;
  badge?: string;
};

type CustomArgs = ButtonArgs & {
  '(default)'?: string;
  'lh-click'?: (e: CustomEvent) => any;
  'lh-focus'?: (e: CustomEvent) => any;
  'lh-blur'?: (e: CustomEvent) => any;
  click?: () => {};
  focus?: () => {};
  blur?: () => {};
};

type Story = StoryObj<Button>;
type PlaygroundStory = StoryObj<CustomArgs>;

enum ExampleButtonIcons {
  Airplane = 'airplane',
  Plus = 'plus',
  CaretRight = 'caret-right',
}

const meta: Meta<CustomArgs> = {
  component: 'lh-button',
  title: 'Components/Buttons/Button',
  argTypes: {
    click: {
      description:
        'Programmatically click the button. This will also call the `lh-click` event. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview#programmatically-calling-events">documentation on calling events</a> for more info.',
      table: {
        category: 'Methods',
      },
    },
    focus: {
      description:
        'Programmatically focus the button. This will also call the `lh-focus` event. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview#programmatically-calling-events">documentation on calling events</a> for more info.',
      table: {
        category: 'Methods',
      },
    },
    blur: {
      description:
        'Programmatically blur the button. This will also call the `lh-blur` event. See <a href="https://litehouse.bcbsnc.com/docs/index.html?path=/docs/foundations-events--overview#programmatically-calling-events">documentation on calling events</a> for more info.',
      table: {
        category: 'Methods',
      },
    },
    modalId: {
      table: {
        disable: true,
      },
    },
    slideoutId: {
      table: {
        disable: true,
      },
    },
    monochrome: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    'accessible-label': '',
    'analytics-id': undefined,
    bcncanalytics: '',
    disabled: false,
    external: false,
    'full-width': false,
    'full-width-on-mobile': false,
    href: '',
    icon: null,
    'icon-position': null,
    lang: '',
    name: '',
    'modal-id': '',
    size: null,
    'slideout-id': '',
    'prevent-default-navigation': false,
    target: null,
    type: null,
    value: '',
    variant: null,
    '(default)': 'Button Text',
    'lh-click': (e: CustomEvent) => action('lh-click')({ detail: e.detail, ...e }),
    'lh-focus': (e: CustomEvent) => action('lh-focus')({ detail: e.detail, ...e }),
    'lh-blur': (e: CustomEvent) => action('lh-blur')({ detail: e.detail, ...e }),
  },
};
export default meta;

export const Usage: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  render: () => html`
    <lh-button variant="filled" size="large" icon="caret-right">Continue</lh-button>
  `,
};

export const Variants: Story = {
  parameters: {
    ...ComponentParameters(200),
    controls: { disable: true },
  },
  render: (args) => html`
    ${renderPropertyStories(ButtonVariants, ButtonProperties.Variant, args, Components.Button)}
  `,
};

export const Sizes: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(200),
    controls: { disable: true },
  },
  render: (args) => html`
    ${renderPropertyStories(ButtonSizes, ButtonProperties.Size, args, Components.Button)}
  `,
};

export const Disabled: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(200),
    controls: { disable: true },
  },
  render: (args) => html`
    ${renderPropertyStories({ True: 'true', False: 'false' }, ButtonProperties.Disabled, args, Components.Button)}
  `,
};

export const FullWidth: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(200),
    controls: { disable: true },
  },
  render: (args) => html`
    ${renderPropertyStories({ True: 'true', False: 'false' }, ButtonProperties.FullWidth, args, Components.Button)}
  `,
};

export const FullWidthOnMobile: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(200),
    controls: { disable: true },
  },
  render: (args) => html`
    ${renderPropertyStories(
      { True: 'true', False: 'false' },
      ButtonProperties.FullWidthMobile,
      args,
      Components.Button,
    )}
  `,
};

export const accessibleLabel: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(100),
    controls: { disable: true },
  },
  render: () => html`
    <lh-button href="#" accessible-label="Learn more information about Blue Connect">Learn more</lh-button>
    <lh-button href="#" lang="es">Español</lh-button>
  `,
};

export const WithIcon: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(200),
    controls: { disable: true },
  },
  render: (args) => html`
    ${renderPropertyStories(ExampleButtonIcons, ButtonProperties.Icon, args, Components.Button)}
  `,
};

export const IconPositions: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(200),
    controls: { disable: true },
  },
  render: (args) => html`
    ${renderPropertyStories(
      ButtonIconPositions,
      ButtonProperties.IconPosition,
      { ...args, icon: 'airplane' },
      Components.Button,
    )}
  `,
};

export const Href: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  render: () => html`
    <lh-button href="#">Learn more</lh-button>
  `,
};

export const Target: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  render: () => html`
    <lh-button href="https://bluecrossnc.com" target=${HrefTargets.Blank}>Learn more</lh-button>
  `,
};

export const ExampleButtonReposition: PlaygroundStory = {
  tags: ['!dev'],
  name: 'Button click after repositioning',
  parameters: {
    options: {
      showPanel: false,
    },
  },
  render: (args) => html`
    <form>
      <lh-input help-text="Focus the input then immediate click the button" required>Required input</lh-input>
      <lh-button @lh-click=${args['lh-click']}>Click me</lh-form>
    </form>
  `,
};

export const BadgeType: Story = {
  parameters: {
    ...ComponentParameters(300),
  },
  render: () => {
    return html`
      <lh-button variant="text">
        Text Button
        <lh-badge slot="badge"></lh-badge>
      </lh-button>
      <br />

      <lh-button variant="text">
        Text Button
        <lh-badge slot="badge" number="1"></lh-badge>
      </lh-button>
      <br />

      <lh-button variant="text" icon="caret-right">
        Text Button with Caret-Right Icon
        <lh-badge slot="badge"></lh-badge>
      </lh-button>
      <br />

      <lh-button variant="text" icon="caret-left" icon-position="left">
        Text Button with left position icon
        <lh-badge slot="badge"></lh-badge>
      </lh-button>
      <br />

      <lh-button variant="outlined" icon="caret-left" icon-position="left">
        Outlined Button
        <lh-badge slot="badge"></lh-badge>
      </lh-button>
      <br />

      <lh-button variant="filled" icon="caret-left" icon-position="left">
        Filled Button
        <lh-badge slot="badge"></lh-badge>
      </lh-button>
    `;
  },
};

export const Playground: PlaygroundStory = {
  tags: ['dev'],
  argTypes: {
    disabled: { control: { type: 'boolean' } },
    external: { if: { arg: 'href' }, control: { type: 'boolean' } },
    'full-width': { control: { type: 'boolean' } },
    'full-width-on-mobile': { control: { type: 'boolean' } },
    icon: {
      options: ['', ...Object.keys(iconsList)],
      control: {
        type: 'select',
      },
    },
    'icon-position': {
      if: { arg: 'icon' },
      options: Object.values(ButtonIconPositions),
      control: {
        type: 'select',
      },
    },
    href: { control: { type: 'text' } },
    '(default)': { control: { type: 'text' } },
    name: { control: { type: 'text' } },
    size: {
      // TODO - use enum once we remove old button sizes: https://jira.bcbsnc.com/browse/LIT-1064
      options: [ButtonSizes.SM, ButtonSizes.MD, ButtonSizes.LG],
      control: {
        type: 'select',
      },
    },
    target: {
      if: { arg: 'href' },
      options: [...Object.values(HrefTargets)],
      control: { type: 'select' },
    },
    type: { options: Object.values(ButtonTypes), control: { type: 'select' } },
    variant: {
      options: Object.values(ButtonVariants),
      control: {
        type: 'select',
      },
    },
    badge: {
      control: {
        type: 'select',
      },
      options: ['no badge', 'unnumbered badge', 'numbered badge'],
    },
  },
  args: {
    'accessible-label': '',
    bcncanalytics: '',
    disabled: false,
    external: false,
    'full-width': false,
    'full-width-on-mobile': false,
    href: '',
    icon: null,
    'icon-position': ButtonIconPositions.Left,
    lang: '',
    name: '',
    size: ButtonSizes.MD,
    target: HrefTargets.Blank,
    type: ButtonTypes.Button,
    value: '',
    variant: ButtonVariants.Outlined,
    'modal-id': '',
    'slideout-id': '',
    '(default)': 'Button Text',
  },
  parameters: {
    controls: {
      exclude: [
        'modalId',
        'modal-id',
        'slideoutId',
        'slideout-id',
        'iconPosition',
        'lh-click',
        'lh-focus',
        'lh-blur',
        'focus',
        'blur',
        'click',
        'fullWidth',
        'fullWidthMobile',
        'iconPosition',
        'isExternalLink',
        'handleEvent',
        'handleFormBasedOnType',
        'monochrome',
        'accessibleLabel',
        'preventDefaultNavigation',
        'analyticsId',
      ],
    },
  },
  render: (args) => {
    let badge = html`
      <lh-badge slot="badge" number="4"></lh-badge>
    `;

    if (args.badge === 'no badge') {
      badge = html``;
    } else if (args.badge === 'unnumbered badge') {
      badge = html`
        <lh-badge slot="badge"></lh-badge>
      `;
    }

    return html`
      <lh-button
        ?disabled=${args.disabled}
        ?external=${args.external}
        ?full-width=${args['full-width']}
        ?full-width-on-mobile=${args['full-width-on-mobile']}
        icon=${ifDefined(args.icon || undefined)}
        icon-position=${ifDefined(args['icon-position'])}
        href=${ifDefined(args.href || undefined)}
        name=${ifDefined(args.name || undefined)}
        size=${ifDefined(args.size)}
        target=${ifDefined(args.target || undefined)}
        type=${ifDefined(args.type)}
        variant=${ifDefined(args.variant)}
        lang=${ifDefined(args.lang || undefined)}
        value=${ifDefined(args.value || undefined)}
        bcncanalytics=${ifDefined(args.bcncanalytics || undefined)}
        accessible-label=${ifDefined(args['accessible-label'] || undefined)}
        analytics-id=${ifDefined(args['analytics-id'])}
        ?prevent-default-navigation=${ifDefined(args['prevent-default-navigation'])}
        @lh-click=${args['lh-click']}
        @lh-focus=${args['lh-focus']}
        @lh-blur=${args['lh-blur']}
      >
        ${args['(default)']} ${badge}
      </lh-button>
    `;
  },
};

// story for styles only
export const ButtonStyles: Story = {
  parameters: {
    ...ComponentParameters(350),
  },
  tags: ['!dev'],
  render: () => html`
    <button type="button" class="lh-button lh-button--variant-filled lh-button--size-md" disabled>
      <span>Continue (disabled)</span>
    </button>

    <button type="button" class="lh-button lh-button--variant-filled lh-button--size-md lh-button--full-width">
      <span>Continue (full-width)</span>
    </button>

    <button type="button" class="lh-button lh-button--variant-text lh-button--size-sm">
      <i class="lh-icon lh-icon--caret-left"></i>
      <span>Back</span>
    </button>

    <button type="button" class="lh-button lh-button--variant-text lh-button--size-md">
      <i class="lh-icon lh-icon--caret-left"></i>
      <span>Back</span>
    </button>

    <button type="button" class="lh-button lh-button--variant-filled lh-button--size-lg">
      <span>Continue</span>
      <i class="lh-icon lh-icon--caret-right"></i>
    </button>

    <a href="https://google.com" class="lh-button lh-button--variant-outlined lh-button--size-sm">
      <span>Anchor link</span>
      <i class="lh-icon lh-icon--caret-right"></i>
    </a>
  `,
};
