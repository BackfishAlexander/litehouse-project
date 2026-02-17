import { assert, fixture, oneEvent } from '@open-wc/testing';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import { html } from 'lit';
import Modal from '@/components/modal/modal';
import IconButton from '@/components/icon-button/icon-button';

class ResizeObserver {
  constructor(_cb: ResizeObserverCallback) {}
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}
global.ResizeObserver = ResizeObserver;

const KEYDOWN_KEYS = ['Enter', ' ', 'Escape'];

// Vitest doesn't seem to support HTML dialog elements. To resolve this, we have mocked the showModal and close methods for HTMLDialogElement.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function mock(this: Modal) {
    this.isShowing = true;
    this.open = true;
  });
  HTMLDialogElement.prototype.close = vi.fn(function mock(this: Modal) {
    this.isShowing = false;
    this.open = false;
  });
});

describe('dialog', () => {
  const el = document.createElement('lh-modal');
  assert.instanceOf(el, Modal);

  KEYDOWN_KEYS.forEach((key) => {
    it(`should hide the dialog when the ${key} keydown event is triggered on the close button`, async () => {
      const modal = (await fixture(html`
        <lh-modal>test content</lh-modal>
      `)) as Modal;

      modal.show();

      await modal.updateComplete;

      const dismissIcon = modal.shadowRoot.querySelector('lh-icon-button') as IconButton;

      assert.instanceOf(dismissIcon, IconButton);

      dismissIcon.dispatchEvent(new KeyboardEvent('keydown', { key: key }));

      await modal.updateComplete;

      expect(modal.open).toBe(false);
    });
  });

  it(`should hide the dialog when the Escape keydown event is triggered on the dialog`, async () => {
    const modal = (await fixture(html`
      <lh-modal>test content</lh-modal>
    `)) as Modal;

    modal.show();

    await modal.updateComplete;

    const dialogEl = modal.shadowRoot.querySelector('dialog');
    dialogEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    await modal.updateComplete;

    expect(modal.open).toBe(false);
  });
});

describe('Dialog analytics', () => {
  it('should generate and set analytics-id if not present', () => {
    const dialog = document.createElement('lh-modal') as Modal;
    assert.instanceOf(dialog, Modal);
    dialog.accessibleLabel = 'Test Label';
    dialog.addAnalyticsIds();
    expect(dialog.getAttribute('analytics-id')).toBe('modal-0000000000y97122-test-label');
  });

  it('should use "invalid" if accessibleLabel is empty', () => {
    const dialog = document.createElement('lh-modal') as Modal;
    assert.instanceOf(dialog, Modal);
    dialog.accessibleLabel = '';
    dialog.addAnalyticsIds();
    expect(dialog.getAttribute('analytics-id')).toBe('modal-0000000000weszqv-invalid');
  });

  it('should not overwrite analytics-id if already set', () => {
    const dialog = document.createElement('lh-modal') as Modal;
    assert.instanceOf(dialog, Modal);
    dialog.setAttribute('analytics-id', 'preset-id');
    dialog.accessibleLabel = 'Another Label';
    dialog.addAnalyticsIds();
    expect(dialog.getAttribute('analytics-id')).toBe('preset-id');
  });

  it('should include analytics-id in custom event detail', async () => {
    const dialog = (await fixture(html`
      <lh-modal>Test modal</lh-modal>
    `)) as Modal;

    assert.instanceOf(dialog, Modal);

    setTimeout(() => dialog.show());
    dialog.updateComplete; // Wait for the update to complete

    const event = await oneEvent(dialog, 'lh-show');
    expect(event).to.exist;
    const { detail } = event;
    expect(detail).to.have.property('analyticsId');
    expect(dialog.getAttribute('analytics-id')).to.equal(detail.analyticsId);
  }, 500);

  it('should add analytics-id to links inside the dialog', async () => {
    const dialog = (await fixture(html`
      <lh-modal>
        <a href="#">Link 1</a>
        <a href="#" aria-label="Link 2"></a>
      </lh-modal>
    `)) as Modal;

    assert.instanceOf(dialog, Modal);
    dialog.addAnalyticsIds();

    const links = dialog.querySelectorAll('a');

    assert.instanceOf(links, NodeList);

    setTimeout(() => {
      expect(links.length).to.equal(2);
      expect(links[0].getAttribute('analytics-id')).to.match(/modal-inline-[a-z0-9]+-link-1/);
      expect(links[1].getAttribute('analytics-id')).to.match(/modal-inline-[a-z0-9]+-link-2/);
    }, 100);
  });
});
