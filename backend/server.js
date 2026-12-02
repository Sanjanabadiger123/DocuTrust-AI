
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const documentRoutes = require("./routes/documentRoutes");
const reportRoutes = require("./routes/reportRoutes");
const legalRoutes = require("./routes/legalRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded documents
app.use("/uploads", express.static("uploads"));

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to DocuTrust AI Backend!");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/legal", legalRoutes);

// Error handling
app.use((err, req, res, next) => {
    res.status(400).json({
        success: false,
        message: err.message || "Something went wrong."
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
