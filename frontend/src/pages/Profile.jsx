import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

function Profile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    otp: ""
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data);
      } catch {
        logout();
        navigate("/signin");
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleChangePassword = async () => {
    try {
      await api.post("/auth/change-password", form);
      alert("Password changed successfully");
      setForm({ oldPassword: "", newPassword: "", otp: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Password change failed");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  if (!user) {
    return <div className="container">Loading profile...</div>;
  }

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <strong>Profile</strong>
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="container">
        {/* User Info */}
        <div className="card">
          <h3>User Information</h3>

          <div className="profile-row">
            <span>Username</span>
            <span>{user.username}</span>
          </div>

          <div className="profile-row">
            <span>Email</span>
            <span>{user.email}</span>
          </div>

          <div className="profile-row">
            <span>Password</span>
            <span>********</span>
          </div>
        </div>

        {/* Change Password */}
        <div className="card">
          <h3>Change Password</h3>

          <input
            type="password"
            name="oldPassword"
            placeholder="Old password"
            value={form.oldPassword}
            onChange={handleChange}
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New password"
            value={form.newPassword}
            onChange={handleChange}
          />

          <button onClick={handleChangePassword}>
            Update Password
          </button>
        </div>
      </div>
    </>
  );
}

export default Profile;
