const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** The email I receive, as HTML and as plain text. */
export const contactEmail = (email: string, message: string) => ({
  text: `${message}\n\nFrom ${email}. Reply to this email to answer them.`,
  html: `<div style="background:#f6f5fd;padding:24px;font-family:system-ui,sans-serif;color:#15122b">
  <div style="max-width:560px;margin:0 auto;padding:32px;background:#fff;border-radius:16px">
    <h1 style="margin:0;font-size:24px">New message from your portfolio</h1>
    <p style="font-size:16px;line-height:1.6;white-space:pre-wrap">${escape(message)}</p>
    <p style="margin:24px 0 0;font-size:14px;color:#544f70">From ${escape(email)}. Reply to this email to answer them.</p>
  </div>
</div>`,
});
