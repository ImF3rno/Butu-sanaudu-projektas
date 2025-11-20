import React from 'react'
import DataTable from '../components/DataTable.jsx'
import JsonForm from '../components/JsonForm.jsx'
import { api } from '../lib/api.js'

function getId(obj) {
  if (!obj || typeof obj !== 'object') return undefined
  const direct = obj.id ?? obj.Id ?? obj.ID ?? obj._id
  if (direct != null) return direct
  const key = Object.keys(obj).find(k => /_id$/i.test(k))
  return key ? obj[key] : undefined
}

function getIdKey(rows) {
  const sample = rows?.[0]
  if (sample) {
    const key = Object.keys(sample).find(k => /_id$/i.test(k))
    if (key) return key
  }
  return 'id'
}

function getNextId(rows, idKey) {
  const max = Math.max(0, ...rows.map(r => Number(r?.[idKey]) || 0))
  return max + 1
}

export default function ResourcePage({ task, role }) {
  const [rows, setRows] = React.useState([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  const [createOpen, setCreateOpen] = React.useState(false)
  const [draft, setDraft] = React.useState({})
  const [editing, setEditing] = React.useState(null)

  const [roleOptions, setRoleOptions] = React.useState([])

  const load = React.useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.get(task.endpoint)
      const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : [])
      setRows(list)
    } catch (e) {
      setError(e?.error || e?.message || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [task.endpoint])

  React.useEffect(() => {
    load()
  }, [load])

  React.useEffect(() => {
    (async () => {
      try {
        if (rows?.[0] && 'role_id' in rows[0]) {
          const r = await api.get('/api/v1/roles')
          const items = Array.isArray(r) ? r : (Array.isArray(r?.data) ? r.data : [])
          setRoleOptions(items.map(it => ({
            value: String(it.role_id ?? it.id ?? it.Id ?? it.ID ?? it._id),
            label: it.name ? `${it.name} (${it.code ?? it.role_id})` : String(it.role_id ?? it.id),
          })))
        } else {
          setRoleOptions([])
        }
      } catch {
        setRoleOptions([])
      }
    })()
  }, [rows])

  function openCreate() {
    const idKey = getIdKey(rows)
    const next = getNextId(rows, idKey)
    const d = { [idKey]: String(next) }

    if (rows?.[0] && 'is_active' in rows[0]) d.is_active = 1
    if (roleOptions.length) d.role_id = roleOptions[0].value

    setDraft(d)
    setCreateOpen(true)
  }

  async function createItem() {
    try {
      const idKey = getIdKey(rows)
      const payload = { ...draft }

      if (payload[idKey] == null || payload[idKey] === '') {
        payload[idKey] = String(getNextId(rows, idKey))
      }

      const now = new Date().toISOString()
      if ('created_at' in (rows[0] || {})) payload.created_at = now
      if ('updated_at' in (rows[0] || {})) payload.updated_at = now

      if (payload.role_id != null && payload.role_id !== '') {
        payload.role_id = Number(payload.role_id)
      }

      try {
        await api.post(task.endpoint, payload)
      } catch (e1) {
        if (e1.status === 404 || e1.status === 405) {
          try {
            await api.put(`${task.endpoint}/${payload[idKey]}`, payload)
          } catch (e2) {
            if (e2.status === 404) {
              await api.post(`${task.endpoint}/create`, payload)
            } else {
              throw e2
            }
          }
        } else {
          throw e1
        }
      }

      setCreateOpen(false)
      setDraft({})
      await load()
    } catch (e) {
      const msg = e?.error || e?.message || 'Request failed'
      setError(`Create failed: ${msg}`)
    }
  }

  async function saveEdit() {
    if (!editing) return

    const idKey = getIdKey(rows)
    const id = editing[idKey] ?? editing.id ?? editing.Id ?? editing.ID ?? editing._id
    if (!id) {
      setError('Update failed: no id field')
      return
    }

    const payload = { ...editing }

    if ('updated_at' in (rows[0] || {})) {
      payload.updated_at = new Date().toISOString()
    }

    if (payload.role_id != null && payload.role_id !== '') {
      payload.role_id = Number(payload.role_id)
    }

    try {
      await api.put(`${task.endpoint}/${id}`, payload)
      setEditing(null)
      await load()
    } catch (e) {
      const msg = e?.error || e?.message || 'Request failed'
      setError(`Update failed: ${msg}`)
    }
  }

  async function remove(row) {
    const id = getId(row)
    if (!id) {
      alert('Cannot delete: no id field')
      return
    }
    if (!confirm('Are you sure you want to delete this record?')) return
    try {
      await api.del(`${task.endpoint}/${id}`)
      await load()
    } catch (e) {
      setError(e?.error || e?.message || 'Delete failed')
    }
  }

  const sample = rows?.[0]
  const idKey = getIdKey(rows)
  const hasRole = sample && 'role_id' in sample
  const hasActive = sample && 'is_active' in sample

  const commonHidden = ['created_at', 'updated_at', 'password_hash']
  const hiddenCreate = [...commonHidden, idKey]
  const hiddenEdit = [...commonHidden]

  const readOnlyEdit = [idKey]
  const selects = hasRole ? { role_id: roleOptions } : {}
  const booleanKeys = hasActive ? ['is_active'] : []

  const canEdit = role === 'ADMIN'

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-darkText">{task.title}</h2>
        <div className="flex gap-2">
          {canEdit && (
            <button
              className="px-3 py-2 rounded-xl bg-primary text-white hover:brightness-110"
              style={{ backgroundColor: 'rgb(0, 44, 62)' }}
              onClick={openCreate}
            >
              + Add
            </button>
          )}
          <button
            className="px-3 py-2 rounded-xl bg-white border border-gray-300 hover:bg-gray-50"
            onClick={load}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg border border-danger/40 bg-danger/10 text-danger">
          {error}
        </div>
      )}

      <DataTable
        rows={rows}
        onEdit={canEdit ? (r) => setEditing(r) : null}
        onDelete={canEdit ? (r) => remove(r) : null}
        dense
      />

      {createOpen && (
        <div className="fixed inset-0 bg-black/40 z-40">
          <div className="ml-auto h-full w-full sm:w-[520px] bg-white border-l border-gray-200 p-4 overflow-auto z-50 relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-darkText">Create</h3>
              <button
                className="px-2 py-1 rounded-lg bg-gray-100 border border-gray-300 hover:bg-gray-200"
                onClick={() => setCreateOpen(false)}
              >
                Close
              </button>
            </div>
            <JsonForm
              sample={sample}
              value={draft}
              onChange={setDraft}
              hiddenKeys={hiddenCreate}
              readOnlyKeys={[]}
              selects={selects}
              booleanKeys={booleanKeys}
            />
            <div className="mt-4 flex justify-end">
              <button
                className="px-3 py-2 rounded-xl bg-primary text-white hover:brightness-110"
                onClick={createItem}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-2xl p-4 z-50 relative">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-darkText">Edit</h3>
              <button
                className="px-2 py-1 rounded-lg bg-gray-100 border border-gray-300 hover:bg-gray-200"
                onClick={() => setEditing(null)}
              >
                Close
              </button>
            </div>
            <JsonForm
              sample={sample}
              value={editing}
              onChange={setEditing}
              hiddenKeys={hiddenEdit}
              readOnlyKeys={readOnlyEdit}
              selects={selects}
              booleanKeys={booleanKeys}
            />
            <div className="mt-4 flex justify-end">
              <button
                className="px-3 py-2 rounded-xl bg-primary text-white hover:brightness-110"
                onClick={saveEdit}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
