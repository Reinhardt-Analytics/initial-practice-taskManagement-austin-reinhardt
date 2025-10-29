// src/components/TaskList.jsx
import React from 'react';
import { Link } from 'react-router';
import './TaskList.css';

const TASKS = [
  { id: 1, title: 'Wireframes', description: 'Create low-fidelity wireframes for the new feature.' },
  { id: 2, title: 'API Spec', description: 'Draft the OpenAPI spec for task endpoints.' },
  { id: 3, title: 'Unit Tests', description: 'Add unit tests for the Task service layer.' },
  { id: 4, title: 'UX Copy Review', description: 'Review microcopy for empty states and errors.' }
];

export default function TaskList() {
  return (
    <section className="page page--list">
      <h1>Tasks</h1>
      <ul className="task-list">
        {TASKS.map(task => (
          <li key={task.id} className="task-item">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <Link className="btn" to={`/task/${task.id}`}>
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { TASKS };
