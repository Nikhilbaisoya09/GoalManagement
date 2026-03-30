function GoalItem({ goal, onMarkComplete, onDeleteGoal }) {
  return (
    <div className={`goal-item ${goal.completed ? 'completed' : ''}`}>
      <div>
        <span className="goal-text">{goal.text}</span>
        {goal.time && <small className="goal-time">{goal.time}</small>}
      </div>
      <div className="goal-actions">
        <button
          className={`btn btn-mark ${goal.completed ? 'completed' : ''}`}
          onClick={() => onMarkComplete(goal.id)}
        >
          {goal.completed ? '✓ Done' : 'Mark Done'}
        </button>
        <button
          className="btn btn-delete"
          onClick={() => onDeleteGoal(goal.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default GoalItem
