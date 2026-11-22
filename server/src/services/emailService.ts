interface EmailPayload {
  to?: string;
  name: string;
  email: string;
  phone?: string | null;
  projectType: string;
  budget?: string | null;
  message: string;
}

export async function sendEnquiryNotification(data: EmailPayload): Promise<boolean> {
  const recipient = data.to || process.env.NOTIFICATION_EMAIL_TO || 'badgujartushar190@gmail.com';

  console.log(`\n======================================================`);
  console.log(`📩 NEW INQUIRY NOTIFICATION for TUSHA.FX (${recipient})`);
  console.log(`======================================================`);
  console.log(`From:         ${data.name} <${data.email}>`);
  console.log(`Phone:        ${data.phone || 'Not provided'}`);
  console.log(`Project Type: ${data.projectType}`);
  console.log(`Budget:       ${data.budget || 'Not specified'}`);
  console.log(`Message:`);
  console.log(`${data.message}`);
  console.log(`======================================================\n`);

  // If SMTP or Resend credentials exist, send actual email
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'TUSHA.FX Website <onboarding@resend.dev>',
          to: recipient,
          subject: `🎬 New Inquiry: ${data.projectType} from ${data.name}`,
          text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nProject: ${data.projectType}\nBudget: ${data.budget || 'N/A'}\n\nMessage:\n${data.message}`
        })
      });
      if (response.ok) {
        console.log('✅ Resend email delivered successfully!');
        return true;
      }
    } catch (err) {
      console.warn('Resend notification delivery failed, fallback preserved:', err);
    }
  }

  return true;
}
