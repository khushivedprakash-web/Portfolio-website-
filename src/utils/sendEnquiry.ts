export const ENQUIRY_RECIPIENT_EMAIL = 'khushivedprakash@gmail.com';

export interface EnquiryPayload {
  name: string;
  email: string;
  service: string;
  message: string;
  source?: string;
}

export interface EnquiryResult {
  autoSent: boolean;
  errorMessage?: string;
}

export function buildMailtoUrl(payload: EnquiryPayload): string {
  const subject = encodeURIComponent(`Enquiry: ${payload.service} — ${payload.name}`);
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\nService / Topic: ${payload.service}${
      payload.source ? `\nSource: ${payload.source}` : ''
    }\n\nMessage:\n${payload.message}`
  );
  return `mailto:${ENQUIRY_RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
}

export function buildGmailComposeUrl(payload: EnquiryPayload): string {
  const subject = encodeURIComponent(`Enquiry: ${payload.service} — ${payload.name}`);
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\nService / Topic: ${payload.service}${
      payload.source ? `\nSource: ${payload.source}` : ''
    }\n\nMessage:\n${payload.message}`
  );
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    ENQUIRY_RECIPIENT_EMAIL
  )}&su=${subject}&body=${body}`;
}

export async function sendEnquiryToGmail(payload: EnquiryPayload): Promise<EnquiryResult> {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${ENQUIRY_RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        service: payload.service,
        message: payload.message.trim(),
        source: payload.source || 'Portfolio Website',
        _subject: `New Portfolio Enquiry: ${payload.service} from ${payload.name.trim()}`,
        _replyto: payload.email.trim(),
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const data = await response.json().catch(() => null);
    const isRejected =
      !response.ok ||
      (data && (data.success === false || data.success === 'false'));

    if (isRejected) {
      throw new Error(
        (data && typeof data.message === 'string' && data.message) ||
          'Automatic mail delivery requires confirmation or failed.'
      );
    }

    return { autoSent: true };
  } catch {
    return {
      autoSent: false,
      errorMessage: `Direct delivery couldn't finish automatically. Opening your email client to send directly to ${ENQUIRY_RECIPIENT_EMAIL}.`,
    };
  }
}
