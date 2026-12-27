import { useState } from 'react'

/* -------------------------------------------------------
   StudentList — table with search + course filter + delete
------------------------------------------------------- */
function StudentList({ students, onDelete, onAddClick }) {
  // Local state for the search box and the course dropdown
  const [searchTerm, setSearchTerm] = useState('')
  const [courseFilter, setCourseFilter] = useState('All Courses')

  // Unique course list built from the current students (filter() + Set)
  const courseOptions = ['All Courses', ...new Set(students.map((student) => student.course))]

  // Show only students whose name matches the search AND course matches the filter
  const filteredStudents = students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
    const matchesCourse = courseFilter === 'All Courses' || student.course === courseFilter
    return matchesName && matchesCourse
  })

  const handleDelete = (student) => {
    const confirmed = window.confirm(`Are you sure you want to delete ${student.name}?`)
    if (confirmed) {
      onDelete(student.id)
    }
  }

  const clearFilters = () => {
    setSearchTerm('')
    setCourseFilter('All Courses')
  }

  const hasFilters = searchTerm !== '' || courseFilter !== 'All Courses'

  return (
    <div>
      {/* Page heading */}
      <div className="page-header">
        <div>
          <h2>All Students</h2>
          <p>Search by name, filter by course, or remove a student record.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddClick}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Student
        </button>
      </div>

      <div className="section-card">
        {/* Toolbar: search + filter */}
        <div className="section-head">
          <div>
            <h3>Student Records</h3>
            <p>
              Showing {filteredStudents.length} of {students.length}{' '}
              {students.length === 1 ? 'student' : 'students'}
            </p>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search students by name"
              />
            </div>

            <select
              className="filter-select"
              value={courseFilter}
              onChange={(event) => setCourseFilter(event.target.value)}
              aria-label="Filter students by course"
            >
              {courseOptions.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table or empty state */}
        {students.length === 0 ? (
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
            <p>There are no student records yet. Add your first student to get started.</p>
            <button type="button" className="btn btn-primary" onClick={onAddClick}>
              + Add Student
            </button>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h4>No students found</h4>
            <p>No student matches your search or course filter. Try something else.</p>
            <button type="button" className="btn btn-outline" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Age</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <span className="id-chip">{student.id}</span>
                    </td>
                    <td>
                      <div className="student-cell">
                        <span className="avatar">
                          {student.name
                            .split(' ')
                            .map((word) => word.charAt(0))
                            .slice(0, 2)
                            .join('')
                            .toUpperCase()}
                        </span>
                        <span className="student-name">{student.name}</span>
                      </div>
                    </td>
                    <td className="age-cell">{student.age}</td>
                    <td>
                      <span className="course-badge">{student.course}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDelete(student)}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6" />
                          <path d="M14 11v6" />
                          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Helpful note when filters are active */}
        {students.length > 0 && filteredStudents.length > 0 && hasFilters && (
          <div className="table-footer">
            <span>Filters active</span>
            <button type="button" className="link-btn" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentList
