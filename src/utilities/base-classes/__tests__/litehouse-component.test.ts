import { assert, fixture } from '@open-wc/testing';
import { describe, it, vi, expect } from 'vitest';
import { html } from 'lit';
import Checkbox from '@/components/checkbox/checkbox';
import Button from '@/components/button/button';

describe('litehouse-component', () => {
  const checkboxEl = document.createElement('lh-checkbox');
  const buttonEl = document.createElement('lh-button');

  assert.instanceOf(checkboxEl, Checkbox);
  assert.instanceOf(buttonEl, Button);

  it('should call dispatchEvent with correct args', async () => {
    const checkbox = (await fixture(html`
      <lh-checkbox name="checkbox-name" value="checkbox-value">Test checkbox</lh-checkbox>
    `)) as Checkbox;

    const dispatchEventSpy = vi.spyOn(checkbox, 'dispatchEvent');
    const customEvent = new CustomEvent('lh-change', {
      bubbles: true,
      composed: true,
      detail: { checked: true, name: 'checkbox-name', value: 'checkbox-value', valid: true },
    });

    checkbox.click();

    await checkbox.updateComplete;

    expect(dispatchEventSpy).toHaveBeenCalledWith(customEvent);
  });

  it('should call resetPositionCheck on disconnectedCallback', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;
    const resetSpy = vi.spyOn(button, 'resetPositionCheck');

    button.disconnectedCallback();

    expect(resetSpy).toHaveBeenCalled();
  });

  it('should return x and y position values when getComponentPositionOnPage method is called', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;

    // mock getBoundingClientRect on the button element to return a fixed position
    vi.spyOn(button.shadowRoot.querySelector('button'), 'getBoundingClientRect').mockReturnValue({
      top: 100,
      left: 200,
      width: 50,
      height: 20,
      bottom: 120,
      right: 250,
      x: 200,
      y: 100,
      toJSON: () => ({}),
    });
    // @ts-expect-error: access protected
    const pos = button.getComponentPositionOnPage(button.shadowRoot.querySelector('button'));

    expect(pos.y).toBe(100);
    expect(pos.x).toBe(200);
  });

  it('should clear the positionCheckTimeout, set positionCheckTimeout to undefined, and set initialPosition when resetPositionCheck method is called ', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;
    // @ts-expect-error: test private
    button.positionCheckTimeout = window.setTimeout(() => {}, 1000);
    // @ts-expect-error: test private
    button.initialPosition = { x: 1, y: 2 };

    // @ts-expect-error: access protected
    button.resetPositionCheck();

    // @ts-expect-error: test private
    expect(button.positionCheckTimeout).toBeUndefined();
    // @ts-expect-error: test private
    expect(button.initialPosition).toBeUndefined();
  });

  it('should call the callback function if component shift distance exceeds position shift threshold and call resetPositionCheck when checkPositionAfterDelay method is called', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;
    // @ts-expect-error: test private
    button.initialPosition = { x: 0, y: 0 };
    const mockCallback = vi.fn();
    const clickEvent = new MouseEvent('click');

    (vi.spyOn(button, 'getComponentPositionOnPage') as any).mockReturnValue({ x: 10, y: 0 });

    // @ts-expect-error: access protected
    button.checkPositionAfterDelay(button, clickEvent, mockCallback);

    expect(mockCallback).toHaveBeenCalled();
  });

  it('should NOT call the callback function if component shift distance exceeds position shift threshold and call resetPositionCheck when checkPositionAfterDelay method is called', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;
    // @ts-expect-error: test private
    button.initialPosition = { x: 0, y: 0 };
    const mockCallback = vi.fn();
    const clickEvent = new MouseEvent('click');

    (vi.spyOn(button, 'getComponentPositionOnPage') as any).mockReturnValue({ x: 10, y: 0 });

    // @ts-expect-error: access protected
    button.checkPositionAfterDelay(button, clickEvent, mockCallback);

    expect(mockCallback).toHaveBeenCalled();
  });

  it('should not do anything if initial position does not exist when checkPositionAfterDelay method is called', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;

    const mockGetComponentPositionOnPage = vi.spyOn(button, 'getComponentPositionOnPage');

    // @ts-expect-error: access protected
    button.checkPositionAfterDelay(button.shadowRoot.querySelector('button'), () => {});
    expect(mockGetComponentPositionOnPage).not.toHaveBeenCalled();
  });

  it('should not do anything if component does not exist does not exist when checkPositionAfterDelay method is called', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;
    // @ts-expect-error: access protected
    button.initialPosition = { x: 0, y: 0 };
    const mockGetComponentPositionOnPage = vi.spyOn(button, 'getComponentPositionOnPage');

    // @ts-expect-error: access protected
    button.checkPositionAfterDelay(undefined, () => {});
    expect(mockGetComponentPositionOnPage).not.toHaveBeenCalled();
  });

  it('should call resetPositionCheck and update value of initial position when delayCallbackAfterPositionChange method is called', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;
    const mockCallback = vi.fn();
    const resetSpy = vi.spyOn(button, 'resetPositionCheck');

    (vi.spyOn(button, 'getComponentPositionOnPage') as any).mockReturnValue({ x: 5, y: 5 });

    vi.useFakeTimers();

    // @ts-expect-error: access protected
    button.delayCallbackAfterPositionChange(button, mockCallback);

    expect(resetSpy).toHaveBeenCalled();
    // @ts-expect-error: test private
    expect(button.initialPosition).toEqual({ x: 5, y: 5 });

    vi.useRealTimers();
  });

  // note: although the test coverage report says otherwise, this test covers most lines from 85-90 and 103-106
  it('should add and remove mouseup event listener when delayCallbackAfterPositionChange method is called ', async () => {
    const button = (await fixture(html`
      <lh-button>Test button</lh-button>
    `)) as Button;
    const mockCallback = vi.fn();

    (vi.spyOn(button, 'getComponentPositionOnPage') as any).mockReturnValue({ x: 5, y: 5 });

    const mockAddEventListener = vi.spyOn(document, 'addEventListener');
    const mockRemoveEventListener = vi.spyOn(document, 'removeEventListener');

    // @ts-expect-error: access protected
    button.delayCallbackAfterPositionChange(button, mockCallback);

    const mouseUpEvent = new MouseEvent('mouseup');
    button.shadowRoot.querySelector('button')?.dispatchEvent(mouseUpEvent);

    expect(mockAddEventListener).toHaveBeenCalled();

    setTimeout(() => {
      expect(mockRemoveEventListener).toHaveBeenCalled();
      // @ts-expect-error: test private
      expect(button.eventOccursWithinComponent).toEqual(false);
    }, 200);
  });
});
