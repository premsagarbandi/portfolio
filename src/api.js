const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
export const hasApi = !!API

async function req(path, opts = {}) {
  const r = await fetch(API + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
  })
  if (!r.ok) {
    const e = new Error(r.status === 401 ? 'Unauthorized' : 'HTTP ' + r.status)
    e.status = r.status
    throw e
  }
  return r.json()
}

export const fetchContent = () => (hasApi ? req('/api/content') : Promise.resolve(null))
export const login = async (password) =>
  (await req('/api/auth/login', { method: 'POST', body: JSON.stringify({ password }) })).token
export const saveContent = (content, token) =>
  req('/api/admin/content', {
    method: 'PUT',
    headers: { Authorization: 'Bearer ' + token },
    body: JSON.stringify(content),
  })
