const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new Database(path.join(DATA_DIR, 'app.db'));

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL');

function init() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Events table
  db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      theme TEXT,
      date TEXT,
      time TEXT,
      venue TEXT,
      city TEXT,
      country TEXT,
      description TEXT,
      ticket_link TEXT,
      dress_code TEXT,
      flyer_image TEXT,
      status TEXT NOT NULL DEFAULT 'upcoming',
      is_active INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Gallery albums table
  db.exec(`
    CREATE TABLE IF NOT EXISTS gallery_albums (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subtitle TEXT,
      cover_image TEXT,
      external_url TEXT,
      category TEXT,
      sort_order INTEGER DEFAULT 0,
      is_visible INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Reviews table
  db.exec(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER,
      name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT,
      is_approved INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Site content table (homepage content, settings)
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT,
      section TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Insert default admin if no users exist
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
  if (userCount.count === 0) {
    const bcrypt = require('bcryptjs');
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)').run('admin', hash, 'super_admin');
    console.log('Default admin created: admin / admin123');
  }

  // Insert default site content
  const defaults = [
    { key: 'hero_title', value: 'RNB & Slow Sessions', section: 'home' },
    { key: 'hero_subtitle', value: 'A premium R&B nightlife experience curated for lovers of slow jams, soulful connection, and unforgettable moments.', section: 'home' },
    { key: 'ticket_button_text', value: 'Get Tickets', section: 'global' },
    { key: 'ticket_url', value: 'https://www.sounditent.com', section: 'global' },
    { key: 'announcement_banner', value: '', section: 'home' },
  ];

  const insertContent = db.prepare('INSERT OR IGNORE INTO site_content (key, value, section) VALUES (?, ?, ?)');
  for (const item of defaults) {
    insertContent.run(item.key, item.value, item.section);
  }

  // Seed default gallery albums if none exist
  const albumCount = db.prepare('SELECT COUNT(*) as count FROM gallery_albums').get();
  if (albumCount.count === 0) {
    const defaultAlbums = [
      { title: '1/3 Edition', subtitle: 'Early Sessions', cover_image: 'google-photos/1-3-edition-01.jpg', external_url: 'https://photos.app.goo.gl/xTV6d4FUkZJ4tCgAA', category: 'gallery', sort_order: 0 },
      { title: '10th Edition (Ningbo)', subtitle: 'Ningbo Takeover', cover_image: 'google-photos/10th-edition-ningbo-01.jpg', external_url: 'https://photos.app.goo.gl/NnrfNcv2TXxgy2K19', category: 'gallery', sort_order: 1 },
      { title: '1yr Anniversary (7th Edition)', subtitle: '7th Session Celebration', cover_image: 'google-photos/1yr-anniversary-7th-01.jpg', external_url: 'https://photos.app.goo.gl/UYR3fz1Eph6q5hwB6', category: 'gallery', sort_order: 2 },
      { title: '4th Edition', subtitle: 'Signature Session', cover_image: 'event-lovers-friends.jpg', external_url: 'https://photos.app.goo.gl/mLHDuGMdK8TLWprF6', category: 'gallery', sort_order: 3 },
      { title: '5th Edition', subtitle: 'New Years Eve', cover_image: 'event-nye.jpg', external_url: 'https://photos.app.goo.gl/KqaWyTm57mWJap38A', category: 'gallery', sort_order: 4 },
      { title: '6th Edition', subtitle: 'Urban Experience', cover_image: 'event-city-edition.jpg', external_url: 'https://photos.app.goo.gl/mbLrBgJ5rWTArJQC9', category: 'gallery', sort_order: 5 },
      { title: '8th Edition', subtitle: 'Themed Experience', cover_image: 'themed-all-white.jpg', external_url: 'https://photos.app.goo.gl/AD4HN7DphgQR4D65A', category: 'gallery', sort_order: 6 },
      { title: '9th Edition', subtitle: 'Intimate Vibes', cover_image: 'themed-slow-dance.jpg', external_url: 'https://photos.app.goo.gl/Z2Try8o3gBMetHK67', category: 'gallery', sort_order: 7 },
      { title: '11 Edition (2nd Ann)', subtitle: 'Themed Night', cover_image: 'themed-red-room.jpg', external_url: 'https://photos.app.goo.gl/DHQygvZvYbpn3E7cA', category: 'gallery', sort_order: 8 },
    ];
    const insertAlbum = db.prepare('INSERT INTO gallery_albums (title, subtitle, cover_image, external_url, category, sort_order, is_visible) VALUES (?, ?, ?, ?, ?, ?, 1)');
    for (const album of defaultAlbums) {
      insertAlbum.run(album.title, album.subtitle, album.cover_image, album.external_url, album.category, album.sort_order);
    }
    console.log('Default gallery albums seeded');
  }

  console.log('Database initialized');

  // Safe migrations — ensure all tables exist even on older DBs
  const migrations = [
    `CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER,
      name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT,
      is_approved INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT,
      section TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
  ];
  for (const sql of migrations) {
    try { db.exec(sql); } catch (e) { console.error('Migration error:', e.message); }
  }
}

module.exports = { db, init };
