// API helpers. In dev, paths are relative and Vite proxies /api to the backend.
// For a deployed build, set VITE_API_BASE to the backend origin.
const BASE = import.meta.env.VITE_API_BASE || ''

async function readError(res) {
  const data = await res.json().catch(() => ({}))
  return data.detail || res.statusText || 'Request failed'
}

async function postJson(path, body) {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(await readError(res))
  return res.json()
}

export async function uploadPdf(file) {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(BASE + '/api/upload', { method: 'POST', body: form })
  if (!res.ok) throw new Error(await readError(res))
  return res.json()
}

export const getSlides = (sessionId) => postJson('/api/slides', { session_id: sessionId })
export const getQuiz = (sessionId) => postJson('/api/quiz', { session_id: sessionId })
export const getAnalysis = (sessionId, answers) =>
  postJson('/api/analysis', { session_id: sessionId, answers })
