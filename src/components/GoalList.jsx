import GoalItem from './GoalItem'

function GoalList({ title, goals, onMarkComplete, onDeleteGoal }) {
  return (
    <div className="goal-group">
      <h2>{title}</h2>
      {goals.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎯</div>
          <p>
            {title === 'Active Goals'
              ? 'No active goals yet. Add one to get started!'
              : 'No completed goals yet. Mark a goal as done!'}
          </p>
        </div>
      ) : (
        <div className="goal-list">
          {goals.map((goal) => (
            <GoalItem
              key={goal.id}
              goal={goal}
              onMarkComplete={onMarkComplete}
              onDeleteGoal={onDeleteGoal}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default GoalList
