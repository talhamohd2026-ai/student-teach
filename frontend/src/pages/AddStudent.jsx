import { useState } from "react";
import Navbar from "../components/Navbar";
import AlertBox from "../components/AlertBox";
import { studentsApi } from "../api/studentsApi";

export default function AddStudent() {
  const [form, setForm] = useState({
    fullName: "",
    className: "",
    rollNumber: "",
    dateOfBirth: "",
    parentContact: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const data = await studentsApi.create(form);
      const s = data.student;
      setSuccess(`Student created. Login details: Email: ${s.email} | Password: ${s.loginPassword}`);
      setForm({
        fullName: "",
        className: "",
        rollNumber: "",
        dateOfBirth: "",
        parentContact: "",
        email: "",
        password: ""
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container pb-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h2 className="h4 mb-3">Add New Student</h2>
                <AlertBox type="danger" message={error} />
                <AlertBox type="success" message={success} />
                <form onSubmit={onSubmit} className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">Student Full Name</label>
                    <input className="form-control" name="fullName" value={form.fullName} onChange={onChange} required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Class</label>
                    <input className="form-control" name="className" value={form.className} onChange={onChange} placeholder="10th A" required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Roll Number</label>
                    <input className="form-control" name="rollNumber" value={form.rollNumber} onChange={onChange} required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Date of Birth</label>
                    <input type="date" className="form-control" name="dateOfBirth" value={form.dateOfBirth} onChange={onChange} required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Parent Contact</label>
                    <input className="form-control" name="parentContact" value={form.parentContact} onChange={onChange} required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Student Email</label>
                    <input type="email" className="form-control" name="email" value={form.email} onChange={onChange} required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Student Password</label>
                    <input type="password" className="form-control" name="password" value={form.password} onChange={onChange} required />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary">Save Student</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
