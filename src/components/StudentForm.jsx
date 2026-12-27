import { useState } from 'react'

/* Courses offered by the college (used for the dropdown) */
const COURSE_OPTIONS = [
  'Computer Engineering',
  'Information Technology',
  'Computer Science',
  'Mechanical Engineering',
  'Electronics & Communication',
  'Civil Engineering',
  'Artificial Intelligence & Data Science',
]

const INITIAL_FORM = { name: '', age: '', course: '' }

/* -------------------------------------------------------
   StudentForm — controlled form (every input uses useState)
------------------------------------------------------- */
function StudentForm({ onAddStudent, onCancel }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})

  // Called on every keystroke (onChange)
  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))

    // Clear the error message as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: '' }))
    }
  }

  // Validate every field before submitting
  const validate = () => {
    const newErrors = {}
    const name = form.name.trim()
    const age = form.age.trim()

    if (!name) {
      newErrors.name = 'Student name is required'
    } else if (name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    } else if (!/^[A-Za-z\s.'-]+$/.test(name)) {
      newErrors.name = 'Name can only contain letters and spaces'
    }

    if (!age) {
      newErrors.age = 'Age is required'
    } else if (Number.isNaN(Number(age))) {
      newErrors.age = 'Age must be a valid number'
    } else if (Number(age) < 15 || Number(age) > 100) {
      newErrors.age = 'Age must be between 15 and 100'
    }

    if (!form.course) {
      newErrors.course = 'Please select a course'
    }

    return newErrors
  }

  // Called when the form is submitted (onClick of the Add button)
  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validate()
    setErrors(validationErrors)

    // Stop here if anything is invalid
    if (Object.keys(validationErrors).length > 0) return

    onAddStudent({
      name: form.name.trim(),
      age: Number(form.age),
      course: form.course,
    })

    // Reset the form after a successful add
    setForm(INITIAL_FORM)
    setErrors({})
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setErrors({})
  }

  return (
    <div>
      {/* Page heading */}
      <div className="page-header">
        <div>
          <h2>Register New Student</h2>
          <p>All fields are required. The inputs are controlled using useState.</p>
        </div>
      </div>

      <div className="section-card form-card">
        <div className="section-head">
          <div>
            <h3>Student Details</h3>
            <p>The new record receives a unique ID automatically (STU-1005, STU-1006, ...).</p>
          </div>
        </div>

        <form className="form-body" onSubmit={handleSubmit} noValidate>
          {/* Student Name */}
          <div className="form-group">
            <label htmlFor="name">
              Student Name <span className="req">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={`form-control ${errors.name ? 'invalid' : ''}`}
              placeholder="e.g. Kartik Gawade"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-row">
            {/* Age */}
            <div className="form-group">
              <label htmlFor="age">
                Age <span className="req">*</span>
              </label>
              <input
                id="age"
                name="age"
                type="number"
                min="15"
                max="100"
                className={`form-control ${errors.age ? 'invalid' : ''}`}
                placeholder="e.g. 21"
                value={form.age}
                onChange={handleChange}
              />
              {errors.age && <span className="error-text">{errors.age}</span>}
            </div>

            {/* Course */}
            <div className="form-group">
              <label htmlFor="course">
                Course <span className="req">*</span>
              </label>
              <select
                id="course"
                name="course"
                className={`form-control ${errors.course ? 'invalid' : ''}`}
                value={form.course}
                onChange={handleChange}
              >
                <option value="">-- Select a course --</option>
                {COURSE_OPTIONS.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
              {errors.course && <span className="error-text">{errors.course}</span>}
            </div>
          </div>

          <p className="hint">
            Age must be between 15 and 100. Example name format: “First Last”.
          </p>

          {/* Buttons */}
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              + Add Student
            </button>
            <button type="button" className="btn btn-outline" onClick={handleReset}>
              Reset
            </button>
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StudentForm
