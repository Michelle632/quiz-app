// The password-reset email helper: the Gmail transport's settings and the HTML template.
jest.mock('nodemailer', () => {
  const transport = { sendMail: jest.fn(), verify: jest.fn() };
  return { createTransport: jest.fn(() => transport), transport };
});

const nodemailer = require('nodemailer');
const { sendPasswordResetEmail, transportOptions, escapeHtml } = require('../../utils/sendEmail');

describe('transportOptions', () => {
  const env = { EMAIL_USER: 'quiz@example.com', EMAIL_PASS: 'app-password' };

  test('uses Gmail with certificate checks left on and SMTP logging off', () => {
    const options = transportOptions(env);
    expect(options).toEqual({
      service: 'gmail',
      auth: { user: 'quiz@example.com', pass: 'app-password' },
      debug: false,
      logger: false,
    });
    expect(options).not.toHaveProperty('tls');
  });

  test('EMAIL_DEBUG=true turns the SMTP log on', () => {
    const options = transportOptions({ ...env, EMAIL_DEBUG: 'true' });
    expect(options.debug).toBe(true);
    expect(options.logger).toBe(true);
  });
});

describe('escapeHtml', () => {
  test('escapes the characters that can open a tag or an attribute', () => {
    expect(escapeHtml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;'
    );
  });

  test('leaves plain names alone', () => {
    expect(escapeHtml('Priya Sharma')).toBe('Priya Sharma');
  });
});

describe('sendPasswordResetEmail', () => {
  test('puts the escaped name and the code into the email', async () => {
    await sendPasswordResetEmail('user@example.com', '<img src=x onerror=alert(1)>', '483920');

    expect(nodemailer.transport.sendMail).toHaveBeenCalledTimes(1);
    const mail = nodemailer.transport.sendMail.mock.calls[0][0];
    expect(mail.to).toBe('user@example.com');
    expect(mail.html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(mail.html).not.toContain('<img');
    expect(mail.html).toContain('483920');
  });

  test('reports a send failure as an error', async () => {
    nodemailer.transport.sendMail.mockRejectedValueOnce(new Error('535 bad credentials'));
    jest.spyOn(console, 'error').mockImplementation(() => {});

    await expect(sendPasswordResetEmail('user@example.com', 'Priya', '483920')).rejects.toThrow(
      'Failed to send password reset email'
    );
  });
});
