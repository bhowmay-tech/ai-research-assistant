export const SOURCES = [
  { id: 'S1', title: 'Attention & Retrieval Scaling (2025)', url: 'https://example.org/rag-scaling', text: 'Retrieval-augmented generation reduces hallucination by grounding answers in ranked source chunks. Hybrid BM25 and dense vector retrieval consistently outperforms single-method lookup.' },
  { id: 'S2', title: 'Production AI Systems Survey (2026)', url: 'https://example.org/prod-ai', text: 'Grounding LLM outputs with citations improves user trust and speeds manual verification. Hybrid retrieval and prompt guardrails remain standard in enterprise deployments.' },
  { id: 'S3', title: 'Edge & Local Inference Benchmarks (2026)', url: 'https://example.org/edge-ai', text: 'Quantized small language models enable low-latency offline assistants with lower energy draw and strict data privacy for local devices.' },
  { id: 'S4', title: 'Federated Privacy Handbook (2026)', url: 'https://example.org/federated', text: 'Federated averaging allows decentralized nodes to train shared models without uploading raw private user records to a central server.' },
];
const tok = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length > 2);
export function synthesizeResearch(query, sources = SOURCES) {
  if (!query?.trim()) throw new Error('Research query is required');
  const qTerms = tok(query);
  const docs = sources.map((s) => ({ ...s, tokens: tok(s.title + ' ' + s.text) }));
  const avgDl = docs.reduce((a, d) => a + d.tokens.length, 0) / Math.max(1, docs.length);
  const df = new Map();
  for (const d of docs) for (const t of new Set(d.tokens)) df.set(t, (df.get(t) || 0) + 1);
  const k1 = 1.5, b = 0.75;
  const ranked = docs.map((d) => {
    const tf = new Map(); for (const t of d.tokens) tf.set(t, (tf.get(t) || 0) + 1);
    let score = 0;
    for (const q of qTerms) {
      const f = tf.get(q) || 0; if (!f) continue;
      const idf = Math.log(1 + (docs.length - (df.get(q) || 0) + 0.5) / ((df.get(q) || 0) + 0.5));
      score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + b * (d.tokens.length / avgDl))));
    }
    return { id: d.id, title: d.title, url: d.url, snippet: d.text, bm25: Number(score.toFixed(3)) };
  }).sort((a, b) => b.bm25 - a.bm25);
  const relevant = ranked.filter((r) => r.bm25 > 0);
  const consensus = relevant.length >= 2 ? 'Corroborated across multiple sources' : relevant.length === 1 ? 'Single-source evidence — add more sources' : 'No strong matches in indexed corpus';
  return { query, consensus, relevantCount: relevant.length, brief: relevant.length ? relevant.slice(0, 3).map((r) => `[${r.id}] ${r.snippet}`).join(' ') : 'Expand the query or index additional source documents.', sources: ranked };
}