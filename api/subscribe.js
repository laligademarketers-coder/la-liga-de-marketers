// Guarda el email en una lista de Perfit. La clave vive en las variables de entorno de Vercel, nunca en el navegador.
// PERFIT_API_KEY, PERFIT_ACCOUNT y PERFIT_LIST_ID se cargan en Vercel → Settings → Environment Variables.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const email = String(body.email || '').trim().toLowerCase();
  const name = String(body.name || '').trim().slice(0, 80);
  if (body.website) return res.status(200).json({ ok: true }); // campo trampa para bots
  if (!EMAIL.test(email) || email.length > 200) return res.status(400).json({ ok: false, error: 'email' });

  const { PERFIT_API_KEY: key, PERFIT_ACCOUNT: account, PERFIT_LIST_ID: list } = process.env;
  if (!key || !account || !list) return res.status(503).json({ ok: false, error: 'config' });

  try {
    const r = await fetch(`https://api.myperfit.com/v2/${account}/lists/${list}/contacts`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(name ? { email, firstName: name } : { email }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: 'perfit' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ ok: false, error: 'perfit' });
  }
}
