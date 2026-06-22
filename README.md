# CLI-to-do-nodejs
# 📝 CLI To-Do App

A simple command-line To-Do application built with **Node.js** that allows users to add and view tasks directly from the terminal. Tasks are stored in a local JSON file, ensuring they persist even after the application is closed.

##  Features

*  Add new tasks
*  View all tasks
*  Persistent storage using a JSON file
*  Interactive command-line interface
*  Exit the application gracefully
*  Lightweight and beginner-friendly

##  Tech Stack

* Node.js
* JavaScript (ES Modules)
* `readline` Module
* `fs` Module

##  Project Structure

```bash
.
├── index.js
├── todos.json
├── package.json
├── README.md
└── .gitignore
```

##  Getting Started

### Clone the Repository

```bash
git clone https://github.com/your-username/cli-todo-app.git
cd cli-todo-app
```

### Install Dependencies

No external dependencies are required.

```bash
npm install
```

### Run the Application

```bash
node index.js
```

##  Usage

Upon running the application, you'll be presented with an interactive menu:

```text
1: Add a Task
2: View Tasks
3: Exit

Choose an option:
```

###  Add a Task

```text
Choose an option: 1
Enter the Task: Learn Node.js

Task added: Learn Node.js
```

#  View Tasks

```text
Choose an option: 2

Your todo list
1. Learn Node.js
2. Build a CLI To-Do App
```

# Exit

```text
Choose an option: 3

Good Bye
```

## 💾 Data Persistence

Tasks are automatically saved in a `todos.json` file.

Example:

```json
[
  "Learn Node.js",
  "Build a CLI To-Do App",
  "Push project to GitHub"
]
```
This ensures your tasks remain available even after restarting the application.

#  What I Learned

* Handling user input with `readline`
* Reading and writing files using `fs`
* Working with JSON data
* Building interactive terminal applications
* Managing application state in Node.js

#  Future Improvements

*  Delete tasks
*  Edit tasks
*  Mark tasks as completed
*  Colored terminal output with `chalk`
*  Enhanced CLI experience using `inquirer` or `commander`
---

⭐ If you found this project helpful, consider giving it a star!

