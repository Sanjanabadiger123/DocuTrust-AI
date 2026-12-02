
import { Link } from "react-router-dom";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile-page">
      <aside className="profile-sidebar">
        <h2>DocuTrust <span>AI</span></h2>

        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/verify">Document Verification</Link>
          <Link to="/legal-assistant">Legal Assistant</Link>
          <Link to="/reports">Reports</Link>
          <Link to="/profile" className="active">My Profile</Link>
          <Link to="/">Logout</Link>
        </nav>
      </aside>

      <main className="profile-main">
        <h1>My Profile</h1>
        <p>Manage your account information.</p>

        <div className="profile-card">
          <div className="profile-avatar">👤</div>
          <h2>User Profile</h2>
          <p className="profile-description">Your account details</p>

          <div className="profile-details">
            <div>
              <label>Full Name</label>
              <p>Not provided</p>
            </div>

            <div>
              <label>Email Address</label>
              <p>Not provided</p>
            </div>

            <div>
              <label>Account Type</label>
              <p>Standard User</p>
            </div>
          </div>

          <button className="edit-profile-btn" disabled>
            Edit Profile (Coming Soon)
          </button>
        </div>
      </main>
    </div>
  );
}

export default Profile;
