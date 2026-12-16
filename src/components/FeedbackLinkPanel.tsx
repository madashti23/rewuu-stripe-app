import { useCallback, useState } from 'react';
import {
  Box,
  Button,
  ContextView,
  Inline,
  Link,
  TextField,
} from '@stripe/ui-extension-sdk/ui';
import { clipboardWriteText } from '@stripe/ui-extension-sdk/utils';

import {
  REWUU_CREATE_FORM_URL,
  checkRewuuFormLink,
  formLinkErrorMessage,
} from '../lib/formLink';

/**
 * Rewuu Feedback Forms panel in the Stripe Dashboard app drawer.
 *
 * The app is deliberately stateless: it validates a published Rewuu feedback
 * form link, then opens it or copies it. It makes no network requests and
 * requests no Stripe permissions.
 */
export const FeedbackLinkPanel = () => {
  const [rawLink, setRawLink] = useState('');
  const [status, setStatus] = useState('');

  const check = checkRewuuFormLink(rawLink);
  const errorMessage = formLinkErrorMessage(check);
  const validUrl = check.ok ? check.url : null;

  const handleChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setRawLink(event.target.value);
    setStatus('');
  }, []);

  const handleCopy = useCallback(async () => {
    if (!validUrl) return;
    try {
      await clipboardWriteText(validUrl);
      setStatus('Copied to clipboard');
    } catch {
      setStatus('Could not copy the link');
    }
  }, [validUrl]);

  return (
    <ContextView
      title="Rewuu Feedback Forms"
      description="Open or copy a published Rewuu feedback form link."
      externalLink={{ label: 'Create a form on Rewuu', href: REWUU_CREATE_FORM_URL }}
    >
      <Box css={{ marginBottom: 'small' }}>
        <TextField
          name="formLink"
          label="Form link"
          description="Paste the link to your published Rewuu feedback form, for example https://rewuu.com/f/your-form"
          placeholder="https://rewuu.com/f/your-form"
          type="url"
          spellCheck={false}
          autoComplete="off"
          defaultValue=""
          onChange={handleChange}
          invalid={Boolean(errorMessage)}
          error={errorMessage}
        />
      </Box>
      <Box css={{ stack: 'x', gap: 'small', alignY: 'center' }}>
        {validUrl ? (
          <Link href={validUrl} external target="_blank" type="primary">
            Open form
          </Link>
        ) : null}
        <Button type="secondary" disabled={!validUrl} onPress={handleCopy}>
          Copy link
        </Button>
      </Box>
      {status ? (
        <Box css={{ marginTop: 'small' }}>
          <Inline>{status}</Inline>
        </Box>
      ) : null}
    </ContextView>
  );
};

export default FeedbackLinkPanel;
