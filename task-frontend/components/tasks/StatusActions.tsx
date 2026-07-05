interface StatusActionsProps {
  currentStatus: string;
  onChangeStatus: (newStatus: string) => void;
}

export default function StatusActions({
  currentStatus,
  onChangeStatus,
}: StatusActionsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-900 mb-3">
        Change Status
      </h2>
      <select
        value={currentStatus}
        onChange={(e) => onChangeStatus(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
      >
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>
    </div>
  );
}
