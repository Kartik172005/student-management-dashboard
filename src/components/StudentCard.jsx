/* -------------------------------------------------------
   StudentCard — a single reusable card for one student.
   Receives the student object through props.
------------------------------------------------------- */
function StudentCard({ student }) {
  // Build initials for the avatar (e.g. "Kartik Gawade" -> "KG")
  const initials = student.name
    .split(' ')
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <article className="student-card">
      <div className="student-card-top">
        <div className="card-avatar">{initials}</div>
        <div>
          <h4>{student.name}</h4>
          <span className="card-id">{student.id}</span>
        </div>
      </div>

      <div className="card-meta">
        <div className="meta-row">
          <span>Age</span>
          <span>{student.age} years</span>
        </div>
        <div className="meta-row">
          <span>Course</span>
          <span>{student.course}</span>
        </div>
      </div>
    </article>
  )
}

export default StudentCard
