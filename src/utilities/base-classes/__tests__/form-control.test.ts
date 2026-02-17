import { expect, assert, fixture } from '@open-wc/testing';
import { describe, it } from 'vitest';
import { html } from 'lit';
import Checkbox from '@/components/checkbox/checkbox';
import Input from '@/components/input/input';

describe('form-control', () => {
  const checkboxEl = document.createElement('lh-checkbox');
  const inputEl = document.createElement('lh-input');
  assert.instanceOf(checkboxEl, Checkbox);
  assert.instanceOf(inputEl, Input);

  it('should check if form control is valid', async () => {
    const checkbox = (await fixture(html`
      <lh-checkbox name="checkbox-name" value="checkbox-value" required>Test checkbox</lh-checkbox>
    `)) as Checkbox;

    expect(checkbox.isValid()).to.be.false;

    checkbox.click();

    await checkbox.updateComplete;

    expect(checkbox.isValid()).to.be.true;
  });

  it('should override current error message with form control mixin error message if validation fails', async () => {
    const input = (await fixture(html`
      <lh-input name="test" error-message="test error message" required>Test input</lh-input>
    `)) as Input;

    input.validationMessageCallback('new error message');

    await input.updateComplete;

    expect(input.shadowRoot.querySelector('.lh-input__error-message').textContent).to.equal('new error message');
  });

  it('returns true for isRequired when required is true and disabled is false, and false otherwise', async () => {
    const input = (await fixture(html`
      <lh-input name="test">Test input</lh-input>
    `)) as Input;

    //required and disabled are false, so isRequired should be false
    expect(input.isRequired).to.be.false;

    input.setAttribute('disabled', '');

    await input.updateComplete;

    //required is false and disabled is true, so isRequired should be false
    expect(input.isRequired).to.be.false;

    input.setAttribute('required', '');

    await input.updateComplete;

    //required is true and disabled is true, so isRequired should be false
    expect(input.isRequired).to.be.false;

    input.removeAttribute('disabled');

    await input.updateComplete;

    //required is true and disabled is false, so isRequired should be true
    expect(input.isRequired).to.be.true;
  });
});
