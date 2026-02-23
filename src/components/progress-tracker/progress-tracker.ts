import { html, TemplateResult, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { Alignments, ProgressTrackerOrientations } from '@/enums/propertyOptionsEnums';
import { isValidValue } from '@/utilities/helpers';
import progressTrackerStyles from '@/components/progress-tracker/progress-tracker.scss?inline';
import '@/components/icon/icon';
import { classMap } from 'lit/directives/class-map.js';
import { ClassMapReturnType } from '@/types/returnTypes';
import LitehouseComponent from '@/utilities/base-classes/litehouse-component';
import { EventTypes } from '@/enums/eventEnums';

/**
 * Progress tracker is used to display the progress of a multi-step process.
 * [Documentation](https://litehouse.bcbsnc.com/docs/index.html?path=/docs/components-progress-tracker--overview)
 */
export default class ProgressTracker extends LitehouseComponent {
  static override styles = unsafeCSS(progressTrackerStyles);

  /**
   * The total number of steps for the progress tracker.
   * The minimum number of steps is 2 according to design.
   * @type {number}
   * @default 2
   */
  @property({ type: Number, reflect: true, useDefault: true })
  steps?: number = 2;

  /**
   * The current active step of the progress tracker.
   * Should be within range of the total number of steps.
   * If zero, then no step should be active.
   * @type {number}
   * @default 0
   */
  @property({ type: Number, attribute: 'active-step' })
  activeStep: number = 0;

  /**
   * The alignment of the progress-tracker.
   * @type {'left' | 'center' | 'right'}
   * @default 'center'
   */
  @property({ type: String, reflect: true, useDefault: true })
  alignment: Alignments = Alignments.Center;

  /**
   *  Determines if all of the progress-tracker's steps are complete.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, reflect: true })
  complete: boolean = false;

  /**
   * The orientation of the progress-tracker.
   * @type {'horizontal' | 'vertical'}
   * @default 'horizontal'
   */
  @property({type: String, reflect: true, useDefault: true})
  orientation: ProgressTrackerOrientations = ProgressTrackerOrientations.Horizontal;

  private handleStepClick = (step: number): void => {
    this.emitEvent(EventTypes.Click, { step });
  };

  private handleStepKeydown = (event: KeyboardEvent, step: number): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.emitEvent(EventTypes.Click, { step });
    }
  };

  // if not the last step, add the connector after step
  private getConnector = (i: number): TemplateResult<1> | null => {
    let connectorStatusClass = 'incomplete'; // Class representing state of connector status

    // If step has been completed, then switch class to complete
    if (this.isStepComplete(i)) {
      connectorStatusClass = 'complete';
    }

    if (i !== this.steps - 1) {
      return html`
        <li class="lh-progress-tracker__connector-wrapper" aria-hidden="true">
          <div class="lh-progress-tracker__connector lh-progress-tracker--${connectorStatusClass}"></div>
        </li>
      `;
    }

    return null;
  };

  // If step is complete, return true
  private isStepComplete = (i: number): boolean => this.complete || this.activeStep > i + 1;

  private renderStepLabel = (i: number): TemplateResult<1> => {
    return html`
      <div class="lh-progress-tracker__step-label">
        <slot name="title-${i + 1}"></slot>
        <slot name="description-${i + 1}"></slot>
      </div>
    `;
  };

  private renderSteps = () => {
    const steps = [];

    // The minimum number of steps is 2
    if (this.steps < 2) {
      this.steps = 2;
    }

    if (this.activeStep < 1 || this.activeStep > this.steps) {
      this.activeStep = undefined;
    }

    for (let i = 0; i < this.steps; i += 1) {
      let stepStatusClass = 'incomplete'; // Class representing state of step status
      let stepContent = html`
        <slot name="icon-${i + 1}">
          <span aria-hidden="true">${i + 1}</span>
        </slot>
      `; // Content of step
      let ariaLabel = `step ${i + 1}`; // Value for aria-label property; default value is step number
      let ariaCurrent = 'false'; // Value for aria-current property; default value is empty/false

      /*
        If step is complete, then:
        - switch class to complete
        - change step content to check icon
        - change aria-label to 'completed step is step #'

        Else if step is active, then:
        - switch class to active-step
        - change aria-label to 'current step # of n' (where n is the value of the steps prop)
        - change aria-current to 'step'
      */
      if (this.isStepComplete(i)) {
        stepStatusClass = 'complete';
        stepContent = html`
          <lh-icon name="check-bold" size="xs"></lh-icon>
        `;
        ariaLabel = `completed step ${i + 1}`;
      } else if (this.activeStep === i + 1) {
        stepStatusClass = 'active-step';
        ariaLabel = `current step ${i + 1} of ${this.steps}`;
        ariaCurrent = 'step';
      }

      const htmlStep = html`
        <li class="lh-progress-tracker__step-group">
          <div
            class="lh-progress-tracker__step lh-progress-tracker--${stepStatusClass}"
            aria-label="${ariaLabel}"
            aria-current="${ariaCurrent}"
            role="listitem"
            tabindex="0"
            @click="${() => this.handleStepClick(i + 1)}"
            @keydown="${(e: KeyboardEvent) => this.handleStepKeydown(e, i + 1)}"
          >
            ${stepContent}
          </div>
          ${this.renderStepLabel(i)}
        </li>
        ${this.getConnector(i)}
      `;

      steps.push(htmlStep);
    }

    return steps;
  };

  private getClasses = (): ClassMapReturnType =>
    classMap({
      'lh-progress-tracker': true,
      [`lh-progress-tracker--alignment-${this.alignment}`]: isValidValue(this.alignment, Alignments),
      [`lh-progress-tracker--orientation-${this.orientation}`]: isValidValue(this.orientation, ProgressTrackerOrientations),
    });

  override render() {
    return html`
      <ol class="${this.getClasses()}" aria-label="progress tracker">
        ${this.renderSteps()}
      </ol>
    `;
  }
}
customElements.get('lh-progress-tracker') || customElements.define('lh-progress-tracker', ProgressTracker);
