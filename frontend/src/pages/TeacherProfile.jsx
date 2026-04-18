import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { authApi } from "../api/authApi";
import AlertBox from "../components/AlertBox";

export default function TeacherProfile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await authApi.me();
        setProfile(data);
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container pb-4">
        <h2 className="h4 mb-3">My Profile</h2>
        <AlertBox type="danger" message={error} />
        {profile && (
          <div className="card shadow-sm">
            <div className="card-body row g-3">
              <div className="col-12 col-md-6"><strong>Name:</strong> {profile.fullName}</div>
              <div className="col-12 col-md-6"><strong>Email:</strong> {profile.email}</div>
              <div className="col-12 col-md-6"><strong>Subject:</strong> {profile.subject}</div>
              <div className="col-12 col-md-6"><strong>Role:</strong> {profile.role}</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
