
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <h2>DocuTrust <span>AI</span></h2>

        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/verify">Document Verification</Link>
          <Link to="/legal-assistant">Legal Assistant</Link>
          <Link to="/reports">Reports</Link>
          <Link to="/profile">My Profile</Link>
          <Link to="/">Logout</Link>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your DocuTrust AI workspace.</p>
          </div>
        </header>

        <section className="dashboard-welcome">
          <h2>Welcome to DocuTrust AI!</h2>
          <p>Manage your documents and explore your workspace.</p>
        </section>

        <section className="dashboard-cards">
          <Link to="/verify" className="dashboard-card">
            <span>📄</span>
            <h3>Document Verification</h3>
            <p>Upload and review your documents.</p>
          </Link>

          <Link to="/legal-assistant" className="dashboard-card">
            <span>⚖️</span>
            <h3>Legal Assistant</h3>
            <p>Explore legal information in simple language.</p>
          </Link>

          <Link to="/reports" className="dashboard-card">
            <span>📊</span>
            <h3>Reports</h3>
            <p>View your document analysis reports.</p>
          </Link>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
