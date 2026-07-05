import type { Agent } from "@/lib/types";

interface AgentSelectProps {
  agents: Agent[];
  value: number | string | null | undefined;
  onChange: (value: string) => void;
  includeUnassigned?: boolean;
  label?: string;
}

export default function AgentSelect({
  agents,
  value,
  onChange,
  includeUnassigned = true,
  label,
}: AgentSelectProps) {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
      >
        {includeUnassigned && <option value="">Unassigned</option>}
        {agents.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name} — {a.title}
          </option>
        ))}
      </select>
    </div>
  );
}
