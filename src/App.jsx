import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import Dashboard from './components/Dashboard.jsx'
import StudentList from './components/StudentList.jsx'
import StudentForm from './components/StudentForm.jsx'
import './App.css'

/* -------------------------------------------------------
   Initial sample student records (Assignment requirement)
------------------------------------------------------- */
const INITIAL_STUDENTS = [
  { id: 'STU-1001', name: 'Kartik Gawade', age: 21, course: 'Computer Engineering' },
  { id: 'STU-1002', name: 'Sahil Raut', age: 22, course: 'Information Technology' },
  { id: 'STU-1003', name: 'Deep Malvankar', age: 21, course: 'Computer Science' },
  { id: 'STU-1004', name: 'Rahul Patil', age: 20, course: 'Mechanical Engineering' },
]

/* Title + subtitle shown in the navbar for each sidebar view */
const PAGE_INFO = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview of your student records' },
  students: { title: 'All Students', subtitle: 'Search, filter and manage every student record' },
  add: { title: 'Add Student', subtitle: 'Fill in the details to register a new student' },
}

function App() {
  // Main state: the student array lives here and is passed down via props
  const [students, setStudents] = useState(INITIAL_STUDENTS)
  const [activeView, setActiveView] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [toast, setToast] = useState(null)

  // Auto-hide toast messages after 2.6 seconds
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  // Generate a unique ID: STU-1001, STU-1002, ...
  const generateStudentId = () => {
    const usedNumbers = students.map((student) => Number(student.id.replace('STU-', '')))
    const nextNumber = usedNumbers.length > 0 ? Math.max(...usedNumbers) + 1 : 1001
    return `STU-${nextNumber}`
  }

  // Add a new student (called by StudentForm)
  const addStudent = (newStudent) => {
    const studentWithId = { id: generateStudentId(), ...newStudent }
    setStudents((prevStudents) => [...prevStudents, studentWithId])
    setToast({ type: 'success', message: `${studentWithId.name} added (${studentWithId.id})` })
    setActiveView('students')
    setIsSidebarOpen(false)
  }

  // Delete a student by ID (filter keeps every student except the deleted one)
  const deleteStudent = (id) => {
    setStudents((prevStudents) => prevStudents.filter((student) => student.id !== id))
    setToast({ type: 'info', message: 'Student deleted successfully' })
  }

  // Switch between views from the sidebar / buttons
  const navigateTo = (view) => {
    setActiveView(view)
    setIsSidebarOpen(false)
  }

  const pageInfo = PAGE_INFO[activeView]

  return (
    <div className="app">
      <Sidebar activeView={activeView} onNavigate={navigateTo} isOpen={isSidebarOpen} />

      <div className="app-main">
        <Navbar
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          studentCount={students.length}
          onMenuToggle={() => setIsSidebarOpen((isOpen) => !isOpen)}
        />

        <main className="app-content">
          {activeView === 'dashboard' && (
            <Dashboard students={students} onAddClick={() => navigateTo('add')} />
          )}

          {activeView === 'students' && (
            <StudentList
              students={students}
              onDelete={deleteStudent}
              onAddClick={() => navigateTo('add')}
            />
          )}

          {activeView === 'add' && (
            <StudentForm onAddStudent={addStudent} onCancel={() => navigateTo('students')} />
          )}
        </main>
      </div>

      {/* Overlay behind the sidebar on mobile screens */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Small confirmation toast at the bottom-right corner */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span className="toast-icon">
            {toast.type === 'success' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="8" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12" y2="17" />
              </svg>
            )}
          </span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  )
}

export default App
