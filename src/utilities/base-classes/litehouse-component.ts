import { EventTypes } from '@/enums/eventEnums';
import { LitElement } from 'lit';

type ComponentPositionData = {
  x: number;
  y: number;
};

/**
 * Base Litehouse component that all Litehouse components extend. Used for common attributes and methods that need to be accessible from all components.
 */
class LitehouseComponent extends LitElement {
  /**
   * Threshold for component position change to be considered significant.
   *
   * 5 pixels is a reasonable threshold as it is small enough to capture position changes based on input validation, accordion panel expansion, image displaying, etc. yet large enough to resist position changes due to rendering variations.
   */
  private POSITION_SHIFT_THRESHOLD = 5;

  // tracks initial position of component on page
  private initialPosition?: ComponentPositionData;

  // tracks the timeout used for comparing component's initial position to changed position
  private positionCheckTimeout?: undefined | number;

  private eventOccursWithinComponent = false;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resetPositionCheck();
  }

  /**
   * Gets the current position of component on page
   */
  private getComponentPositionOnPage = (component: HTMLElement): ComponentPositionData => {
    const rect = component.getBoundingClientRect();

    return {
      x: rect.left,
      y: rect.top,
    };
  };

  /**
   * Clears the timeout for checking component position and resets initial position
   */
  private resetPositionCheck = (): void => {
    if (this.positionCheckTimeout) {
      clearTimeout(this.positionCheckTimeout);
      this.positionCheckTimeout = undefined;
    }

    this.initialPosition = undefined;
  };

  /**
   * Fires the callback if current position of component differs from initial position and the event does not occur within the component
   */
  private checkPositionAfterDelay = (component: HTMLElement, event: Event, callback: (e: Event) => void): void => {
    if (!this.initialPosition || !component) return;

    // calculate distance between initial and current button positions
    const currentPosition = this.getComponentPositionOnPage(component);
    const xShift = Math.abs(currentPosition.x - this.initialPosition.x);
    const yShift = Math.abs(currentPosition.y - this.initialPosition.y);
    const shiftDistance = Math.sqrt(xShift * xShift + yShift * yShift);

    if (shiftDistance >= this.POSITION_SHIFT_THRESHOLD && !this.eventOccursWithinComponent) {
      callback(event);
    }

    // reset checking of position
    this.resetPositionCheck();
  };

  /**
   * @internal
   * Delays a callback function in the case of component's position change.
   * (e.g. firing "lh-click" on mousedown event due to an input's validation changing position of button)
   */
  protected delayCallbackAfterPositionChange = (
    component: HTMLElement,
    event: Event,
    callback: (e: Event) => void,
  ): void => {
    // determines if event occurs within this element
    const updateEventOccursWithinComponent = (e: Event): void => {
      const path = e.composedPath();

      if (path.includes(component)) {
        this.eventOccursWithinComponent = true;
      }
    };

    // reset checking of position
    this.resetPositionCheck();

    // Record the initial position of element
    this.initialPosition = this.getComponentPositionOnPage(component);

    // listen for mouseup event to determine if the click occurs within the element
    document.addEventListener('mouseup', updateEventOccursWithinComponent, true);

    // after a delay, check its new position and remove the mouseup event listener
    this.positionCheckTimeout = window.setTimeout(() => {
      this.checkPositionAfterDelay(component, event, callback);

      document.removeEventListener('mouseup', updateEventOccursWithinComponent, true);
      this.eventOccursWithinComponent = false;
    }, 100);
  };

  /**
   * @internal
   */
  protected emitEvent = (eventType: EventTypes, eventDetail?: Record<string, string | boolean | number>) => {
    this.dispatchEvent(
      new CustomEvent(eventType, {
        bubbles: true,
        composed: true,
        detail: eventDetail,
      }),
    );
  };
}

export default LitehouseComponent;
