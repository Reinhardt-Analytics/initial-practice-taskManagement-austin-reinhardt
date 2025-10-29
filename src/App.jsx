// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router';
import TaskList from './components/TaskList';
import TaskDetail from './components/TaskDetail';
import './styles.css';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/task/:id" element={<TaskDetail />} />

        <Route path="*" element={
          <main className="page page--error">
            <h1>404</h1>
            <p>That page doesn’t exist.</p>
            <a className="btn" href="/">Go Home</a>
          </main>
        } />
      </Routes>
    </>
  );
}
