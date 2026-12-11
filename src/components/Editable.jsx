import { useSite } from '../SiteContext'

/** Text bound to a content path. Click-to-edit when edit mode is on. */
export function T({ path, as: Tag = 'span', className = '', multi = false }) {
  const { get, set, editMode } = useSite()
  const v = get(path)
  if (!editMode) return <Tag className={className}>{v}</Tag>
  return (
    <Tag
      className={className + ' editable'}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onKeyDown={(e) => { if (!multi && e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur() } }}
      onBlur={(e) => { const t = e.currentTarget.innerText.replace(/\n+$/, ''); if (t !== v) set(path, t) }}
    >
      {v}
    </Tag>
  )
}

export function Add({ path, tpl, label = 'Add' }) {
  const { add, editMode } = useSite()
  if (!editMode) return null
  return <button type="button" className="ed-btn add" onClick={() => add(path, tpl)}>＋ {label}</button>
}

export function Del({ path, index }) {
  const { remove, editMode } = useSite()
  if (!editMode) return null
  return (
    <button type="button" className="ed-btn del" title="Remove"
      onClick={() => window.confirm('Remove this item?') && remove(path, index)}>×</button>
  )
}

/** Edit a URL (link target) via a prompt. */
export function LinkEdit({ path, label = 'Edit link' }) {
  const { get, set, editMode } = useSite()
  if (!editMode) return null
  return (
    <button type="button" className="ed-btn link"
      onClick={() => { const u = window.prompt('Link URL:', get(path) || ''); if (u !== null) set(path, u.trim()) }}>
      🔗 {label}
    </button>
  )
}

/** Profile photo: shows image, lets admin upload a new one (resized, stored in MySQL as data URL). */
export function Photo({ path, alt, className = '' }) {
  const { get, set, editMode } = useSite()
  const pick = (e) => {
    const f = e.target.files[0]
    if (!f) return
    const img = new Image()
    img.onload = () => {
      const s = Math.min(1, 600 / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      set(path, c.toDataURL('image/jpeg', 0.85))
      URL.revokeObjectURL(img.src)
    }
    img.src = URL.createObjectURL(f)
  }
  return (
    <div className={'photo ' + className}>
      <img src={get(path)} alt={alt} />
      {editMode && (
        <label className="ed-btn photo-btn">Change photo
          <input type="file" accept="image/*" hidden onChange={pick} />
        </label>
      )}
    </div>
  )
}
