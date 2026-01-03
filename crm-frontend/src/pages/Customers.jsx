import API from "../services/api";
import { useEffect, useState } from "react";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    status: "New",
    assignedTo: []
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCustomers();
    fetchTeamMembers();
  }, []);

  const fetchCustomers = async () => {
    const res = await API.get("/customers");
    setCustomers(res.data);
  };

  const fetchTeamMembers = async () => {
    const res = await API.get("/customers/team-members/all");
    setTeamMembers(res.data);
  };

  const saveCustomer = async () => {
    if (editingId) {
      await API.put(`/customers/${editingId}`, form);
    } else {
      await API.post("/customers", form);
    }
    setForm({ name: "", email: "", phone: "", status: "New", assignedTo: [] });
    setEditingId(null);
    setShowForm(false);
    fetchCustomers();
  };

  const editCustomer = (c) => {
    setForm({
      name: c.name,
      email: c.email,
      phone: c.phone,
      status: c.status,
      assignedTo: c.assignedTo.map(u => u._id)
    });
    setEditingId(c._id);
    setShowForm(true);
  };

  const deleteCustomer = async (id) => {
    await API.delete(`/customers/${id}`);
    fetchCustomers();
  };

  // Handle assigned team member selection
  const handleAssignChange = (e) => {
    const options = Array.from(e.target.selectedOptions, option => option.value);
    setForm({ ...form, assignedTo: options });
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between">
        <h2>Customers</h2>
        <button className="btn btn-primary" onClick={() => {
          setShowForm(!showForm);
          setEditingId(null);
          setForm({ name: "", email: "", phone: "", status: "New", assignedTo: [] });
        }}>
          {editingId ? "Edit Customer" : "+ Add Customer"}
        </button>
      </div>

      {showForm && (
        <div className="card p-3 mt-3">
          <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input className="form-control mb-2" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <select className="form-control mb-2" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option>New</option>
            <option>Contacted</option>
            <option>In Progress</option>
            <option>Closed</option>
          </select>

          {/* Multi-select Team Members */}
          <label>Assign Team Members</label>
          <select multiple className="form-control mb-2" value={form.assignedTo} onChange={handleAssignChange}>
            {teamMembers.map(tm => (
              <option key={tm._id} value={tm._id}>{tm.name} ({tm.role})</option>
            ))}
          </select>

          <button className="btn btn-success" onClick={saveCustomer}>
            {editingId ? "Update Customer" : "Save Customer"}
          </button>
        </div>
      )}

      <table className="table table-bordered mt-4">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.status}</td>
              <td>{c.assignedTo.map(u => u.name).join(", ")}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => editCustomer(c)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteCustomer(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;
