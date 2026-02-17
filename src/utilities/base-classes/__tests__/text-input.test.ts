import { assert, fixture } from '@open-wc/testing';
import { describe, it, expect } from 'vitest';
import { html } from 'lit';
import Input from '@/components/input/input';

describe('text-input', () => {
  const inputEl = document.createElement('lh-input');
  const formEl = document.createElement('form');

  assert.instanceOf(inputEl, Input);
  assert.instanceOf(formEl, HTMLFormElement);

  it('should set error-message to empty and required to false if disabled', async () => {
    const input = (await fixture(html`
      <lh-input name="test" error-message="test error message" required disabled>Test input</lh-input>
    `)) as Input;

    expect(input.errorMessage).to.equal('');
    expect(input.required).to.be.false;
  });

  it('should reset form control to default-value if default-value is provided', async () => {
    const inputForm = (await fixture(html`
      <form id="test-form" name="test-form">
        <lh-input default-value="test value" name="test-input" required>Test input</lh-input>
      </form>
    `)) as Input;
    const form = inputForm.closest('form') as HTMLFormElement;
    const input = inputForm.querySelector('lh-input') as Input;

    input.value = 'test value changed';

    form.reset();

    expect(input.value).to.equal('test value');
  });

  it('should reset form control to empty string if no default-value is provided', async () => {
    const inputForm = (await fixture(html`
      <form id="test-form" name="test-form">
        <lh-input name="test-input" required>Test input</lh-input>
      </form>
    `)) as Input;
    const form = inputForm.closest('form') as HTMLFormElement;
    const input = inputForm.querySelector('lh-input') as Input;

    input.value = 'test value changed';

    form.reset();

    expect(input.value).to.equal('');
  });
});
