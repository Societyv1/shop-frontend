module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const webhookUrl = (process.env.DISCORD_WEBHOOK_URL || '').trim();
  if (!webhookUrl || !webhookUrl.startsWith('https://discord.com/api/webhooks/')) {
    return res.status(500).json({ error: 'DISCORD_WEBHOOK_URL not configured on Vercel' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!body || (!Array.isArray(body.embeds) && typeof body.content !== 'string')) {
      return res.status(400).json({ error: 'Invalid Discord payload' });
    }

    const discordRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: body.content,
        embeds: body.embeds
      })
    });

    const text = await discordRes.text().catch(() => '');
    return res.status(discordRes.status).send(text || 'OK');
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
