
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Chat = () => {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  // const [chatHistory, setChatHistory] = useState([
  //   { id: 1, name: 'Chat with Bot', lastMessage: 'Hello!' },
  //   { id: 2, name: 'Conversation 2', lastMessage: 'How are you?' },
  //   // Add more chat histories as needed
  // ]);
  const [chatHistory, setChatHistory] = useState([]); // start empty

  const [activeChat, setActiveChat] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false); // Indicates if bot is typing

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
const fetchChatHistory = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/rag'); // your GET chats route
    const data = await response.json();
    setChatHistory(data);
  } catch (error) {
    console.error('Error fetching chat history:', error);
  }
};
// ✅ Add this useEffect here
  useEffect(() => {
    fetchChatHistory();
  }, []);
  // const handleSend = async (e) => {
  //   e.preventDefault();
  //   if (input.trim() === '') return;
  
  //   setMessages([...messages, { sender: 'user', text: input }]);
  //   setInput('');
  
  //   try {
  //     const response = await fetch('http://localhost:5000/api/rag/query', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ query: input }),
  //     });
  //     const data = await response.json();
  
  //     setMessages((prevMessages) => [
  //       ...prevMessages,
  //       { sender: 'bot', text: data.response }, // assuming `data.response` contains the bot's reply
  //     ]);
  //   } catch (error) {
  //     console.error('Error fetching response:', error);
  //     setMessages((prevMessages) => [
  //       ...prevMessages,
  //       { sender: 'bot', text: 'Sorry, something went wrong.' },
  //     ]);
  //   }
  // };
  
  // const loadChatHistory = (chatId) => {
  //   setActiveChat(chatId);
  //   setMessages([
  //     { sender: 'user', text: 'Hello!' },
  //     { sender: 'bot', text: 'Hi there!' },
  //   ]);
  // };
const handleSend = async (e) => {
  e.preventDefault();
  if (input.trim() === '') return;

  // Add user message to current chat messages
  setMessages((prev) => [...prev, { sender: 'user', text: input }]);

  // Update sidebar chat history dynamically
  if (activeChat) {
    setChatHistory((prevHistory) =>
      prevHistory.map((chat) =>
        chat.id === activeChat
          ? { ...chat, lastMessage: input }
          : chat
      )
    );
  } else {
    // If no active chat, create a new one in the sidebar
    const newChat = {
      id: Date.now(), // simple unique ID
      name: 'New Chat',
      lastMessage: input,
    };
    setChatHistory((prev) => [newChat, ...prev]);
    setActiveChat(newChat.id); // make it the active chat
  }

  setInput('');

  try {
    const response = await fetch('http://localhost:5000/api/rag/query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: input }),
    });
    const data = await response.json();

    // Add bot response to current chat messages
    setMessages((prev) => [...prev, { sender: 'bot', text: data.response }]);

    // Update sidebar chat history with bot's response as last message
    if (activeChat) {
      setChatHistory((prevHistory) =>
        prevHistory.map((chat) =>
          chat.id === activeChat
            ? { ...chat, lastMessage: data.response }
            : chat
        )
      );
    }
  } catch (error) {
    console.error('Error fetching response:', error);
    setMessages((prev) => [
      ...prev,
      { sender: 'bot', text: 'Sorry, something went wrong.' },
    ]);
  }
};

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-lg font-bold">Chat Application</h1>
        <div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg ml-4"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div
          className={`fixed inset-0 z-30 md:relative md:w-1/4 bg-gray-100 text-black flex flex-col transform ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } transition-transform duration-300 ease-in-out md:translate-x-0`}
        >
          <div className="px-4 py-2 text-indigo-400 text-md font-semibold flex justify-between items-center">
            <span>Chat History</span>
            <button
              className="md:hidden text-black focus:outline-none"
              onClick={() => setSidebarOpen(false)}
            >
              ✕
            </button>
          </div>

          {/* Chat History List */}
          <div className="flex-1 overflow-y-auto">
            {chatHistory.map((chat) => (
              <div
                key={chat.id}
                className={`p-4 cursor-pointer hover:bg-indigo-500 ${
                  activeChat === chat.id ? 'bg-indigo-300' : ''
                }`}
                onClick={() => loadChatHistory(chat.id)}
              >
                <div className="font-bold">{chat.name}</div>
                <div className="text-sm text-indigo-500 truncate">
                  {chat.lastMessage}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="w-full md:w-3/4 ml-0 flex flex-col bg-gray-100 relative">
          {/* Toggle Sidebar Button for small screens */}
          <button
            className="md:hidden bg-indigo-600 text-white p-3 absolute top-0 left-0 focus:outline-none"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <div className="flex-1 overflow-y-auto p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                } mb-4`}
              >
                <div
                  className={`max-w-xs p-3 rounded-lg ${
                    msg.sender === 'user'
                      ? 'bg-indigo-500 text-white'
                      : 'bg-gray-200 text-gray-900'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start mb-4">
                <div className="bg-gray-200 text-gray-900 p-3 rounded-lg">
                  Bot is typing...
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form
            onSubmit={handleSend}
            className="p-4 bg-white border-t border-gray-200"
          >
            <div className="flex items-center">
              <input
                type="text"
                className="flex-1 border border-gray-300 rounded-lg p-3 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="submit"
                className="ml-4 bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
// frontend/src/pages/Chat.jsx
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Chat() {
//   const navigate = useNavigate();

//   const [chatList, setChatList] = useState([]);
//   const [activeChat, setActiveChat] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [isTyping, setIsTyping] = useState(false);
//   const [renaming, setRenaming] = useState(false);
//   const [newTitle, setNewTitle] = useState("");

//   const API_BASE = "http://localhost:5000/api";

//   useEffect(() => {
//     loadChatList();
//   }, []);

//   async function loadChatList() {
//     try {
//       const res = await fetch(`${API_BASE}/chat`);
//       const data = await res.json();
//       setChatList(data);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   async function createNewChat() {
//     try {
//       const res = await fetch(`${API_BASE}/chat/create`, { method: "POST" });
//       const data = await res.json();
//       setChatList(prev => [ { _id: data._id, title: data.title, lastMessage: "" }, ...prev ]);
//       setActiveChat(data._id);
//       setMessages([]);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   async function loadChat(chatId) {
//     try {
//       setActiveChat(chatId);
//       const res = await fetch(`${API_BASE}/chat/${chatId}`);
//       const data = await res.json();
//       setMessages(data.messages || []);
//       // refresh sidebar list (to show updated last messages)
//       await loadChatList();
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   async function handleSend(e) {
//     e.preventDefault();
//     if (!input.trim()) return;

//     // auto-create chat if none
//     if (!activeChat) {
//       await createNewChat();
//       // small delay then set active chat to newest
//       // reload list to find created chat id
//       const listRes = await fetch(`${API_BASE}/chat`);
//       const list = await listRes.json();
//       if (list && list[0]) setActiveChat(list[0]._id);
//     }

//     // optimistic UI
//     setMessages(prev => [...prev, { sender: "user", text: input }]);
//     const textToSend = input;
//     setInput("");
//     setIsTyping(true);

//     try {
//       const res = await fetch(`${API_BASE}/chat/${activeChat}/message`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ text: textToSend })
//       });
//       const data = await res.json();
//       setMessages(data.messages || []);
//       await loadChatList();
//     } catch (err) {
//       console.error(err);
//       setMessages(prev => [...prev, { sender: "bot", text: "Error: could not get response." }]);
//     }

//     setIsTyping(false);
//   }

//   async function clearChat() {
//     if (!activeChat) return;
//     try {
//       await fetch(`${API_BASE}/chat/clear/${activeChat}`, { method: "DELETE" });
//       setMessages([]);
//       await loadChatList();
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   async function deleteChat() {
//     if (!activeChat) return;
//     try {
//       await fetch(`${API_BASE}/chat/delete/${activeChat}`, { method: "DELETE" });
//       setChatList(prev => prev.filter(c => c._id !== activeChat));
//       setActiveChat(null);
//       setMessages([]);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   async function renameChat() {
//     if (!activeChat || !newTitle.trim()) return;
//     try {
//       const res = await fetch(`${API_BASE}/chat/rename/${activeChat}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ title: newTitle })
//       });
//       const data = await res.json();
//       // update list
//       setChatList(prev => prev.map(c => c._id === activeChat ? { ...c, title: data.chat.title } : c));
//       setRenaming(false);
//       setNewTitle("");
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   return (
//     <div className="min-h-screen flex flex-col">
//       <header className="bg-indigo-600 text-white p-4 flex justify-between items-center">
//         <h1 className="text-lg font-bold">RAG Chat</h1>
//         <div className="flex items-center gap-3">
//           <button className="bg-red-500 px-3 py-2 rounded" onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}>
//             Logout
//           </button>
//         </div>
//       </header>

//       <div className="flex flex-1">
//         {/* Sidebar */}
//         <aside className={`fixed inset-0 z-30 md:relative md:w-1/4 bg-gray-100 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-200`}>
//           <div className="px-4 py-2 flex justify-between items-center border-b">
//             <strong>Chats</strong>
//             <button className="md:hidden" onClick={() => setSidebarOpen(false)}>✕</button>
//           </div>

//           <div className="p-3">
//             <button className="w-full bg-indigo-600 text-white py-2 rounded" onClick={createNewChat}>+ New Chat</button>
//           </div>

//           <div className="overflow-y-auto h-[calc(100vh-160px)]">
//             {chatList.map(chat => (
//               <div key={chat._id} className={`p-4 cursor-pointer border-b ${activeChat === chat._id ? "bg-indigo-100" : "hover:bg-gray-200"}`} onClick={() => loadChat(chat._id)}>
//                 <div className="font-bold">{chat.title || "Untitled Chat"}</div>
//                 <div className="text-sm text-gray-600 truncate">{chat.lastMessage}</div>
//               </div>
//             ))}
//           </div>
//         </aside>

//         {/* Main */}
//         <main className="flex-1 md:ml-0 bg-gray-100 relative">
//           <button className="md:hidden bg-indigo-600 text-white p-3 absolute top-4 left-4 rounded" onClick={() => setSidebarOpen(true)}>☰</button>

//           <div className="p-4 pb-32 h-[calc(100vh-120px)] overflow-y-auto">
//             {/* Controls */}
//             <div className="flex gap-2 mb-4">
//               <button onClick={clearChat} className="bg-yellow-500 px-3 py-2 rounded">Clear Chat</button>
//               <button onClick={deleteChat} className="bg-red-500 px-3 py-2 rounded">Delete Chat</button>
//               <button onClick={() => setRenaming(true)} className="bg-blue-600 px-3 py-2 rounded text-white">Rename Chat</button>
//             </div>

//             {/* Messages */}
//             <div className="space-y-4">
//               {messages.map((m, i) => (
//                 <div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
//                   <div className={`max-w-[70%] p-3 rounded ${m.sender === "user" ? "bg-indigo-600 text-white" : "bg-white text-gray-900 shadow"}`}>
//                     {m.text}
//                     <div className="text-xs text-gray-400 mt-2">{new Date(m.timestamp || Date.now()).toLocaleString()}</div>
//                   </div>
//                 </div>
//               ))}
//               {isTyping && <div className="bg-white p-2 rounded shadow">Bot is typing…</div>}
//             </div>
//           </div>

//           {/* Input */}
//           <form onSubmit={handleSend} className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t flex gap-3">
//             <input type="text" className="flex-1 p-3 border rounded" placeholder="Ask something..." value={input} onChange={e => setInput(e.target.value)} />
//             <button className="bg-indigo-600 text-white px-4 py-2 rounded">Send</button>
//           </form>
//         </main>
//       </div>

//       {/* Rename modal */}
//       {renaming && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//           <div className="bg-white p-4 rounded shadow w-80">
//             <h3 className="font-bold mb-2">Rename Chat</h3>
//             <input className="w-full p-2 border rounded mb-3" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="New title" />
//             <div className="flex justify-end gap-2">
//               <button onClick={() => setRenaming(false)} className="px-3 py-2 bg-gray-200 rounded">Cancel</button>
//               <button onClick={renameChat} className="px-3 py-2 bg-indigo-600 text-white rounded">Save</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
// import React, { useState, useEffect } from "react";

// const Chat = () => {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [chats, setChats] = useState([]);
//   const [activeChat, setActiveChat] = useState(null);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [isTyping, setIsTyping] = useState(false);

//   // Load chats
//   const fetchChats = async () => {
//     const res = await fetch("http://localhost:5000/api/chats");
//     const data = await res.json();
//     setChats(data);
//   };

//   // Load messages of selected chat
//   const loadChat = async (chat) => {
//     setActiveChat(chat);
//     setMessages(chat.messages);
//   };

//   // Create a new chat
//   const createChat = async () => {
//     const res = await fetch("http://localhost:5000/api/chats/create", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: "New Chat" }),
//     });

//     const newChat = await res.json();
//     await fetchChats();
//     loadChat(newChat);
//   };

//   // Ensure a chat exists before sending message
//   const ensureChat = async () => {
//     if (activeChat) return activeChat;

//     const res = await fetch("http://localhost:5000/api/chats/create", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: "New Chat" }),
//     });

//     const newChat = await res.json();
//     await fetchChats();
//     setActiveChat(newChat);
//     return newChat;
//   };

//   // Send message
//   const handleSend = async (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;

//     const chat = await ensureChat(); // create chat if missing

//     const userMsg = { sender: "user", text: input };
//     setMessages((prev) => [...prev, userMsg]);

//     setInput("");
//     setIsTyping(true);

//     try {
//       const res = await fetch("http://localhost:5000/api/rag/query", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ query: userMsg.text }),
//       });

//       const data = await res.json();
//       const botMsg = { sender: "bot", text: data.response };

//       setMessages((prev) => [...prev, botMsg]);

//       // Save messages
//       await fetch(`http://localhost:5000/api/chats/${chat._id}/message`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(userMsg),
//       });

//       await fetch(`http://localhost:5000/api/chats/${chat._id}/message`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(botMsg),
//       });

//       fetchChats();
//     } catch (err) {
//       console.error(err);
//     }

//     setIsTyping(false);
//   };

//   // Delete chat
//   const deleteChat = async (id) => {
//     await fetch(`http://localhost:5000/api/chats/${id}`, { method: "DELETE" });
//     fetchChats();
//     setActiveChat(null);
//     setMessages([]);
//   };

//   // Delete all chats
//   const clearAllChats = async () => {
//     await fetch("http://localhost:5000/api/chats", { method: "DELETE" });
//     fetchChats();
//     setActiveChat(null);
//     setMessages([]);
//   };

//   useEffect(() => {
//     fetchChats();
//   }, []);

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header */}
//       <header className="bg-indigo-600 text-white p-4 flex justify-between">
//         <h1 className="text-lg font-bold">RAG Chat</h1>
//         <button
//           onClick={createChat}
//           className="bg-green-500 px-4 py-2 rounded-lg"
//         >
//           ➕ New Chat
//         </button>
//       </header>

//       <div className="flex flex-1">
//         {/* Sidebar */}
//         <div
//           className={`fixed inset-0 z-30 md:relative md:w-1/4 bg-gray-100 transform ${
//             sidebarOpen ? "translate-x-0" : "-translate-x-full"
//           } md:translate-x-0 transition duration-300`}
//         >
//           <div className="p-4 border-b flex justify-between">
//             <span className="font-bold">Chats</span>
//             <button className="text-red-500" onClick={clearAllChats}>
//               Clear All
//             </button>
//           </div>

//           {chats.map((chat) => (
//             <div
//               key={chat._id}
//               className={`p-4 border-b cursor-pointer ${
//                 activeChat?._id === chat._id ? "bg-indigo-200" : ""
//               }`}
//             >
//               <div onClick={() => loadChat(chat)}>
//                 <strong>{chat.title}</strong>
//               </div>
//               <button
//                 className="text-red-600 mt-1 text-sm"
//                 onClick={() => deleteChat(chat._id)}
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* Chat area */}
//         <div className="flex flex-col w-full md:w-3/4 bg-gray-50">
//           <div className="flex-1 overflow-y-auto p-4">
//             {messages.map((msg, i) => (
//               <div
//                 key={i}
//                 className={`flex ${
//                   msg.sender === "user" ? "justify-end" : "justify-start"
//                 } mb-3`}
//               >
//                 <div
//                   className={`max-w-xs p-3 rounded-lg ${
//                     msg.sender === "user"
//                       ? "bg-indigo-500 text-white"
//                       : "bg-gray-300 text-black"
//                   }`}
//                 >
//                   {msg.text}
//                 </div>
//               </div>
//             ))}

//             {isTyping && (
//               <div className="text-gray-400 animate-pulse">Bot is typing...</div>
//             )}
//           </div>

//           {/* Input ALWAYS visible */}
//           <form onSubmit={handleSend} className="p-4 bg-white border-t">
//             <div className="flex">
//               <input
//                 type="text"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 placeholder="Type your question..."
//                 className="flex-1 p-3 border rounded-lg"
//               />
//               <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg ml-3">
//                 Send
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;
