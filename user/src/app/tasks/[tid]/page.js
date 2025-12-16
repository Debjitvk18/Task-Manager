'use client';

import useProtected from '../../../lib/protected-route';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getTask, addComment, uploadFile } from '../../../services/task.service';

export default function TaskDetailsPage() {
  useProtected();
  const { tid } = useParams();

  const [task, setTask] = useState(null);
  const [comment, setComment] = useState('');

  async function load() {
    const res = await getTask(tid);
    setTask(res);
  }

  useEffect(() => { load(); }, []);

  async function submitComment() {
    await addComment(tid, comment);
    setComment('');
    load();
  }

  async function upload(e) {
    const file = e.target.files[0];
    await uploadFile(tid, file);
    load();
    console.log('File uploaded');
  }

  if (!task) return 'Loading...';

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">{task.title}</h1>

      <div className="bg-white-800 p-4 rounded shadow-lg space-y-4 max-w-2xl border">
        <p>{task.description}</p>

        <div>
          <h2 className="font-semibold">Comments</h2>
          <div className="space-y-2">
            {task.comments?.map((c, i) => (
              <div key={i} className="bg-gray-500 p-2 rounded">
                {c.text}
              </div>
            ))}
          </div>
           <div className="space-y-2">
            <p className='text-shadow-black font-bold'>Attachments:</p>
            {task.attachments?.map((c, i) => (
              <div key={i} className="bg-gray-500 p-2 rounded">
                {c.filename} 
              </div>
            ))}
          </div>
          <input value={comment} onChange={e => setComment(e.target.value)}
                 placeholder="Write a comment..."
                 className="p-2 border rounded w-full mt-2" />

          <button onClick={submitComment}
                  className="mt-2 bg-indigo-600 text-white px-3 py-1 rounded">
            Add Comment
          </button>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Attachments</h2>
          <div className='bg-emerald-600 h-10 w-60 p-2 rounded-4xl'>
             <input type="file" onChange={upload} />
          </div>
          
        </div>
      </div>
    </div>
  );
}
