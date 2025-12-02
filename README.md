# RAG System - Mineral Knowledge Chat

## Overview

The **RAG System** is a Retrieval-Augmented Generation (RAG) chat application that allows users to query a knowledge base of minerals and receive AI-generated responses. The system is built with **React** for the frontend and **Node.js + Express + MongoDB** for the backend.

Currently, the chat successfully sends user messages and returns responses based on `minerals.json`. The sidebar for chat history is a work-in-progress.

---

## Features (Current)

* **User Chat Interface:** Users can type a query and receive AI-generated responses.
* **RAG Integration:** Responses are retrieved based on the mineral dataset (`minerals.json`).
* **Sidebar for Chat History:** Displays previous chats (mock data currently; saving history is ongoing).
* **Responsive Design:** Chat interface works on desktop and mobile screens.
* **User Authentication:** Logout functionality included (login system implemented separately).

---

## Tech Stack

* **Frontend:** React, Tailwind CSS, React Router
* **Backend:** Node.js, Express.js, MongoDB (Mongoose)
* **Data:** `minerals.json` as the knowledge base
* **Other:** Fetch API for client-server communication, CORS enabled

---

## Project Structure

```
RAG/
├─ backend/
│  ├─ controllers/
│  │  ├─ ragController.js
│  │  └─ chatController.js
│  ├─ models/
│  │  ├─ User.js
│  │  └─ chat.js
│  ├─ routes/
│  │  ├─ ragRoutes.js
│  │  └─ chatRoute.js
│  ├─ data/
│  │  └─ minerals.json
│  ├─ server.js
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ pages/
│  │  │  └─ Chat.jsx
│  │  ├─ components/
│  │  └─ assets/
│  ├─ public/
│  ├─ package.json
│  └─ tailwind.config.js
├─ .gitignore
└─ README.md
```

---

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/<your-username>/RAG.git
cd RAG
```

2. **Install backend dependencies**

```bash
cd backend
npm install
```

3. **Install frontend dependencies**

```bash
cd ../frontend
npm install
```

4. **Set up environment variables** in `backend/.env`
   Example:

```
MONGODB_URI=<your_mongo_connection_string>
PORT=5000
```

---

## Running the Project

### Start Backend

```bash
cd backend
npm run start
```

### Start Frontend

```bash
cd frontend
npm run dev
```

### Access the App

Open your browser at `http://localhost:5173` (or the port Vite uses).

---

## Usage

1. Open the chat interface.
2. Type a query related to minerals in the input box.
3. Press **Send**.
4. The AI responds using data from `minerals.json`.
5. Sidebar currently shows mock chat history; saving real history is ongoing.

---

## Next Steps / TODO

* **Persistent Chat History:** Save and load chat sessions for users.
* **Add “New Chat” Button:** Allow creating new chat sessions.
* **Delete/Clear Chat Option:** Manage old chat sessions.
* **User Authentication:** Fully integrate login/signup with chat history.
* **Enhanced RAG Responses:** Integrate more advanced retrieval logic.


