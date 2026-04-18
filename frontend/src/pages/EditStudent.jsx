import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import AlertBox from "../components/AlertBox";
import { studentsApi } from "../api/studentsApi";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    className: "",
    rollNumber: "",
    dateOfBirth: "",
    parentContact: "",
    email: ""
  });
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await studentsApi.getById(id);
        setForm(data);
      } catch (err) {
        setError(err.message);
      }
    })();
  }, [id]);

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await studentsApi.update(id, form);
      navigate("/teacher/students");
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
                <h2 className="h4 mb-3">Edit Student</h2>
                <AlertBox type="danger" message={error} />
                <form onSubmit={onSubmit} className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">Student Full Name</label>
                    <input className="form-control" name="fullName" value={form.fullName} onChange={onChange} required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Class</label>
                    <input className="form-control" name="className" value={form.className} onChange={onChange} required />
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
                  <div className="col-12 d-flex gap-2">
                    <button className="btn btn-primary">Save Updates</button>
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/teacher/students")}>Cancel</button>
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
