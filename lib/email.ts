import nodemailer from "nodemailer";

interface EmailPayload {
  name: string;
  company: string;
  email: string;
  industry: string;
  message: string;
}

export async function sendContactEmail(data: EmailPayload): Promise<void> {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, sans-serif; background: #080C18; color: #F8FAFC; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
    .header { border-bottom: 2px solid #F59E0B; padding-bottom: 24px; margin-bottom: 32px; }
    .logo { font-size: 20px; font-weight: 900; letter-spacing: 3px; color: #F59E0B; }
    .label { font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #94A3B8; margin-bottom: 6px; }
    .value { font-size: 15px; color: #F8FAFC; margin-bottom: 24px; padding: 12px 16px; background: #111827; border-left: 3px solid #F59E0B; border-radius: 0 4px 4px 0; }
    .message-box { background: #111827; border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 20px; margin-top: 8px; }
    .footer { margin-top: 40px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.06); font-size: 12px; color: #475569; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">AURASENSE</div>
      <p style="color:#94A3B8;font-size:13px;margin-top:8px;">New engineering enquiry received</p>
    </div>
    
    <div class="label">From</div>
    <div class="value">${data.name}</div>
    
    <div class="label">Company / Organisation</div>
    <div class="value">${data.company}</div>
    
    <div class="label">Email</div>
    <div class="value"><a href="mailto:${data.email}" style="color:#F59E0B;">${data.email}</a></div>
    
    <div class="label">Industry / Sector</div>
    <div class="value">${data.industry}</div>
    
    <div class="label">Problem Statement</div>
    <div class="message-box">${data.message.replace(/\n/g, "<br/>")}</div>
    
    <div class="footer">
      Received via AuraSense Technologies website · hello@aurasense.in<br/>
      Erode District, Tamil Nadu, India · MCA Incorporated · DPIIT Startup India
    </div>
  </div>
</body>
</html>
  `;

  await transporter.sendMail({
    from: `"AuraSense Website" <${process.env.GMAIL_USER}>`,
    to: "hello.aurasense@gmail.com",
    replyTo: data.email,
    subject: `[Enquiry] ${data.name} — ${data.company} · ${data.industry}`,
    html,
    text: `
New enquiry from AuraSense website

Name: ${data.name}
Company: ${data.company}
Email: ${data.email}
Industry: ${data.industry}

Problem Statement:
${data.message}
    `.trim(),
  });
}
