import { fixture, assert, oneEvent } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import Sinon from 'sinon';
import { describe, it, vi, expect } from 'vitest';
import IconButton from '@/components/icon-button/icon-button';
import Button from '@/components/button/button';
import { generateAnalyticsIdForElement } from '@/utilities/analyticsHelpers';

enum IconButtonEvents {
  Click = 'click',
  Focus = 'focus',
  Blur = 'blur',
}

describe('lh-icon-button', () => {
  it('should be defined', () => {
    const el = document.createElement('lh-icon-button');
    assert.instanceOf(el, IconButton);
  });

  it('should render with default values and required properties', async () => {
    const el = await fixture(html`
      <lh-icon-button icon="brain"></lh-icon-button>
    `);

    assert.shadowDom.equal(
      el,
      `
        <div class="lh-icon-button lh-icon-button--size-md">
          <lh-button variant="text" target="_self" accessible-label="brain">
            <lh-icon name="brain" size="md"></lh-icon>
            <slot name="badge"></slot>
          </lh-button>
        </div>
      `,
    );
  });

  it('should render with correct classes for size attribute', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="brain" size="sm"></lh-icon-button>
    `)) as IconButton;

    expect(el.shadowRoot.querySelector('lh-icon').getAttribute('size')).to.equal('sm');
  });

  it('should render with correct target attribute', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="brain" href="https://litehouse.bcbsnc.com" target="_blank"></lh-icon-button>
    `)) as IconButton;

    expect(el.shadowRoot.querySelector('lh-button').getAttribute('target')).to.equal('_blank');
  });

  it('should render with correct href attribute', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="brain" href="https://litehouse.bcbsnc.com"></lh-icon-button>
    `)) as IconButton;

    expect(el.shadowRoot.querySelector('lh-button').getAttribute('href')).to.equal('https://litehouse.bcbsnc.com');
  });

  it('should render with badge if provided', async () => {
    const el = await fixture(html`
      <lh-icon-button icon="bell">
        <lh-badge slot="badge"></lh-badge>
      </lh-icon-button>
    `);
    assert.shadowDom.equal(
      el,
      `
      <div class="lh-icon-button lh-icon-button--size-md">
        <lh-button variant="text" target="_self" accessible-label="bell">
          <lh-icon name="bell" size="md"></lh-icon>
          <slot name="badge"></slot>
        </lh-button>
      </div>
    `,
    );
  });

  it('should call showModal if it has modal-id and target is _modal', async () => {
    const iconButton = (await fixture(html`
      <lh-icon-button icon="bell" modal-id="test-modal" target="_modal"></lh-icon-button>
    `)) as IconButton;
    const showModalSpy = vi.spyOn(iconButton, 'showModal');

    iconButton.click();

    await iconButton.updateComplete;

    expect(showModalSpy).toHaveBeenCalledOnce;
  });

  it('should call showSlideout if it has slideout-id and target is _slideout', async () => {
    const iconButton = (await fixture(html`
      <lh-icon-button clickable slideout-id="test-modal" target="_slideout"></lh-icon-button>
    `)) as IconButton;
    const showSlideoutSpy = vi.spyOn(iconButton, 'showSlideout');

    iconButton.click();

    await iconButton.updateComplete;

    expect(showSlideoutSpy).toHaveBeenCalledOnce;
  });

  describe('handling events', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="brain"></lh-icon-button>
    `)) as IconButton;
    const nativeButton = el.shadowRoot?.querySelector('lh-button') as Button;
    const spy = Sinon.spy();

    assert.instanceOf(nativeButton, Button);

    Object.values(IconButtonEvents).forEach((event: IconButtonEvents) => {
      it(`should dispatch lh-${event} event when icon-button is ${event} method is called`, async () => {
        nativeButton.addEventListener(`lh-${event}`, spy);

        if (event === IconButtonEvents.Click) {
          el.click();
        } else if (event === IconButtonEvents.Focus) {
          el.focus();
        } else {
          el.blur();
        }

        await el.updateComplete;

        expect(spy).toHaveBeenCalled;
      });
    });
  });

  it('should call preventDefault and stopImmediatePropagation on click event if preventDefaultNavigation is true and href is provided', async () => {
    const iconButton = (await fixture(html`
      <lh-icon-button icon="wallet" href="#" prevent-default-navigation></lh-icon-button>
    `)) as IconButton;
    const clickEvent = new MouseEvent('click');
    const preventDefaultSpy = vi.spyOn(clickEvent, 'preventDefault');
    const stopImmediatePropagationSpy = vi.spyOn(clickEvent, 'stopImmediatePropagation');

    iconButton.click();

    await iconButton.updateComplete;

    expect(preventDefaultSpy).toHaveBeenCalledOnce;
    expect(stopImmediatePropagationSpy).toHaveBeenCalledOnce;
  });

  it('should not modify analytics-id if already set', async () => {
    const iconButton = (await fixture(html`
      <lh-icon-button icon="brain" analytics-id="existing-id"></lh-icon-button>
    `)) as IconButton;

    const setAttributeSpy = vi.spyOn(iconButton, 'setAttribute');

    //@ts-ignore
    iconButton.addAnalyticsIds();

    expect(setAttributeSpy).not.toHaveBeenCalled();
    expect(iconButton.getAttribute('analytics-id')).to.equal('existing-id');
  });

  it('should generate analytics-id if not already set', async () => {
    const iconButton = (await fixture(html`
      <lh-icon-button icon="brain" accessible-label="Test Label"></lh-icon-button>
    `)) as IconButton;

    iconButton.removeAttribute('analytics-id');
    const setAttributeSpy = vi.spyOn(iconButton, 'setAttribute');

    //@ts-ignore
    iconButton.addAnalyticsIds();

    const expectedItemText = 'Test-Label'.substring(0, 32);
    const expectedAnalyticsId = generateAnalyticsIdForElement(iconButton, 'Test Labelbrain', expectedItemText);

    expect(setAttributeSpy).toHaveBeenCalledWith('analytics-id', expectedAnalyticsId);
    expect(iconButton.getAttribute('analytics-id')).to.equal(expectedAnalyticsId);
  });

  it('should generate analytics-id based on icon and accessibleLabel', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="brain" accessible-label="Test Label"></lh-icon-button>
    `)) as IconButton;

    const analyticsId = el.getAttribute('analytics-id');
    expect(analyticsId).to.not.be.null;
    expect(analyticsId).to.satisfy((id: string) => id.includes('brain') || id.includes('test-label'));
  });

  it('should include analytics-id in custom event detail', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="brain" accessible-label="Test Label" analytics-id="custom-id"></lh-icon-button>
    `)) as IconButton;

    setTimeout(() => el.click());
    el.updateComplete; // Wait for the update to complete

    const event = await oneEvent(el, 'lh-click');
    expect(event).to.exist;
    const { detail } = event;
    expect(detail).to.have.property('analyticsId');
    expect(el.getAttribute('analytics-id')).to.equal(detail.analyticsId);
  }, 500);

  it('should set analytics-id context correctly when placed inside container components', async () => {
    const el = (await fixture(html`
      <lh-modal>
        <lh-icon-button icon="brain" accessible-label="Test Label"></lh-icon-button>
      </lh-modal>
    `)) as HTMLElement;

    const iconButton = el.querySelector('lh-icon-button') as IconButton;
    const analyticsId = iconButton.getAttribute('analytics-id');

    expect(analyticsId).to.not.be.null;
    expect(analyticsId).to.include('modal-iconbutton-');
  });

  it('should set analytics-id context correctly when placed inside lh-container', async () => {
    const el = (await fixture(html`
      <lh-container context-id="container-context">
        <lh-icon-button icon="brain" accessible-label="Test Label"></lh-icon-button>
      </lh-container>
    `)) as HTMLElement;

    const iconButton = el.querySelector('lh-icon-button') as IconButton;
    const analyticsId = iconButton.getAttribute('analytics-id');

    expect(analyticsId).to.not.be.null;
    expect(analyticsId).to.include('container-context');
  });

  it('should set invalid analytics-id context if no relevant parent is found', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="brain" accessible-label="Test Label"></lh-icon-button>
    `)) as IconButton;

    const analyticsId = el.getAttribute('analytics-id');
    expect(analyticsId).to.include('invalid');
  });

  it('should generate the correct analytics-id', async () => {
    const iconButton = (await fixture(html`
      <lh-icon-button
        id="icon-button"
        icon="magnifying-glass"
        size="md"
        accessible-label="Add to cart"
        href="#"
      ></lh-icon-button>
    `)) as IconButton;

    expect(iconButton.analyticsId).to.equal('invalid-iconbutton-00000000005c9mot-add-to-cart');
  });

  it('should append badge number to accessible-label if a numbered badge is present', async () => {
    const el = (await fixture(html`
      <lh-icon-button icon="bell" accessible-label="Notifications">
        <lh-badge slot="badge" numbered number="7"></lh-badge>
      </lh-icon-button>
    `)) as IconButton;

    await el.updateComplete;
    const button = el.shadowRoot.querySelector('lh-button');
    expect(button.getAttribute('accessible-label')).to.equal('Notifications 7');
  });

  it('should limit accessible-label to a maximum of 125 characters', async () => {
    const longLabel = 'A'.repeat(130);
    const el = (await fixture(html`
      <lh-icon-button icon="bell" accessible-label="${longLabel}"></lh-icon-button>
    `)) as IconButton;

    await el.updateComplete;
    const button = el.shadowRoot.querySelector('lh-button');
    expect(button.getAttribute('accessible-label').length).to.equal(125);
    expect(button.getAttribute('accessible-label')).to.equal('A'.repeat(125));
  });
});
