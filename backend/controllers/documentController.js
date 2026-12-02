
const uploadDocument = (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a document to upload."
            });
        }

        return res.status(201).json({
            success: true,
            message: "Document uploaded successfully.",

            document: {
                originalName: req.file.originalname,
                fileName: req.file.filename,
                fileSize: req.file.size,
                fileType: req.file.mimetype,
                filePath: `/uploads/${req.file.filename}`
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Document upload failed."
        });
    }
};

module.exports = { uploadDocument };
