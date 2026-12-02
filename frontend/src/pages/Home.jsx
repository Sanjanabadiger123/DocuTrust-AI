
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            AI POWERED DOCUMENT INTELLIGENCE
          </span>

          <h1>
            Building Trust in <br />
            Every <span>Document.</span>
          </h1>

          <p>
            Verify documents, identify potentially suspicious
            modifications, and understand legal information
            with the power of AI.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="primary-btn">
              Get Started →
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>Smart</h3>
              <p>Document Analysis</p>
            </div>
            <div>
              <h3>Simple</h3>
              <p>Legal Understanding</p>
            </div>
            <div>
              <h3>Secure</h3>
              <p>Document Handling</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="document-card">
            <div className="document-icon">📄</div>
            <h3>Document Analysis</h3>
            <p>Your documents, easier to understand.</p>

            <div className="document-line"></div>
            <div className="document-line short"></div>
            <div className="document-line"></div>

            <div className="analysis-status">
              <span>✓</span> Analysis preview
            </div>
          </div>

          <div className="floating-card top-card">
            🔍 Smart Verification
          </div>

          <div className="floating-card bottom-card">
            ⚖️ Legal Assistance
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <span>ABOUT US</span>
        <h2>Making Document Understanding Simpler</h2>
        <p>
          DocuTrust AI aims to make document verification and
          legal information easier and more accessible.
        </p>
      </section>

      <section id="features" className="features-section">
        <span>OUR FEATURES</span>
        <h2>Everything You Need in One Place</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <div>📄</div>
            <h3>Document Verification</h3>
            <p>Upload documents and review potentially suspicious changes.</p>
          </div>

          <div className="feature-card">
            <div>⚖️</div>
            <h3>AI Legal Assistant</h3>
            <p>Understand complex legal information in simple language.</p>
          </div>

          <div className="feature-card">
            <div>📊</div>
            <h3>Analysis Reports</h3>
            <p>View and manage your document analysis reports.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <h3>DocuTrust AI</h3>
        <p>Building Trust in Every Document.</p>
        <p>© 2026 DocuTrust AI. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
