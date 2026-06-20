interface PlanCardProps {
  plan: {
    id?: string;
    subject: string;
    topics: string;
    exam_date: string;
    schedule: { day: string; task: string }[];
  };
}

export default function PlanCard({ plan }: PlanCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-4 text-black border border-gray-200">
      <div className="flex justify-between items-center border-b pb-2 mb-4">
        <h2 className="text-xl font-bold text-blue-600">{plan.subject}</h2>
        <span className="text-sm bg-gray-100 px-3 py-1 rounded-full font-medium">
          Exam: {new Date(plan.exam_date || (plan as any).examDate).toLocaleDateString()}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-4"><strong>Topics:</strong> {plan.topics}</p>
      <div className="space-y-2">
        {plan.schedule?.map((item, idx) => (
          <div key={idx} className="flex bg-gray-50 p-3 rounded items-start gap-4">
            <span className="font-bold text-blue-500 whitespace-nowrap">{item.day}:</span>
            <span className="text-gray-700">{item.task}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
