const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { db, init } = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'rnb-slow-sessions-secret-key-2026';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Parse boolean from form data (handles 'false', '0', false, etc.)
function parseBool(value) {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    return value.toLowerCase() !== 'false' && value !== '0' && value.trim() !== '';
  }
  return !!value;
}

// Auth middleware
function authenticate(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

// ─── AUTH ROUTES ───

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
  res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
});

app.get('/api/auth/me', authenticate, (req, res) => {
  const user = db.prepare('SELECT id, username, role, created_at FROM users WHERE id = ?').get(req.user.id);
  res.json(user);
});

// ─── EVENTS ROUTES ───

app.get('/api/events', (req, res) => {
  const events = db.prepare('SELECT * FROM events ORDER BY sort_order, date').all();
  res.json(events);
});

app.get('/api/events/active', (req, res) => {
  const event = db.prepare('SELECT * FROM events WHERE is_active = 1 LIMIT 1').get();
  res.json(event || null);
});

app.get('/api/events/:id', (req, res) => {
  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});

app.post('/api/events', authenticate, upload.single('flyer'), (req, res) => {
  const {
    title, theme, date, time, venue, city, country,
    description, ticket_link, dress_code, status, is_active, sort_order
  } = req.body;

  const flyer_image = req.file ? `/uploads/${req.file.filename}` : req.body.flyer_image || null;

  const active = parseBool(is_active);
  const result = db.prepare(`
    INSERT INTO events (title, theme, date, time, venue, city, country, description,
      ticket_link, dress_code, flyer_image, status, is_active, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(title, theme, date, time, venue, city, country, description,
    ticket_link, dress_code, flyer_image, status || 'upcoming',
    active ? 1 : 0, sort_order || 0);

  if (active) {
    db.prepare('UPDATE events SET is_active = 0 WHERE id != ?').run(result.lastInsertRowid);
  }

  res.json({ id: result.lastInsertRowid });
});

app.put('/api/events/:id', authenticate, upload.single('flyer'), (req, res) => {
  const {
    title, theme, date, time, venue, city, country,
    description, ticket_link, dress_code, status, is_active, sort_order
  } = req.body;

  const existing = db.prepare('SELECT flyer_image FROM events WHERE id = ?').get(req.params.id);
  const flyer_image = req.file ? `/uploads/${req.file.filename}` : req.body.flyer_image || existing?.flyer_image || null;

  const active = parseBool(is_active);
  db.prepare(`
    UPDATE events SET title=?, theme=?, date=?, time=?, venue=?, city=?, country=?,
      description=?, ticket_link=?, dress_code=?, flyer_image=?, status=?,
      is_active=?, sort_order=?, updated_at=CURRENT_TIMESTAMP
    WHERE id=?
  `).run(title, theme, date, time, venue, city, country, description,
    ticket_link, dress_code, flyer_image, status || 'upcoming',
    active ? 1 : 0, sort_order || 0, req.params.id);

  if (active) {
    db.prepare('UPDATE events SET is_active = 0 WHERE id != ?').run(req.params.id);
  }

  res.json({ success: true });
});

app.delete('/api/events/:id', authenticate, (req, res) => {
  db.prepare('DELETE FROM events WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ─── GALLERY ALBUMS ROUTES ───

app.get('/api/gallery-albums', (req, res) => {
  const albums = db.prepare('SELECT * FROM gallery_albums WHERE is_visible = 1 ORDER BY sort_order, created_at').all();
  res.json(albums);
});

app.get('/api/gallery-albums/all', authenticate, (req, res) => {
  const albums = db.prepare('SELECT * FROM gallery_albums ORDER BY sort_order, created_at').all();
  res.json(albums);
});

app.post('/api/gallery-albums', authenticate, upload.single('cover'), (req, res) => {
  const { title, subtitle, external_url, category, sort_order } = req.body;
  const cover_image = req.file ? `/uploads/${req.file.filename}` : req.body.cover_image || null;

  const result = db.prepare(`
    INSERT INTO gallery_albums (title, subtitle, cover_image, external_url, category, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(title, subtitle, cover_image, external_url, category, sort_order || 0);

  res.json({ id: result.lastInsertRowid });
});

// IMPORTANT: /reorder must be defined BEFORE /:id to avoid route conflict
app.put('/api/gallery-albums/reorder', authenticate, (req, res) => {
  const { orders } = req.body;
  if (!Array.isArray(orders)) {
    return res.status(400).json({ error: 'orders array required' });
  }
  const update = db.prepare('UPDATE gallery_albums SET sort_order = ? WHERE id = ?');
  const txn = db.transaction((items) => {
    for (const item of items) {
      update.run(item.sort_order, item.id);
    }
  });
  txn(orders);
  res.json({ success: true });
});

app.put('/api/gallery-albums/:id', authenticate, upload.single('cover'), (req, res) => {
  const { title, subtitle, external_url, category, sort_order, is_visible, cover_image: bodyCover } = req.body;
  const existing = db.prepare('SELECT cover_image FROM gallery_albums WHERE id = ?').get(req.params.id);
  const cover_image = req.file ? `/uploads/${req.file.filename}` : bodyCover || existing?.cover_image || null;

  db.prepare(`
    UPDATE gallery_albums SET title=?, subtitle=?, cover_image=?, external_url=?,
      category=?, sort_order=?, is_visible=?, created_at=CURRENT_TIMESTAMP
    WHERE id=?
  `).run(title, subtitle, cover_image, external_url, category, sort_order || 0, is_visible ? 1 : 0, req.params.id);

  res.json({ success: true });
});

app.delete('/api/gallery-albums/:id', authenticate, (req, res) => {
  db.prepare('DELETE FROM gallery_albums WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ─── REVIEWS ROUTES ───

app.get('/api/reviews', (req, res) => {
  const eventId = req.query.event_id;
  let query = 'SELECT * FROM reviews WHERE is_approved = 1';
  let params = [];
  if (eventId) {
    query += ' AND event_id = ?';
    params.push(eventId);
  }
  query += ' ORDER BY created_at DESC';
  const reviews = db.prepare(query).all(...params);
  res.json(reviews);
});

app.post('/api/reviews', (req, res) => {
  const { event_id, name, rating, comment } = req.body;
  if (!name || !rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Name and rating (1-5) required' });
  }
  const result = db.prepare(`
    INSERT INTO reviews (event_id, name, rating, comment, is_approved)
    VALUES (?, ?, ?, ?, 0)
  `).run(event_id || null, name, rating, comment || '');
  res.json({ id: result.lastInsertRowid, message: 'Review submitted and pending approval' });
});

app.get('/api/reviews/all', authenticate, (req, res) => {
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY created_at DESC').all();
  res.json(reviews);
});

app.put('/api/reviews/:id/approve', authenticate, (req, res) => {
  const { is_approved } = req.body;
  db.prepare('UPDATE reviews SET is_approved = ? WHERE id = ?')
    .run(is_approved ? 1 : 0, req.params.id);
  res.json({ success: true });
});

app.delete('/api/reviews/:id', authenticate, (req, res) => {
  db.prepare('DELETE FROM reviews WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ─── SITE CONTENT ROUTES ───

app.get('/api/site-content', (req, res) => {
  const rows = db.prepare('SELECT * FROM site_content').all();
  const content = {};
  for (const row of rows) {
    content[row.key] = row.value;
  }
  res.json(content);
});

app.get('/api/site-content/public', (req, res) => {
  const rows = db.prepare('SELECT * FROM site_content').all();
  const content = {};
  for (const row of rows) {
    content[row.key] = row.value;
  }
  res.json(content);
});

app.put('/api/site-content', authenticate, (req, res) => {
  const { key, value, section } = req.body;
  db.prepare(`
    INSERT INTO site_content (key, value, section) VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value=excluded.value, section=excluded.section, updated_at=CURRENT_TIMESTAMP
  `).run(key, value, section || 'general');
  res.json({ success: true });
});

app.put('/api/site-content/batch', authenticate, (req, res) => {
  const items = req.body;
  const stmt = db.prepare(`
    INSERT INTO site_content (key, value, section) VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value=excluded.value, section=excluded.section, updated_at=CURRENT_TIMESTAMP
  `);
  const insertMany = db.transaction((data) => {
    for (const item of data) {
      stmt.run(item.key, item.value, item.section || 'general');
    }
  });
  insertMany(items);
  res.json({ success: true });
});

// ─── USERS ROUTES (super admin only) ───

app.get('/api/users', authenticate, requireRole('super_admin'), (req, res) => {
  const users = db.prepare('SELECT id, username, role, created_at FROM users').all();
  res.json(users);
});

app.post('/api/users', authenticate, requireRole('super_admin'), (req, res) => {
  const { username, password, role } = req.body;
  const hash = bcrypt.hashSync(password, 10);
  try {
    const result = db.prepare('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)')
      .run(username, hash, role || 'admin');
    res.json({ id: result.lastInsertRowid });
  } catch (e) {
    res.status(400).json({ error: 'Username already exists' });
  }
});

app.delete('/api/users/:id', authenticate, requireRole('super_admin'), (req, res) => {
  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ─── HEALTH ───
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Initialize DB and start
init();
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API server running on port ${PORT}`);
});
