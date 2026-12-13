const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', {
      status: 405,
      headers: { Allow: 'POST' },
    });
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return json({ error: 'Please submit a valid form.' }, 400);
  }

  const { name, email, topic, message } = body || {};
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    name.length > 120 ||
    typeof email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    email.length > 254 ||
    typeof topic !== 'string' ||
    topic.length > 100 ||
    typeof message !== 'string' ||
    !message.trim() ||
    message.length > 5000
  ) {
    return json({ error: 'Please check the form fields and try again.' }, 400);
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) {
    console.error('Contact form is missing RESEND_API_KEY or CONTACT_TO_EMAIL.');
    return json({ error: 'The contact form is not configured yet. Please email me directly.' }, 500);
  }

  let resendResponse;
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        to: [env.CONTACT_TO_EMAIL],
        reply_to: email.trim(),
        subject: `Portfolio inquiry: ${topic.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic.trim()}\n\n${message.trim()}`,
      }),
    });
  } catch (error) {
    console.error('Resend request failed:', error);
    return json({ error: 'Email delivery is temporarily unavailable. Please try again later.' }, 502);
  }

  if (!resendResponse.ok) {
    const error = await resendResponse.json().catch(() => ({}));
    console.error('Resend rejected the contact form:', resendResponse.status, error);
    return json(
      { error: error.message || 'Email delivery failed. Please try again later.' },
      502,
    );
  }

  return json({ sent: true });
}
