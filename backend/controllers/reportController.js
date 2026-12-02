
const fs = require("fs");
const path = require("path");

const getReports = (req, res) => {
    try {
        const uploadDirectory = path.join(__dirname, "..", "uploads");

        if (!fs.existsSync(uploadDirectory)) {
            return res.status(200).json({
                success: true,
                totalDocuments: 0,
                reports: []
            });
        }

        const files = fs.readdirSync(uploadDirectory);

        const reports = files
            .filter((fileName) => {
                return /\.(pdf|png|jpg|jpeg)$/i.test(fileName);
            })
            .map((fileName) => {
                const filePath = path.join(uploadDirectory, fileName);
                const stats = fs.statSync(filePath);

                return {
                    documentName: fileName,
                    uploadDate: stats.birthtime.toISOString(),
                    fileSize: stats.size,
                    status: "Uploaded"
                };
            });

        res.status(200).json({
            success: true,
            totalDocuments: reports.length,
            reports
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve reports."
        });
    }
};

module.exports = { getReports };
