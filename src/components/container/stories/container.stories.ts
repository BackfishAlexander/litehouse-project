// Container.stories.ts

import type { Meta, StoryObj } from '@storybook/web-components';
import { ifDefined } from 'lit/directives/if-defined.js';
import { html } from 'lit';
import Container from '@/components/container/container';
import {
  renderPropertyStories,
  ComponentParameters,
  ContainerArgs,
  examplePanelParameters,
} from '@/utilities/storyHelpers';
import { ContainerProperties } from '@/enums/propertyEnums';
import { Components } from '@/enums/generalEnums';
import {
  Alignments as AlignmentsEnum,
  ContainerContentWidths,
  ContainerSpacings,
  ContainerWidths,
  GutterSpacings,
  Themes as ThemesEnum,
  VerticalSpacings,
  Themes as LocalThemes,
} from '@/enums/propertyOptionsEnums';

type CustomArgs = ContainerArgs & {
  '(default)'?: HTMLElement[];
};

type Story = StoryObj<Container>;
type PlaygroundStory = StoryObj<CustomArgs>;

const meta: Meta<CustomArgs> = {
  component: 'lh-container',
  title: 'Components/Container',
  args: {
    alignment: null,
    'content-width': null,
    'context-id': '',
    gutters: null,
    inherit: false,
    'margin-bottom': null,
    'margin-top': null,
    'min-height': null,
    overlay: false,
    'padding-bottom': null,
    'padding-top': null,
    spacing: null,
    theme: null,
    width: null,
  },
};
export default meta;

export const Usage: Story = {
  parameters: {
    ...ComponentParameters(250),
  },
  tags: ['!dev'],
  render: () => html`
    <lh-container
      theme="primary-light"
      margin-top="sm"
      margin-bottom="sm"
      padding-top="sm"
      padding-bottom="sm"
      context-id="custom-section"
    >
      <lh-typography variant="h6">This is heading.</lh-typography>
      <lh-typography>This is a paragraph.</lh-typography>
      <lh-button variant="filled" size="medium">This is a button</lh-button>
    </lh-container>
  `,
};

export const Alignments: Story = {
  parameters: {
    ...ComponentParameters(250),
  },
  render: (args) => renderPropertyStories(AlignmentsEnum, ContainerProperties.Alignment, args, Components.Container),
};

export const ContentWidth: Story = {
  tags: ['!dev'],
  name: 'Content width',
  parameters: {
    ...ComponentParameters(600),
  },
  render: (args) =>
    renderPropertyStories(ContainerContentWidths, ContainerProperties.ContentWidth, args, Components.Container),
};

export const Gutters: Story = {
  parameters: {
    ...ComponentParameters(250),
  },
  render: (args) => renderPropertyStories(GutterSpacings, ContainerProperties.Gutters, args, Components.Container),
};

export const MarginBottom: Story = {
  parameters: {
    ...ComponentParameters(600),
  },
  render: (args) =>
    renderPropertyStories(VerticalSpacings, ContainerProperties.MarginBottom, args, Components.Container),
};

export const MarginTop: Story = {
  parameters: {
    ...ComponentParameters(600),
  },
  render: (args) => renderPropertyStories(VerticalSpacings, ContainerProperties.MarginTop, args, Components.Container),
};

export const PaddingBottom: Story = {
  parameters: {
    ...ComponentParameters(600),
  },
  render: (args) =>
    renderPropertyStories(VerticalSpacings, ContainerProperties.PaddingBottom, args, Components.Container),
};

export const PaddingTop: Story = {
  parameters: {
    ...ComponentParameters(600),
  },
  render: (args) => renderPropertyStories(VerticalSpacings, ContainerProperties.PaddingTop, args, Components.Container),
};

export const Themes: Story = {
  parameters: {
    ...ComponentParameters(600),
  },
  render: (args) => renderPropertyStories(ThemesEnum, ContainerProperties.Theme, args, Components.Container),
};

export const Width: Story = {
  parameters: {
    ...ComponentParameters(200),
  },
  render: (args) => renderPropertyStories(ContainerWidths, ContainerProperties.Width, args, Components.Container),
};

export const MinHeight: Story = {
  tags: ['dev'],
  name: 'Example: min height',
  parameters: {
    ...ComponentParameters(455),
    ...examplePanelParameters,
    html: {
      root: '#root-inner',
    },
  },
  render: () => html`
    <lh-header>
      <lh-logo slot="logo" name="bcbsnc-short"></lh-logo>
      <lh-button variant="outlined" size="large" slot="action-nav">Login</lh-button>
    </lh-header>

    <lh-container min-height="80vh" content-width="xl" alignment="center">
      <lh-loader size="lg"></lh-loader>
    </lh-container>

    <lh-footer theme="dark">
      <lh-logo slot="logo" name="bcbsnc-full" inverse></lh-logo>
    </lh-footer>
  `,
};

export const Spacing: Story = {
  parameters: {
    ...ComponentParameters(450),
  },
  render: (args) => renderPropertyStories(ContainerSpacings, ContainerProperties.Spacing, args, Components.Container),
};

export const SpacingExample: Story = {
  tags: ['dev'],
  name: 'Example: spacing',
  parameters: {
    ...examplePanelParameters,
  },
  render: () => html`
    <lh-container spacing="loose" padding-top="sm" padding-bottom="sm" gutters="loose" theme="white" content-width="xs">
      <lh-container spacing="tight">
        <lh-typography variant="h5" alignment="center">Register your account</lh-typography>
        <lh-progress-tracker steps="3" active-step="1"></lh-progress-tracker>
      </lh-container>
      <lh-typography>
        <strong>Let's get started!</strong>
        First, we need to confirm your membership.
      </lh-typography>
      <form class="lh-spacing-tight">
        <lh-input name="subscriber-or-member-id" help-text="11 or 14 characters" required>
          Subscriber or member ID
        </lh-input>

        <lh-input name="member-code" help-text="2 digits (e.g. 00, 01, 02)" required>Member code</lh-input>
        <lh-typography size="text-md"><a href="#">How do I find my ID and member code?</a></lh-typography>
        <lh-input name="first-name" required>First name</lh-input>

        <lh-typography size="text-sm">
          By registering for Blue Connect, I agree to receive general plan documents and Explanation of Benefits
          electronically. For regulatory reasons, some plan documents may still need to be sent through postal mail. You
          can customize delivery preferences in your profile settings.
        </lh-typography>
        <lh-checkbox name="acknowledgement">I agree</lh-checkbox>
        <lh-container margin-top="sm">
          <lh-button-group size="medium">
            <lh-button variant="filled" full-width>Continue</lh-button>
            <lh-button variant="text" full-width icon="caret-right">Find my policy another way</lh-button>
          </lh-button-group>
        </lh-container>
      </form>
    </lh-container>
  `,
};

export const Inherit: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(575),
  },
  render: () => html`
    <lh-container
      theme="primary-dark"
      alignment="center"
      margin-top="xl"
      margin-bottom="xl"
      padding-top="xl"
      padding-bottom="xl"
    >
      <lh-typography>Parent container</lh-typography>

      <lh-container inherit theme="primary-light" alignment="right">
        <lh-typography>Child container overriding theme and alignment</lh-typography>
      </lh-container>
    </lh-container>
  `,
};

export const NestingContainers: Story = {
  tags: ['dev'],
  name: 'Example: nesting containers',
  parameters: {
    ...ComponentParameters(575),
    ...examplePanelParameters,
  },
  render: () => html`
    <lh-container theme="neutral-light" content-width="sm" padding-top="sm" padding-bottom="sm">
      <lh-grid>
        <lh-grid-item>
          <lh-container spacing="tight" padding-top="sm" padding-bottom="sm" content-width="fluid" theme="white">
            <lh-typography variant="h5">Plan selection</lh-typography>
            <custom-component>
              <lh-container theme="primary-light" padding-bottom="xs" padding-top="xs" spacing="tight" margin-top="xs">
                <lh-typography><strong>Health - $3,342</strong></lh-typography>
                <lh-typography size="text-sm">Subscriber ID: 123123</lh-typography>
                <lh-typography size="text-sm">
                  Blue Local - this plan is provided in conjunction with Carolina's HealthCare System (CHS).
                </lh-typography>
              </lh-container>
            </custom-component>
            <another-custom-component>
              <lh-container gutters="none" spacing="tight" margin-top="xs">
                <lh-radio-group name="payment1" required>
                  <lh-group-legend slot="legend">Payment amount</lh-group-legend>
                  <lh-radio value="1">Total due this month</lh-radio>
                  <lh-radio value="2">Past due amount only</lh-radio>
                </lh-radio-group>
              </lh-container>
            </another-custom-component>
          </lh-container>
        </lh-grid-item>
        <lh-grid-item>
          <lh-container spacing="tight" padding-top="sm" padding-bottom="sm" content-width="fluid" theme="white">
            <lh-typography variant="h5">Payment details</lh-typography>
            <lh-typography><strong>Date</strong></lh-typography>
            <lh-typography>April 7, 2025</lh-typography>
            <custom-component>
              <lh-container gutters="none" margin-top="xs">
                <lh-radio-group name="payment1" required>
                  <lh-group-legend slot="legend">Payment method</lh-group-legend>
                  <lh-radio value="1">PayPal</lh-radio>
                  <lh-radio value="2">Venmo</lh-radio>
                  <lh-radio value="3">Google Pay</lh-radio>
                </lh-radio-group>
              </lh-container>
            </custom-component>
          </lh-container>
        </lh-grid-item>
      </lh-grid>
    </lh-container>
  `,
};

export const Overlay: Story = {
  tags: ['!dev'],
  parameters: {
    ...ComponentParameters(350),
  },
  render: () => html`
    <lh-container theme="primary-extra-dark" overlay alignment="center" padding-top="lg" padding-bottom="lg">
      <lh-typography variant="h2">You’ve got this. And we’ve got you.</lh-typography>
      <lh-typography size="text-xl">
        We provide seamless, dependable, affordable health coverage so you can live the life you want to live.
      </lh-typography>
    </lh-container>
  `,
};

export const Playground: PlaygroundStory = {
  tags: ['dev'],
  argTypes: {
    alignment: {
      options: Object.values(AlignmentsEnum),
      control: {
        type: 'select',
      },
    },
    'content-width': {
      options: Object.values(ContainerContentWidths),
      control: {
        type: 'select',
      },
    },
    gutters: {
      options: Object.values(GutterSpacings),
      control: {
        type: 'select',
      },
    },
    'margin-bottom': {
      options: Object.values(VerticalSpacings),
      control: {
        type: 'select',
      },
    },
    'margin-top': {
      options: Object.values(VerticalSpacings),
      control: {
        type: 'select',
      },
    },
    'padding-bottom': {
      options: Object.values(VerticalSpacings),
      control: {
        type: 'select',
      },
    },
    'padding-top': {
      options: Object.values(VerticalSpacings),
      control: {
        type: 'select',
      },
    },
    theme: {
      options: Object.values(ThemesEnum),
      control: {
        type: 'select',
      },
    },
    spacing: {
      options: Object.values(ContainerSpacings),
      control: {
        type: 'select',
      },
    },
    'min-height': {
      options: ['auto', '300vh'],
      control: {
        type: 'select',
      },
    },
    '(default)': {
      control: { disable: true },
    },
  },
  args: {
    alignment: AlignmentsEnum.Left,
    gutters: GutterSpacings.Default,
    'margin-bottom': VerticalSpacings.None,
    'margin-top': VerticalSpacings.None,
    'padding-bottom': VerticalSpacings.None,
    'padding-top': VerticalSpacings.None,
    theme: LocalThemes.White,
    spacing: ContainerSpacings.Default,
    width: null,
    'content-width': ContainerContentWidths.M,
    'min-height': 'auto',
    'context-id': '',
  },
  parameters: {
    controls: {
      exclude: [
        'width',
        'contentWidth',
        'marginBottom',
        'marginTop',
        'paddingBottom',
        'paddingTop',
        'marginBottom',
        'marginTop',
        'paddingBottom',
        'paddingTop',
        'contentWidth',
        'inherit',
        'minHeight',
        'contextId',
      ],
    },
    html: {
      root: '#root-inner',
    },
  },
  render: (args) => {
    return html`
      <lh-container
        alignment=${ifDefined(args.alignment)}
        gutters=${ifDefined(args.gutters)}
        margin-bottom=${ifDefined(args['margin-bottom'])}
        margin-top=${ifDefined(args['margin-top'])}
        padding-bottom=${ifDefined(args['padding-bottom'])}
        padding-top=${ifDefined(args['padding-top'])}
        theme=${ifDefined(args.theme)}
        content-width=${ifDefined(args['content-width'])}
        spacing=${ifDefined(args.spacing)}
        min-height=${ifDefined(args['min-height'])}
        context-id=${ifDefined(args['context-id'] || undefined)}
        overlay=${ifDefined(args.overlay || undefined)}
      >
        <lh-typography variant="h2">This is a h2 heading</lh-typography>
        <lh-typography variant="h3">This is a h3 heading</lh-typography>
        <lh-typography>This is a first paragraph.</lh-typography>
        <lh-typography>
          This is a second longer paragraph. This is a second longer paragraph. This is a second longer paragraph. This
          is a second longer paragraph. This is a second longer paragraph. This is a second longer paragraph. This is a
          second longer paragraph. This is a second longer paragraph.
        </lh-typography>
        <lh-typography variant="h3">This is a h3 heading</lh-typography>
        <lh-input name="test-input">Input field</lh-input>
        <lh-radio-group name="radios">
          <lh-group-legend slot="legend">Radio Group</lh-group-legend>
          <lh-group-description slot="description">Radio group help text</lh-group-description>
          <lh-radio value="radio-1">Radio 1</lh-radio>
          <lh-radio value="radio-2">Radio 2</lh-radio>
          <lh-radio value="radio-3">Radio 3</lh-radio>
        </lh-radio-group>
        <lh-button>Button</lh-button>
      </lh-container>
    `;
  },
};

// story for styles only
export const ContainerStyles: Story = {
  parameters: {
    ...ComponentParameters(300),
  },
  tags: ['!dev'],
  render: () => html`
    <!-- container with alignment center, default gutters, padding and margin xs, content-width: xl, theme neutral light -->
    <div
      class="lh-container lh-container--alignment-center lh-container--gutters-default lh-container--margin-bottom-xs lh-container--margin-top-xs lh-container--padding-bottom-xs lh-container--padding-top-xs lh-container--theme-neutral-light lh-container--content-width-xl"
    >
      <div class="lh-container__content">
        <p>Content</p>
      </div>
    </div>

    <!-- nested containers ( white container with content-width: m inside primary light container with content-width: xxl) with alignment left, default gutters, padding and margin xs -->
    <div
      class="lh-container lh-container--alignment-center lh-container--gutters-default lh-container--margin-bottom-none lh-container--margin-top-none lh-container--padding-bottom-xs lh-container--padding-top-xs lh-container--theme-primary-light lh-container--content-width-xxl"
    >
      <div class="lh-container__content">
        <div
          class="lh-container lh-container--alignment-center lh-container--gutters-default lh-container--margin-bottom-xs lh-container--margin-top-xs lh-container--padding-bottom-xs lh-container--padding-top-xs lh-container--theme-white lh-container--content-width-md"
        >
          <div class="lh-container__content">
            <p>Content</p>
          </div>
        </div>
      </div>
    </div>
  `,
};
