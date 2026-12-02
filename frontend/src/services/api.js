
const API_URL = "http://localhost:5000";

// Document Upload API
export const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append("document", file);

    const response = await fetch(`${API_URL}/api/documents/upload`, {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Document upload failed.");
    }

    return data;
};

// Get Reports API
export const getReports = async () => {
    const response = await fetch(`${API_URL}/api/reports`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch reports.");
    }

    return data;
};

// Legal Assistant API
export const askLegalQuestion = async (question) => {
    const response = await fetch(`${API_URL}/api/legal/ask`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to send your question.");
    }

    return data;
};
