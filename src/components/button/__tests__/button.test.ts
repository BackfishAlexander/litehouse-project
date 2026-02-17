import Button from '@/components/button/button';
import { ButtonSizes, ButtonVariants } from '@/enums/propertyOptionsEnums';
import { assert, fixture, oneEvent } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import Sinon from 'sinon';
import { describe, it, vi, expect } from 'vitest';

enum ButtonEvents {
  Click = 'click',
  Focus = 'focus',
  Blur = 'blur',
}

const getButtonString = (isExternal: boolean, iconPosition?: string) => {
  const iconString = `<lh-icon name="${isExternal ? 'arrow-square-out' : 'airplane'}" size="sm"></lh-icon>`;
  let buttonContent = `
        <span>
          <slot></slot>
        </span>`;

  if (iconPosition) {
    if (iconPosition === 'left') {
      buttonContent = `
        ${iconString}
        ${buttonContent}
      `;
    } else {
      buttonContent = `
        ${buttonContent}
        ${iconString}
      `;
    }
  }

  if (isExternal) {
    buttonContent = `
      ${buttonContent}
      ${iconString}
    `;
    return `
        <a
          href="https://www.bluecrossnc.com/"
          target="_self"
          class="lh-button lh-button--variant-outlined lh-button--size-md lh-button--icon-position-right"
        >
          ${buttonContent}
        </a>`;
  }

  return `
      <button
        type="button"
        class="lh-button lh-button--variant-outlined lh-button--size-md ${iconPosition ? `lh-button--icon-position-${iconPosition}` : ''}"
      >
        ${buttonContent}
      </button>
  `;
};

describe('lh-button', () => {
  it('should be defined', () => {
    const el = document.createElement('lh-button');
    assert.instanceOf(el, Button);
  });

  it('should render with default values and correct required properties', async () => {
    const el = await fixture(html`
      <lh-button>Test Button</lh-button>
    `);
    assert.shadowDom.equal(el, getButtonString(false));
  });

  describe('should render with correct classes based on provided props', async () => {
    it('variant:', async () => {
      Object.values(ButtonVariants).forEach(async (variant) => {
        const button = await fixture(html`
          <lh-button variant=${variant}>Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('button').classList.contains(`lh-button--variant-${variant}`)).to.be
          .true;
      });
    });

    it('size:', async () => {
      Object.values(ButtonSizes).forEach(async (size) => {
        const button = await fixture(html`
          <lh-button size=${size}>Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('button').classList.contains(`lh-button--size-${size}`)).to.be.true;
      });
    });

    it('full-width:', async () => {
      const button = await fixture(html`
        <lh-button full-width>Test Button</lh-button>
      `);
      expect(button.shadowRoot.querySelector('button').classList.contains(`lh-button--full-width`)).to.be.true;
    });

    it('full-width-on-mobile:', async () => {
      const button = await fixture(html`
        <lh-button full-width-on-mobile>Test Button</lh-button>
      `);
      expect(button.shadowRoot.querySelector('button').classList.contains(`lh-button--full-width-on-mobile`)).to.be
        .true;
    });

    it('monochrome:', async () => {
      const button = await fixture(html`
        <lh-button monochrome="true">Test Button</lh-button>
      `);
      expect(button.shadowRoot.querySelector('button').classList.contains(`lh-button--monochrome`)).to.be.true;
    });
  });

  describe('rendering as button tag (default):', async () => {
    describe('should assign button-specific attributes to native button element', async () => {
      it('disabled:', async () => {
        const button = await fixture(html`
          <lh-button disabled>Test Button</lh-button>
        `);

        expect(button.shadowRoot.querySelector('button').hasAttribute('disabled')).to.be.true;
      });

      it('value:', async () => {
        const button = await fixture(html`
          <lh-button value="test-value">Test Button</lh-button>
        `);

        expect(button.shadowRoot.querySelector('button').getAttribute('value')).to.equal('test-value');
      });

      it('name:', async () => {
        const button = await fixture(html`
          <lh-button name="test-name">Test Button</lh-button>
        `);

        expect(button.shadowRoot.querySelector('button').getAttribute('name')).to.equal('test-name');
      });

      it('type:', async () => {
        const button = await fixture(html`
          <lh-button type="submit">Test Button</lh-button>
        `);

        expect(button.shadowRoot.querySelector('button').getAttribute('type')).to.equal('submit');
      });
    });

    it('should NOT assign target attribute to native button element if provided:', async () => {
      const button = await fixture(html`
        <lh-button target="_blank">Test Button</lh-button>
      `);

      expect(button.shadowRoot.querySelector('button').hasAttribute('target')).to.be.false;
    });

    it('should default type attribute to button if given invalid type:', async () => {
      const button = await fixture(html`
        <lh-button type="invalid">Test Button</lh-button>
      `);

      expect(button.shadowRoot.querySelector('button').getAttribute('type')).to.equal('button');
    });
  });

  describe('rendering as anchor tag/link:', async () => {
    it('should render as anchor tag if href is provided:', async () => {
      const button = await fixture(html`
        <lh-button href="https://www.bluecrossnc.com/">Test Button</lh-button>
      `);

      expect(button.shadowRoot.querySelector('a')).to.exist;
    });

    describe('should assign link-specific attributes to native anchor element:', async () => {
      it('href:', async () => {
        const button = await fixture(html`
          <lh-button href="https://www.bluecrossnc.com/">Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('a').getAttribute('href')).to.equal('https://www.bluecrossnc.com/');
      });
      it('target:', async () => {
        const button = await fixture(html`
          <lh-button href="https://www.bluecrossnc.com/" target="_blank">Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('a').getAttribute('target')).to.equal('_blank');
      });
    });

    describe('should NOT assign button-specific attributes to native anchor element if provided', async () => {
      it('disabled:', async () => {
        const button = await fixture(html`
          <lh-button href="https://www.bluecrossnc.com/" disabled>Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('a').hasAttribute('disabled')).to.be.false;
      });

      it('value:', async () => {
        const button = await fixture(html`
          <lh-button href="https://www.bluecrossnc.com/" value="test-value">Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('a').hasAttribute('value')).to.be.false;
      });

      it('name:', async () => {
        const button = await fixture(html`
          <lh-button href="https://www.bluecrossnc.com/" name="test-name">Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('a').hasAttribute('name')).to.be.false;
      });

      it('type:', async () => {
        const button = await fixture(html`
          <lh-button href="https://www.bluecrossnc.com/" type="submit">Test Button</lh-button>
        `);
        expect(button.shadowRoot.querySelector('a').hasAttribute('type')).to.be.false;
      });
    });

    it('should render with arrow-square-out icon to right of text if external attribute is provided', async () => {
      const button = await fixture(html`
        <lh-button href="https://www.bluecrossnc.com/" external>Test Button</lh-button>
      `);

      assert.shadowDom.equal(button, getButtonString(true, undefined));
    });
  });

  describe('rendering with icons', async () => {
    it('should render with icon to right of text by default if valid icon is provided', async () => {
      const button = await fixture(html`
        <lh-button icon="airplane">Test Button</lh-button>
      `);

      assert.shadowDom.equal(button, getButtonString(false, 'right'));
    });

    it('should render with icon to left of text if icon-position is left and valid icon is provided', async () => {
      const button = await fixture(html`
        <lh-button icon="airplane" icon-position="left">Test Button</lh-button>
      `);

      assert.shadowDom.equal(button, getButtonString(false, 'left'));
    });

    it('should render with icon to right of text if icon-position is right and valid icon is provided', async () => {
      const button = await fixture(html`
        <lh-button icon="airplane" icon-position="right">Test Button</lh-button>
      `);

      assert.shadowDom.equal(button, getButtonString(false, 'right'));
    });

    it('should NOT render with icon name if icon is invalid', async () => {
      const button = await fixture(html`
        <lh-button icon="fake-icon" icon-position="left">Test Button</lh-button>
      `);

      expect(button.shadowRoot.querySelector('lh-icon')).to.not.exist;
    });

    it('should render icon with correct size depending on button size attribute', async () => {
      // key-value map of { button-size: icon-size }
      const iconSizeMap: Record<string, string> = {
        lg: 'md',
        md: 'sm',
        sm: 'xs',
        large: 'md',
        medium: 'sm',
        small: 'xs',
        'invalid-size': 'sm',
      };
      Object.keys(iconSizeMap).forEach(async (buttonSize) => {
        const button = await fixture(html`
          <lh-button icon="airplane" size=${buttonSize}>Test Button</lh-button>
        `);

        expect(button.shadowRoot.querySelector('lh-icon').getAttribute('size')).to.equal(iconSizeMap[buttonSize]);
      });
    });
  });

  describe('handling events', async () => {
    Object.values(ButtonEvents).forEach((event: ButtonEvents) => {
      it(`should dispatch lh-${event} event when button is ${event}`, async () => {
        const eventSpy = Sinon.spy();
        const button = (await fixture(html`
          <lh-button>Test Button</lh-button>
        `)) as Button;
        const nativeButton = button.shadowRoot.querySelector('button');

        button.addEventListener(`lh-${event}`, eventSpy);

        nativeButton.dispatchEvent(new Event(event));

        await button.updateComplete;

        expect(eventSpy).toHaveBeenCalled;
      });

      it(`should dispatch lh-${event} event when ${event} method is called`, async () => {
        const eventSpy = Sinon.spy();
        const button = (await fixture(html`
          <lh-button>Test Button</lh-button>
        `)) as Button;

        button.addEventListener(`lh-${event}`, eventSpy);

        if (event === ButtonEvents.Blur) {
          button.focus();

          await button.updateComplete;
        }

        button[event as ButtonEvents]();

        await button.updateComplete;

        expect(eventSpy).toHaveBeenCalled;
      });
    });
    it('should call showModal if it has modal-id and target is _modal', async () => {
      const button = (await fixture(html`
        <lh-button modal-id="test-modal" target="_modal"></lh-button>
      `)) as Button;
      const showModalSpy = vi.spyOn(button, 'showModal');

      button.click();

      await button.updateComplete;

      expect(showModalSpy).toHaveBeenCalledOnce;
    });

    it('should call showSlideout if it has slideout-id and target is _slideout', async () => {
      const button = (await fixture(html`
        <lh-button slideout-id="test-modal" target="_slideout"></lh-button>
      `)) as Button;
      const showSlideoutSpy = vi.spyOn(button, 'showSlideout');

      button.click();

      await button.updateComplete;

      expect(showSlideoutSpy).toHaveBeenCalledOnce;
    });
  });

  it('should submit form if button type is submit and button is clicked', async () => {
    const form = (await fixture(html`
      <form action="" method="post">
        <lh-button type="submit">Test Button</lh-button>
      </form>
    `)) as Button;
    const button = form.querySelector('lh-button') as Button;

    const submitSpy = Sinon.spy(button.internals.form, 'submit');

    button.click();

    await button.updateComplete;

    expect(submitSpy).toHaveBeenCalledOnce;
  });

  it('should reset form if button type is reset and button is clicked', async () => {
    const form = (await fixture(html`
      <form action="" method="post">
        <lh-button type="reset">Test Button</lh-button>
      </form>
    `)) as Button;
    const button = form.querySelector('lh-button') as Button;

    const resetSpy = Sinon.spy(button.internals.form, 'reset');

    button.click();

    await button.updateComplete;

    expect(resetSpy).toHaveBeenCalledOnce;
  });

  it('should call preventDefault and stopImmediatePropagation on click event if preventDefaultNavigation is true and href is provided', async () => {
    const button = (await fixture(html`
      <lh-button href="#" prevent-default-navigation>Test</lh-button>
    `)) as Button;
    const clickEvent = new MouseEvent('click');
    const preventDefaultSpy = vi.spyOn(clickEvent, 'preventDefault');
    const stopImmediatePropagationSpy = vi.spyOn(clickEvent, 'stopImmediatePropagation');

    button.click();

    await button.updateComplete;

    expect(preventDefaultSpy).toHaveBeenCalledOnce;
    expect(stopImmediatePropagationSpy).toHaveBeenCalledOnce;
  });

  it('should generate an analytics-id if none is provided', async () => {
    const button = (await fixture(html`
      <lh-button>Test Button</lh-button>
    `)) as Button;

    await button.connectedCallback();

    const analyticsId = button.getAttribute('analytics-id');
    expect(analyticsId).to.exist;
    expect(analyticsId).to.not.be.empty;
  });

  it('should not overwrite an existing analytics-id', async () => {
    const button = (await fixture(html`
      <lh-button analytics-id="existing-id">Test Button</lh-button>
    `)) as Button;

    await button.connectedCallback();

    const analyticsId = button.getAttribute('analytics-id');
    expect(analyticsId).to.equal('existing-id');
  });

  it('should generate analytics-id based on accessible-label and text content', async () => {
    const button = (await fixture(html`
      <lh-button accessible-label="Accessible Label">Test Button</lh-button>
    `)) as Button;

    // @ts-ignore
    const generateHashSpy = Sinon.spy(button, 'addAnalyticsIds');
    await button.connectedCallback();

    const analyticsId = button.getAttribute('analytics-id');
    expect(analyticsId).to.exist;
    expect(generateHashSpy.calledOnce).to.be.true;
  });

  it('should include analytics-id in custom event detail', async () => {
    const button = (await fixture(html`
      <lh-button analytics-id="custom-id">Test Button</lh-button>
    `)) as Button;

    setTimeout(() => button.click());
    button.updateComplete; // Wait for the update to complete

    const event = await oneEvent(button, 'lh-click');
    expect(event).to.exist;
    const { detail } = event;
    expect(detail).to.have.property('analyticsId');
    expect(button.getAttribute('analytics-id')).to.equal(detail.analyticsId);
  }, 500);

  it('should set analytics-id context correctly when placed inside container components', async () => {
    const el = (await fixture(html`
      <lh-container context-id="test-context">
        <lh-button>Test Button</lh-button>
      </lh-container>
    `)) as HTMLElement;

    const button = el.querySelector('lh-button') as Button;
    const analyticsId = button.getAttribute('analytics-id');

    expect(analyticsId).to.not.be.null;
    expect(analyticsId).to.include('test-context');
  });

  it('should set analytics-id context correctly when placed inside lh-container', async () => {
    const el = (await fixture(html`
      <lh-container context-id="container-context">
        <lh-button>Test Button</lh-button>
      </lh-container>
    `)) as HTMLElement;

    const button = el.querySelector('lh-button') as Button;
    const analyticsId = button.getAttribute('analytics-id');

    expect(analyticsId).to.not.be.null;
    expect(analyticsId).to.include('container-context');
  });

  it('should set invalid analytics-id context if no relevant parent is found', async () => {
    const button = (await fixture(html`
      <lh-button>Test Button</lh-button>
    `)) as Button;

    const analyticsId = button.getAttribute('analytics-id');
    expect(analyticsId).to.include('invalid');
  });

  it('should not generate analytics-id if the button is in an icon-button element', async () => {
    const el = (await fixture(html`
      <lh-icon-button>
        <lh-button>Test Button</lh-button>
      </lh-icon-button>
    `)) as HTMLElement;

    const button = el.querySelector('lh-button') as Button;

    // Wait for the button to initialize and call connectedCallback
    await button.updateComplete;

    const analyticsId = button.getAttribute('analytics-id');

    // Assert that analytics-id is not generated
    expect(analyticsId).to.be.null;
  });

  describe('badge slot rendering:', async () => {
    it('should render badge slot for text variant', async () => {
      const button = await fixture(html`
        <lh-button variant="text">
          Test Button
          <lh-badge slot="badge"></lh-badge>
        </lh-button>
      `);
      const badgeSlot = button.shadowRoot.querySelector('slot[name="badge"]');
      expect(badgeSlot).to.exist;
    });

    it('should NOT render badge slot for non-text variant', async () => {
      const button = await fixture(html`
        <lh-button variant="outlined">
          Test Button
          <lh-badge slot="badge"></lh-badge>
        </lh-button>
      `);
      const badgeSlot = button.shadowRoot.querySelector('slot[name="badge"]');
      expect(badgeSlot).to.not.exist;
    });
  });
});
