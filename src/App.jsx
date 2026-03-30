import { useState } from 'react'
import GoalForm from './components/GoalForm'
import GoalList from './components/GoalList'
import './App.css'

function App() {
  const [goals, setGoals] = useState([])

  Add a new goal
  const handleAddGoal = (goalText, goalTime) => {
    if (goalText.trim()) {
      const newGoal = {
        id: Date.now(),
        text: goalText,
        time: goalTime,
        completed: false,
      }
      setGoals([...goals, newGoal])
    }
  }

  // Mark goal as completed
  const handleMarkComplete = (id) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    )
  }

  // Delete a goal
  const handleDeleteGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id))
  }

  const activeGoals = goals.filter((goal) => !goal.completed)
  const completedGoals = goals.filter((goal) => goal.completed)

  return (
    <div className="container">
      <h1>📝 Goal Manager</h1>
      <GoalForm onAddGoal={handleAddGoal} />

      <GoalList
        title="Active Goals"
        goals={activeGoals}
        onMarkComplete={handleMarkComplete}
        onDeleteGoal={handleDeleteGoal}
      />

      <GoalList
        title="Completed Goals"
        goals={completedGoals}
        onMarkComplete={handleMarkComplete}
        onDeleteGoal={handleDeleteGoal}
      />
    </div>
  )
}

export default App
