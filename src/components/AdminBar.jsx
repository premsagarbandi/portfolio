import { useState } from 'react'
import { useSite } from '../SiteContext'
import { hasApi } from '../api'

export function AdminLink() {
  const { token } = useSite()
  const [open, setOpen] = useState(false)
  if (token) return null
  return (
    <>
      <button className="admin-link" onClick={() => setOpen(true)}>Admin</button>
      {open && <LoginModal onClose={() => setOpen(false)} />}
    </>
  )
}

function LoginModal({ onClose }) {
  const { login } = useSite()
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErr('')
    try { await login(pw); onClose() }
    catch (x) { setErr(x.status === 401 ? 'Wrong password.' : 'Cannot reach the server (it may be waking up — retry in 30s).') }
    setBusy(false)
  }
  return (
    <div className="modal-bg" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h3>Admin login</h3>
        {!hasApi && <p className="err">VITE_API_URL is not set — backend not connected.</p>}
        <input type="password" autoFocus placeholder="Admin password" value={pw} onChange={(e) => setPw(e.target.value)} />
        {err && <p className="err">{err}</p>}
        <div className="row">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={busy || !pw}>{busy ? 'Checking…' : 'Login'}</button>
        </div>
      </form>
    </div>
  )
}

export function AdminBar() {
  const { token, editMode, setEditMode, dirty, save, status, logout, resetToDefaults } = useSite()
  if (!token) return null
  return (
    <div className="adminbar">
      <span className="dot" /> Admin
      <label className="switch">
        <input type="checkbox" checked={editMode} onChange={(e) => setEditMode(e.target.checked)} />
        <span>Edit mode</span>
      </label>
      <button className="btn primary sm" onClick={save} disabled={!dirty}>Save</button>
      {(dirty || status) && <small>{status || 'Unsaved changes'}</small>}
      <button className="btn ghost sm" title="Load the built-in content (then press Save to keep it)"
        onClick={() => window.confirm('Replace all content with the built-in defaults?') && resetToDefaults()}>Reset</button>
      <button className="btn ghost sm" onClick={logout}>Logout</button>
    </div>
  )
}
