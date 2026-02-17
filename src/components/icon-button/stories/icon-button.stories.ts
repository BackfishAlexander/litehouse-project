import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import IconButton from '@/components/icon-button/icon-button';
import {
  createIconNamesObject,
  renderPropertyStories,
  IconButtonArgs,
  IconButtonTemplate,
  ComponentParameters,
  examplePanelParameters,
  removeSizeAttributeFromChildButtons,
} from '@/utilities/storyHelpers';
import { action } from 'storybook/actions';
import { Components } from '@/enums/generalEnums';
import { IconButtonProperties } from '@/enums/propertyEnums';
import { HrefTargets, IconButtonSizes } from '@/enums/propertyOptionsEnums';
import { SBType } from 'storybook/internal/csf';
import { ifDefined } from 'lit/directives/if-defined.js';
import '@/components/badge/badge';

type CustomArgs = IconButtonArgs & {
  'lh-click'?: (e: CustomEvent) => any;
  'lh-focus'?: (e: CustomEvent) => any;
  'lh-blur'?: (e: CustomEvent) => any;
  click?: () => {};
  focus?: () => {};
  blur?: () => {};
  modalId?: string;
  slideoutId?: string;
};

type PlaygroundStory = StoryObj<CustomArgs>;

const meta: Meta<CustomArgs> = {
  component: 'lh-icon-button',
  title: 'Components/Buttons/Icon Button',
  parameters: {
    options: { showPanel: false },
  },
  args: {
    'accessible-label': '',
    icon: null,
    bcncanalytics: '',
    'prevent-default-navigation': false,
    href: null,
    'modal-id': null,
    size: null,
    'slideout-id': null,
    target: null,
    'lh-click': (e: CustomEvent) => action('lh-click')({ detail: e.detail, ...e }),
    'lh-focus': (e: CustomEvent) => action('lh-focus')({ detail: e.detail, ...e }),
    'lh-blur': (e: CustomEvent) => action('lh-blur')({ detail: e.detail, ...e }),
  },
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
    icon: {
      name: 'icon',
      type: {
        required: true,
      } as SBType,
    },
    'accessible-label': {
      name: 'accessible-label',
      type: {
        required: true,
      } as SBType,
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
  },
};
export default meta;

type Story = StoryObj<IconButton>;

export const UsageComponent: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  argTypes: {
    icon: {
      type: {
        required: true,
      } as SBType,
    },
  },
  tags: ['!dev'],
  render: () => html`
    <lh-icon-button icon="x" accessible-label="Close modal"></lh-icon-button>
    <lh-button-group>
      <lh-icon-button icon="facebook-logo" accessible-label="Facebook"></lh-icon-button>
      <lh-icon-button icon="x-logo" accessible-label="X"></lh-icon-button>
      <lh-icon-button icon="youtube-logo" accessible-label="YouTube"></lh-icon-button>
      <lh-icon-button icon="instagram-logo" accessible-label="Instagram"></lh-icon-button>
      <lh-icon-button icon="linkedin-logo" accessible-label="LinkedIn"></lh-icon-button>
    </lh-button-group>
  `,
};

export const Sizes: Story = {
  parameters: {
    ...ComponentParameters(200),
  },
  render: (args) =>
    renderPropertyStories(
      IconButtonSizes,
      IconButtonProperties.Size,
      {
        ...args,
        bcncanalytics: undefined,
      },
      Components.IconButton,
    ),
};

export const Href: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  render: (args) =>
    IconButtonTemplate({
      ...args,
      href: 'https://bluecrossnc.com',
      bcncanalytics: undefined,
    }),
};

export const Target: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  render: (args) =>
    IconButtonTemplate({
      ...args,
      href: 'https://bluecrossnc.com',
      target: HrefTargets.Blank,
      bcncanalytics: undefined,
    }),
};

export const SlotBadge: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  render: (args) =>
    IconButtonTemplate({
      ...args,
      badge: 'numbered badge',
      icon: 'bell',
      'accessible-label': 'Notifications',
      bcncanalytics: undefined,
    }),
};

export const Examples: Story = {
  tags: ['dev'],
  name: 'Example: usage',
  parameters: {
    ...ComponentParameters(200),
    ...examplePanelParameters,
    html: {
      // remove all instances of "size=_____" that is automatically injected into lh-icon-button from lh-button-group
      transform: (code: string) => removeSizeAttributeFromChildButtons(code),
    },
  },
  render: () => html`
    <lh-header show-title-on-mobile>
      <lh-logo slot="logo" name="bcbsnc-short"></lh-logo>
      <lh-icon-button
        slot="action-nav"
        icon="magnifying-glass"
        href="https://www.bluecrossnc.com/search"
        target="_blank"
        accessible-label="Search the website"
      ></lh-icon-button>
    </lh-header>
    <lh-alert variant="info" dismissible>
      The search icon in the header above is a slotted icon button. The close icon in the dismissible alert is made with
      the icon button.
    </lh-alert>
    <lh-container margin-bottom="md">
      <lh-typography variant="h1" display-as="h5">
        Make sure to add the
        <code>accessible-label</code>
        attribute to the icon button component to provide a description.
      </lh-typography>
      <lh-typography variant="h2" display-as="h6">
        Scroll to the bottom of this story to see the usage of the icon button component in the footer.
      </lh-typography>
      <lh-typography>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </lh-typography>
      <lh-typography>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </lh-typography>
    </lh-container>
    <lh-footer>
      <lh-logo slot="logo" name="bcbsnc-full" inverse></lh-logo>
      <div slot="disclosures">
        <lh-button-group orientation="horizontal">
          <lh-icon-button
            icon="facebook-logo-filled"
            size="md"
            href="https://www.facebook.com"
            target="_blank"
            accessible-label="Facebook"
          ></lh-icon-button>
          <lh-icon-button icon="x-logo-filled" size="md" href="https://www.x.com" target="_blank"></lh-icon-button>
          <lh-icon-button
            icon="instagram-logo-filled"
            size="md"
            href="https://www.instagram.com"
            target="_blank"
            accessible-label="Instagram"
          ></lh-icon-button>
          <lh-icon-button
            icon="youtube-logo-filled"
            size="md"
            href="https://www.youtube.com"
            target="_blank"
            accessible-label="YouTube"
          ></lh-icon-button>
          <lh-icon-button
            icon="linkedin-logo-filled"
            size="md"
            href="https://www.linkedin.com"
            target="_blank"
            accessible-label="LinkedIn"
          ></lh-icon-button>
        </lh-button-group>
        <br />
        <p>
          The icons above are linked to social media sites and are all made using the icon button component. Each icon
          is evenly spaced out by placing it in the button group component. Clicking on any of the social media icons
          will open a new tab to the respective social media site.
        </p>
      </div>
    </lh-footer>
  `,
};

export const Playground: PlaygroundStory = {
  tags: ['dev'],
  args: {
    icon: 'list',
    href: '',
    'accessible-label': 'Descriptive label',
    target: HrefTargets.Self,
    badge: 'no badge',
    size: IconButtonSizes.MD,
  },
  argTypes: {
    icon: {
      control: {
        type: 'select',
      },
      options: Object.values(createIconNamesObject()),
    },
    size: {
      control: {
        type: 'select',
      },
      options: Object.values(IconButtonSizes),
    },
    href: {
      control: {
        type: 'text',
      },
    },
    target: { if: { arg: 'href' }, options: Object.values(HrefTargets), control: { type: 'select' } },
    'accessible-label': {
      control: {
        type: 'text',
      },
    },
    badge: {
      control: {
        type: 'select',
      },
      options: ['no badge', 'unnumbered badge', 'numbered badge'],
    },
  },
  parameters: {
    controls: {
      exclude: [
        'lh-click',
        'lh-focus',
        'lh-blur',
        'click',
        'focus',
        'blur',
        'accessibleLabel',
        'modalId',
        'modal-id',
        'slideoutId',
        'slideout-id',
        'preventDefaultNavigation',
        'analyticsId',
      ],
    },
    options: {
      showPanel: true,
    },
  },
  render: (args) => {
    let iconButton = html`
      <lh-icon-button
        icon="${ifDefined(args.icon)}"
        size="${ifDefined(args.size || undefined)}"
        href="${ifDefined(args.href || undefined)}"
        target="${ifDefined(args.target || undefined)}"
        accessible-label="${ifDefined(args['accessible-label'] || undefined)}"
        bcncanalytics=${ifDefined(args.bcncanalytics || undefined)}
        analytics-id=${ifDefined(args['analytics-id'])}
        ?prevent-default-navigation=${ifDefined(args['prevent-default-navigation'])}
        @lh-click="${args['lh-click']}"
        @lh-focus="${args['lh-focus']}"
        @lh-blur="${args['lh-blur']}"
      ></lh-icon-button>
    `;

    if (args.badge === 'unnumbered badge' || args.badge === 'numbered badge') {
      let badge = html`
        <lh-badge slot="badge"></lh-badge>
      `;

      if (args.badge === 'numbered badge') {
        badge = html`
          <lh-badge slot="badge" number="4"></lh-badge>
        `;
      }

      iconButton = html`
        <lh-icon-button
          icon="${ifDefined(args.icon)}"
          size="${ifDefined(args.size || undefined)}"
          href="${ifDefined(args.href || undefined)}"
          target="${ifDefined(args.target || undefined)}"
          accessible-label="${ifDefined(args['accessible-label'] || undefined)}"
          bcncanalytics=${ifDefined(args.bcncanalytics || undefined)}
          analytics-id=${ifDefined(args['analytics-id'])}
          @lh-click="${args['lh-click']}"
          @lh-focus="${args['lh-focus']}"
          @lh-blur="${args['lh-blur']}"
        >
          ${badge}
        </lh-icon-button>
      `;
    }

    return iconButton;
  },
};

// story for styles only
export const IconButtonStyles: Story = {
  parameters: {
    ...ComponentParameters(200),
  },
  tags: ['!dev'],
  render: () => html`
    <div class="lh-icon-button lh-icon-button--size-lg">
      <a class="lh-button lh-button--variant-text" href="https://bluecrossnc.com">
        <span>
          <i class="lh-icon lh-icon--currentcolor lh-icon--x"></i>
        </span>
      </a>
    </div>
    <div class="lh-icon-button lh-icon-button--size-md">
      <a class="lh-button lh-button--variant-text" href="https://bluecrossnc.com">
        <span>
          <i class="lh-icon lh-icon--currentcolor lh-icon--x"></i>
        </span>
      </a>
    </div>
    <div class="lh-icon-button lh-icon-button--size-sm">
      <a class="lh-button lh-button--variant-text" href="https://bluecrossnc.com">
        <span>
          <i class="lh-icon lh-icon--currentcolor lh-icon--x"></i>
        </span>
      </a>
    </div>
  `,
};
