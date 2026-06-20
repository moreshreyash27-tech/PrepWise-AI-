'use client';
import { useState } from 'react';
import Link from 'next/link';
import StudyForm from '@/components/StudyForm';

export default function Home() {
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">PrepWise AI ⚡</h1>
          <Link href="/plans" className="text-blue-600 font-medium hover:underline">
            View Saved Plans &rarr;
          </Link>
        </div>
        
        <div className="grid gap-8">
          <StudyForm onPlanGenerated={setGeneratedPlan} />
          
          {generatedPlan && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-3">Your Strategic Schedule:</h2>
              <pre className="bg-white p-4 rounded border border-gray-200 overflow-auto">{JSON.stringify(generatedPlan, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
