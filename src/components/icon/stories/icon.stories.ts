import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import Icon from '@/components/icon/icon';
import {
  createIconNamesObject,
  renderPropertyStories,
  IconArgs,
  IconTemplate,
  ComponentParameters,
  examplePanelParameters,
} from '@/utilities/storyHelpers';
import { IconSizes } from '@/enums/propertyOptionsEnums';
import { IconProperties } from '@/enums/propertyEnums';
import { Components } from '@/enums/generalEnums';
import { SBType } from 'storybook/internal/csf';

type CustomArgs = IconArgs & {
  containerTheme?: string;
};

type PlaygroundStory = StoryObj<CustomArgs>;

const meta: Meta<Icon> = {
  component: 'lh-icon',
  title: 'Components/Icon',
  argTypes: {
    name: {
      type: {
        required: true,
      } as SBType,
    },
  },
  parameters: {
    options: { showPanel: false },
    controls: { exclude: ['backgroundFill'] },
  },
};
export default meta;

type Story = StoryObj<Icon>;

export const UsageComponent: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  tags: ['!dev'],
  render: () => html`
    <lh-icon name="activity"></lh-icon>
  `,
};

export const UsageIconFont: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  tags: ['!dev'],
  render: () => html`
    <i class="lh-icon lh-icon--activity"></i>
  `,
};

export const Names: Story = {
  parameters: {
    ...ComponentParameters(500),
  },
  render: (args) => renderPropertyStories(createIconNamesObject(), IconProperties.Name, args, Components.Icon),
};

export const Color: Story = {
  parameters: {
    ...ComponentParameters(200),
  },
  render: () => html`
    <lh-container theme="primary-dark">
      <span style="color: var(--lh-color-primary-100)">
        <lh-icon name="caret-double-left" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-neutral-white)">
        <lh-icon name="caret-double-left" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-brand-light-aster)">
        <lh-icon name="caret-double-right" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-brand-light-pine)">
        <lh-icon name="caret-double-right" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-brand-light-clay)">
        <lh-icon name="airplane" size="xxl"></lh-icon>
      </span>
    </lh-container>
    <lh-container theme="light">
      <span style="color: var(--lh-color-primary-900)">
        <lh-icon name="credit-card" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-neutral-black)">
        <lh-icon name="credit-card" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-brand-dark-aster)">
        <lh-icon name="credit-card" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-brand-dark-pine)">
        <lh-icon name="credit-card" size="xxl"></lh-icon>
      </span>
      <span style="color: var(--lh-color-brand-dark-clay)">
        <lh-icon name="credit-card" size="xxl"></lh-icon>
      </span>
    </lh-container>
  `,
};

export const Accessibility: Story = {
  parameters: {
    ...ComponentParameters(150),
  },
  render: () => html`
    <lh-typography>
      Accessible label is not required:
      <a href="#">
        Download report 2025
        <lh-icon name="download" size="sm"></lh-icon>
      </a>
    </lh-typography>
    <lh-typography>
      Accessible label is required:
      <a href="#">
        UI2453 report 2025
        <lh-icon name="download" size="sm" accessible-label="Download"></lh-icon>
      </a>
    </lh-typography>
  `,
};

export const Gradient: Story = {
  parameters: {
    ...ComponentParameters(125),
  },
  render: () => html`
    <lh-icon name="brain" size="xl" gradient></lh-icon>
    <lh-icon name="user" size="xl" gradient></lh-icon>
    <lh-icon name="medicare" size="xl" gradient></lh-icon>
  `,
};

export const ExampleWithCard: Story = {
  parameters: {
    ...ComponentParameters(450),
  },
  render: () => html`
    <lh-card>
      <div slot="content" class="lh-card__slotted-content">
        <lh-icon background-fill name="star" size="xl" gradient></lh-icon>
        <lh-typography variant="h3" alt>Title</lh-typography>
        <lh-typography>Description</lh-typography>
      </div>
      <lh-button slot="action" variant="filled">Action</lh-button>
    </lh-card>
  `,
};

export const BackgroundFill: Story = {
  parameters: {
    ...ComponentParameters(200),
  },
  render: () => html`
    <lh-icon background-fill name="star" size="xxl" gradient></lh-icon>
    <lh-icon background-fill name="star" size="xl" gradient></lh-icon>
    <lh-icon background-fill name="star" size="lg" gradient></lh-icon>
    <lh-icon background-fill name="star" size="md" gradient></lh-icon>
    <lh-icon background-fill name="star" size="sm" gradient></lh-icon>
    <lh-icon background-fill name="star" size="xs" gradient></lh-icon>
  `,
};

export const Sizes: Story = {
  parameters: {
    ...ComponentParameters(225),
  },
  render: (args) => renderPropertyStories(IconSizes, IconProperties.Size, args, Components.Icon),
};

export const IconFontSingle: Story = {
  parameters: {
    ...ComponentParameters(125),
  },
  render: () => html`
    <i style="font-size:30px;" class="lh-icon lh-icon--brain"></i>
    <i style="font-size:30px;" class="lh-icon lh-icon--chat"></i>
  `,
};

const icons = Object.values(createIconNamesObject());
export const IconFontFull: Story = {
  parameters: {
    options: {
      showPanel: false,
    },
    ...examplePanelParameters,
  },
  tags: ['dev'],
  name: 'Icon font',
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; justify-content: flex-start;">
      ${icons.map((name) => {
        return html`
          <div
            style="text-align:center; background-color: var(--lh-color-neutral-50); border-radius: var(--lh-border-radius-sm); padding:0.6rem; width: 4rem; height: 4rem; margin: 0.2rem"
          >
            <i class="lh-icon lh-icon--${name}" style=" text-align:center; font-size:30px;"></i>
            <code style="display: block; font-size: 11px;">${name}</code>
          </div>
        `;
      })}
    </div>
  `,
};

export const Playground: PlaygroundStory = {
  tags: ['dev'],
  argTypes: {
    name: {
      options: Object.values(createIconNamesObject()),
      control: {
        type: 'select',
      },
    },
    size: {
      options: Object.values(IconSizes),
      control: {
        type: 'select',
      },
    },
    'background-fill': {
      control: { type: 'boolean' },
    },
    color: {
      options: [
        '',
        'neutral-black',
        'neutral-white',
        'primary-900',
        'primary-100',
        'brand-light-aster',
        'brand-light-pine',
        'brand-light-clay',
        'brand-dark-aster',
        'brand-dark-pine',
        'brand-dark-clay',
      ],
      control: {
        type: 'select',
      },
    },
    gradient: {
      control: 'boolean',
    },
  },
  parameters: {
    options: {
      showPanel: true,
    },
    controls: {
      exclude: ['accessibleLabel', 'backgroundFill'],
    },
  },
  args: {
    name: 'activity',
    gradient: false,
    'background-fill': false,
    'accessible-label': '',
    size: IconSizes.MD,
  },
  render: (args) => {
    const iconColorStyle = args.color ? 'color:var(--lh-color-${args.color})' : null;

    // if icon has color style, wrap it in span tag with color style applied
    if (iconColorStyle) {
      return html`
        <span style="color:var(--lh-color-${args.color})">${IconTemplate(args)}</span>
      `;
    }

    return IconTemplate(args);
  },
};

// story for styles only
export const IconStyles: Story = {
  parameters: {
    ...ComponentParameters(300),
  },
  tags: ['!dev'],
  render: () => html`
    <!-- icon sizes xs, sm, md, lg, xl, xxl, in primary color -->
    <i style="font-size: var(--lh-icon-size-xs); color: var(--lh-color-primary-800);" class="lh-icon lh-icon--x"></i>
    <i style="font-size: var(--lh-icon-size-sm); color: var(--lh-color-primary-800);" class="lh-icon lh-icon--x"></i>
    <i style="font-size: var(--lh-icon-size-md); color: var(--lh-color-primary-800);" class="lh-icon lh-icon--x"></i>
    <i style="font-size: var(--lh-icon-size-lg); color: var(--lh-color-primary-800);" class="lh-icon lh-icon--x"></i>
    <i style="font-size: var(--lh-icon-size-xl); color: var(--lh-color-primary-800);" class="lh-icon lh-icon--x"></i>
    <i style="font-size: var(--lh-icon-size-xxl); color: var(--lh-color-primary-800);" class="lh-icon lh-icon--x"></i>
    <br />
    <!-- different icon names and colors -->
    <i style="font-size: var(--lh-icon-size-md); color: var(--lh-color-neutral-500);" class="lh-icon lh-icon--eye"></i>
    <i style="font-size: var(--lh-icon-size-md); color: var(--lh-color-neutral-500);" class="lh-icon lh-icon--hide"></i>
    <i
      style="font-size: var(--lh-icon-size-md); color: var(--lh-color-success-700);"
      class="lh-icon lh-icon--circle-check"
    ></i>
    <i
      style="font-size: var(--lh-icon-size-md); color: var(--lh-color-error-600);"
      class="lh-icon lh-icon--warning-circle"
    ></i>
    <br />
    <!-- icons with a background fill -->
    <i
      style="font-size: var(--lh-icon-size-xs); color: var(--lh-color-primary-800);"
      class="lh-icon lh-icon--x lh-icon--size-xs lh-icon--background-fill"
    ></i>
    <i
      style="font-size: var(--lh-icon-size-sm); color: var(--lh-color-primary-800);"
      class="lh-icon lh-icon--x lh-icon--size-sm lh-icon--background-fill"
    ></i>
    <i
      style="font-size: var(--lh-icon-size-md); color: var(--lh-color-primary-800);"
      class="lh-icon lh-icon--x lh-icon--size-md lh-icon--background-fill"
    ></i>
    <i
      style="font-size: var(--lh-icon-size-lg); color: var(--lh-color-primary-800);"
      class="lh-icon lh-icon--x lh-icon--size-lg lh-icon--background-fill"
    ></i>
    <i
      style="font-size: var(--lh-icon-size-xl); color: var(--lh-color-primary-800);"
      class="lh-icon lh-icon--x lh-icon--size-xl lh-icon--background-fill"
    ></i>
    <i
      style="font-size: var(--lh-icon-size-xxl); color: var(--lh-color-primary-800);"
      class="lh-icon lh-icon--x lh-icon--size-xxl lh-icon--background-fill"
    ></i>
    <br />
  `,
};
