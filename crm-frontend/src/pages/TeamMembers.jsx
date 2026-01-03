import { useEffect, useState } from "react";
import API from "../services/api";

function TeamMembers() {
  const [members, setMembers] = useState([]);

  const fetchMembers = async () => {
    const res = await API.get("/customers/team-members/all");
    setMembers(res.data);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  if (!members.length) return <p>No team members found.</p>;

  return (
    <div>
      <h2>Team Members</h2>
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {members.map(m => (
            <tr key={m._id}>
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td>{m.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TeamMembers;
