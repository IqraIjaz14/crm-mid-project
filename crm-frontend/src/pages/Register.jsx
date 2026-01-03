import API from "../services/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Team Member"
  });

  const navigate = useNavigate();

  const register = async () => {
    try {
      // Register user
      await API.post("/auth/register", form);

      // Auto login after register
      const res = await API.post("/auth/login", {
        email: form.email,
        password: form.password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      navigate("/dashboard");   // ✅ redirect
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3>Register</h3>

      <input className="form-control mb-2"
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input className="form-control mb-2"
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <select className="form-control mb-2"
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option>Admin</option>
        <option>CRM Manager</option>
        <option>Team Member</option>
      </select>

      <button className="btn btn-success w-100" onClick={register}>
        Register
      </button>
    </div>
  );
}

export default Register;
