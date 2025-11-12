import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminPage.css";

function AdminPage() {
  const [stats, setStats] = useState({
    userCount: 0,
    totalChats: 0,
    avgResponseTime: 0,
    highRiskUsers: [],
  });

  const [loading, setLoading] = useState(true);

  // Fetch admin stats from backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/stats");
        setStats(res.data);
      } catch (error) {
        console.error("Failed to fetch admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav>
        <ul>
          <li className="logo">
            <img
              src="https://i.postimg.cc/WzkCM20g/logo1.png"
              alt="CampusCare Logo"
            />
          </li>
          <li>
            <a href="/">
              <i className="fa fa-home"></i> Home
            </a>
          </li>
          <li>
            <a
              href="https://www.utp.edu.my/Pages/PCS.aspx"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa fa-university"></i> Visit UTP PCS
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fa fa-heartbeat"></i> Mental Health
            </a>
          </li>
        </ul>
      </nav>

      {/* ===== INFO SECTION ===== */}
      <div className="info-section">
        {loading ? (
          <div className="loading">
            <h3>Loading Admin Dashboard...</h3>
          </div>
        ) : (
          <>
            <div className="upper-info">
              <div className="NumberOfUsers card">
                <h3>Number of Users Today</h3>
                <p>{stats.userCount}</p>
              </div>

              <div className="avgResponseTime card">
                <h3>Average ChatBot Response Time</h3>
                <p>{stats.avgResponseTime} ms</p>
              </div>

              <div className="totalChatNumber card">
                <h3>Total Number of Chats</h3>
                <p>{stats.totalChats}</p>
              </div>
            </div>

            <div className="lower-info card">
              <h3>High Risk User List</h3>
              {stats.highRiskUsers.length === 0 ? (
                <p>No high-risk users detected today 🎉</p>
              ) : (
                <ul>
                  {stats.highRiskUsers.map((email, i) => (
                    <li key={i}>{i + 1}. {email}</li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </div>

      {/* ===== BACKGROUND BUBBLES ===== */}
      <div className="bubbles">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>
    </>
  );
}

export default AdminPage;
