import StudentCard from './StudentCard.jsx'

/* Icons used by the three statistics cards */
const statIcons = {
  students: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  courses: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  age: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M12 4v3" />
      <path d="M8 6v1" />
      <path d="M16 6v1" />
    </svg>
  ),
}

/* Dashboard shows: statistics cards + a grid of StudentCard components */
function Dashboard({ students, onAddClick }) {
  // ----- Calculated statistics (update automatically with useState) -----
  const totalStudents = students.length
  const totalCourses = new Set(students.map((student) => student.course)).size
  const averageAge =
    totalStudents > 0
      ? (students.reduce((sum, student) => sum + student.age, 0) / totalStudents).toFixed(1)
      : '0'

  const stats = [
    { label: 'Total Students', value: totalStudents, className: 'blue', icon: statIcons.students },
    { label: 'Total Courses', value: totalCourses, className: 'purple', icon: statIcons.courses },
    { label: 'Average Age', value: averageAge, className: 'indigo', icon: statIcons.age },
  ]

  return (
    <div>
      {/* Page heading */}
      <div className="page-header">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back, Admin — here is a quick look at your student records.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddClick}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Student
        </button>
      </div>

      {/* Statistics cards */}
      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.className}`}>{stat.icon}</div>
            <div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Student directory grid */}
      <div className="section-card">
        <div className="section-head">
          <div>
            <h3>Student Directory</h3>
            <p>
              {totalStudents} {totalStudents === 1 ? 'student' : 'students'} enrolled across{' '}
              {totalCourses} {totalCourses === 1 ? 'course' : 'courses'}
            </p>
          </div>
          <button type="button" className="btn btn-outline" onClick={onAddClick}>
            + New Student
          </button>
        </div>

        {totalStudents === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h4>No students available</h4>
            <p>Get started by adding your first student to the dashboard.</p>
            <button type="button" className="btn btn-primary" onClick={onAddClick}>
              + Add Student
            </button>
          </div>
        ) : (
          <div className="student-grid">
            {students.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
