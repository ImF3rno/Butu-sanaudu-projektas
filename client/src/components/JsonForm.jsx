import React, { useMemo, useState } from 'react'

export default function JsonForm({
  sample,
  value,
  onChange,
  hiddenKeys = [],
  readOnlyKeys = [],
  selects = {},
  booleanKeys = [],
}) {
  const [mode, setMode] = useState('form')

  const keys = useMemo(() => {
    const k = new Set(Object.keys(sample || {}).concat(Object.keys(value || {})))
    ;['id','Id','ID','_id'].forEach(x => k.delete(x))
    hiddenKeys.forEach(h => k.delete(h))
    return Array.from(k)
  }, [sample, value, hiddenKeys])

  function update(key, v){ onChange({ ...(value || {}), [key]: v }) }

  const inputCls =
    "w-full px-3 py-2 rounded-lg bg-white text-darkText " +
    "border border-gray-300 placeholder-gray-400 " +
    "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"

  return (
    <div className="space-y-3">
      <div className="flex gap-2 text-sm">
        <button type="button"
          className={`px-2 py-1 rounded-lg border ${mode==='form'
            ? 'bg-primary text-white border-primary'
            : 'bg-white text-darkText border-gray-300 hover:bg-gray-50'}`}
          onClick={() => setMode('form')}
        >Form</button>
        <button type="button"
          className={`px-2 py-1 rounded-lg border ${mode==='json'
            ? 'bg-primary text-white border-primary'
            : 'bg-white text-darkText border-gray-300 hover:bg-gray-50'}`}
          onClick={() => setMode('json')}
        >JSON</button>
      </div>

      {mode==='form' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {keys.length === 0 && <div className="text-gray-500 text-sm">No fields detected.</div>}
          {keys.map(k => {
            const ro = readOnlyKeys.includes(k)
            const opts = selects[k]
            const isBool = booleanKeys.includes(k)

            return (
              <label key={k} className="block">
                <div className="text-xs text-gray-600 mb-1">{k}</div>

                {Array.isArray(opts) ? (
                  <select
                    className={inputCls}
                    value={value?.[k] ?? (opts[0]?.value ?? '')}
                    onChange={e => update(k, e.target.value)}
                  >
                    {opts.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : isBool ? (
                  <div className="inline-flex rounded-lg border border-gray-300 overflow-hidden">
                    <button type="button"
                      className={`px-3 py-2 ${Number(value?.[k] ?? 0) === 1 ? 'bg-primary text-white' : 'bg-white text-darkText hover:bg-gray-50'}`}
                      onClick={() => update(k, 1)}
                    >Taip</button>
                    <button type="button"
                      className={`px-3 py-2 border-l border-gray-300 ${Number(value?.[k] ?? 0) === 0 ? 'bg-primary text-white' : 'bg-white text-darkText hover:bg-gray-50'}`}
                      onClick={() => update(k, 0)}
                    >Ne</button>
                  </div>
                ) : (
                  <input
                    className={inputCls + (ro ? ' bg-gray-100 cursor-not-allowed' : '')}
                    value={value?.[k] ?? ''}
                    placeholder={k}
                    onChange={e => update(k, e.target.value)}
                    readOnly={ro}
                  />
                )}
              </label>
            )
          })}
        </div>
      ) : (
        <textarea
          className={"w-full h-52 p-3 rounded-lg bg-white text-darkText border border-gray-300 " +
                     "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary font-mono text-sm"}
          value={JSON.stringify(value || {}, null, 2)}
          onChange={e => { try { onChange(JSON.parse(e.target.value)) } catch {} }}
        />
      )}
    </div>
  )
}
