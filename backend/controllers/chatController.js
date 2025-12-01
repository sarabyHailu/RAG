// backend/controllers/chatController.js
const Chat = require("../models/chat");
const { getRAGResponse } = require("../services/ragService"); // use your ragService

// Create a new chat
exports.createChat = async (req, res) => {
  try {
    const chat = await Chat.create({ title: "New Chat", messages: [] });
    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get all chats (for sidebar)
exports.getChats = async (req, res) => {
  try {
    const chats = await Chat.find({}).sort({ updatedAt: -1 });
    // return preview (id, title, lastMessage)
    const formatted = chats.map(c => ({
      _id: c._id,
      title: c.title,
      lastMessage: c.messages[c.messages.length - 1]?.text || ""
    }));
    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get one chat with all messages
exports.getChat = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Add message (user) and get RAG reply (bot), save both
exports.addMessage = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { text } = req.body;

    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });

    // Save user message
    chat.messages.push({ sender: "user", text });
    await chat.save();

    // Get response from RAG
    const botResponse = await getRAGResponse(text || "");

    // Save bot message
    chat.messages.push({ sender: "bot", text: botResponse });
    // Optional: update title from first message
    if (!chat.title || chat.title === "New Chat") {
      chat.title = text.length > 30 ? text.slice(0, 30) + "..." : text;
    }
    await chat.save();

    res.json({ messages: chat.messages });
  } catch (err) {
    console.error("addMessage error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Clear messages in chat
exports.clearChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    chat.messages = [];
    await chat.save();
    res.json({ success: true, chat });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Delete entire chat
exports.deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    await Chat.findByIdAndDelete(chatId);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Rename chat title
exports.renameChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { title } = req.body;
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    chat.title = title;
    await chat.save();
    res.json({ success: true, chat });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
