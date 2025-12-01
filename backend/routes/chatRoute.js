// backend/routes/chatRoutes.js
const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");

// create new chat
router.post("/create", chatController.createChat);

// get chats list
router.get("/", chatController.getChats);

// get single chat (messages)
router.get("/:id", chatController.getChat);

// add message + get bot reply
router.post("/:chatId/message", chatController.addMessage);

// clear chat messages
router.delete("/clear/:chatId", chatController.clearChat);

// delete chat
router.delete("/delete/:chatId", chatController.deleteChat);

// rename chat
router.put("/rename/:chatId", chatController.renameChat);

module.exports = router;
