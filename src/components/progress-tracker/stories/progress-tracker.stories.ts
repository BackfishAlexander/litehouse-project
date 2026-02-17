import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components';
import ProgressTracker from '@/components/progress-tracker/progress-tracker';
import {
  ComponentParameters,
  ProgressTrackerTemplate,
  ProgressTrackerArgs,
  renderPropertyStories,
} from '@/utilities/storyHelpers';
import { Components } from '@/enums/generalEnums';
import { ProgressTrackerProperties } from '@/enums/propertyEnums';
import { Alignments as AlignmentsEnum } from '@/enums/propertyOptionsEnums';
import '@/components/typography/typography';

type Story = StoryObj<ProgressTracker>;
type PlaygroundStory = StoryObj<ProgressTrackerArgs>;

const meta: Meta = {
  component: 'lh-progress-tracker',
  title: 'Components/Progress Tracker',
  args: {
    steps: null,
    'active-step': null,
    alignment: null,
    complete: false,
  },
};
export default meta;

const activeStepsGenerator = () => {
  let progressTrackers = html``;

  for (let i = 0; i <= 5; i += 1) {
    progressTrackers = html`
      ${progressTrackers}
      ${ProgressTrackerTemplate({
        'active-step': i,
        steps: 5,
      })}
    `;
  }

  return progressTrackers;
};

export const Usage: Story = {
  parameters: {
    ...ComponentParameters(100),
  },
  tags: ['!dev'],
  render: () => html`
    <lh-progress-tracker active-step="3" steps="5"></lh-progress-tracker>
  `,
};

export const ActiveSteps: Story = {
  parameters: {
    ...ComponentParameters(410),
    controls: { disable: true },
  },
  render: () => html`
    ${activeStepsGenerator()}
  `,
};

export const Alignments: Story = {
  argTypes: {
    steps: {
      control: { disable: true },
    },
  },
  parameters: {
    ...ComponentParameters(250),
  },
  render: (args) =>
    renderPropertyStories(
      AlignmentsEnum,
      ProgressTrackerProperties.Alignment,
      {
        ...args,
        steps: 5,
      },
      Components.ProgressTracker,
    ),
};

export const Steps: Story = {
  parameters: {
    ...ComponentParameters(300),
    controls: { disable: true },
  },
  render: () => {
    let progressTrackers = ProgressTrackerTemplate({
      steps: 2,
    });

    for (let i = 3; i < 6; i += 1) {
      progressTrackers = html`
        ${progressTrackers}
        ${ProgressTrackerTemplate({
          steps: i,
        })}
      `;
    }

    return progressTrackers;
  },
};

export const Complete: Story = {
  parameters: {
    ...ComponentParameters(400),
    controls: {
      disable: true,
    },
  },
  render: () => html`
    <lh-typography variant="h3">Complete Progress-Tracker</lh-typography>
    ${ProgressTrackerTemplate({
      'active-step': 5,
      complete: true,
      steps: 5,
    })}

    <lh-typography variant="h3">Incomplete Progress-Tracker</lh-typography>
    ${ProgressTrackerTemplate({
      'active-step': 5,
      complete: false,
      steps: 5,
    })}
  `,
};

export const Playground: PlaygroundStory = {
  tags: ['dev'],
  argTypes: {
    'active-step': {
      control: 'number',
    },
    [ProgressTrackerProperties.Alignment]: {
      control: 'select',
      options: Object.values(AlignmentsEnum),
    },
    steps: {
      control: 'number',
    },
  },
  args: {
    'active-step': 0,
    steps: 2,
    [ProgressTrackerProperties.Alignment]: AlignmentsEnum.Center,
    complete: false,
  },
  parameters: {
    options: {
      showPanel: true,
    },
    controls: {
      exclude: ['activeStep'],
    },
  },
  render: (args) => html`
    ${ProgressTrackerTemplate(args)}
  `,
};

// story for styles only
export const ProgressTrackerStyles: Story = {
  parameters: {
    ...ComponentParameters(150),
  },
  tags: ['!dev'],
  render: () => html`
    <!-- progress tracker with 3 steps, current step 1 -->
    <ol aria-label="progress tracker" class="lh-progress-tracker lh-progress-tracker--alignment-center">
      <li
        class="lh-progress-tracker__step lh-progress-tracker--active-step"
        aria-label="current step 1 of 3"
        aria-current="true"
      >
        <span aria-hidden="true">1</span>
      </li>
      <li class="lh-progress-tracker__connector-wrapper" aria-hidden="true">
        <div class="lh-progress-tracker__connector lh-progress-tracker--incomplete"></div>
      </li>
      <li class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 2" aria-current="false">
        <span aria-hidden="true">2</span>
      </li>
      <li class="lh-progress-tracker__connector-wrapper" aria-hidden="true">
        <div class="lh-progress-tracker__connector lh-progress-tracker--incomplete"></div>
      </li>
      <li class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 3" aria-current="false">
        <span aria-hidden="true">3</span>
      </li>
    </ol>

    <!-- progress tracker with 3 steps, current step 3 -->
    <ol aria-label="progress tracker" class="lh-progress-tracker lh-progress-tracker--alignment-center">
      <li
        class="lh-progress-tracker__step lh-progress-tracker--complete"
        aria-label="completed step 1"
        aria-current="false"
      >
        <i class="lh-icon lh-icon--check-bold"></i>
      </li>
      <li class="lh-progress-tracker__connector-wrapper" aria-hidden="true">
        <div class="lh-progress-tracker__connector lh-progress-tracker--complete"></div>
      </li>
      <li
        class="lh-progress-tracker__step lh-progress-tracker--complete"
        aria-label="completed step 2"
        aria-current="false"
      >
        <i class="lh-icon lh-icon--check-bold"></i>
      </li>
      <li class="lh-progress-tracker__connector-wrapper" aria-hidden="true">
        <div class="lh-progress-tracker__connector lh-progress-tracker--complete"></div>
      </li>
      <li
        class="lh-progress-tracker__step lh-progress-tracker--active-step"
        aria-label="current step 3 of 3"
        aria-current="true"
      >
        <span aria-hidden="true">3</span>
      </li>
    </ol>
  `,
};
