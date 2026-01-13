# 🗂️ Kanban Board

A clean and interactive **Kanban Board** built using **HTML, CSS, and Vanilla JavaScript**, featuring drag-and-drop task management with persistent storage using `localStorage`.

This project demonstrates core front-end concepts such as DOM manipulation, event handling, state persistence, and user-friendly UI design.

---

## ✨ Features

- ➕ Add new tasks using a modal interface  
- 🟦 Default task placement in **To Do** column  
- 🔀 Drag and drop tasks between columns  
- 🗑️ Delete tasks instantly  
- 💾 Persistent data using **localStorage**  
- 🔄 Tasks remain after page refresh  
- 🎯 Simple, clean, and responsive UI  

---

## 🧠 How It Works

- Tasks are stored as JavaScript objects containing:
  - Unique ID
  - Title
  - Description
  - Status (`todo`, `progress`, `done`)
- All tasks are saved in `localStorage`
- Drag-and-drop updates the task status automatically
- Board state is restored on page reload

---

## 🛠️ Tech Stack

- **HTML5** – Structure  
- **CSS3** – Styling and layout  
- **JavaScript (ES6)** – Logic and interactions  
- **localStorage API** – Data persistence  

---

## 📁 Project Structure

kanban-board/
│
├── index.html # Markup
├── style.css # Styling
├── script.js # Logic & localStorage
└── README.md # Documentation

yaml
Copy code

---

## 🚀 Getting Started

### Run Locally

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/kanban-board.git
Open index.html in your browser
(No server required)

🌐 Live Demo
👉 Deployed on Vercel
