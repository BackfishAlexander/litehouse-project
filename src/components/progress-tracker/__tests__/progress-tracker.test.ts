import { fixture, assert } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import { describe, expect, it } from 'vitest';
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
        <li class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 1" aria-current="false">
          <span aria-hidden="true">1</span>
        </li>
        <li aria-hidden="true" class="lh-progress-tracker__connector-wrapper">
          <div class="lh-progress-tracker__connector lh-progress-tracker--incomplete"></div>
        </li>
        <li class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 2" aria-current="false">
          <span aria-hidden="true">2</span>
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
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector-wrapper');

      expect(progressTrackerSteps.length).toEqual(correctNumOfSteps);
      expect(progressTrackerConnectors.length).toEqual(correctNumOfConnectors);
    });

    it('should render with at least two steps, if steps value is incorrect', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${incorrectNumOfSteps}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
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
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

      progressTrackerSteps.forEach((value) => {
        expect(value.className).not.toContain('lh-progress-tracker--active-step');
      });
    });

    it('should render with an appropriate active step, if steps exists', async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}" active-step="${correctActiveStep}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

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
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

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
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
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
});
