import React from 'react'

export default function DataTable({ rows, onEdit, onDelete, dense=false }) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return <div className="text-gray-500 text-sm">No data.</div>
  }
  const cols = Array.from(new Set(rows.flatMap(r => Object.keys(r))))

  return (
    <div className="overflow-auto rounded-xl border border-gray-300 bg-white">
      <table className={'min-w-full ' + (dense ? 'text-sm' : 'text-base')}>
        <thead className="bg-header text-white">
          <tr>
            {cols.map(c => (
              <th key={c} className="text-left px-3 py-2 font-semibold">{c}</th>
            ))}
            {(onEdit || onDelete) && <th className="px-3 py-2">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>
              {cols.map(c => (
                <td key={c} className="px-3 py-2 text-darkText align-top">
                  {typeof r[c] === 'object' ? JSON.stringify(r[c]) : String(r[c])}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-3 py-2 space-x-2 whitespace-nowrap">
                  {onEdit && (
                    <button
                      className="px-3 py-1.5 rounded-lg bg-primary text-white hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/40" style={{ backgroundColor: "rgb(0, 44, 62)"}}
                      onClick={() => onEdit(r)}
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      className="px-3 py-1.5 rounded-lg bg-danger text-white hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-danger/40"
                      onClick={() => onDelete(r)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
