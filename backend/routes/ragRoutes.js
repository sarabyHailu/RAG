// const express = require('express');
// const { queryMinerals } = require('../controllers/ragController');
// const router = express.Router();

// router.post('/query', queryMinerals);

// module.exports = router;
// const express = require('express');
// const router = express.Router();
// const { handleQuery } = require('../controllers/ragController');

// // POST endpoint to get RAG response
// router.post('/query', handleQuery);

// module.exports = router;
const express = require('express');
const router = express.Router();
const ragController = require('../controllers/ragController');

// POST route to handle RAG query
router.post('/query', ragController.getResponse);
// routes/ragRoutes.js
router.post('/query', async (req, res) => {
  const { userId, query } = req.body;

  let chat = await Chat.findOne({ userId }).sort({ updatedAt: -1 });
  if (!chat) {
    chat = await Chat.create({ userId, messages: [] });
  }

  chat.messages.push({ sender: 'user', text: query });

  const botResponse = await getRAGResponse(query);
  chat.messages.push({ sender: 'bot', text: botResponse });

  await chat.save();

  res.json({ response: botResponse, chatId: chat._id });
});

// Get chat history for user
router.get('/history/:userId', async (req, res) => {
  const chats = await Chat.find({ userId: req.params.userId }).sort({ updatedAt: -1 });
  const formatted = chats.map(c => ({
    id: c._id,
    name: c.title,
    lastMessage: c.messages[c.messages.length - 1]?.text || '',
  }));
  res.json(formatted);
});

module.exports = router;
