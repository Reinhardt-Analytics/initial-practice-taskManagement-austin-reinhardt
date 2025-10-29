// src/components/TaskDetail.jsx
import React from 'react';
import { Link, useParams } from 'react-router';
import { TASKS } from './TaskList';

export default function TaskDetail() {
  const { id } = useParams();

  const numericId = Number(id);
  const task = Number.isFinite(numericId)
    ? TASKS.find(t => t.id === numericId)
    : null;

  if (!task) {
    return (
      <section className="page page--detail page--error">
        <h1>Task not found</h1>
        <p>We couldn’t find a task for ID: <code>{String(id ?? '∅')}</code>.</p>
        <Link className="btn" to="/">Back to Task List</Link>
      </section>
    );
  }

  return (
    <section className="page page--detail">
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <div className="meta">
        <strong>Task ID:</strong> {task.id}
      </div>
      <Link className="btn" to="/">Back to Task List</Link>
    </section>
  );
}
