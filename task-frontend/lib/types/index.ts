export interface Agent {
  id: number;
  name: string;
  title: string;
  email: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: string;
  category: string;
  requesterName: string;
  status: string;
  assignedTo: number | null;
  assignedToName: string | null;
  assignedToTitle: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  taskId: number;
  authorName: string;
  comment: string;
  createdAt: string;
}

export type StatusFilter = "Open" | "In Progress" | "Resolved" | "";
