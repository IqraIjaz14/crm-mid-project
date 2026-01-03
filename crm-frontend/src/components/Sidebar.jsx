import { Link, useLocation } from "react-router-dom";
import { House, People, CardChecklist } from "react-bootstrap-icons";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <House /> },
    { name: "Customers", path: "/customers", icon: <People /> },
    { name: "Team Members", path: "/team-members", icon: <CardChecklist /> },
  ];

  return (
    <div
      className="bg-dark text-white vh-100 d-flex flex-column p-3"
      style={{ width: "220px" }}
    >
      <ul className="nav nav-pills flex-column">
        {menuItems.map(item => (
          <li key={item.path} className="nav-item mb-2">
            <Link
              to={item.path}
              className={`nav-link text-white d-flex align-items-center ${
                location.pathname === item.path ? "active bg-secondary" : ""
              }`}
            >
              <span className="me-2">{item.icon}</span>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
