import { render } from '@stripe/ui-extension-sdk/testing';
import { Button, ContextView, Link, TextField } from '@stripe/ui-extension-sdk/ui';

import FeedbackLink from './FeedbackLink';
import FeedbackLinkDefault from './FeedbackLinkDefault';

describe('FeedbackLink', () => {
  it('renders the Rewuu Feedback Forms panel', () => {
    const { wrapper } = render(<FeedbackLink />);

    const view = wrapper.find(ContextView)!;
    expect(view.prop('title')).toBe('Rewuu Feedback Forms');
    expect(view.prop('description')).toBe(
      'Open or copy a published Rewuu feedback form link.'
    );
    expect(view.prop('externalLink')).toEqual({
      label: 'Create a form on Rewuu',
      href: 'https://rewuu.com/get-started',
    });
    expect(wrapper.find(TextField)).not.toBeNull();
    expect(wrapper.find(Button)).toContainText('Copy link');
    expect(wrapper.find(Button)!.prop('disabled')).toBe(true);
  });

  it('renders the same panel for the dashboard-wide drawer viewport', () => {
    const { wrapper } = render(<FeedbackLinkDefault />);

    expect(wrapper.find(ContextView)!.prop('title')).toBe('Rewuu Feedback Forms');
    expect(wrapper.find(TextField)).not.toBeNull();
  });

  it('enables Open form and Copy link only for a valid Rewuu form link', async () => {
    const { wrapper, update } = render(<FeedbackLink />);

    wrapper.find(TextField)!.trigger('onChange', {
      target: { value: 'https://example.com/f/delivery' },
    });
    await update();

    expect(wrapper.find(TextField)!.prop('invalid')).toBe(true);
    expect(wrapper.find(Button)!.prop('disabled')).toBe(true);
    expect(wrapper.find(Link)).toBeNull();

    wrapper.find(TextField)!.trigger('onChange', {
      target: { value: 'https://rewuu.com/f/delivery' },
    });
    await update();

    expect(wrapper.find(TextField)!.prop('invalid')).toBe(false);
    expect(wrapper.find(Button)!.prop('disabled')).toBe(false);
    expect(wrapper.find(Link)).not.toBeNull();
    expect(wrapper.find(Link)!.prop('href')).toBe('https://rewuu.com/f/delivery');
  });
});
