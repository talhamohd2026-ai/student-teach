import { Link, useNavigate } from "react-router-dom";
import { clearAuth, getRole } from "../auth/tokenStorage";

export default function Navbar() {
  const navigate = useNavigate();
  const role = getRole();

  const logout = () => {
    clearAuth();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to={role === "TEACHER" ? "/teacher/dashboard" : "/student/dashboard"}>
          TSMS
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navContent">
          <div className="ms-auto d-flex gap-2 mt-2 mt-lg-0">
            {role === "TEACHER" && (
              <>
                <Link className="btn btn-light btn-sm" to="/teacher/dashboard">Dashboard</Link>
                <Link className="btn btn-light btn-sm" to="/teacher/students/add">Add New Student</Link>
                <Link className="btn btn-light btn-sm" to="/teacher/students">View All Students</Link>
                <Link className="btn btn-light btn-sm" to="/teacher/profile">My Profile</Link>
              </>
            )}
            {role === "STUDENT" && (
              <Link className="btn btn-light btn-sm" to="/student/dashboard">Student Dashboard</Link>
            )}
            <button className="btn btn-warning btn-sm" onClick={logout}>Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
