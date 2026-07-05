import type { Agent } from "@/lib/types";
import AgentSelect from "@/components/agent/AgentSelect";

interface AgentAssignmentProps {
  agents: Agent[];
  assignedTo: number | null;
  assignedToName: string | null;
  onAssign: (agentId: string) => void;
}

export default function AgentAssignment({
  agents,
  assignedTo,
  assignedToName,
  onAssign,
}: AgentAssignmentProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-900 mb-3">
        Assigned Agent
      </h2>
      <AgentSelect
        agents={agents}
        value={assignedTo}
        onChange={onAssign}
        includeUnassigned
      />
      {assignedToName && (
        <p className="text-xs text-gray-500 mt-2">
          Currently assigned to <strong>{assignedToName}</strong>
        </p>
      )}
    </div>
  );
}
