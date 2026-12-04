// Backend liviano para Vercel + Upstash Redis (gratis). Sin dependencias.
const U = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const T = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const R = async (c) =>
  (await (await fetch(U, { method: 'POST', headers: { Authorization: 'Bearer ' + T }, body: JSON.stringify(c) })).json()).result;

const DEF = {
  days: [2, 4, 6], // 0=Dom ... 6=Sáb
  hour: 20, // hora límite (24h) del día anterior
  products: [
    { id: 'p1', icon: '🍞', name: 'Pan de masa madre', desc: 'Corteza crujiente, fermentación lenta de 24 h.', price: 14000, active: true },
    { id: 'p2', icon: '🥐', name: 'Croissant de mantequilla', desc: 'Hojaldrado y dorado, con mantequilla real.', price: 6500, active: true },
    { id: 'p3', icon: '🧀', name: 'Pan de bono (x6)', desc: 'Bolsa de 6 unidades, con queso costeño.', price: 9000, active: true },
    { id: 'p4', icon: '🍫', name: 'Brownie de chocolate', desc: 'Húmedo, con cacao colombiano y nueces.', price: 5500, active: true },
  ],
};

const getCfg = async () => {
  const s = await R(['GET', 'cfg']);
  return s ? JSON.parse(s) : DEF;
};

module.exports = async (req, res) => {
  try {
    if (!U || !T) return res.status(500).json({ error: 'Faltan las variables KV_REST_API_URL y KV_REST_API_TOKEN en Vercel.' });
    const cfg = await getCfg();
    if (req.method !== 'POST') return res.status(200).json(cfg);
    const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    if (b.a === 'order') {
      const name = String(b.name || '').trim().slice(0, 80);
      const phone = String(b.phone || '').trim().slice(0, 30);
      const addr = String(b.addr || '').trim().slice(0, 200);
      const mode = b.mode === 'domicilio' ? 'domicilio' : 'recoge';
      const date = String(b.date || '');
      if (!name || !phone) return res.status(400).json({ error: 'Falta nombre o teléfono.' });
      if (mode === 'domicilio' && !addr) return res.status(400).json({ error: 'Falta la dirección.' });
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ error: 'Elige un día.' });
      const wd = new Date(date + 'T12:00:00Z').getUTCDay();
      const limite = Date.parse(date + 'T00:00:00Z') - 864e5 + cfg.hour * 36e5;
      if (!cfg.days.includes(wd) || Date.now() - 5 * 36e5 >= limite)
        return res.status(400).json({ error: 'Ese día ya no recibe pedidos.' });
      const items = [];
      for (const it of b.items || []) {
        const p = cfg.products.find((x) => x.id === it.id && x.active);
        const q = Math.min(99, parseInt(it.q) || 0);
        if (p && q > 0) items.push({ n: p.name, q, p: p.price });
      }
      if (!items.length) return res.status(400).json({ error: 'Tu pedido está vacío.' });
      const total = items.reduce((s, i) => s + i.q * i.p, 0);
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      const o = { id, name, phone, mode, addr, date, items, total, done: false, t: Date.now() };
      await R(['HSET', 'orders', id, JSON.stringify(o)]);

      const topic = process.env.NTFY_TOPIC;
      if (topic) {
        const msg =
          items.map((i) => `${i.q} x ${i.n}`).join('\n') +
          `\nTotal: $${total.toLocaleString('es-CO')}\nPara: ${date}\n` +
          (mode === 'domicilio' ? `Domicilio: ${addr}` : 'Recoge en punto') +
          `\n${name} - ${phone}`;
        await fetch(process.env.NTFY_SERVER || 'https://ntfy.sh', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, title: 'Nuevo pedido: ' + name, message: msg, tags: ['bread'], priority: 4 }),
        }).catch(() => {});
      }
      return res.status(200).json({ ok: 1, order: o });
    }

    // Desde aquí: solo el panadero
    if (!process.env.BAKER_PASSWORD || b.pw !== process.env.BAKER_PASSWORD)
      return res.status(401).json({ error: 'Contraseña incorrecta.' });

    if (b.a === 'list') {
      const h = (await R(['HGETALL', 'orders'])) || [];
      const orders = [];
      for (let i = 1; i < h.length; i += 2) orders.push(JSON.parse(h[i]));
      return res.status(200).json({ orders });
    }
    if (b.a === 'save') {
      await R(['SET', 'cfg', JSON.stringify(b.cfg)]);
      return res.status(200).json({ ok: 1 });
    }
    if (b.a === 'done') {
      const o = JSON.parse(await R(['HGET', 'orders', b.id]));
      o.done = !o.done;
      await R(['HSET', 'orders', b.id, JSON.stringify(o)]);
      return res.status(200).json({ ok: 1 });
    }
    if (b.a === 'del') {
      await R(['HDEL', 'orders', String(b.id)]);
      return res.status(200).json({ ok: 1 });
    }
    res.status(400).json({ error: 'Acción no válida.' });
  } catch (e) {
    res.status(500).json({ error: 'Error del servidor. Revisa la configuración en Vercel.' });
  }
};
