import { fixture, assert } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import { describe, expect, it } from 'vitest';
import Icon from '@/components/icon/icon';

describe('lh-icon', () => {
  it('should be defined', () => {
    const el = document.createElement('lh-icon');
    assert.instanceOf(el, Icon);
  });

  it('should render with default values and required properties', async () => {
    const el = await fixture(html`
      <lh-icon name="brain"></lh-icon>
    `);

    assert.shadowDom.equal(
      el,
      `
     <div
        aria-hidden="true"
        class="lh-icon lh-icon--currentcolor lh-icon--size-md"
        role="img"
      >
      </div>`,
    );
  });

  it('should render with the default accessible label if aria-hidden is false', async () => {
    const el = await fixture(html`
      <lh-icon name="brain" aria-hidden="false"></lh-icon>
    `);

    assert.shadowDom.equal(
      el,
      `
     <div
        aria-hidden="false"
        class="lh-icon lh-icon--currentcolor lh-icon--size-md"
        aria-labelledby="icon-button-label"
        role="img"
      >
        <span id="icon-button-label" hidden>brain</span>
      </div>`,
    );
  });

  it('should render with the accessible label if accessible-label is set', async () => {
    const el = await fixture(html`
      <lh-icon name="brain" accessible-label="label"></lh-icon>
    `);

    assert.shadowDom.equal(
      el,
      `
     <div
        aria-hidden="false"
        class="lh-icon lh-icon--currentcolor lh-icon--size-md"
        aria-labelledby="icon-button-label"
        role="img"
      >
        <span id="icon-button-label" hidden>label</span>
      </div>`,
    );
  });

  it('should render with correct classes for size attribute', async () => {
    const el = (await fixture(html`
      <lh-icon name="brain" size="sm"></lh-icon>
    `)) as Icon;

    expect(el.shadowRoot.querySelector('div.lh-icon').className).toContain('lh-icon--size-sm');
  });

  it('should render with correct gradient class', async () => {
    const el = (await fixture(html`
      <lh-icon name="brain" gradient></lh-icon>
    `)) as Icon;

    expect(el.shadowRoot.querySelector('div.lh-icon').className).toContain('lh-icon--gradient');
  });

  it('should render empty string if icon name is invalid', async () => {
    const el = (await fixture(html`
      <lh-icon name="invalid-icon"></lh-icon>
    `)) as Icon;

    expect(el.shadowRoot.querySelector('div.lh-icon').innerHTML).not.toContain('svg');
  });

  it('should limit accessible-label to a maximum of 125 characters', async () => {
    const longLabel = 'A'.repeat(130);
    const el = (await fixture(html`
      <lh-icon name="brain" accessible-label="${longLabel}"></lh-icon>
    `)) as Icon;

    const labelSpan = el.shadowRoot.querySelector('#icon-button-label');
    expect(labelSpan.textContent.length).to.equal(125);
    expect(labelSpan.textContent).to.equal('A'.repeat(125));
  });
});
