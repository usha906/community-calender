// Community Calendar App
const App = (() => {
  let currentDate = new Date();
  let allEvents = [];
  let editingEventId = null;
  let selectedDay = null;

  const CAT_COLORS = {
    community: '#f59e0b', sports: '#10b981', arts: '#ec4899',
    education: '#3b82f6', social: '#8b5cf6', volunteer: '#ef4444', other: '#6b7280'
  };

  // ─── INIT ────────────────────────────────────────────
  async function init() {
    await loadCalendar();
    await loadEvents();
    await loadTodos();
    // Enter key for todo
    document.getElementById('todo-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') addTodo();
    });
  }

  // ─── VIEW SWITCHING ──────────────────────────────────
  function switchView(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`view-${name}`).classList.add('active');
    document.querySelector(`[data-view="${name}"]`).classList.add('active');
  }

  // ─── CALENDAR ────────────────────────────────────────
  async function loadCalendar() {
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();
    try {
      allEvents = await API.getEvents(month, year);
    } catch(e) {
      allEvents = [];
    }
    renderCalendar();
  }

  function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    document.getElementById('cal-month-title').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const today = new Date();

    let html = '';
    let dayCount = 0;

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      const d = daysInPrev - i;
      html += `<div class="cal-day other-month"><div class="day-num">${d}</div></div>`;
      dayCount++;
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
      const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const dayEvents = allEvents.filter(e => {
        const evDate = new Date(e.date);
        return evDate.getFullYear() === year && evDate.getMonth() === month && evDate.getDate() === d;
      });

      let eventsHtml = '';
      const visible = dayEvents.slice(0, 3);
      visible.forEach(ev => {
        eventsHtml += `<div class="cal-event" style="background:${ev.color || CAT_COLORS[ev.category] || '#6366f1'}" title="${ev.title}">${ev.title}</div>`;
      });
      if (dayEvents.length > 3) eventsHtml += `<div class="cal-more">+${dayEvents.length - 3} more</div>`;

      html += `<div class="cal-day${isToday ? ' today' : ''}" onclick="App.openDayModal('${dateStr}')">
        <div class="day-num">${d}</div>
        ${eventsHtml}
      </div>`;
      dayCount++;
    }

    // Next month filler
    const remaining = 7 - (dayCount % 7);
    if (remaining < 7) {
      for (let d = 1; d <= remaining; d++) {
        html += `<div class="cal-day other-month"><div class="day-num">${d}</div></div>`;
      }
    }

    document.getElementById('cal-body').innerHTML = html;
  }

  function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    loadCalendar();
  }
  function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    loadCalendar();
  }
  function goToday() {
    currentDate = new Date();
    loadCalendar();
  }

  // ─── DAY MODAL ───────────────────────────────────────
  function openDayModal(dateStr) {
    selectedDay = dateStr;
    const [y, m, d] = dateStr.split('-').map(Number);
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    document.getElementById('day-modal-title').textContent = `${monthNames[m-1]} ${d}, ${y}`;

    const dayEvents = allEvents.filter(e => {
      const evDate = new Date(e.date);
      return evDate.getFullYear() === y && evDate.getMonth() === (m-1) && evDate.getDate() === d;
    });

    const container = document.getElementById('day-events-list');
    if (dayEvents.length === 0) {
      container.innerHTML = '<div class="empty-state"><div>📭</div><p>No events this day.<br>Be the first to add one!</p></div>';
    } else {
      container.innerHTML = dayEvents.map(ev => `
        <div class="day-event-item" style="border-left-color:${ev.color || CAT_COLORS[ev.category] || '#6366f1'}">
          <div class="title">${ev.title}</div>
          <div class="meta">${ev.time ? '🕐 ' + ev.time + ' · ' : ''}${ev.location ? '📍 ' + ev.location : ''}</div>
          ${ev.description ? `<div class="meta" style="margin-top:4px">${ev.description}</div>` : ''}
        </div>
      `).join('');
    }

    document.getElementById('day-modal').style.display = 'flex';
  }

  function closeDayModal() {
    document.getElementById('day-modal').style.display = 'none';
    selectedDay = null;
  }

  function openEventModalForDay() {
    closeDayModal();
    openEventModal();
    if (selectedDay) document.getElementById('ev-date').value = selectedDay;
  }

  // ─── EVENTS LIST ─────────────────────────────────────
  async function loadEvents() {
    const container = document.getElementById('events-list');
    container.innerHTML = '<div class="loading">Loading events…</div>';
    try {
      const events = await API.getEvents();
      allEvents = events;
      renderEventsList(events);
    } catch(e) {
      container.innerHTML = '<div class="empty-state"><div>⚠️</div><p>Could not load events. Is the server running?</p></div>';
    }
  }

  function renderEventsList(events) {
    const container = document.getElementById('events-list');
    if (events.length === 0) {
      container.innerHTML = '<div class="empty-state"><div>🗓️</div><p>No events found. Create your first one!</p></div>';
      return;
    }
    container.innerHTML = events.map(ev => {
      const date = new Date(ev.date);
      const dateStr = date.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', year:'numeric' });
      const color = ev.color || CAT_COLORS[ev.category] || '#6366f1';
      const catColor = CAT_COLORS[ev.category] || '#6b7280';
      const attendeeBar = ev.maxAttendees ? `
        <div class="attendee-bar">
          <div class="event-meta-row">👥 ${ev.attendees} / ${ev.maxAttendees} attending</div>
          <div class="attendee-track"><div class="attendee-fill" style="width:${Math.min(100, (ev.attendees/ev.maxAttendees)*100)}%"></div></div>
        </div>` : `<div class="event-meta-row">👥 ${ev.attendees} attending</div>`;

      return `
        <div class="event-card" style="--card-color:${color}">
          <div style="position:absolute;top:0;left:0;bottom:0;width:4px;background:${color};border-radius:4px 0 0 4px"></div>
          <div class="event-card-title" style="padding-left:8px">${ev.title}</div>
          <div class="event-card-meta" style="padding-left:8px">
            <div class="event-meta-row">📅 ${dateStr}</div>
            ${ev.time ? `<div class="event-meta-row">🕐 ${ev.time}</div>` : ''}
            ${ev.location ? `<div class="event-meta-row">📍 ${ev.location}</div>` : ''}
            ${ev.organizer ? `<div class="event-meta-row">👤 ${ev.organizer}</div>` : ''}
            ${ev.description ? `<div class="event-meta-row" style="margin-top:6px;opacity:.8">${ev.description.substring(0,80)}${ev.description.length>80?'…':''}</div>` : ''}
            ${attendeeBar}
            <span class="event-cat-badge" style="background:${catColor}22;color:${catColor}">${ev.category}</span>
          </div>
          <div class="event-actions" style="padding-left:8px">
            <button class="btn-sm btn-rsvp" onclick="App.rsvpEvent('${ev._id}')">✓ RSVP</button>
            <button class="btn-sm btn-edit" onclick="App.editEvent('${ev._id}')">✏ Edit</button>
            <button class="btn-sm btn-delete" onclick="App.deleteEvent('${ev._id}')">✕ Delete</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function searchEvents() {
    const q = document.getElementById('search-input').value.toLowerCase();
    const cat = document.getElementById('filter-cat').value;
    const filtered = allEvents.filter(ev => {
      const matchQ = !q || ev.title.toLowerCase().includes(q) || (ev.description||'').toLowerCase().includes(q) || (ev.location||'').toLowerCase().includes(q);
      const matchCat = !cat || ev.category === cat;
      return matchQ && matchCat;
    });
    renderEventsList(filtered);
  }

  function filterEvents() { searchEvents(); }

  async function rsvpEvent(id) {
    try {
      await API.rsvpEvent(id);
      showToast('🎉 RSVP confirmed!');
      await loadEvents();
      await loadCalendar();
    } catch(e) { showToast('Failed to RSVP'); }
  }

  async function deleteEvent(id) {
    if (!confirm('Delete this event?')) return;
    try {
      await API.deleteEvent(id);
      showToast('Event deleted');
      await loadEvents();
      await loadCalendar();
    } catch(e) { showToast('Failed to delete'); }
  }

  async function editEvent(id) {
    const ev = allEvents.find(e => e._id === id);
    if (!ev) return;
    editingEventId = id;
    document.getElementById('modal-title').textContent = 'Edit Event';
    document.getElementById('ev-title').value = ev.title || '';
    document.getElementById('ev-date').value = ev.date ? new Date(ev.date).toISOString().split('T')[0] : '';
    document.getElementById('ev-time').value = ev.time || '';
    document.getElementById('ev-category').value = ev.category || 'other';
    document.getElementById('ev-color').value = ev.color || '#6366f1';
    document.getElementById('ev-location').value = ev.location || '';
    document.getElementById('ev-organizer').value = ev.organizer || '';
    document.getElementById('ev-max-attendees').value = ev.maxAttendees || '';
    document.getElementById('ev-description').value = ev.description || '';
    document.getElementById('event-modal').style.display = 'flex';
  }

  // ─── EVENT MODAL ─────────────────────────────────────
  function openEventModal() {
    editingEventId = null;
    document.getElementById('modal-title').textContent = 'New Event';
    ['ev-title','ev-time','ev-location','ev-organizer','ev-description','ev-max-attendees'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('ev-date').value = '';
    document.getElementById('ev-category').value = 'community';
    document.getElementById('ev-color').value = '#6366f1';
    document.getElementById('event-modal').style.display = 'flex';
  }

  function closeModal() {
    document.getElementById('event-modal').style.display = 'none';
    editingEventId = null;
  }

  async function saveEvent() {
    const title = document.getElementById('ev-title').value.trim();
    const date = document.getElementById('ev-date').value;
    if (!title || !date) { showToast('Title and date are required'); return; }

    const data = {
      title,
      date: new Date(date).toISOString(),
      time: document.getElementById('ev-time').value,
      category: document.getElementById('ev-category').value,
      color: document.getElementById('ev-color').value,
      location: document.getElementById('ev-location').value.trim(),
      organizer: document.getElementById('ev-organizer').value.trim(),
      description: document.getElementById('ev-description').value.trim(),
      maxAttendees: document.getElementById('ev-max-attendees').value ? parseInt(document.getElementById('ev-max-attendees').value) : null
    };

    try {
      if (editingEventId) {
        await API.updateEvent(editingEventId, data);
        showToast('Event updated!');
      } else {
        await API.createEvent(data);
        showToast('Event created!');
      }
      closeModal();
      await loadEvents();
      await loadCalendar();
    } catch(e) { showToast('Failed to save event'); }
  }

  // ─── TODOS ───────────────────────────────────────────
  async function loadTodos() {
    const container = document.getElementById('todos-list');
    container.innerHTML = '<div class="loading">Loading tasks…</div>';
    try {
      const todos = await API.getTodos();
      renderTodos(todos);
    } catch(e) {
      container.innerHTML = '<div class="empty-state"><div>📝</div><p>Could not load todos.</p></div>';
    }
  }

  function renderTodos(todos) {
    const container = document.getElementById('todos-list');
    if (todos.length === 0) {
      container.innerHTML = '<div class="empty-state"><div>✅</div><p>All clear! Add your first task above.</p></div>';
      return;
    }
    container.innerHTML = todos.map(t => {
      const due = t.dueDate ? new Date(t.dueDate).toLocaleDateString('en-US', { month:'short', day:'numeric' }) : '';
      return `
        <div class="todo-item">
          <div class="todo-check ${t.completed ? 'checked' : ''}" onclick="App.toggleTodo('${t._id}', ${!t.completed})">${t.completed ? '✓' : ''}</div>
          <div class="todo-text ${t.completed ? 'done' : ''}">${t.text}</div>
          ${due ? `<div class="todo-due">📅 ${due}</div>` : ''}
          <span class="priority-badge priority-${t.priority}">${t.priority}</span>
          <button class="btn-del-todo" onclick="App.deleteTodo('${t._id}')">✕</button>
        </div>
      `;
    }).join('');
  }

  async function addTodo() {
    const text = document.getElementById('todo-input').value.trim();
    if (!text) return;
    const priority = document.getElementById('todo-priority').value;
    const dueDate = document.getElementById('todo-due').value;
    try {
      await API.createTodo({ text, priority, dueDate: dueDate ? new Date(dueDate).toISOString() : undefined });
      document.getElementById('todo-input').value = '';
      document.getElementById('todo-due').value = '';
      showToast('Task added!');
      await loadTodos();
    } catch(e) { showToast('Failed to add task'); }
  }

  async function toggleTodo(id, completed) {
    try {
      await API.updateTodo(id, { completed });
      await loadTodos();
    } catch(e) { showToast('Failed to update task'); }
  }

  async function deleteTodo(id) {
    try {
      await API.deleteTodo(id);
      showToast('Task deleted');
      await loadTodos();
    } catch(e) { showToast('Failed to delete task'); }
  }

  // ─── TOAST ───────────────────────────────────────────
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
  }

  // ─── PUBLIC ──────────────────────────────────────────
  init();
  return { switchView, prevMonth, nextMonth, goToday, openEventModal, closeModal, saveEvent, openDayModal, closeDayModal, openEventModalForDay, rsvpEvent, deleteEvent, editEvent, searchEvents, filterEvents, addTodo, toggleTodo, deleteTodo };
})();
