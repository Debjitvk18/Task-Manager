'use client';
export default function StatsCards({ meta = {} }) {
  const cards = [
    { title: 'Total', value: meta.total || 0 },
    { title: 'Todo', value: meta.todo || 0 },
    { title: 'In Progress', value: meta.inprogress || 0 },
    { title: 'Testing', value: meta.testing || 0 },
    { title: 'Done', value: meta.done || 0 },
  ];
  return (
    <div className="grid grid-cols-5 gap-4">
      {cards.map(c => (
        <div key={c.title} className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-500">{c.title}</div>
          <div className="text-2xl font-bold">{c.value}</div>
        </div>
      ))}
    </div>
  );
}
