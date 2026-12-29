# 💚 TheraAI Server

> **The small bridge between TheraAI's n8n workflow and its web app.**

![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express%205-000000?style=for-the-badge&logo=express&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)

---

## 📝 Overview

[**TheraAI**](https://github.com/FoxlyTenTen/TheraAI) is an AI wellbeing companion that gives users personal milestones to work towards.

Those milestones are created in an n8n workflow, but a browser app can't receive a webhook directly. This server solves that: n8n posts the milestones here, and the React app reads them.

---

## ✨ Features

- **Receives milestones** from an n8n workflow
- **Serves the latest milestones** to the React app
- **Lightweight:** one file and two endpoints

---

## 🏗️ Technical Architecture

```mermaid
flowchart LR
    N["n8n workflow"] -->|"POST /api/milestones"| S["Express server<br/>in-memory store"]
    S -->|"GET /api/milestones"| UI["TheraAI React app<br/>Milestone Tracker"]
```

### 🔌 API

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/milestones` | Replace the current milestones |
| `GET` | `/api/milestones` | Return the current milestones as an array |

**Example request**

```json
{
  "milestones": [
    { "title": "Write one journal entry" }
  ]
}
```

**Response**

```json
{ "status": "ok", "count": 1 }
```

---

## 🛠️ Tech Stack

| Area | Technology |
|---|---|
| **Runtime** | Node.js |
| **Framework** | Express 5, CORS |
| **Automation** | n8n |

---

## 🚀 Getting Started

```bash
git clone https://github.com/FoxlyTenTen/TheraAIServer.git
cd TheraAIServer
npm install
npm start
```

The server runs on http://localhost:3000. Test it with:

```bash
curl http://localhost:3000/api/milestones
```

---

## 📌 Current Status

This is a hackathon-style prototype. Milestones are kept in memory, so they are shared by all users and cleared when the server restarts. A real release would need a database and user authentication.

---

## 👤 Author

**Mohd Adli Syukri** · [GitHub](https://github.com/FoxlyTenTen) · [LinkedIn](https://www.linkedin.com/in/adli-syukri-8a782a28a)
