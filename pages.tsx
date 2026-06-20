'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import PlanCard from '@/components/PlanCard';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function PlansPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlans() {
      const { data, error } = await supabase
        .from('study_plans')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (!error && data) setPlans(data);
      setLoading(false);
    }
    fetchPlans();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 font-medium hover:underline">
            &larr; Back to Generator
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 mt-2">Saved Revision Architectures</h1>
        </div>

        {loading ? (
          <p className="text-gray-500">Retrieving records...</p>
        ) : plans.length === 0 ? (
          <p className="text-gray-500">No schedules recorded yet.</p>
        ) : (
          plans.map((plan) => <PlanCard key={plan.id} plan={plan} />)
        )}
      </div>
    </main>
  );
}
