import { assert, fixture, fixtureCleanup } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import { afterEach, describe, expect, it } from 'vitest';
import Container from '@/components/container/container';
import {
  Alignments,
  ContainerContentWidths,
  ContainerSpacings,
  ContainerWidths,
  GutterSpacings,
  Themes,
  VerticalSpacings,
} from '@/enums/propertyOptionsEnums';
import { ContainerProperties } from '@/enums/propertyEnums';
import Button from '@/components/button/button';
import IconButton from '@/components/icon-button/icon-button';
import Typography from '@/components/typography/typography';

describe('lh-container', () => {
  it('should be defined', () => {
    const el = document.createElement('lh-container');
    assert.instanceOf(el, Container);
  });
});

it('should render with default values', async () => {
  const el = await fixture(html`
    <lh-container>test content</lh-container>
  `);
  assert.shadowDom.equal(
    el,
    `
        <div class="lh-container lh-container--alignment-left lh-container--gutters-default lh-container--margin-bottom-none lh-container--margin-top-none lh-container--padding-bottom-none lh-container--padding-top-none lh-container--spacing-default lh-container--theme-white lh-container--content-width-md">
          <div class="lh-container__content">
            <slot>
            </slot>
          </div>
        </div>
      `,
  );
});

describe('should render with correct classes based on provided props', async () => {
  const propsWithVerticalSpacings = [
    ContainerProperties.MarginBottom,
    ContainerProperties.MarginTop,
    ContainerProperties.PaddingBottom,
    ContainerProperties.PaddingTop,
  ];

  it('alignment:', async () => {
    Object.keys(Alignments).forEach(async (alignment: keyof typeof Alignments) => {
      const propValue = Alignments[alignment];

      const container = await fixture(html`
        <lh-container alignment=${propValue}>test content</lh-container>
      `);

      expect(container.shadowRoot.querySelector('.lh-container').className).toContain(
        `lh-container--alignment-${propValue}`,
      );
    });
  });

  it('gutters:', async () => {
    Object.keys(GutterSpacings).forEach(async (spacing: keyof typeof GutterSpacings) => {
      const propValue = GutterSpacings[spacing];

      const container = await fixture(html`
        <lh-container gutters=${propValue}>test content</lh-container>
      `);

      expect(container.shadowRoot.querySelector('.lh-container').className).toContain(
        `lh-container--gutters-${propValue}`,
      );
    });
  });

  // loops through and tests margin-bottom, margin-top, padding-bottom, and padding-top props to generate fixtures and expects for each prop option
  propsWithVerticalSpacings.forEach(async (propName) => {
    it(`${propName}:`, async () => {
      Object.keys(VerticalSpacings).forEach(async (spacing: keyof typeof VerticalSpacings) => {
        const propValue = VerticalSpacings[spacing];

        const renderContainer = () => {
          switch (propName) {
            case ContainerProperties.MarginBottom:
              return html`
                <lh-container margin-bottom=${propValue}>test content</lh-container>
              `;
            case ContainerProperties.MarginTop:
              return html`
                <lh-container margin-top=${propValue}>test content</lh-container>
              `;
            case ContainerProperties.PaddingBottom:
              return html`
                <lh-container padding-bottom=${propValue}>test content</lh-container>
              `;
            case ContainerProperties.PaddingTop:
              return html`
                <lh-container padding-top=${propValue}>test content</lh-container>
              `;
            default:
              return html``;
          }
        };

        const container = await fixture(renderContainer());

        expect(container.shadowRoot.querySelector('.lh-container').className).toContain(
          `lh-container--${propName}-${propValue}`,
        );
      });
    });
  });

  it('theme:', async () => {
    Object.keys(Themes).forEach(async (theme: keyof typeof Themes) => {
      const propValue = Themes[theme];

      const container = await fixture(html`
        <lh-container theme=${propValue}>test content</lh-container>
      `);

      expect(container.shadowRoot.querySelector('.lh-container').className).toContain(
        `lh-container--theme-${propValue}`,
      );
    });
  });

  it('content-width:', async () => {
    Object.keys(ContainerContentWidths).forEach(async (width: keyof typeof ContainerContentWidths) => {
      const propValue = ContainerContentWidths[width];

      const container = await fixture(html`
        <lh-container content-width=${propValue}>test content</lh-container>
      `);

      expect(container.shadowRoot.querySelector('.lh-container').className).toContain(
        `lh-container--content-width-${propValue}`,
      );
    });
  });

  it('width:', async () => {
    Object.keys(ContainerWidths).forEach(async (width: keyof typeof ContainerWidths) => {
      const propValue = ContainerWidths[width];

      const container = await fixture(html`
        <lh-container width=${propValue}>test content</lh-container>
      `);

      expect(container.shadowRoot.querySelector('.lh-container').className).toContain(
        `lh-container--width-${propValue}`,
      );
    });
  });

  it('should only set content-width class if both content-width and width attributes are provided', async () => {
    const container = await fixture(html`
      <lh-container content-width="xl" width="narrow">test content</lh-container>
    `);

    expect(container.shadowRoot.querySelector('.lh-container').className).toContain('lh-container--content-width-xl');
    expect(container.shadowRoot.querySelector('.lh-container').className).not.toContain('lh-container--width-narrow');
  });

  it('overlay', async () => {
    const container = (await fixture(html`
      <lh-container theme="primary-dark" overlay>test content</lh-container>
    `)) as Container;

    expect(
      (container.shadowRoot.querySelector('.lh-container') as HTMLDivElement).classList.contains(
        'lh-container--overlay',
      ),
    ).to.be.true;
  });

  // should not add the overlay class to any other themes except primary dark or primary extra dark
  it('should not add overlay class for themes other than primary dark or primary extra dark', async () => {
    const themes = [
      Themes.PrimaryLight,
      Themes.SecondaryLight,
      Themes.NeutralLight,
      Themes.White,
      Themes.Transparent,
      Themes.BrandTwoDark,
      Themes.BrandOneDark,
      Themes.SecondaryLightGradient,
      Themes.SecondaryDark,
    ];
    for (const theme of themes) {
      const container = (await fixture(html`
        <lh-container theme=${theme} overlay>test content</lh-container>
      `)) as Container;

      expect(
        (container.shadowRoot.querySelector('.lh-container') as HTMLDivElement).classList.contains(
          'lh-container--overlay',
        ),
      ).to.be.false;
    }
  });

  // This is for Vue 3 compatibility
  it('should reflect alignment, gutters, theme, and spacing as attributes if the props are changed', async () => {
    const container = (await fixture(html`
      <lh-container></lh-container>
    `)) as Container;

    await container.updateComplete;

    expect(container.hasAttribute(ContainerProperties.Alignment)).to.be.false;
    expect(container.hasAttribute(ContainerProperties.Gutters)).to.be.false;
    expect(container.hasAttribute(ContainerProperties.Theme)).to.be.false;
    expect(container.hasAttribute(ContainerProperties.Spacing)).to.be.false;

    container.alignment = Alignments.Left;
    container.gutters = GutterSpacings.Medium;
    container.theme = Themes.PrimaryDark;
    container.spacing = ContainerSpacings.ExtraTight;

    await container.updateComplete;

    expect(container.getAttribute(ContainerProperties.Alignment)).to.equal(Alignments.Left);
    expect(container.getAttribute(ContainerProperties.Gutters)).to.equal(GutterSpacings.Medium);
    expect(container.getAttribute(ContainerProperties.Theme)).to.equal(Themes.PrimaryDark);
    expect(container.getAttribute(ContainerProperties.Spacing)).to.equal(ContainerSpacings.ExtraTight);
  });
});

describe('should handle inheriting parent attributes:', async () => {
  // after upgrading to jsdom 27.0.0, only the first test in this set was passing
  // all other tests were failing, the query for child was returning null
  // determined that there must be leakage between tests
  // adding fixtureCleanup() after each test ensures a fresh DOM for each test
  // we should consider adding this as standard practice
  afterEach(() => fixtureCleanup());

  it('alignment:', async () => {
    const container = (await fixture(html`
      <lh-container alignment=${Alignments.Right}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).alignment).to.equal(Alignments.Right);
  });

  it('content-width:', async () => {
    const container = (await fixture(html`
      <lh-container content-width=${ContainerContentWidths.Fluid}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).contentWidth).to.equal(ContainerContentWidths.Fluid);
  });

  it('gutters:', async () => {
    const container = (await fixture(html`
      <lh-container gutters=${GutterSpacings.Loose}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).gutters).to.equal(GutterSpacings.Loose);
  });

  it('margin-bottom:', async () => {
    const container = (await fixture(html`
      <lh-container margin-bottom=${VerticalSpacings.XXS}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).marginBottom).to.equal(VerticalSpacings.XXS);
  });

  it('margin-top:', async () => {
    const container = (await fixture(html`
      <lh-container margin-top=${VerticalSpacings.XXS}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).marginTop).to.equal(VerticalSpacings.XXS);
  });

  it('padding-top:', async () => {
    const container = (await fixture(html`
      <lh-container padding-top=${VerticalSpacings.XXS}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).paddingTop).to.equal(VerticalSpacings.XXS);
  });

  it('padding-bottom:', async () => {
    const container = (await fixture(html`
      <lh-container padding-bottom=${VerticalSpacings.XXS}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).paddingBottom).to.equal(VerticalSpacings.XXS);
  });

  it('theme:', async () => {
    const container = (await fixture(html`
      <lh-container theme=${Themes.PrimaryExtraDark}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).theme).to.equal(Themes.PrimaryExtraDark);
  });

  it('width:', async () => {
    const container = (await fixture(html`
      <lh-container width=${ContainerWidths.Narrow}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).width).to.equal(ContainerWidths.Narrow);
  });

  it('spacing:', async () => {
    const container = (await fixture(html`
      <lh-container spacing=${ContainerSpacings.Loose}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).spacing).to.equal(ContainerSpacings.Loose);
  });

  it('should set theme to transparent if its parent container theme is a gradient', async () => {
    const container = (await fixture(html`
      <lh-container theme=${Themes.SecondaryLightGradient}>
        <lh-container inherit id="child"></lh-container>
      </lh-container>
    `)) as Container;

    expect((container.querySelector('#child') as Container).theme).to.equal(Themes.Transparent);
  });

  // TODO - can't get this test to fail for the old change that causes the bug...
  it('should NOT inherit attributes if inherit is false', async () => {
    const container = (await fixture(html`
      <lh-container alignment=${Alignments.Right}>
        <lh-container theme="primary-dark" id="child"></lh-container>
      </lh-container>
    `)) as Container;

    const childContainer = container.querySelector('#child') as Container;

    childContainer.attributeChangedCallback('theme', null, 'primary-dark');

    await container.updateComplete;

    expect(childContainer.alignment).to.equal(Alignments.Left);
  });

  it('should generate the correct analytics-id', async () => {
    const container = (await fixture(html`
      <lh-container padding-bottom="sm" padding-top="sm" theme="white" context-id="input-context">
        <lh-typography>
          <p>
            <a id="link-1" href="https://test.com">Native anchor link inside lh-typography</a>
          </p>
          <p>
            <a id="link-2" href="https://test.com" analytics-id="">Link with empty analytics-id</a>
          </p>
        </lh-typography>
        <lh-button>Test</lh-button>
        <lh-icon-button
          id="icon-button"
          icon="magnifying-glass"
          size="md"
          accessible-label="Add"
          href="#"
        ></lh-icon-button>
        <lh-icon-button icon="list" size="md"></lh-icon-button>
        <a id="link-3" href="#" analytics-id="test-link">Link</a>
        <lh-accordion>
          <lh-accordion-panel header="accordion header">
            <lh-typography>
              <a href="#">Click me typography link</a>
            </lh-typography>
          </lh-accordion-panel>
        </lh-accordion>
      </lh-container>
    `)) as Container;

    await container.updateComplete;

    const typography = container.querySelector('lh-typography') as Typography;
    const typographyLink1 = typography.querySelector('a#link-1') as HTMLAnchorElement;
    const typographyLink2 = typography.querySelector('a#link-2') as HTMLAnchorElement;
    const button = container.querySelector('lh-button') as Button;
    const iconButton1 = container.querySelector('lh-icon-button[id="icon-button"]') as IconButton;
    const iconButton2 = container.querySelector('lh-icon-button[icon="list"]') as IconButton;
    const link = container.querySelector('a#link-3') as HTMLAnchorElement;
    const accordionAnchor = container.querySelector('lh-accordion a') as HTMLAnchorElement;

    assert.instanceOf(typography, Typography);
    assert.instanceOf(typographyLink1, HTMLAnchorElement);
    assert.instanceOf(typographyLink2, HTMLAnchorElement);
    assert.instanceOf(button, Button);
    assert.instanceOf(iconButton1, IconButton);
    assert.instanceOf(iconButton2, IconButton);
    assert.instanceOf(link, HTMLAnchorElement);
    assert.instanceOf(accordionAnchor, HTMLAnchorElement);

    setTimeout(() => {
      expect(typography).to.not.haveOwnProperty('analytics-id');
      expect(typographyLink1.getAttribute('analytics-id')).to.equal(
        'input-context-inline-0000000000ppw7f8-native-anchor-link-inside-lh-typ',
      );
      expect(typographyLink2.getAttribute('analytics-id')).to.equal('');
      expect(button.analyticsId).to.equal('input-context-button-00000000006rhl1u-test');
      expect(iconButton1.analyticsId).to.equal('input-context-iconbutton-00000000004zz0ju-add');
      expect(iconButton2.analyticsId).to.equal('input-context-iconbutton-00000000006r8m31-list');
      expect(link.getAttribute('analytics-id')).to.equal('test-link');
      expect(accordionAnchor.getAttribute('analytics-id')).to.equal(
        'accordion-accordion-header-inline-0000000000jxor5u-click-me-typography-link',
      );
    }, 400);
  });
});

it('should set min-height css var on container', async () => {
  const container = (await fixture(html`
    <lh-container min-height="80vh">test content</lh-container>
  `)) as Container;

  expect(
    (container.shadowRoot.querySelector('.lh-container') as HTMLDivElement).style.getPropertyValue(
      '--container-min-height',
    ),
  ).to.equal('80vh');
});
