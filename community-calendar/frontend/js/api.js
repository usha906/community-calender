// API Helper - handles all backend communication
const API_BASE = '/api';

const API = {
  // Events
  async getEvents(month, year) {
    const params = month && year ? `?month=${month}&year=${year}` : '';
    const res = await fetch(`${API_BASE}/events${params}`);
    return res.json();
  },
  async createEvent(data) {
    const res = await fetch(`${API_BASE}/events`, {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
    });
    return res.json();
  },
  async updateEvent(id, data) {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
    });
    return res.json();
  },
  async deleteEvent(id) {
    const res = await fetch(`${API_BASE}/events/${id}`, { method: 'DELETE' });
    return res.json();
  },
  async rsvpEvent(id) {
    const res = await fetch(`${API_BASE}/events/${id}/rsvp`, { method: 'POST' });
    return res.json();
  },
  // Todos
  async getTodos() {
    const res = await fetch(`${API_BASE}/todos`);
    return res.json();
  },
  async createTodo(data) {
    const res = await fetch(`${API_BASE}/todos`, {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
    });
    return res.json();
  },
  async updateTodo(id, data) {
    const res = await fetch(`${API_BASE}/todos/${id}`, {
      method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
    });
    return res.json();
  },
  async deleteTodo(id) {
    const res = await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' });
    return res.json();
  }
};
