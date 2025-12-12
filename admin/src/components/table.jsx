// src/components/table.jsx
'use client';
export default function Table({ columns = [], rows = [] }) {
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(c => <th key={c.key} className="text-left p-3 text-sm text-gray-600">{c.title}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t even:bg-gray-50">
              {columns.map(c => <td key={c.key} className="p-3 text-sm">{c.render ? c.render(r) : r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
