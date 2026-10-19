import nodemailer from "nodemailer";

interface EmailPayload {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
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
    body { font-family: -apple-system, sans-serif; background: #F5F1FB; color: #241A3D; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 24px; }
    .header { border-bottom: 2px solid #5B3FA6; padding-bottom: 24px; margin-bottom: 32px; }
    .logo { font-size: 20px; font-weight: 900; letter-spacing: 3px; color: #5B3FA6; }
    .label { font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #5E5577; margin-bottom: 6px; }
    .value { font-size: 15px; color: #241A3D; margin-bottom: 24px; padding: 12px 16px; background: #FFFFFF; border: 1px solid #D9CFEE; border-left: 4px solid #5B3FA6; border-radius: 0 8px 8px 0; }
    .message-box { background: #FFFFFF; border: 1px solid #D9CFEE; border-radius: 8px; padding: 20px; margin-top: 8px; color: #241A3D; line-height: 1.6; }
    .footer { margin-top: 40px; padding-top: 24px; border-top: 1px solid #D9CFEE; font-size: 12px; color: #5E5577; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">AURASENSE TECHNOLOGIES</div>
      <p style="color:#5E5577;font-size:13px;margin-top:8px;">New enquiry received from website</p>
    </div>
    
    <div class="label">Name</div>
    <div class="value">${data.firstName} ${data.lastName ?? ""}</div>
    
    <div class="label">Email</div>
    <div class="value"><a href="mailto:${data.email}" style="color:#5B3FA6;text-decoration:none;font-weight:600;">${data.email}</a></div>
    
    ${data.phone ? `<div class="label">Phone</div><div class="value">${data.phone}</div>` : ""}
    
    <div class="label">Message</div>
    <div class="message-box">${data.message.replace(/\n/g, "<br/>")}</div>
    
    <div class="footer">
      Received via AuraSense Technologies website · hello.aurasense@gmail.com<br/>
      Bangalore, India · MCA Incorporated · DPIIT Startup India
    </div>
  </div>
</body>
</html>
  `;

  const fullName = `${data.firstName} ${data.lastName ?? ""}`.trim();

  await transporter.sendMail({
    from: `"AuraSense Website" <${process.env.GMAIL_USER}>`,
    to: "hello.aurasense@gmail.com",
    replyTo: data.email,
    subject: `[Website Message] ${fullName}`,
    html,
    text: `
New enquiry from AuraSense website

Name: ${fullName}
Email: ${data.email}
Phone: ${data.phone ?? "Not provided"}

Message:
${data.message}
    `.trim(),
  });
}
