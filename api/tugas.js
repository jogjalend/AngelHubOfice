export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { pin, nama, peran, tugas } = req.body || {};
  if (!process.env.APP_PIN || pin !== process.env.APP_PIN) {
    return res.status(401).json({ error: 'PIN salah' });
  }
  if (!tugas || !String(tugas).trim()) {
    return res.status(400).json({ error: 'Tugas kosong' });
  }
  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: 'GEMINI_API_KEY belum diatur di Vercel' });
  }

  const prompt = `Kamu adalah ${nama || 'Agen AI'}, berperan sebagai ${peran || 'Anggota Tim'} di agency kreatif. Kerjakan tugas berikut secara ringkas, rapi, dan siap pakai dalam bahasa Indonesia:\n\n${tugas}`;

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );
    const data = await r.json();
    if (!r.ok) {
      return res.status(r.status).json({ error: data?.error?.message || 'Gagal memanggil Gemini API' });
    }
    const hasil = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!hasil) {
      return res.status(500).json({ error: 'AI tidak mengembalikan jawaban' });
    }
    return res.status(200).json({ hasil });
  } catch (err) {
    return res.status(500).json({ error: 'Gagal terhubung ke Gemini API' });
  }
}
