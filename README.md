
# Student Management Dashboard

A responsive student management dashboard built with React and Vite. Assignment 2, Frontend Development.

## Features

- Dashboard showing total students, total courses and average age
- Student cards with ID, name, age and course
- Add students through a form with validation
- Automatic unique student IDs (STU-1001, STU-1002, ...)
- Search students by name
- Filter students by course
- Delete students with a confirmation prompt
- Success and delete notifications
- Responsive design with a mobile sidebar

## Technologies Used

- React 18
- JavaScript (JSX)
- CSS3
- Vite

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── StudentCard.jsx
│   ├── StudentForm.jsx
│   └── StudentList.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Getting Started

You need Node.js 18 or later.

```bash
git clone https://github.com/Kartik172005/student-management-dashboard.git
cd student-management-dashboard
npm install
npm run dev
```

Then open the local address shown in the terminal (usually http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Note

Student records are stored in React state, so changes are lost when the page is refreshed.

## Author

Kartik
