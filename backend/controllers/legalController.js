
const askLegalQuestion = (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a legal question."
            });
        }

        return res.status(200).json({
            success: true,
            question: question.trim(),
            answer:
                "Your question has been received successfully. " +
                "The AI Legal Assistant service will be connected in a later stage. " +
                "For now, please consult a qualified legal professional for legal advice."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to process your question."
        });
    }
};

module.exports = { askLegalQuestion };
