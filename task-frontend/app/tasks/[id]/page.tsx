"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import type { Agent, Task, Comment } from "@/lib/types";
import CommentSection from "@/components/comments/CommentSection";
import TaskInfoCard from "@/components/tasks/TaskInfoCard";
import StatusActions from "@/components/tasks/StatusActions";
import AgentAssignment from "@/components/tasks/AgentAssignment";

export default function TaskDetail() {
  const params = useParams();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  const taskId = params.id as string;

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const [taskRes, agentsRes] = await Promise.all([
          fetch(`/api/tasks/${taskId}`),
          fetch("/api/agents"),
        ]);

        if (!taskRes.ok) {
          router.push("/");
          return;
        }

        const [taskData, agentsData, commentsData] = await Promise.all([
          taskRes.json(),
          agentsRes.json(),
          fetch(`/api/comments?taskId=${taskId}`).then((r) => r.json()),
        ]);

        if (!cancelled) {
          setTask(taskData);
          setAgents(agentsData);
          setComments(commentsData);
        }
      } catch {
        if (!cancelled) console.error("Failed to load task data");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [taskId, router]);

  const handleStatusChange = async (newStatus: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) {
        const errData = await res.json();
        setStatusMessage(errData.error || "Failed to update status");
        return;
      }
      const updated = await res.json();
      setTask(updated);
      setStatusMessage(`Status changed to "${newStatus}"`);
      setTimeout(() => setStatusMessage(""), 3000);
      refreshComments();
    } catch {
      setStatusMessage("Network error. Please try again.");
    }
  };

  const refreshComments = async () => {
    try {
      const res = await fetch(`/api/comments?taskId=${taskId}`);
      const data = await res.json();
      setComments(data);
    } catch {
      console.error("Failed to refresh comments");
    }
  };

  const handleAssign = async (agentId: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}/assign`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentId: agentId ? Number(agentId) : null }),
      });
      if (!res.ok) {
        const errData = await res.json();
        setStatusMessage(errData.error || "Failed to assign agent");
        return;
      }
      const updated = await res.json();
      setTask(updated);
      setStatusMessage(agentId ? "Agent assigned" : "Assignment removed");
      setTimeout(() => setStatusMessage(""), 3000);
      refreshComments();
    } catch {
      setStatusMessage("Network error. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center text-gray-500">
        Loading task...
      </div>
    );
  }

  if (!task) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center text-gray-500">
        Task not found.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <button
        onClick={() => router.push("/")}
        className="hover:cursor-pointer text-sm text-gray-500 hover:text-gray-700 mb-4 inline-flex items-center"
      >
        Back
      </button>

      {/* Status message */}
      {statusMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
          {statusMessage}
        </div>
      )}

      {/* Task Info */}
      <TaskInfoCard task={task} />

      {/* Actions: Status & Assignment */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <StatusActions
          currentStatus={task.status}
          onChangeStatus={handleStatusChange}
        />
        <AgentAssignment
          agents={agents}
          assignedTo={task.assignedTo}
          assignedToName={task.assignedToName}
          onAssign={handleAssign}
        />
      </div>

      {/* Comments / Activity Log */}
      <CommentSection
        comments={comments}
        taskId={taskId}
        onCommentAdded={refreshComments}
      />
    </div>
  );
}
