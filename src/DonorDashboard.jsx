import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import "./App.css";

function DonorDashboard({ user }) {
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
      <h2>Donation Portal</h2>
      <p>Support Invictus causes and track your charitable contributions.</p>
      <div className="donor-features">
        <div
          className="feature-card"
          onClick={() => setActiveSection("donate")}
        >
          <h3>Make a Donation</h3>
          <p>Contribute to various Invictus initiatives</p>
          <button className="feature-btn">Donate Now</button>
        </div>
        <div
          className="feature-card"
          onClick={() => setActiveSection("history")}
        >
          <h3>Donation History</h3>
          <p>View your past donations and impact</p>
          <button className="feature-btn">View History</button>
        </div>
        <div
          className="feature-card"
          onClick={() => setActiveSection("receipts")}
        >
          <h3>Tax Receipts</h3>
          <p>Download tax-deductible receipts</p>
          <button className="feature-btn">Get Receipts</button>
        </div>
      </div>
    </div>
  );

  const renderDonate = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>Make a Donation</h2>
      </div>
      <div className="donate-content">
        <div className="donation-options">
          <div className="option-card">
            <h3>One-Time Donation</h3>
            <p>Make a single contribution to support our initiatives</p>
            <div className="amount-buttons">
              <button className="amount-btn">$25</button>
              <button className="amount-btn">$50</button>
              <button className="amount-btn">$100</button>
              <button className="amount-btn">$250</button>
              <input type="number" placeholder="Other amount" />
            </div>
            <button className="action-btn primary">Donate</button>
          </div>
          <div className="option-card">
            <h3>Monthly Giving</h3>
            <p>Become a sustaining donor with monthly contributions</p>
            <div className="amount-buttons">
              <button className="amount-btn">$10/month</button>
              <button className="amount-btn">$25/month</button>
              <button className="amount-btn">$50/month</button>
              <button className="amount-btn">$100/month</button>
            </div>
            <button className="action-btn primary">Start Monthly Giving</button>
          </div>
        </div>
        <div className="impact-highlights">
          <h3>Your Impact</h3>
          <div className="impact-grid">
            <div className="impact-item">
              <span className="impact-icon">🏠</span>
              <p>$25 provides shelter for one night</p>
            </div>
            <div className="impact-item">
              <span className="impact-icon">🍽️</span>
              <p>$10 feeds a family for a day</p>
            </div>
            <div className="impact-item">
              <span className="impact-icon">📚</span>
              <p>$50 supports educational programs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>Donation History</h2>
      </div>
      <div className="history-content">
        <div className="donation-stats">
          <div className="stat-card">
            <h3>Total Donated</h3>
            <p className="stat-number">$1,247</p>
          </div>
          <div className="stat-card">
            <h3>Donations Made</h3>
            <p className="stat-number">23</p>
          </div>
          <div className="stat-card">
            <h3>People Helped</h3>
            <p className="stat-number">156</p>
          </div>
        </div>
        <div className="donation-log">
          <h3>Recent Donations</h3>
          <div className="donation-item">
            <div className="donation-info">
              <h4>General Fund</h4>
              <p>Supporting various community initiatives</p>
              <span>📅 March 15, 2024 • $100</span>
            </div>
            <span className="donation-status completed">Completed</span>
          </div>
          <div className="donation-item">
            <div className="donation-info">
              <h4>Education Program</h4>
              <p>Funding for after-school tutoring programs</p>
              <span>📅 March 10, 2024 • $50</span>
            </div>
            <span className="donation-status completed">Completed</span>
          </div>
          <div className="donation-item">
            <div className="donation-info">
              <h4>Monthly Giving</h4>
              <p>Recurring donation for general support</p>
              <span>📅 March 1, 2024 • $25</span>
            </div>
            <span className="donation-status active">Active</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReceipts = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>Tax Receipts</h2>
      </div>
      <div className="receipts-content">
        <div className="receipt-filters">
          <select>
            <option>All Years</option>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
          </select>
          <button className="action-btn primary">Filter</button>
        </div>
        <div className="receipts-list">
          <div className="receipt-item">
            <div className="receipt-info">
              <h4>2024 Tax Year Summary</h4>
              <p>Total donations: $1,247 • Tax-deductible amount: $1,247</p>
              <span>📄 PDF • 245 KB</span>
            </div>
            <button className="action-btn primary">Download</button>
          </div>
          <div className="receipt-item">
            <div className="receipt-info">
              <h4>March 2024 Donation</h4>
              <p>General Fund donation • Amount: $100</p>
              <span>📄 PDF • 189 KB</span>
            </div>
            <button className="action-btn primary">Download</button>
          </div>
          <div className="receipt-item">
            <div className="receipt-info">
              <h4>February 2024 Donation</h4>
              <p>Education Program donation • Amount: $75</p>
              <span>📄 PDF • 187 KB</span>
            </div>
            <button className="action-btn primary">Download</button>
          </div>
        </div>
        <div className="receipt-actions">
          <button className="action-btn primary">Download All</button>
          <button className="action-btn secondary">Email Receipts</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Donor Dashboard - Invictus</h1>
        <div className="user-info">
          <span>Welcome, Donor {user.email}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {activeSection === "overview" && renderOverview()}
        {activeSection === "donate" && renderDonate()}
        {activeSection === "history" && renderHistory()}
        {activeSection === "receipts" && renderReceipts()}
      </main>
    </div>
  );
}

export default DonorDashboard;
