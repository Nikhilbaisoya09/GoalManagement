# Goal Manager

A React-based goal management application built with Vite. Track your goals, mark them as complete, and delete them when needed.

## Features

- ✅ Add new goals with an input field and "Add" button
- ✅ Display goals in a dynamic list
- ✅ Mark goals as done/completed
- ✅ Delete goals from the list
- ✅ Component drilling architecture for well-structured code
- ✅ Responsive design with modern UI

## Project Structure

```
src/
├── components/
│   ├── GoalForm.jsx      # Component for inputting and adding goals
│   ├── GoalItem.jsx      # Individual goal item with action buttons
│   └── GoalList.jsx      # List container for all goals
├── App.jsx               # Main application component with state management
├── main.jsx              # React entry point
├── index.css             # Global styles
└── App.css               # App-specific styles
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## Component Hierarchy & Props Drilling

The application uses component drilling (props drilling) for structured data flow:

```
App (state management)
├── GoalForm
│   └── onAddGoal callback
├── GoalList
│   └── goals, onMarkComplete, onDeleteGoal
    └── GoalItem (mapped)
        ├── goal object
        ├── onMarkComplete callback
        └── onDeleteGoal callback
```

Each component is responsible for a specific feature:
- **App**: Manages goal state and callbacks
- **GoalForm**: Handles goal input and submission
- **GoalList**: Displays all goals or empty state
- **GoalItem**: Renders individual goal with action buttons

## Usage

1. Type a goal in the input field
2. Click "Add" or press Enter to add the goal
3. Click "Mark Done" to toggle the completion status
4. Click "Delete" to remove a goal from the list

## Styling

The application features:
- Modern gradient background
- Responsive design for mobile and desktop
- Smooth animations and transitions
- Clear visual feedback for interactions
- Color-coded buttons for different actions

## License

MIT
