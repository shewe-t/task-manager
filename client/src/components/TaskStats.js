import React from 'react';

const TaskStats = ({ stats }) => {
  const completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-value">{stats.total}</div>
        <div className="stat-label">Total Tasks</div>
      </div>

      <div className="stat-card completed">
        <div className="stat-value">{stats.completed}</div>
        <div className="stat-label">Completed</div>
      </div>

      <div className="stat-card in-progress">
        <div className="stat-value">{stats.inProgress}</div>
        <div className="stat-label">In Progress</div>
      </div>

      <div className="stat-card pending">
        <div className="stat-value">{stats.pending}</div>
        <div className="stat-label">Pending</div>
      </div>

      <div className="stat-card priority">
        <div className="stat-value">{stats.high}</div>
        <div className="stat-label">High Priority</div>
      </div>

      <div className="stat-card completion-rate">
        <div className="stat-value">{completionRate}%</div>
        <div className="stat-label">Completion Rate</div>
      </div>
    </div>
  );
};

export default TaskStats;
