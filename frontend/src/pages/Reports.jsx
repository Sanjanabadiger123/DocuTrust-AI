
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getReports } from "../services/api";
import "./Reports.css";

function Reports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const data = await getReports();
                setReports(data.reports || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN");
    };

    const formatSize = (bytes) => {
        return (bytes / 1024).toFixed(2) + " KB";
    };

    return (
        <div className="reports-page">
            <aside className="reports-sidebar">
                <h2>DocuTrust <span>AI</span></h2>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/verify">Document Verification</Link>
                    <Link to="/legal-assistant">Legal Assistant</Link>
                    <Link to="/reports" className="active">Reports</Link>
                    <Link to="/profile">My Profile</Link>
                    <Link to="/">Logout</Link>
                </nav>
            </aside>

            <main className="reports-main">
                <h1>Document Reports</h1>
                <p>View your uploaded document details.</p>

                <div className="reports-summary">
                    <div className="report-card">
                        <h3>{reports.length}</h3>
                        <p>Total Documents</p>
                    </div>

                    <div className="report-card">
                        <h3>0</h3>
                        <p>Verified Documents</p>
                    </div>

                    <div className="report-card">
                        <h3>{reports.length}</h3>
                        <p>Uploaded Documents</p>
                    </div>
                </div>

                <section className="reports-table">
                    <h2>Recent Reports</h2>

                    {loading ? (
                        <p>Loading reports...</p>
                    ) : error ? (
                        <p>{error}</p>
                    ) : reports.length === 0 ? (
                        <div className="empty-reports">
                            <span>📄</span>
                            <h3>No Reports Available</h3>
                            <p>Your uploaded documents will appear here.</p>
                            <Link to="/verify">Upload a Document</Link>
                        </div>
                    ) : (
                        <div className="report-list">
                            <div className="table-heading">
                                <span>Document Name</span>
                                <span>Date</span>
                                <span>Size</span>
                                <span>Status</span>
                            </div>

                            {reports.map((report, index) => (
                                <div className="report-row" key={index}>
                                    <span>{report.documentName}</span>
                                    <span>{formatDate(report.uploadDate)}</span>
                                    <span>{formatSize(report.fileSize)}</span>
                                    <span className="report-status">
                                        {report.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Reports;
