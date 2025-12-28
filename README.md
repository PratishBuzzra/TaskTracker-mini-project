# React Task Tracker – Mini Project

A clean and functional Task Tracker Application built to reinforce core React concepts such as state management, Context API, custom hooks, debounced search, CRUD operations, and component-based architecture.
The app uses a mock REST API to persist tasks and demonstrates real-world frontend patterns.

---

## Features

- Add, edit, and delete tasks
- Persistent task storage using Mock API (JSON Server)
- Filter tasks by status:
    -All
    -Pending
    -Done
- Search tasks by title with debounced input
-Sort tasks by due date (ascending / descending)
-Global state management using Context API
-Fully responsive UI
-Styled entirely with TailwindCSS

---


## 💻 Getting Started

To run this project locally, follow these steps:

```bash
# Clone the repository
git clone https://github.com/PratishBuzzra/TaskTracker-mini-project.git

# Navigate to the project folder
cd react-task-tracker

# Install dependencies
npm install

#Install JSON Server globally
npm install -g json-server

#Start the mock API
json-server --watch db.json --port 5000

# Start the development server
npm run dev

```

---
