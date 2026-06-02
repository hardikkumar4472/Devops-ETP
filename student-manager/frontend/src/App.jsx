import { useState, useEffect } from "react";
import axios from "axios";

// --- INLINE SVG ICONS FOR ZERO DEPENDENCIES & SPEED ---
const IconSparkles = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: "24px", height: "24px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21L8.188 15.904L3 15L8.188 14.096L9 9L9.813 14.096L15 15L9.813 15.904Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.071 4.929L18.5 8L17.929 4.929L15 4.357L17.929 3.786L18.5 0.714L19.071 3.786L22 4.357L19.071 4.929Z" />
  </svg>
);

const IconUser = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
  </svg>
);

const IconEmail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
  </svg>
);

const IconBookOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
);

const IconPlus = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: "20px", height: "20px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const IconTrash = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" style={{ width: "16px", height: "16px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);

const IconSuccess = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: "20px", height: "20px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

const IconAlert = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: "20px", height: "20px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
  </svg>
);

const IconStudentCap = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" style={{ width: "26px", height: "26px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.9c2.79 0 5.437-.472 7.896-1.332.09-.789.17-1.62.22-2.484m-16.124-6.933a60.781 60.781 0 0 1 16.124 0M3.333 4.8 12 1.2l8.667 3.6L12 8.4zM12 8.4v12.5" />
  </svg>
);

const IconGraph = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" style={{ width: "26px", height: "26px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
  </svg>
);

const API_URL = "http://localhost:5000/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
  });

  // Calculate live statistics
  const totalStudents = students.length;
  
  const activeCourses = new Set(
    students.map((student) => student.course.trim().toUpperCase())
  ).size;

  const latestStudent =
    students.length > 0
      ? students[students.length - 1].name
      : "No students yet";

  // Display self-dismissing feedback messages
  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3500);
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (error) {
      console.error("Failed to load students:", error);
      showToast("Could not retrieve students from database", "delete");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.course.trim()) {
      showToast("Please fill in all details", "delete");
      return;
    }

    try {
      const res = await axios.post(API_URL, form);
      setStudents((prev) => [...prev, res.data]);
      showToast(`Welcome aboard, ${form.name}!`, "success");
      setForm({ name: "", email: "", course: "" });
    } catch (error) {
      console.error("Submission failed:", error);
      showToast("Error adding student record", "delete");
    }
  };

  const deleteStudent = async (id, name) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setStudents((prev) => prev.filter((student) => student._id !== id));
      showToast(`${name}'s profile was removed`, "delete");
    } catch (error) {
      console.error("Delete failed:", error);
      showToast("Could not delete student record", "delete");
    }
  };

  const getInitials = (name) => {
    return name
      ? name
          .split(" ")
          .map((n) => n[0])
          .slice(0, 2)
          .join("")
      : "S";
  };

  return (
    <div className="app-container">
      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast ${
              toast.type === "success" ? "toast-success" : "toast-delete"
            }`}
          >
            {toast.type === "success" ? <IconSuccess /> : <IconAlert />}
            <span className="toast-message">{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="app-header">
        <div className="brand-section">
          <div className="brand-logo-glow">
            <IconSparkles />
          </div>
          <div>
            <h1 className="app-title">Aura Hub</h1>
            <p className="app-subtitle">Premium Student Management Systems</p>
          </div>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <IconStudentCap />
          </div>
          <div className="stat-details">
            <span className="stat-value">{totalStudents}</span>
            <span className="stat-label">Total Enrolled</span>
          </div>
        </div>

        <div className="stat-card stat-card-cyan">
          <div className="stat-icon-wrapper">
            <IconBookOpen />
          </div>
          <div className="stat-details">
            <span className="stat-value">{activeCourses}</span>
            <span className="stat-label">Active Courses</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ color: "#a855f7" }}>
            <IconGraph />
          </div>
          <div className="stat-details">
            <span className="stat-value" style={{ fontSize: "1.1rem", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", maxWidth: "160px" }}>
              {latestStudent}
            </span>
            <span className="stat-label">Latest Scholar</span>
          </div>
        </div>
      </section>

      {/* Main Dashboard Layout */}
      <main className="dashboard-layout">
        {/* Left Side: Register Student Form */}
        <section className="section-card">
          <h2 className="section-title">
            <IconSparkles /> Add New Student
          </h2>
          <form onSubmit={submitHandler}>
            <div className="form-group">
              <label className="form-label" htmlFor="student-name">Full Name</label>
              <div className="form-input-container">
                <input
                  id="student-name"
                  className="form-input"
                  placeholder="e.g. Hardik Patel"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <div className="form-icon">
                  <IconUser />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="student-email">Email Address</label>
              <div className="form-input-container">
                <input
                  id="student-email"
                  type="email"
                  className="form-input"
                  placeholder="e.g. hardik@gmail.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <div className="form-icon">
                  <IconEmail />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="student-course">Selected Course</label>
              <div className="form-input-container">
                <input
                  id="student-course"
                  className="form-input"
                  placeholder="e.g. BTech CSE"
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  required
                />
                <div className="form-icon">
                  <IconBookOpen />
                </div>
              </div>
            </div>

            <button className="btn-primary" type="submit">
              <IconPlus /> Add Student
            </button>
          </form>
        </section>

        {/* Right Side: Active Students Roster */}
        <section className="section-card" style={{ paddingBottom: "2.5rem" }}>
          <h2 className="section-title section-title-cyan">
            <IconStudentCap /> Enrolled Roster
          </h2>

          {loading ? (
            <div className="students-grid">
              {[1, 2, 3].map((n) => (
                <div key={n} className="student-card loading-pulse" />
              ))}
            </div>
          ) : students.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon-glow">
                <IconStudentCap />
              </div>
              <h3 className="empty-title">Roster is empty</h3>
              <p className="empty-desc">
                Register new student profiles using the recruitment portal on the left panel.
              </p>
            </div>
          ) : (
            <div className="students-grid">
              {students.map((student) => (
                <div key={student._id} className="student-card">
                  <div className="student-info-top">
                    <div className="student-avatar">
                      {getInitials(student.name)}
                    </div>
                    <div className="student-details-main">
                      <h3 className="student-name">{student.name}</h3>
                      <div className="student-email" title={student.email}>
                        <IconEmail />
                        {student.email}
                      </div>
                    </div>
                  </div>

                  <div className="student-course-badge">
                    <IconBookOpen />
                    {student.course}
                  </div>

                  <div className="student-card-footer">
                    <span className="student-meta">
                      Since {new Date(student.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    <button
                      className="btn-delete"
                      title={`Remove ${student.name}`}
                      onClick={() => deleteStudent(student._id, student.name)}
                    >
                      <IconTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
