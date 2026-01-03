import { useEffect, useState } from "react";
import API from "../services/api";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const [stats, setStats] = useState({
    New: 0,
    Contacted: 0,
    "In Progress": 0,
    Closed: 0
  });
  const [totalCustomers, setTotalCustomers] = useState(0);

  const fetchStats = async () => {
    try {
      const res = await API.get("/customers");
      const counts = { New: 0, Contacted: 0, "In Progress": 0, Closed: 0 };
      res.data.forEach(c => counts[c.status]++);
      setStats(counts);
      setTotalCustomers(res.data.length);
    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statusColors = {
    New: "primary",
    Contacted: "info",
    "In Progress": "warning",
    Closed: "success"
  };

  const pieData = {
    labels: Object.keys(stats),
    datasets: [
      {
        data: Object.values(stats),
        backgroundColor: [
          "#0d6efd", // primary
          "#0dcaf0", // info
          "#ffc107", // warning
          "#198754"  // success
        ],
        borderWidth: 1
      }
    ]
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false, // allow chart to fit container
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 15,
          boxWidth: 20
        }
      }
    }
  };

  return (
    <div className="container-fluid">
      <h2 className="my-2 text-center">Dashboard</h2>
      <p className="text-center">Total Customers: <strong>{totalCustomers}</strong></p>

      {/* Status Cards */}
      <div className="row">
        {Object.keys(stats).map(status => {
          const percent = totalCustomers
            ? Math.round((stats[status] / totalCustomers) * 100)
            : 0;
          return (
            <div key={status} className="col-12 col-sm-6 col-md-3 mb-4">
              <div className={`card border-${statusColors[status]} shadow-sm h-100`}>
                <div className="card-body d-flex flex-column justify-content-between">
                  <h5 className="card-title">{status}</h5>
                  <p className="card-text fs-3">{stats[status]}</p>
                  <div className="progress mt-2">
                    <div
                      className={`progress-bar bg-${statusColors[status]}`}
                      role="progressbar"
                      style={{ width: `${percent}%` }}
                    >
                      {percent}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pie Chart */}
      <div className="row  justify-content-center">
        <div className="col-12 col-sm-10 col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-center mb-4">Customer Status Distribution</h5>
              <div style={{ position: "relative", width: "100%", height: "0", paddingBottom: "40%" }}>
                <Pie data={pieData} options={pieOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
