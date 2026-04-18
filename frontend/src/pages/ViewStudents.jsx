import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import AlertBox from "../components/AlertBox";
import { studentsApi } from "../api/studentsApi";

export default function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [nameFilter, setNameFilter] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadStudents = async (name = nameFilter, className = classFilter) => {
    try {
      const data = await studentsApi.list(name, className);
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadStudents("", "");
  }, []);

  useEffect(() => {
    loadStudents(nameFilter, classFilter);
  }, [nameFilter, classFilter]);

  const classes = useMemo(() => [...new Set(students.map((s) => s.className))], [students]);

  const onDelete = async (id) => {
    const ok = window.confirm("Delete this student? This will remove the student login account too.");
    if (!ok) return;
    try {
      await studentsApi.remove(id);
      setSuccess("Student deleted successfully");
      loadStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container pb-4">
        <h2 className="h4 mb-3">View All Students</h2>
        <AlertBox type="danger" message={error} />
        <AlertBox type="success" message={success} />

        <div className="card mb-3">
          <div className="card-body row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label">Search by Name</label>
              <input className="form-control" value={nameFilter} onChange={(e) => setNameFilter(e.target.value)} placeholder="Type student name" />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Filter by Class</label>
              <select className="form-select" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
                <option value="">All Classes</option>
                {classes.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Class</th>
                <th>Roll No</th>
                <th>Email</th>
                <th>Date of Birth</th>
                <th>Parent Contact</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.fullName}</td>
                  <td>{s.className}</td>
                  <td>{s.rollNumber}</td>
                  <td>{s.email}</td>
                  <td>{s.dateOfBirth}</td>
                  <td>{s.parentContact}</td>
                  <td className="d-flex flex-wrap gap-2">
                    <Link className="btn btn-sm btn-warning" to={`/teacher/students/edit/${s.id}`}>Edit</Link>
                    <button className="btn btn-sm btn-danger" onClick={() => onDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">No students found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
