// src/components/modal.jsx
'use client';
export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-gray-500">Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}
