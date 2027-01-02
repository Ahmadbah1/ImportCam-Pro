/**
 * api/recognize.js — proxy sécurisé pour la reconnaissance de véhicules.
 * La clé Gemini ne quitte jamais le serveur : elle vient de l'env var GEMINI_KEY
 * (Vercel project env var, jamais dans le dépôt, jamais dans le client).
 * GET/POST non-POST → 405. Payload max ~4 Mo (limite serverless Vercel ~4.5 Mo).
 */
const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];

const PROMPT = `Tu es un expert automobile. À partir de cette photo d'un véhicule, identifie-le. Réponds UNIQUEMENT par un objet JSON valide, sans texte avant ni après, avec ces champs exacts : {"marque":"...","modele":"...","annee":nombre|null,"categorie":"tourisme|utilitaire","energie":"thermique|electrique|gnc","cylindree":nombre|null,"etat":"neuf|occasion","type":"berline|suv|utilitaire|van|minibus|sportive|autre","confiance":"faible|moyenne|haute"}. N'invente rien : si tu n'es pas sûr d'une donnée, mets null. Pour l'année, donne l'année de première immatriculation la plus probable, ou null si indéterminable. La catégorie "utilitaire" concerne camionnettes, vans, minibus et camions de transport ; les autres sont "tourisme".`;

function extractJson(text) {
    if (!text) return null;
    let t = String(text).trim();
    const fences = t.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fences) t = fences[1].trim();
    const start = t.indexOf('{'), end = t.lastIndexOf('}');
    if (start === -1 || end === -1) return null;
    try { return JSON.parse(t.slice(start, end + 1)); } catch (e) { return null; }
}

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }
    const key = process.env.GEMINI_KEY || '';
    if (!key) {
        res.status(500).json({ error: 'GEMINI_KEY not configured on the server' });
        return;
    }
    try {
        const body = req.body || {};
        const dataUrl = body.dataUrl;
        if (!dataUrl || typeof dataUrl !== 'string') {
            res.status(400).json({ error: 'Missing dataUrl' });
            return;
        }
        // Limite de taille : ~4,5 Mo (limite serverless Vercel)
        if (dataUrl.length > 5_600_000) {
            res.status(413).json({ error: 'Image too large (max ~4 MB)' });
            return;
        }
        const match = dataUrl.match(/^data:(image\/[^;]+);base64,(.+)$/);
        if (!match) {
            res.status(400).json({ error: 'Unsupported photo format' });
            return;
        }
        const mime = match[1], b64 = match[2];
        const payload = JSON.stringify({
            contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: mime, data: b64 } }] }],
            generationConfig: { response_mime_type: 'application/json', temperature: 0.2 }
        });

        let lastErr = null;
        for (const model of MODELS) {
            try {
                const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
                    body: payload
                });
                if (!r.ok) {
                    const t = await r.text().catch(() => '');
                    lastErr = new Error('HTTP ' + r.status + (t ? ' — ' + t.slice(0, 200) : ''));
                    if (r.status === 404) continue;
                    throw lastErr;
                }
                const data = await r.json();
                const parts = data?.candidates?.[0]?.content?.parts;
                const text = Array.isArray(parts) ? parts.map(p => p.text || '').join('') : (parts?.[0]?.text || '');
                res.status(200).json({ text: text || '' });
                return;
            } catch (e) {
                lastErr = e;
            }
        }
        res.status(502).json({ error: 'IA indisponible', detail: String(lastErr && lastErr.message ? lastErr.message : lastErr) });
    } catch (e) {
        res.status(500).json({ error: String(e && e.message ? e.message : e) });
    }
};
