import { assert, fixture, expect } from '@open-wc/testing';
import { describe, it, beforeAll, vi } from 'vitest';
import { html } from 'lit';
import Button from '@/components/button/button';
import Modal from '@/components/modal/modal';
import Sinon from 'sinon';
import Slideout from '@/components/slideout/slideout';

class ResizeObserver {
  constructor(_cb: ResizeObserverCallback) {}
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}
global.ResizeObserver = ResizeObserver;

// Vitest doesn't seem to support HTML dialog elements.To resolve this, we have mocked the "show" methods for HTMLDialogElement.
beforeAll(() => {
  const originalShow = Modal.prototype.show;
  const originalSlideoutShow = Slideout.prototype.show;

  Modal.prototype.show = vi.fn(function mock(this: Modal) {
    return originalShow.call(this);
  });

  Slideout.prototype.show = vi.fn(function mock(this: Slideout) {
    return originalSlideoutShow.call(this);
  });

  HTMLDialogElement.prototype.showModal = vi.fn(function mock(this: Modal) {
    this.isShowing = true;
  });

  HTMLDialogElement.prototype.showModal = vi.fn(function mock(this: Slideout) {
    this.open = true;
  });
});

describe('base-button', () => {
  const buttonEl = document.createElement('lh-button');
  const modalEl = document.createElement('lh-modal');
  const slideoutEl = document.createElement('lh-slideout');

  assert.instanceOf(buttonEl, Button);
  assert.instanceOf(modalEl, Modal);
  assert.instanceOf(slideoutEl, Slideout);

  it('should open modal when showModal method is called', async () => {
    const el = await fixture(html`
      <div>
        <lh-button clickable modal-id="test-modal" target="_modal"></lh-button>
        <lh-modal id="test-modal">Test Modal</lh-modal>
      </div>
    `);

    const button = el.querySelector('lh-button') as Button;
    const modal = el.querySelector('lh-modal') as Modal;
    const spy = Sinon.spy();

    modal.addEventListener('lh-show', spy);

    button.click();

    await button.updateComplete;
    await modal.updateComplete;

    expect(spy).to.have.been.calledOnce;
  });

  it('should open slideout when showSlideout method is called', async () => {
    const el = await fixture(html`
      <div>
        <lh-button clickable slideout-id="test-slideout" target="_slideout"></lh-button>
        <lh-slideout id="test-slideout">Test Slideout</lh-slideout>
      </div>
    `);

    const button = el.querySelector('lh-button') as Button;
    const slideout = el.querySelector('lh-slideout') as Slideout;
    const spy = Sinon.spy();

    slideout.addEventListener('lh-show', spy);

    button.click();

    await button.updateComplete;
    await slideout.updateComplete;

    expect(spy).to.have.been.calledOnce;
  });
});
