"use client";

import { useState, FormEvent } from "react";
import type { Comment } from "@/lib/types";
import { formatDate } from "@/lib/func";

interface CommentSectionProps {
  comments: Comment[];
  taskId: string;
  onCommentAdded: () => void;
}

export default function CommentSection({
  comments,
  taskId,
  onCommentAdded,
}: CommentSectionProps) {
  const [authorName, setAuthorName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) {
      setError("Both name and comment are required.");
      return;
    }
    setError("");
    try {
      const res = await fetch(`/api/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskId,
          authorName: authorName.trim(),
          comment: commentText.trim(),
        }),
      });
      if (!res.ok) {
        const errData = await res.json();
        setError(errData.error || "Failed to add comment");
        return;
      }
      setCommentText("");
      onCommentAdded();
    } catch {
      setError("Network error. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-sm font-semibold text-gray-900 mb-4">
        Activity & Comments
      </h2>

      {/* Comment list */}
      {comments.length === 0 ? (
        <p className="text-sm text-gray-400 italic mb-4">No comments yet.</p>
      ) : (
        <div className="space-y-3 mb-6">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="shrink-0 w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-xs font-bold text-teal-600">
                {c.authorName.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-900">
                    {c.authorName}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatDate(c.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-700">{c.comment}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add comment form */}
      <form onSubmit={handleSubmit} className="border-t border-gray-100 pt-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Add a Comment
        </h3>
        {error && (
          <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-600">
            {error}
          </div>
        )}
        <div className="mb-3">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <div className="mb-3">
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            rows={2}
            placeholder="Write a comment..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Post Comment
          </button>
        </div>
      </form>
    </div>
  );
}
