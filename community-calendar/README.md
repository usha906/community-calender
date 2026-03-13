# 🗓️ CommunityPulse — Community Calendar

A full-stack community calendar app built with **HTML/CSS/JS**, **Node.js/Express**, and **MongoDB**.

---

## ✨ Features

- 📅 **Interactive Calendar** — monthly view with event dots
- 🎉 **Event Management** — create, edit, delete, RSVP to events
- 🏷️ **Categories** — community, sports, arts, education, social, volunteer
- ✅ **To-Do List** — tasks with priority levels and due dates
- 🔍 **Search & Filter** — find events instantly
- 📱 **Responsive Design** — works on mobile too

---

## 🚀 Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) OR [MongoDB Atlas](https://www.mongodb.com/atlas) (cloud)

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI
   ```

3. **Start MongoDB** (if using local)
   ```bash
   mongod
   ```

4. **Start the app**
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5000
   ```

---

## 📁 Project Structure

```
community-calendar/
├── server.js              # Express server entry point
├── package.json
├── .env.example           # Environment variables template
├── backend/
│   ├── models/
│   │   ├── Event.js       # MongoDB Event model
│   │   └── Todo.js        # MongoDB Todo model
│   └── routes/
│       ├── events.js      # REST API for events
│       └── todos.js       # REST API for todos
└── frontend/
    ├── index.html         # Main HTML file
    ├── css/
    │   └── style.css      # All styles
    └── js/
        ├── api.js         # API fetch helper
        └── app.js         # Main application logic
```

---

## 🔌 API Endpoints

### Events
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | Get all events (optional `?month=&year=`) |
| POST | `/api/events` | Create new event |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/events/:id/rsvp` | RSVP to event |

### Todos
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

---

## 🎨 Customization

- Change colors in `frontend/css/style.css` (CSS variables at top)
- Add more categories in `backend/models/Event.js` and update frontend dropdowns
- Connect to MongoDB Atlas by updating `MONGODB_URI` in `.env`
