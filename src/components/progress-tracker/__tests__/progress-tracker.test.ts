import { fixture, assert } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import { describe, expect, it, vi } from 'vitest';
import ProgressTracker from '@/components/progress-tracker/progress-tracker';

describe('lh-progress-tracker', () => {
  it('should be defined', () => {
    const el = document.createElement('lh-progress-tracker');

    assert.instanceOf(el, ProgressTracker);
  });

  it('should render with default values', async () => {
    const el = await fixture(html`
      <lh-progress-tracker></lh-progress-tracker>
    `);

    assert.shadowDom.equal(
      el,
      `
      <ol class="lh-progress-tracker lh-progress-tracker--alignment-center lh-progress-tracker--orientation-horizontal" aria-label="progress tracker">
        <li class="lh-progress-tracker__step-group">
          <div class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 1" aria-current="false" role="listitem" tabindex="0">
            <slot name="icon-1">
              <span aria-hidden="true">1</span>
            </slot>
          </div>
          <div class="lh-progress-tracker__step-label">
            <slot name="title-1"></slot>
            <slot name="description-1"></slot>
          </div>
        </li>
        <li aria-hidden="true" class="lh-progress-tracker__connector-wrapper">
          <div class="lh-progress-tracker__connector lh-progress-tracker--incomplete"></div>
        </li>
        <li class="lh-progress-tracker__step-group">
          <div class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 2" aria-current="false" role="listitem" tabindex="0">
            <slot name="icon-2">
              <span aria-hidden="true">2</span>
            </slot>
          </div>
          <div class="lh-progress-tracker__step-label">
            <slot name="title-2"></slot>
            <slot name="description-2"></slot>
          </div>
        </li>
      </ol>
      `,
    );
  });

  describe('alignment prop: ', async () => {
    const realAlignment = 'left';
    const fakeAlignment = 'diagonal';

    it('should add correct class, if alignment exists', async () => {
      const el = await fixture(html`
        <lh-progress-tracker alignment="${realAlignment}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).toContain(`lh-progress-tracker--alignment-${realAlignment}`);
    });

    it('should not add class, if alignment does not exist', async () => {
      const el = await fixture(html`
        <lh-progress-tracker alignment="${fakeAlignment}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).not.toContain(`lh-progress-tracker--alignment-${fakeAlignment}`);
    });
  });

  describe('steps prop: ', async () => {
    const correctNumOfSteps = 5;
    const correctNumOfConnectors = 4;
    const incorrectNumOfSteps = 0;
    const incorrectNumOfConnectors = 0;

    it('should render with correct number of steps', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${correctNumOfSteps}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector-wrapper');

      expect(progressTrackerSteps.length).toEqual(correctNumOfSteps);
      expect(progressTrackerConnectors.length).toEqual(correctNumOfConnectors);
    });

    it('should render with at least two steps, if steps value is incorrect', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${incorrectNumOfSteps}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector-wrapper');

      expect(progressTrackerSteps.length).not.equal(incorrectNumOfSteps);
      expect(progressTrackerConnectors.length).not.equal(incorrectNumOfConnectors);
      expect(progressTrackerSteps.length).toEqual(2);
      expect(progressTrackerConnectors.length).toEqual(1);
    });
  });

  describe('active-step prop: ', async () => {
    const steps = 5;
    const correctActiveStep = steps - 1;
    const incorrectActiveStep = steps + 1;

    it('should render with no active steps, if steps exists and has value of zero', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}" active-step="0"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');

      progressTrackerSteps.forEach((value) => {
        expect(value.className).not.toContain('lh-progress-tracker--active-step');
      });
    });

    it('should render with an appropriate active step, if steps exists', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}" active-step="${correctActiveStep}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');

      progressTrackerSteps.forEach((value, key) => {
        if (key + 1 === correctActiveStep) {
          expect(value.className).toContain('lh-progress-tracker--active-step');
        } else {
          expect(value.className).not.toContain('lh-progress-tracker--active-step');
        }
      });
    });

    it('should not have active step, if active-step value is greater than steps value', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}" active-step="${incorrectActiveStep}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');

      progressTrackerSteps.forEach((value) => {
        expect(value.className).not.toContain('lh-progress-tracker--active-step');
      });
    });
  });

  describe('complete prop: ', async () => {
    const steps = 5;

    it('should render all steps and connectors as complete, if complete value is true even when active-step is not defined', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}" complete></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector');

      progressTrackerSteps.forEach((value) => {
        expect(value.className).toContain('lh-progress-tracker__step lh-progress-tracker--complete');
      });

      progressTrackerConnectors.forEach((value) => {
        expect(value.className).toContain('lh-progress-tracker__step lh-progress-tracker--complete');
      });
    });

    it('should render all steps and connectors as complete, if complete value is true and active-step is defined', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}" active-step="3" complete></lh-progress-tracker>
      `);
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector');

      progressTrackerConnectors.forEach((value) => {
        expect(value.className).toContain('lh-progress-tracker__step lh-progress-tracker--complete');
      });
    });
  });

  describe('orientation prop: ', async () => {
    const realOrientation = 'vertical';
    const defaultOrientation = 'horizontal';
    const fakeOrientation = 'diagonal';

    it('should add correct class, if orientation is vertical', async () => {
      const el = await fixture(html`
        <lh-progress-tracker orientation="${realOrientation}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).toContain(`lh-progress-tracker--orientation-${realOrientation}`);
    });

    it('should add correct class, if orientation is horizontal', async () => {
      const el = await fixture(html`
        <lh-progress-tracker orientation="${defaultOrientation}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).toContain(`lh-progress-tracker--orientation-${defaultOrientation}`);
    });

    it('should not add class, if orientation does not exist', async () => {
      const el = await fixture(html`
        <lh-progress-tracker orientation="${fakeOrientation}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).not.toContain(`lh-progress-tracker--orientation-${fakeOrientation}`);
    });

    it('should render with horizontal orientation by default', async () => {
      const el = await fixture(html`
        <lh-progress-tracker></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).toContain(`lh-progress-tracker--orientation-${defaultOrientation}`);
    });
  });

  describe('title and description slots: ', async () => {
    it('should render named title and description slots for each step', async () => {
      const steps = 3;
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}"></lh-progress-tracker>
      `);

      for (let i = 1; i <= steps; i += 1) {
        const titleSlot = el.shadowRoot.querySelector(`slot[name="title-${i}"]`);
        const descriptionSlot = el.shadowRoot.querySelector(`slot[name="description-${i}"]`);

        expect(titleSlot).not.toBeNull();
        expect(descriptionSlot).not.toBeNull();
      }
    });

    it('should render a step-group wrapper for each step', async () => {
      const steps = 4;
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}"></lh-progress-tracker>
      `);
      const stepGroups = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step-group');

      expect(stepGroups.length).toEqual(steps);
    });

    it('should render a step-label container for each step', async () => {
      const steps = 4;
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}"></lh-progress-tracker>
      `);
      const stepLabels = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step-label');

      expect(stepLabels.length).toEqual(steps);
    });

    it('should project slotted title content into the correct slot', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="2">
          <span slot="title-1">First Title</span>
          <span slot="title-2">Second Title</span>
        </lh-progress-tracker>
      `);
      const titleSlot1 = el.shadowRoot.querySelector('slot[name="title-1"]') as HTMLSlotElement;
      const titleSlot2 = el.shadowRoot.querySelector('slot[name="title-2"]') as HTMLSlotElement;

      expect(titleSlot1.assignedElements().length).toEqual(1);
      expect(titleSlot1.assignedElements()[0].textContent).toEqual('First Title');
      expect(titleSlot2.assignedElements().length).toEqual(1);
      expect(titleSlot2.assignedElements()[0].textContent).toEqual('Second Title');
    });

    it('should project slotted description content into the correct slot', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="2">
          <span slot="description-1">First Description</span>
          <span slot="description-2">Second Description</span>
        </lh-progress-tracker>
      `);
      const descSlot1 = el.shadowRoot.querySelector('slot[name="description-1"]') as HTMLSlotElement;
      const descSlot2 = el.shadowRoot.querySelector('slot[name="description-2"]') as HTMLSlotElement;

      expect(descSlot1.assignedElements().length).toEqual(1);
      expect(descSlot1.assignedElements()[0].textContent).toEqual('First Description');
      expect(descSlot2.assignedElements().length).toEqual(1);
      expect(descSlot2.assignedElements()[0].textContent).toEqual('Second Description');
    });

    it('should have empty slots when no content is provided', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="2"></lh-progress-tracker>
      `);
      const titleSlot = el.shadowRoot.querySelector('slot[name="title-1"]') as HTMLSlotElement;
      const descSlot = el.shadowRoot.querySelector('slot[name="description-1"]') as HTMLSlotElement;

      expect(titleSlot.assignedElements().length).toEqual(0);
      expect(descSlot.assignedElements().length).toEqual(0);
    });
  });

  describe('step click events: ', async () => {
    it('should emit lh-click when a step is clicked', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);
      const listener = vi.fn();
      el.addEventListener('lh-click', listener);

      const step = el.shadowRoot.querySelector('.lh-progress-tracker__step');
      (step as HTMLElement).click();

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0][0].detail.step).toEqual(1);
    });

    it('should emit lh-click on Enter keydown', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);
      const listener = vi.fn();
      el.addEventListener('lh-click', listener);

      const step = el.shadowRoot.querySelector('.lh-progress-tracker__step');
      step.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }));

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0][0].detail.step).toEqual(1);
    });

    it('should emit lh-click on Space keydown', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);
      const listener = vi.fn();
      el.addEventListener('lh-click', listener);

      const step = el.shadowRoot.querySelector('.lh-progress-tracker__step');
      step.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, composed: true }));

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0][0].detail.step).toEqual(1);
    });

    it('should not emit lh-click on other keys', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);
      const listener = vi.fn();
      el.addEventListener('lh-click', listener);

      const step = el.shadowRoot.querySelector('.lh-progress-tracker__step');
      step.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, composed: true }));

      expect(listener).not.toHaveBeenCalled();
    });

    it('should include correct step number in event detail', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="4"></lh-progress-tracker>
      `);
      const listener = vi.fn();
      el.addEventListener('lh-click', listener);

      const steps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');
      (steps[2] as HTMLElement).click();

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0][0].detail.step).toEqual(3);
    });

    it('should make steps focusable with tabindex', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);
      const steps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');

      steps.forEach((step) => {
        expect(step.getAttribute('tabindex')).toEqual('0');
      });
    });
  });

  describe('icon slot: ', async () => {
    it('should render named icon slots for each step', async () => {
      const steps = 3;
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}"></lh-progress-tracker>
      `);

      for (let i = 1; i <= steps; i += 1) {
        const iconSlot = el.shadowRoot.querySelector(`slot[name="icon-${i}"]`);
        expect(iconSlot).not.toBeNull();
      }
    });

    it('should render default numeral when no icon slot content is provided', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);
      const iconSlot = el.shadowRoot.querySelector('slot[name="icon-1"]') as HTMLSlotElement;
      const fallbackSpan = iconSlot.querySelector('span');

      expect(iconSlot.assignedElements().length).toEqual(0);
      expect(fallbackSpan.textContent).toEqual('1');
    });

    it('should render slotted icon content when provided', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3">
          <lh-icon slot="icon-1" name="user" size="xs"></lh-icon>
        </lh-progress-tracker>
      `);
      const iconSlot = el.shadowRoot.querySelector('slot[name="icon-1"]') as HTMLSlotElement;

      expect(iconSlot.assignedElements().length).toEqual(1);
    });

    it('should show check icon on completed steps even when icon slot content is provided', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3" complete>
          <lh-icon slot="icon-1" name="user" size="xs"></lh-icon>
        </lh-progress-tracker>
      `);
      const iconSlot = el.shadowRoot.querySelector('slot[name="icon-1"]');
      const steps = el.shadowRoot.querySelectorAll('.lh-progress-tracker__step');

      expect(iconSlot).toBeNull();
      steps.forEach((step) => {
        expect(step.querySelector('lh-icon[name="check-bold"]')).not.toBeNull();
      });
    });
  });
});
