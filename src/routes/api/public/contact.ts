import { createFileRoute } from "@tanstack/react-router";

const OWNER_EMAIL = "ramanathanb86@gmail.com";
const OWNER_NAME = "Ramanathan S.";
// Brevo-verified sender currently active in the connected Brevo account.
const SENDER_EMAIL = "eventbooking.otp@gmail.com";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildHtml({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  const receivedAt = new Date().toUTCString();

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>New portfolio message</title>
  </head>
  <body style="margin:0;padding:0;background:#0A0A0A;font-family:'Inter',-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;color:#F5F5F0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#0A0A0A;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background:#111111;border:1px solid rgba(245,245,240,0.08);border-radius:16px;overflow:hidden;">
            <!-- Header bar -->
            <tr>
              <td style="padding:28px 32px 20px 32px;border-bottom:1px solid rgba(245,245,240,0.08);">
                <table width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="font-size:11px;letter-spacing:0.3em;text-transform:uppercase;color:#C9A876;font-weight:500;">
                      Portfolio &middot; New Enquiry
                    </td>
                    <td align="right" style="font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:rgba(245,245,240,0.5);">
                      ${escapeHtml(receivedAt)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Hero -->
            <tr>
              <td style="padding:40px 32px 8px 32px;">
                <div style="font-family:Georgia,'Times New Roman',serif;font-size:34px;line-height:1.15;color:#F5F5F0;font-weight:400;letter-spacing:-0.01em;">
                  You've received a new
                  <span style="color:#C9A876;font-style:italic;">message.</span>
                </div>
                <div style="margin-top:12px;color:rgba(245,245,240,0.6);font-size:14px;line-height:1.6;">
                  Someone just reached out through your portfolio contact form.
                </div>
              </td>
            </tr>

            <!-- Details -->
            <tr>
              <td style="padding:28px 32px 8px 32px;">
                <table width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid rgba(245,245,240,0.08);">
                  <tr>
                    <td style="padding:20px 0 6px 0;font-size:10px;letter-spacing:0.28em;text-transform:uppercase;color:rgba(245,245,240,0.45);">
                      From
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-bottom:20px;font-family:Georgia,serif;font-size:22px;color:#F5F5F0;">
                      ${safeName}
                    </td>
                  </tr>
                </table>

                <table width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid rgba(245,245,240,0.08);">
                  <tr>
                    <td style="padding:20px 0 6px 0;font-size:10px;letter-spacing:0.28em;text-transform:uppercase;color:rgba(245,245,240,0.45);">
                      Email
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-bottom:20px;">
                      <a href="mailto:${safeEmail}" style="font-family:Georgia,serif;font-size:20px;color:#C9A876;text-decoration:none;border-bottom:1px solid rgba(201,168,118,0.4);">
                        ${safeEmail}
                      </a>
                    </td>
                  </tr>
                </table>

                <table width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid rgba(245,245,240,0.08);">
                  <tr>
                    <td style="padding:20px 0 10px 0;font-size:10px;letter-spacing:0.28em;text-transform:uppercase;color:rgba(245,245,240,0.45);">
                      Message
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-bottom:28px;">
                      <div style="background:#0A0A0A;border:1px solid rgba(245,245,240,0.08);border-left:3px solid #C9A876;border-radius:8px;padding:20px 22px;font-size:15px;line-height:1.7;color:#F5F5F0;">
                        ${safeMessage}
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- CTA -->
            <tr>
              <td style="padding:0 32px 36px 32px;">
                <a href="mailto:${safeEmail}?subject=Re:%20Your%20message"
                   style="display:inline-block;background:#C9A876;color:#0A0A0A;font-size:13px;letter-spacing:0.16em;text-transform:uppercase;font-weight:600;text-decoration:none;padding:14px 26px;border-radius:999px;">
                  Reply to ${safeName}
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:22px 32px;background:#0A0A0A;border-top:1px solid rgba(245,245,240,0.08);">
                <table width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(245,245,240,0.4);">
                      ${escapeHtml(OWNER_NAME)}
                    </td>
                    <td align="right" style="font-size:11px;color:rgba(245,245,240,0.4);">
                      Sent via portfolio &middot; automated
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <div style="max-width:600px;margin:16px auto 0 auto;font-size:11px;color:rgba(245,245,240,0.35);text-align:center;">
            Reply directly to this email to respond to ${safeName}.
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildAckHtml({ name, message }: { name: string; message: string }) {
  const safeName = escapeHtml(name);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>Thanks for reaching out</title></head>
<body style="margin:0;padding:0;background:#0A0A0A;font-family:'Inter',-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;color:#F5F5F0;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#0A0A0A;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background:#111111;border:1px solid rgba(245,245,240,0.08);border-radius:16px;overflow:hidden;">
<tr><td style="padding:28px 32px 20px 32px;border-bottom:1px solid rgba(245,245,240,0.08);font-size:11px;letter-spacing:0.3em;text-transform:uppercase;color:#C9A876;font-weight:500;">Ramanathan S. &middot; Confirmation</td></tr>
<tr><td style="padding:40px 32px 8px 32px;">
<div style="font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:1.2;color:#F5F5F0;font-weight:400;letter-spacing:-0.01em;">Thanks, ${safeName} — your message <span style="color:#C9A876;font-style:italic;">landed safely.</span></div>
<div style="margin-top:16px;color:rgba(245,245,240,0.7);font-size:15px;line-height:1.7;">I've received your enquiry through the portfolio and I'll get back to you personally, usually within 24–48 hours. In the meantime, here's a copy of what you sent:</div>
</td></tr>
<tr><td style="padding:24px 32px 8px 32px;">
<div style="background:#0A0A0A;border:1px solid rgba(245,245,240,0.08);border-left:3px solid #C9A876;border-radius:8px;padding:20px 22px;font-size:15px;line-height:1.7;color:rgba(245,245,240,0.85);">${safeMessage}</div>
</td></tr>
<tr><td style="padding:28px 32px 36px 32px;color:rgba(245,245,240,0.6);font-size:14px;line-height:1.7;">
If it's urgent, feel free to reply to this email directly — it comes straight to my inbox.<br /><br />
Warmly,<br /><span style="font-family:Georgia,serif;color:#F5F5F0;font-size:18px;">Ramanathan S.</span><br /><span style="color:rgba(245,245,240,0.45);font-size:12px;">Software Engineer &middot; Creative Developer</span>
</td></tr>
<tr><td style="padding:22px 32px;background:#0A0A0A;border-top:1px solid rgba(245,245,240,0.08);font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(245,245,240,0.4);">Automated confirmation &middot; please do not treat as spam</td></tr>
</table></td></tr></table></body></html>`;
}


function json(status: number, data: unknown) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
        const BREVO_API_KEY = process.env.BREVO_API_KEY;

        if (!LOVABLE_API_KEY || !BREVO_API_KEY) {
          return json(500, { error: "Email service is not configured." });
        }

        let payload: ContactPayload;
        try {
          payload = (await request.json()) as ContactPayload;
        } catch {
          return json(400, { error: "Invalid JSON body." });
        }

        const name = typeof payload.name === "string" ? payload.name.trim() : "";
        const email = typeof payload.email === "string" ? payload.email.trim() : "";
        const message =
          typeof payload.message === "string" ? payload.message.trim() : "";

        if (!name || name.length > 120) {
          return json(400, { error: "Please provide a valid name." });
        }
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 200;
        if (!emailOk) {
          return json(400, { error: "Please provide a valid email address." });
        }
        if (!message || message.length > 4000) {
          return json(400, { error: "Please provide a message under 4000 characters." });
        }

        const htmlContent = buildHtml({ name, email, message });
        const textContent = `New portfolio message

From: ${name} <${email}>

${message}
`;

        const brevoResponse = await fetch(
          "https://connector-gateway.lovable.dev/brevo/smtp/email",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${LOVABLE_API_KEY}`,
              "X-Connection-Api-Key": BREVO_API_KEY,
            },
            body: JSON.stringify({
              sender: { name: `${name} (via Portfolio)`, email: SENDER_EMAIL },
              to: [{ email: OWNER_EMAIL, name: OWNER_NAME }],
              replyTo: { email, name },
              subject: `New portfolio enquiry — ${name}`,
              htmlContent,
              textContent,
            }),
          },
        );

        if (!brevoResponse.ok) {
          const body = await brevoResponse.text();
          console.error("Brevo send failed", brevoResponse.status, body);
          return json(502, {
            error:
              "Couldn't send the message right now. Please email ramanathanb86@gmail.com directly.",
          });
        }

        // Fire-and-forget auto-reply to the sender. Failures are logged but
        // don't break the primary flow — the owner still received the message.
        try {
          const ackHtml = buildAckHtml({ name, message });
          const ackText = `Hi ${name},\n\nThanks for reaching out — I've received your message and will get back to you within 24–48 hours.\n\nHere's a copy of what you sent:\n\n${message}\n\nWarmly,\nRamanathan S.`;
          const ackResponse = await fetch(
            "https://connector-gateway.lovable.dev/brevo/smtp/email",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${LOVABLE_API_KEY}`,
                "X-Connection-Api-Key": BREVO_API_KEY,
              },
              body: JSON.stringify({
                sender: { name: "Ramanathan S.", email: SENDER_EMAIL },
                to: [{ email, name }],
                replyTo: { email: OWNER_EMAIL, name: OWNER_NAME },
                subject: `Thanks for reaching out, ${name} — I'll be in touch soon`,
                htmlContent: ackHtml,
                textContent: ackText,
              }),
            },
          );
          if (!ackResponse.ok) {
            const body = await ackResponse.text();
            console.error("Brevo ack send failed", ackResponse.status, body);
          }
        } catch (err) {
          console.error("Brevo ack send threw", err);
        }

        return json(200, { ok: true });
      },
    },
  },
});
