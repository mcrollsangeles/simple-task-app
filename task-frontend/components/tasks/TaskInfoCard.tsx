import type { Task } from "@/lib/types";
import StatusBadge from "@/components/badges/StatusBadge";
import PriorityBadge from "@/components/badges/PriorityBadge";
import { formatDate } from "@/lib/func";

interface TaskInfoCardProps {
  task: Task;
}

export default function TaskInfoCard({ task }: TaskInfoCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm text-gray-400 font-mono">#{task.id}</span>
            <StatusBadge status={task.status} />
          </div>
          <h1 className="text-xl font-bold text-gray-900">{task.title}</h1>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Priority
          </p>
          <div className="mt-1">
            <PriorityBadge priority={task.priority} />
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Category
          </p>
          <p className="text-sm font-medium text-gray-900 mt-1">
            {task.category}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Requester
          </p>
          <p className="text-sm font-medium text-gray-900 mt-1">
            {task.requesterName}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Created
          </p>
          <p className="text-sm text-gray-900 mt-1">
            {formatDate(task.createdAt)}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
          Description
        </p>
        <p className="text-sm text-gray-700 whitespace-pre-wrap">
          {task.description}
        </p>
      </div>
    </div>
  );
}
