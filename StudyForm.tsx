'use client';
import { useState } from 'react';

interface StudyFormProps {
  onPlanGenerated: (plan: any) => void;
}

export default function StudyForm({ onPlanGenerated }: StudyFormProps) {
  const [formData, setFormData] = useState({ subject: '', topics: '', examDate: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        onPlanGenerated(data.plan);
      } else {
        alert('Generation failed: ' + data.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4 text-black">
      <div>
        <label className="block font-medium mb-1">Subject</label>
        <input
          type="text"
          required
          className="w-full border p-2 rounded"
          placeholder="e.g., Computer Science"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Topics to Cover</label>
        <textarea
          required
          className="w-full border p-2 rounded"
          placeholder="e.g., Arrays, Linked Lists, Binary Trees"
          value={formData.topics}
          onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Exam Date</label>
        <input
          type="date"
          required
          className="w-full border p-2 rounded"
          value={formData.examDate}
          onChange={(e) => setFormData({ ...formData, examDate: e.target.value })}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Creating Schedule...' : 'Generate Study Plan'}
      </button>
    </form>
  );
}
