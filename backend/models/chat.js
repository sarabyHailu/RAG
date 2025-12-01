// models/chat.js
const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // associate with logged in user
    title: { type: String, default: 'New Chat' },
    messages: [
      {
        sender: { type: String },
        text: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Chat', chatSchema);
