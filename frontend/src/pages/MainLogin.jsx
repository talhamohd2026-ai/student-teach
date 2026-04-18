import { Link } from "react-router-dom";

export default function MainLogin() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body p-4 text-center">
              <h1 className="h3 mb-3">Teacher-Student Management System</h1>
              <p className="text-muted">Choose your portal</p>
              <div className="d-grid gap-2">
                <Link className="btn btn-primary" to="/teacher/login">Teacher Login</Link>
                <Link className="btn btn-outline-primary" to="/teacher/register">Teacher Registration</Link>
                <hr />
                <Link className="btn btn-success" to="/student/login">Student Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
