
import { useState } from "react";
import { Link } from "react-router-dom";
import { askLegalQuestion } from "../services/api";
import "./LegalAssistant.css";

function LegalAssistant() {
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([
        {
            type: "assistant",
            text: "Hello! Welcome to DocuTrust AI. You can submit a legal question here."
        }
    ]);
    const [loading, setLoading] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();

        if (!message.trim() || loading) return;

        const question = message.trim();

        setChat((previous) => [
            ...previous,
            { type: "user", text: question }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const result = await askLegalQuestion(question);

            setChat((previous) => [
                ...previous,
                { type: "assistant", text: result.answer }
            ]);
        } catch (error) {
            setChat((previous) => [
                ...previous,
                {
                    type: "assistant",
                    text: error.message
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="legal-page">
            <aside className="legal-sidebar">
                <h2>DocuTrust <span>AI</span></h2>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/verify">Document Verification</Link>
                    <Link to="/legal-assistant" className="active">
                        Legal Assistant
                    </Link>
                    <Link to="/reports">Reports</Link>
                    <Link to="/profile">My Profile</Link>
                    <Link to="/">Logout</Link>
                </nav>
            </aside>

            <main className="legal-main">
                <h1>Legal Assistant</h1>
                <p>Submit your legal questions in simple language.</p>

                <div className="legal-chat-card">
                    <div className="chat-header">
                        <span>⚖️</span>
                        <div>
                            <h3>DocuTrust Legal Assistant</h3>
                            <small>Legal information support</small>
                        </div>
                    </div>

                    <div className="chat-body">
                        {chat.map((item, index) => (
                            <div
                                key={index}
                                className={
                                    item.type === "user"
                                        ? "user-message"
                                        : "assistant-message"
                                }
                            >
                                {item.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="assistant-message">
                                Sending your question...
                            </div>
                        )}
                    </div>

                    <form
                        className="chat-input-area"
                        onSubmit={handleSend}
                    >
                        <input
                            type="text"
                            placeholder="Type your legal question..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            disabled={loading}
                        />

                        <button
                            type="submit"
                            disabled={loading || !message.trim()}
                        >
                            {loading ? "Sending..." : "Send"}
                        </button>
                    </form>
                </div>

                <p className="legal-note">
                    This version receives questions but does not generate
                    AI-based legal answers yet.
                </p>
            </main>
        </div>
    );
}

export default LegalAssistant;
