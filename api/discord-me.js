module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const accessToken = (body && typeof body.accessToken === 'string') ? body.accessToken.trim() : '';
    if (!accessToken || accessToken.length < 10) {
      return res.status(400).json({ error: 'Missing or invalid accessToken' });
    }

    const discordRes = await fetch('https://discord.com/api/users/@me', {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    const data = await discordRes.json().catch(() => ({}));
    if (!discordRes.ok || !data.id) {
      return res.status(discordRes.status || 401).json({
        error: data.message || 'Discord token verification failed'
      });
    }

    return res.status(200).json({
      id: data.id,
      username: data.username,
      global_name: data.global_name || null,
      email: data.email || null,
      avatar: data.avatar || null
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
