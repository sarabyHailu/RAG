
// const { getRAGResponse } = require('../services/ragService');

// // Endpoint to handle RAG queries
// const handleQuery = async (req, res) => {
//     const userQuery = req.body.query;
//     try {
//         const response = await getRAGResponse(userQuery);
//         res.json({ response });
//     } catch (error) {
//         res.status(500).json({ error: "Failed to retrieve information." });
//     }
// };

// module.exports = { handleQuery };
const ragService = require('../services/ragService');

// Controller function to handle RAG request
exports.getResponse = async (req, res) => {
    const userQuery = req.body.query;

    if (!userQuery) {
        return res.status(400).json({ error: "Query is required" });
    }

    try {
        const response = await ragService.getRAGResponse(userQuery);
        res.json({ response });
    } catch (error) {
        console.error("Error in RAG controller:", error);
        res.status(500).json({ error: "Server error" });
    }
};
