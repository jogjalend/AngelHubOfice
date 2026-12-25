export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { pin, text } = req.body || {};
  if (!process.env.APP_PIN || pin !== process.env.APP_PIN) {
    return res.status(401).json({ error: 'PIN salah' });
  }
  if (!text || !String(text).trim()) {
    return res.status(400).json({ error: 'Pesan kosong' });
  }
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    return res.status(500).json({ error: 'Variabel Telegram belum diatur di Vercel' });
  }

  try {
    const r = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: String(text).slice(0, 4000)
        })
      }
    );
    const data = await r.json();
    if (!data.ok) {
      return res.status(500).json({ error: data.description || 'Gagal kirim ke Telegram' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Gagal terhubung ke Telegram API' });
  }
}
