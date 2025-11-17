import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import "./App.css";

function AdminDashboard({ user }) {
  const [activeSection, setActiveSection] = useState("overview");

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const renderOverview = () => (
    <div className="dashboard-card">
      <h2>Admin Control Panel</h2>
      <p>Manage the Invictus platform as an administrator.</p>
      <div className="admin-features">
        <div className="feature-card" onClick={() => setActiveSection("users")}>
          <h3>User Management</h3>
          <p>Manage volunteers, donors, and user accounts</p>
          <button className="feature-btn">Manage Users</button>
        </div>
        <div
          className="feature-card"
          onClick={() => setActiveSection("settings")}
        >
          <h3>System Settings</h3>
          <p>Configure platform settings and preferences</p>
          <button className="feature-btn">System Config</button>
        </div>
        <div
          className="feature-card"
          onClick={() => setActiveSection("reports")}
        >
          <h3>Reports & Analytics</h3>
          <p>View platform statistics and reports</p>
          <button className="feature-btn">View Reports</button>
        </div>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>User Management</h2>
      </div>
      <div className="user-management-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">1,247</p>
          </div>
          <div className="stat-card">
            <h3>Active Volunteers</h3>
            <p className="stat-number">342</p>
          </div>
          <div className="stat-card">
            <h3>Donors</h3>
            <p className="stat-number">905</p>
          </div>
        </div>
        <div className="user-actions">
          <button className="action-btn primary">Add New User</button>
          <button className="action-btn secondary">Export User Data</button>
          <button className="action-btn secondary">Bulk Actions</button>
        </div>
        <div className="user-table">
          <h3>Recent Users</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John Doe</td>
                <td>john@example.com</td>
                <td>Volunteer</td>
                <td>
                  <span className="status active">Active</span>
                </td>
                <td>
                  <button className="table-btn edit">Edit</button>
                  <button className="table-btn delete">Delete</button>
                </td>
              </tr>
              <tr>
                <td>Jane Smith</td>
                <td>jane@example.com</td>
                <td>Donor</td>
                <td>
                  <span className="status active">Active</span>
                </td>
                <td>
                  <button className="table-btn edit">Edit</button>
                  <button className="table-btn delete">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>System Settings</h2>
      </div>
      <div className="settings-content">
        <div className="settings-section">
          <h3>General Settings</h3>
          <div className="setting-item">
            <label>Platform Name</label>
            <input type="text" defaultValue="Invictus" />
          </div>
          <div className="setting-item">
            <label>Support Email</label>
            <input type="email" defaultValue="support@invictus.org" />
          </div>
          <div className="setting-item">
            <label>Timezone</label>
            <select defaultValue="UTC">
              <option>UTC</option>
              <option>EST</option>
              <option>PST</option>
            </select>
          </div>
        </div>
        <div className="settings-section">
          <h3>Security Settings</h3>
          <div className="setting-item">
            <label>Two-Factor Authentication</label>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="setting-item">
            <label>Session Timeout (minutes)</label>
            <input type="number" defaultValue="30" />
          </div>
        </div>
        <div className="settings-actions">
          <button className="action-btn primary">Save Changes</button>
          <button className="action-btn secondary">Reset to Defaults</button>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>Reports & Analytics</h2>
      </div>
      <div className="reports-content">
        <div className="report-filters">
          <select>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
          <button className="action-btn primary">Generate Report</button>
        </div>
        <div className="analytics-grid">
          <div className="analytics-card">
            <h3>Total Donations</h3>
            <p className="metric">$127,450</p>
            <span className="trend positive">+12.5%</span>
          </div>
          <div className="analytics-card">
            <h3>Active Volunteers</h3>
            <p className="metric">342</p>
            <span className="trend positive">+8.2%</span>
          </div>
          <div className="analytics-card">
            <h3>Events Hosted</h3>
            <p className="metric">47</p>
            <span className="trend positive">+15.3%</span>
          </div>
          <div className="analytics-card">
            <h3>User Engagement</h3>
            <p className="metric">89.2%</p>
            <span className="trend neutral">+2.1%</span>
          </div>
        </div>
        <div className="report-actions">
          <button className="action-btn primary">Export PDF</button>
          <button className="action-btn secondary">Export CSV</button>
          <button className="action-btn secondary">Schedule Report</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Admin Dashboard - Invictus</h1>
        <div className="user-info">
          <span>Welcome, Admin {user.email}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {activeSection === "overview" && renderOverview()}
        {activeSection === "users" && renderUserManagement()}
        {activeSection === "settings" && renderSystemSettings()}
        {activeSection === "reports" && renderReports()}
      </main>
    </div>
  );
}

export default AdminDashboard;
