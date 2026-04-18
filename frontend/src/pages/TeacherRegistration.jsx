import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import AlertBox from "../components/AlertBox";

export default function TeacherRegistration() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    subject: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (form.password !== form.confirmPassword) {
      setError("Password and confirm password must match");
      return;
    }
    try {
      await authApi.teacherRegister(form);
      setSuccess("Registration successful. Redirecting to teacher login...");
      setTimeout(() => navigate("/teacher/login"), 1200);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">Teacher Registration</h2>
              <AlertBox type="danger" message={error} />
              <AlertBox type="success" message={success} />
              <form onSubmit={onSubmit} className="row g-3">
                <div className="col-12">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" name="fullName" value={form.fullName} onChange={onChange} required />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={onChange} required />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label">Subject</label>
                  <input className="form-control" name="subject" value={form.subject} onChange={onChange} required />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={form.password} onChange={onChange} required />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label">Confirm Password</label>
                  <input type="password" className="form-control" name="confirmPassword" value={form.confirmPassword} onChange={onChange} required />
                </div>
                <div className="col-12 d-grid d-md-flex gap-2">
                  <button className="btn btn-primary" type="submit">Register</button>
                  <Link className="btn btn-outline-secondary" to="/teacher/login">Go to Login</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
