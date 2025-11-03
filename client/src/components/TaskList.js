import React from 'react';
import { format } from 'date-fns';

const TaskList = ({ tasks, onDelete, onEdit, onToggleComplete }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found. Create your first task to get started!</p>
      </div>
    );
  }

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return '';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'in-progress':
        return 'status-in-progress';
      case 'pending':
        return 'status-pending';
      default:
        return '';
    }
  };

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className={`task-card ${task.completed ? 'completed' : ''}`}>
          <div className="task-header">
            <div className="task-title-section">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleComplete(task)}
                className="task-checkbox"
              />
              <h3>{task.title}</h3>
            </div>
            <div className="task-badges">
              <span className={`badge ${getPriorityClass(task.priority)}`}>
                {task.priority}
              </span>
              <span className={`badge ${getStatusClass(task.status)}`}>
                {task.status}
              </span>
            </div>
          </div>

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          {task.tags && task.tags.length > 0 && (
            <div className="task-tags">
              {task.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="task-footer">
            <div className="task-meta">
              {task.dueDate && (
                <span className="due-date">
                  Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                </span>
              )}
              <span className="created-date">
                Created: {format(new Date(task.createdAt), 'MMM dd, yyyy')}
              </span>
            </div>

            <div className="task-actions">
              <button
                onClick={() => onEdit(task)}
                className="btn-icon"
                title="Edit task"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(task._id)}
                className="btn-icon btn-danger"
                title="Delete task"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
