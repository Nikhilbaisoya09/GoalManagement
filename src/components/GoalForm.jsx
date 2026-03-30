import { useState } from 'react'

function GoalForm({ onAddGoal }) {
  const [goalInput, setGoalInput] = useState('')
  const [goalTime, setGoalTime] = useState('')

  const handleAddClick = () => {
    onAddGoal(goalInput, goalTime)
    setGoalInput('')
    setGoalTime('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddClick()
    }
  }

  return (
    <div className="goal-form">
      <input
        type="text"
        className="input-field"
        placeholder="Enter your goal..."
        value={goalInput}
        onChange={(e) => setGoalInput(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <input
        type="time"
        className="input-field"
        value={goalTime}
        onChange={(e) => setGoalTime(e.target.value)}
      />
      <button className="btn btn-add" onClick={handleAddClick}>
        Add
      </button>
    </div>
  )
}

export default GoalForm
