import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { clearAuth } from "../auth/tokenStorage";

export default function TeacherDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    clearAuth();
    navigate("/");
  };

  return (
    <>
      <Navbar />
      <div className="container pb-4">
        <div className="row g-3">
          <div className="col-12">
            <h2 className="h4">Teacher Dashboard</h2>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Link className="btn btn-primary w-100 p-3" to="/teacher/students/add">Add New Student</Link>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Link className="btn btn-success w-100 p-3" to="/teacher/students">View All Students</Link>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Link className="btn btn-info w-100 p-3 text-white" to="/teacher/profile">My Profile</Link>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <button className="btn btn-warning w-100 p-3" onClick={logout}>Logout</button>
          </div>
        </div>
      </div>
    </>
  );
}
