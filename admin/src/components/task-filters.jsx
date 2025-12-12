// src/components/task-filters.jsx
'use client';
export default function TaskFilters({ filters, setFilters, users = [], projects = [] }) {
  return (
    <div className="flex gap-3 items-center mb-4">
      <select className="p-2 border rounded" value={filters.status||''} onChange={e=>setFilters({...filters, status: e.target.value})}>
        <option value="">All Status</option>
        <option value="todo">Todo</option>
        <option value="inprogress">In Progress</option>
        <option value="testing">Testing</option>
        <option value="done">Done</option>
      </select>

      <select className="p-2 border rounded" value={filters.assignedTo||''} onChange={e=>setFilters({...filters, assignedTo: e.target.value})}>
        <option value="">All Users</option>
        {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
      </select>

      <select className="p-2 border rounded" value={filters.pId||''} onChange={e=>setFilters({...filters, pId: e.target.value})}>
        <option value="">All Projects</option>
        {projects.map(p => <option key={p._id} value={p._id}>{p.title}</option>)}
      </select>

      <button onClick={()=>setFilters({})} className="px-3 py-2 bg-gray-100 rounded">Reset</button>
    </div>
  );
}
