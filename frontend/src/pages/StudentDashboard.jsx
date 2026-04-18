import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import AlertBox from "../components/AlertBox";
import { studentsApi } from "../api/studentsApi";
import { clearAuth } from "../auth/tokenStorage";

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const logout = () => {
    clearAuth();
    navigate("/");
  };

  useEffect(() => {
    (async () => {
      try {
        const data = await studentsApi.me();
        setStudent(data);
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container pb-4">
        <h2 className="h4 mb-3">Student Dashboard</h2>
        <AlertBox type="danger" message={error} />
        <div className="mb-3">
          <button className="btn btn-warning w-100" onClick={logout}>Logout</button>
        </div>
        {student && (
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12 col-md-6"><strong>Name:</strong> {student.fullName}</div>
                <div className="col-12 col-md-6"><strong>Class:</strong> {student.className}</div>
                <div className="col-12 col-md-6"><strong>Roll Number:</strong> {student.rollNumber}</div>
                <div className="col-12 col-md-6"><strong>Email:</strong> {student.email}</div>
                <div className="col-12 col-md-6"><strong>Date of Birth:</strong> {student.dateOfBirth}</div>
                <div className="col-12 col-md-6"><strong>Parent Contact:</strong> {student.parentContact}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
