import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import defaults from './defaultContent'
import { fetchContent, login as apiLogin, saveContent } from './api'

const Ctx = createContext(null)
export const useSite = () => useContext(Ctx)

const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o)
function setPath(o, p, v) {
  const root = structuredClone(o)
  const keys = p.split('.')
  let cur = root
  keys.slice(0, -1).forEach((k) => (cur = cur[k]))
  cur[keys[keys.length - 1]] = v
  return root
}

export function SiteProvider({ children }) {
  const [content, setContent] = useState(defaults)
  const [token, setToken] = useState(() => sessionStorage.getItem('ps_token'))
  const [editMode, setEditMode] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetchContent()
      .then((r) => r && Object.keys(r).length && setContent({ ...defaults, ...r }))
      .catch(() => {}) // backend asleep/offline -> keep bundled defaults
  }, [])

  useEffect(() => {
    const warn = (e) => dirty && (e.preventDefault(), (e.returnValue = ''))
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const update = (fn) => { setContent(fn); setDirty(true) }
  const get = useCallback((p) => getPath(content, p), [content])
  const set = (p, v) => update((c) => setPath(c, p, v))
  const add = (p, tpl) => update((c) => { const n = structuredClone(c); getPath(n, p).push(structuredClone(tpl)); return n })
  const remove = (p, i) => update((c) => { const n = structuredClone(c); getPath(n, p).splice(i, 1); return n })

  const login = async (pw) => {
    const t = await apiLogin(pw)
    sessionStorage.setItem('ps_token', t)
    setToken(t)
    setEditMode(true)
  }
  const logout = () => {
    sessionStorage.removeItem('ps_token')
    setToken(null)
    setEditMode(false)
  }
  const save = async () => {
    setStatus('Saving…')
    try {
      await saveContent(content, token)
      setDirty(false)
      setStatus('Saved ✓')
    } catch (e) {
      if (e.status === 401) { logout(); setStatus('Session expired — log in again') }
      else setStatus('Save failed: ' + e.message)
    }
    setTimeout(() => setStatus(''), 3500)
  }
  const resetToDefaults = () => update(() => structuredClone(defaults))

  return (
    <Ctx.Provider value={{ content, get, set, add, remove, editMode, setEditMode, token, login, logout, save, dirty, status, resetToDefaults }}>
      {children}
    </Ctx.Provider>
  )
}
