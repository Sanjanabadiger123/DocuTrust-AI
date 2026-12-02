
import { useState } from "react";
import { Link } from "react-router-dom";
import { uploadDocument } from "../services/api";
import "./DocumentVerification.css";

function DocumentVerification() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);

    const handleUpload = async () => {
        if (!file) return;

        try {
            setLoading(true);
            setMessage("");
            setError(false);

            const result = await uploadDocument(file);

            setMessage(result.message);
            setFile(null);
        } catch (err) {
            setMessage(err.message);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="verification-page">
            <aside className="verification-sidebar">
                <h2>DocuTrust <span>AI</span></h2>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/verify" className="active">Document Verification</Link>
                    <Link to="/legal-assistant">Legal Assistant</Link>
                    <Link to="/reports">Reports</Link>
                    <Link to="/profile">My Profile</Link>
                    <Link to="/">Logout</Link>
                </nav>
            </aside>

            <main className="verification-main">
                <h1>Document Verification</h1>

                <p className="verification-subtitle">
                    Upload your document for a preliminary review.
                </p>

                <div className="upload-card">
                    <div className="upload-icon">📄</div>

                    <h2>Upload Your Document</h2>

                    <p>Choose a PDF or image file to get started.</p>

                    <label className="upload-area">
                        <span>☁️</span>
                        <strong>Click to select a document</strong>
                        <small>Supported formats: PDF, PNG, JPG, JPEG</small>

                        <input
                            type="file"
                            accept=".pdf,.png,.jpg,.jpeg"
                            onChange={(e) => {
                                setFile(e.target.files[0] || null);
                                setMessage("");
                                setError(false);
                            }}
                        />
                    </label>

                    {file && (
                        <p className="selected-file">
                            Selected: {file.name}
                        </p>
                    )}

                    <button
                        className="upload-button"
                        disabled={!file || loading}
                        onClick={handleUpload}
                    >
                        {loading ? "Uploading..." : "Upload Document"}
                    </button>

                    {message && (
                        <p style={{ color: error ? "red" : "green" }}>
                            {message}
                        </p>
                    )}

                    <p className="upload-note">
                        Upload your document securely for further processing.
                    </p>
                </div>
            </main>
        </div>
    );
}

export default DocumentVerification;
