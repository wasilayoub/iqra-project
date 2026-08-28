import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import db from '../db';
import { authenticateToken, generateToken, AuthRequest, requireSuperAdmin } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

// ==========================================
// 1. AUTHENTICATION & ADMIN PROFILE
// ==========================================

router.post('/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const admin = db.prepare('SELECT * FROM admins WHERE email = ?').get(email.trim().toLowerCase()) as any;
  if (!admin) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const isPasswordValid = bcrypt.compareSync(password, admin.password_hash);
  if (!isPasswordValid) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = generateToken({ id: admin.id, email: admin.email, role: admin.role });
  res.json({
    token,
    user: {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role
    }
  });
});

router.get('/auth/me', authenticateToken, (req: AuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  const admin = db.prepare('SELECT id, email, name, role, created_at FROM admins WHERE id = ?').get(req.user.id);
  res.json(admin);
});

router.put('/auth/change-password', authenticateToken, (req: AuthRequest, res: Response) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword || newPassword.length < 6) {
    res.status(400).json({ error: 'New password must be at least 6 characters.' });
    return;
  }

  const admin = db.prepare('SELECT * FROM admins WHERE id = ?').get(req.user!.id) as any;
  if (!admin || !bcrypt.compareSync(currentPassword, admin.password_hash)) {
    res.status(400).json({ error: 'Current password is incorrect.' });
    return;
  }

  const newHash = bcrypt.hashSync(newPassword, 10);
  db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(newHash, req.user!.id);
  res.json({ message: 'Password updated successfully.' });
});

// Get all admins
router.get('/admins', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const admins = db.prepare('SELECT id, email, name, role, created_at FROM admins ORDER BY id ASC').all();
  res.json(admins);
});

// Create new admin/editor
router.post('/admins', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const { email, password, name, role } = req.body;
  if (!email || !password || !name || !role) {
    res.status(400).json({ error: 'All fields are required.' });
    return;
  }
  try {
    const passwordHash = bcrypt.hashSync(password, 10);
    db.prepare(`
      INSERT INTO admins (email, password_hash, name, role)
      VALUES (?, ?, ?, ?)
    `).run(email.trim().toLowerCase(), passwordHash, name, role);
    res.json({ message: 'Account created successfully.' });
  } catch (err: any) {
    if (err.message && err.message.includes('UNIQUE constraint failed')) {
      res.status(400).json({ error: 'Email already exists.' });
    } else {
      res.status(500).json({ error: 'Database error.' });
    }
  }
});

// Delete admin
router.delete('/admins/:id', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  if (parseInt(id as string) === req.user!.id) {
    res.status(400).json({ error: 'You cannot delete yourself.' });
    return;
  }
  db.prepare('DELETE FROM admins WHERE id = ?').run(id);
  res.json({ message: 'Account deleted successfully.' });
});

// ==========================================
// 2. ORGANISATION SETTINGS
// ==========================================

router.get('/settings', (req: Request, res: Response) => {
  const settings = db.prepare('SELECT * FROM org_settings ORDER BY id ASC LIMIT 1').get();
  res.json(settings || {});
});

router.put('/settings', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const s = req.body;
  const current = db.prepare('SELECT id FROM org_settings LIMIT 1').get() as any;

  if (current) {
    db.prepare(`
      UPDATE org_settings SET
        org_name = ?, tagline = ?, short_intro = ?, city = ?, state = ?, country = ?, address = ?,
        email = ?, phone = ?, office_hours = ?, map_embed_url = ?, instagram_url = ?,
        facebook_url = ?, linkedin_url = ?, youtube_url = ?, donation_info = ?, bank_details = ?,
        tax_exemption_note = ?, about_who_we_are = ?, about_story = ?, about_why_started = ?,
        about_mission = ?, about_vision = ?, about_values = ?, about_objectives = ?,
        about_work_areas = ?, about_communities_served = ?, whatsapp_qr_url = ?, 
        ngo_upi_id = ?, ngo_qr_code_url = ?, google_form_url = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      s.org_name, s.tagline, s.short_intro, s.city, s.state, s.country, s.address,
      s.email, s.phone, s.office_hours, s.map_embed_url, s.instagram_url,
      s.facebook_url, s.linkedin_url, s.youtube_url, s.donation_info, s.bank_details,
      s.tax_exemption_note, s.about_who_we_are, s.about_story, s.about_why_started,
      s.about_mission, s.about_vision,
      typeof s.about_values === 'string' ? s.about_values : JSON.stringify(s.about_values),
      typeof s.about_objectives === 'string' ? s.about_objectives : JSON.stringify(s.about_objectives),
      typeof s.about_work_areas === 'string' ? s.about_work_areas : JSON.stringify(s.about_work_areas),
      typeof s.about_communities_served === 'string' ? s.about_communities_served : JSON.stringify(s.about_communities_served),
      s.whatsapp_qr_url || '',
      s.ngo_upi_id || '',
      s.ngo_qr_code_url || '',
      s.google_form_url || '',
      current.id
    );
  }

  const updated = db.prepare('SELECT * FROM org_settings LIMIT 1').get();
  res.json(updated);
});

// ==========================================
// 3. FOUNDERS PROFILE (MULTIPLE FOUNDERS SUPPORT)
// ==========================================

// Get all founders
router.get('/founders', (req: Request, res: Response) => {
  const founders = db.prepare('SELECT * FROM founder_profile ORDER BY order_index ASC, id ASC').all();
  res.json(founders);
});

// Get primary founder (backward compatibility)
router.get('/founder', (req: Request, res: Response) => {
  const founder = db.prepare('SELECT * FROM founder_profile ORDER BY order_index ASC, id ASC LIMIT 1').get();
  res.json(founder || {});
});

// Get founder by ID
router.get('/founders/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const founder = db.prepare('SELECT * FROM founder_profile WHERE id = ?').get(id);
  if (!founder) {
    res.status(404).json({ error: 'Founder not found' });
    return;
  }
  res.json(founder);
});

// Create new founder
router.post('/founders', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const { name, designation, photo_url, phone, instagram_url, bio, education, experience, founding_story, vision, message_to_youth, quote, order_index } = req.body;
  if (!name || !designation) {
    res.status(400).json({ error: 'Name and designation are required.' });
    return;
  }
  const result = db.prepare(`
    INSERT INTO founder_profile (
      name, designation, photo_url, phone, instagram_url, bio, education, experience,
      founding_story, vision, message_to_youth, quote, order_index
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    name, designation, photo_url || '', phone || '', instagram_url || '', bio || '', education || '', experience || '',
    founding_story || '', vision || '', message_to_youth || '', quote || '', order_index || 0
  );

  const created = db.prepare('SELECT * FROM founder_profile WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

// Update specific founder by ID
router.put('/founders/:id', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const f = req.body;

  db.prepare(`
    UPDATE founder_profile SET
      name = ?, designation = ?, photo_url = ?, phone = ?, instagram_url = ?, bio = ?, education = ?, experience = ?,
      founding_story = ?, vision = ?, message_to_youth = ?, quote = ?, order_index = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(f.name, f.designation, f.photo_url, f.phone || '', f.instagram_url || '', f.bio, f.education, f.experience, f.founding_story, f.vision, f.message_to_youth, f.quote, f.order_index ?? 0, id);

  const updated = db.prepare('SELECT * FROM founder_profile WHERE id = ?').get(id);
  res.json(updated);
});

// Delete founder
router.delete('/founders/:id', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM founder_profile WHERE id = ?').run(id);
  res.json({ message: 'Founder profile deleted successfully.' });
});

// Update founder legacy endpoint (supports updating with ID in payload or fallback to first)
router.put('/founder', authenticateToken, requireSuperAdmin, (req: AuthRequest, res: Response) => {
  const f = req.body;
  const targetId = f.id || (db.prepare('SELECT id FROM founder_profile ORDER BY order_index ASC, id ASC LIMIT 1').get() as any)?.id;

  if (targetId) {
    db.prepare(`
      UPDATE founder_profile SET
        name = ?, designation = ?, photo_url = ?, phone = ?, instagram_url = ?, bio = ?, education = ?, experience = ?,
        founding_story = ?, vision = ?, message_to_youth = ?, quote = ?, order_index = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(f.name, f.designation, f.photo_url, f.phone || '', f.instagram_url || '', f.bio, f.education, f.experience, f.founding_story, f.vision, f.message_to_youth, f.quote, f.order_index ?? 0, targetId);
  }

  const updated = db.prepare('SELECT * FROM founder_profile WHERE id = ?').get(targetId);
  res.json(updated);
});

// ==========================================
// 4. TEAM MEMBERS
// ==========================================

router.get('/team', (req: Request, res: Response) => {
  const members = db.prepare('SELECT * FROM team_members ORDER BY order_index ASC, id ASC').all();
  res.json(members);
});

router.post('/team', authenticateToken, (req: AuthRequest, res: Response) => {
  const { name, position, category, photo_url, bio, responsibilities, skills, social_linkedin, social_twitter, order_index } = req.body;
  const result = db.prepare(`
    INSERT INTO team_members (name, position, category, photo_url, bio, responsibilities, skills, social_linkedin, social_twitter, order_index)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(name, position, category || 'Team', photo_url, bio, responsibilities, skills, social_linkedin || '', social_twitter || '', order_index || 0);

  const created = db.prepare('SELECT * FROM team_members WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/team/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name, position, category, photo_url, bio, responsibilities, skills, social_linkedin, social_twitter, order_index } = req.body;

  db.prepare(`
    UPDATE team_members SET
      name = ?, position = ?, category = ?, photo_url = ?, bio = ?, responsibilities = ?,
      skills = ?, social_linkedin = ?, social_twitter = ?, order_index = ?
    WHERE id = ?
  `).run(name, position, category, photo_url, bio, responsibilities, skills, social_linkedin, social_twitter, order_index, id);

  const updated = db.prepare('SELECT * FROM team_members WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/team/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM team_members WHERE id = ?').run(id);
  res.json({ message: 'Team member deleted successfully.' });
});

// ==========================================
// 5. PROJECTS
// ==========================================

router.get('/projects', (req: Request, res: Response) => {
  const { category, featured, status, search } = req.query;
  let query = 'SELECT * FROM projects WHERE 1=1';
  const params: any[] = [];

  if (category && category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }
  if (featured !== undefined) {
    query += ' AND featured = ?';
    params.push(featured === 'true' || featured === '1' ? 1 : 0);
  }
  if (status && status !== 'All') {
    query += ' AND status = ?';
    params.push(status);
  }
  if (search) {
    query += ' AND (title LIKE ? OR description LIKE ? OR location LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY featured DESC, id DESC';
  const projects = db.prepare(query).all(...params);
  res.json(projects);
});

router.get('/projects/:slugOrId', (req: Request, res: Response) => {
  const slugOrId = String(req.params.slugOrId);
  let project;
  if (/^\d+$/.test(slugOrId)) {
    project = db.prepare('SELECT * FROM projects WHERE id = ?').get(slugOrId);
  } else {
    project = db.prepare('SELECT * FROM projects WHERE slug = ?').get(slugOrId);
  }

  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }
  res.json(project);
});

router.post('/projects', authenticateToken, (req: AuthRequest, res: Response) => {
  const p = req.body;
  const slug = p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const result = db.prepare(`
    INSERT INTO projects (title, slug, category, image_url, gallery_urls, date, location, description, objective, volunteers_count, beneficiaries_count, results_impact, video_url, status, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    p.title, slug, p.category || 'Education', p.image_url,
    typeof p.gallery_urls === 'string' ? p.gallery_urls : JSON.stringify(p.gallery_urls || []),
    p.date, p.location, p.description, p.objective,
    p.volunteers_count || 0, p.beneficiaries_count || 0,
    p.results_impact, p.video_url || '', p.status || 'Active', p.featured ? 1 : 0
  );

  const created = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/projects/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const p = req.body;
  const slug = p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  db.prepare(`
    UPDATE projects SET
      title = ?, slug = ?, category = ?, image_url = ?, gallery_urls = ?, date = ?, location = ?,
      description = ?, objective = ?, volunteers_count = ?, beneficiaries_count = ?, results_impact = ?,
      video_url = ?, status = ?, featured = ?
    WHERE id = ?
  `).run(
    p.title, slug, p.category, p.image_url,
    typeof p.gallery_urls === 'string' ? p.gallery_urls : JSON.stringify(p.gallery_urls || []),
    p.date, p.location, p.description, p.objective,
    p.volunteers_count || 0, p.beneficiaries_count || 0,
    p.results_impact, p.video_url || '', p.status || 'Active', p.featured ? 1 : 0,
    id
  );

  const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/projects/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  res.json({ message: 'Project deleted successfully.' });
});

// ==========================================
// 6. EVENTS & REGISTRATIONS
// ==========================================

router.get('/events', (req: Request, res: Response) => {
  const { status, featured } = req.query;
  let query = 'SELECT * FROM events WHERE 1=1';
  const params: any[] = [];

  if (status && status !== 'all') {
    query += ' AND status = ?';
    params.push(status);
  }
  if (featured !== undefined) {
    query += ' AND featured = ?';
    params.push(featured === 'true' || featured === '1' ? 1 : 0);
  }

  query += ' ORDER BY date ASC, id DESC';
  const events = db.prepare(query).all(...params);
  res.json(events);
});

router.get('/events/:slugOrId', (req: Request, res: Response) => {
  const slugOrId = String(req.params.slugOrId);
  let event;
  if (/^\d+$/.test(slugOrId)) {
    event = db.prepare('SELECT * FROM events WHERE id = ?').get(slugOrId);
  } else {
    event = db.prepare('SELECT * FROM events WHERE slug = ?').get(slugOrId);
  }

  if (!event) {
    res.status(404).json({ error: 'Event not found' });
    return;
  }
  res.json(event);
});

router.post('/events', authenticateToken, (req: AuthRequest, res: Response) => {
  const e = req.body;
  const slug = e.slug || e.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const result = db.prepare(`
    INSERT INTO events (title, slug, date, time, location, image_url, description, organizer, max_participants, current_participants, status, results_summary, gallery_urls, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    e.title, slug, e.date, e.time, e.location, e.image_url, e.description,
    e.organizer, e.max_participants || 100, e.current_participants || 0,
    e.status || 'upcoming', e.results_summary || '',
    typeof e.gallery_urls === 'string' ? e.gallery_urls : JSON.stringify(e.gallery_urls || []),
    e.featured ? 1 : 0
  );

  const created = db.prepare('SELECT * FROM events WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/events/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const e = req.body;
  const slug = e.slug || e.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  db.prepare(`
    UPDATE events SET
      title = ?, slug = ?, date = ?, time = ?, location = ?, image_url = ?, description = ?,
      organizer = ?, max_participants = ?, current_participants = ?, status = ?,
      results_summary = ?, gallery_urls = ?, featured = ?
    WHERE id = ?
  `).run(
    e.title, slug, e.date, e.time, e.location, e.image_url, e.description,
    e.organizer, e.max_participants || 100, e.current_participants || 0,
    e.status || 'upcoming', e.results_summary || '',
    typeof e.gallery_urls === 'string' ? e.gallery_urls : JSON.stringify(e.gallery_urls || []),
    e.featured ? 1 : 0, id
  );

  const updated = db.prepare('SELECT * FROM events WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/events/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM events WHERE id = ?').run(id);
  res.json({ message: 'Event deleted successfully.' });
});

// Event Registration (Public)
router.post('/events/:id/register', (req: Request, res: Response) => {
  const { id } = req.params;
  const { full_name, email, phone, age, notes } = req.body;

  if (!full_name || !email || !phone) {
    res.status(400).json({ error: 'Name, email, and phone number are required.' });
    return;
  }

  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(id) as any;
  if (!event) {
    res.status(404).json({ error: 'Event not found.' });
    return;
  }

  db.prepare(`
    INSERT INTO event_registrations (event_id, full_name, email, phone, age, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, full_name, email, phone, age || 18, notes || '');

  // Increment participant count
  db.prepare('UPDATE events SET current_participants = current_participants + 1 WHERE id = ?').run(id);

  res.status(201).json({
    message: 'Successfully registered for event!',
    event_title: event.title,
    event_date: event.date
  });
});

router.get('/events/:id/registrations', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const registrations = db.prepare('SELECT * FROM event_registrations WHERE event_id = ? ORDER BY id DESC').all(id);
  res.json(registrations);
});

// ==========================================
// 7. GALLERY & ALBUMS
// ==========================================

router.get('/gallery', (req: Request, res: Response) => {
  const { category } = req.query;
  let query = 'SELECT * FROM gallery_albums WHERE 1=1';
  const params: any[] = [];

  if (category && category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' ORDER BY id DESC';
  const albums = db.prepare(query).all(...params) as any[];

  // Fetch items for each album
  const getItem = db.prepare('SELECT * FROM gallery_items WHERE album_id = ?');
  const enriched = albums.map(album => ({
    ...album,
    items: getItem.all(album.id)
  }));

  res.json(enriched);
});

router.get('/gallery/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const album = db.prepare('SELECT * FROM gallery_albums WHERE id = ?').get(id) as any;
  if (!album) {
    res.status(404).json({ error: 'Gallery album not found' });
    return;
  }

  album.items = db.prepare('SELECT * FROM gallery_items WHERE album_id = ?').all(id);
  res.json(album);
});

router.post('/gallery', authenticateToken, (req: AuthRequest, res: Response) => {
  const { title, category, date, location, description, cover_image, items } = req.body;

  const result = db.prepare(`
    INSERT INTO gallery_albums (title, category, date, location, description, cover_image)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(title, category || 'Community Service', date, location, description, cover_image);

  const albumId = result.lastInsertRowid;

  if (Array.isArray(items) && items.length > 0) {
    const insertItem = db.prepare(`
      INSERT INTO gallery_items (album_id, media_type, media_url, caption)
      VALUES (?, ?, ?, ?)
    `);
    items.forEach((item: any) => {
      insertItem.run(albumId, item.media_type || 'photo', item.media_url, item.caption || '');
    });
  }

  const created = db.prepare('SELECT * FROM gallery_albums WHERE id = ?').get(albumId) as any;
  created.items = db.prepare('SELECT * FROM gallery_items WHERE album_id = ?').all(albumId);
  res.status(201).json(created);
});

router.put('/gallery/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { title, category, date, location, description, cover_image, items } = req.body;

  db.prepare(`
    UPDATE gallery_albums SET
      title = ?, category = ?, date = ?, location = ?, description = ?, cover_image = ?
    WHERE id = ?
  `).run(title, category, date, location, description, cover_image, id);

  if (Array.isArray(items)) {
    // Delete existing and reinsert
    db.prepare('DELETE FROM gallery_items WHERE album_id = ?').run(id);
    const insertItem = db.prepare(`
      INSERT INTO gallery_items (album_id, media_type, media_url, caption)
      VALUES (?, ?, ?, ?)
    `);
    items.forEach((item: any) => {
      insertItem.run(id, item.media_type || 'photo', item.media_url, item.caption || '');
    });
  }

  const updated = db.prepare('SELECT * FROM gallery_albums WHERE id = ?').get(id) as any;
  updated.items = db.prepare('SELECT * FROM gallery_items WHERE album_id = ?').all(id);
  res.json(updated);
});

router.delete('/gallery/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM gallery_albums WHERE id = ?').run(id);
  res.json({ message: 'Gallery album deleted successfully.' });
});

// ==========================================
// 8. VOLUNTEERS (APPLICATIONS & ADMIN CRUD)
// ==========================================

// Public Application Submission
router.post('/volunteers/apply', (req: Request, res: Response) => {
  const {
    full_name, email, phone, city, age, education, occupation,
    skills, areas_of_interest, availability, previous_experience,
    motivation, volunteer_category, photo_url, consent
  } = req.body;

  if (!full_name || !email || !phone || !motivation || !volunteer_category) {
    res.status(400).json({ error: 'Please fill in all mandatory fields.' });
    return;
  }

  if (!consent) {
    res.status(400).json({ error: 'Consent to data handling and volunteer agreement is required.' });
    return;
  }

  const result = db.prepare(`
    INSERT INTO volunteers (
      full_name, email, phone, city, age, education, occupation,
      skills, areas_of_interest, availability, previous_experience,
      motivation, volunteer_category, photo_url, status, admin_notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', '')
  `).run(
    full_name, email, phone, city || '', age || 18, education || '', occupation || '',
    skills || '',
    typeof areas_of_interest === 'string' ? areas_of_interest : JSON.stringify(areas_of_interest || []),
    availability || '', previous_experience || '', motivation, volunteer_category, photo_url || ''
  );

  res.status(201).json({
    success: true,
    id: result.lastInsertRowid,
    message: 'Thank you for your interest in volunteering with us. Our team will contact you soon.'
  });
});

// Admin View Volunteers (Protected)
router.get('/volunteers', authenticateToken, (req: AuthRequest, res: Response) => {
  const { status, category, search } = req.query;
  let query = 'SELECT * FROM volunteers WHERE 1=1';
  const params: any[] = [];

  if (status && status !== 'all') {
    query += ' AND status = ?';
    params.push(status);
  }
  if (category && category !== 'all') {
    query += ' AND volunteer_category = ?';
    params.push(category);
  }
  if (search) {
    query += ' AND (full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR city LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY id DESC';
  const volunteers = db.prepare(query).all(...params);
  res.json(volunteers);
});

router.put('/volunteers/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status, admin_notes } = req.body;

  db.prepare(`
    UPDATE volunteers SET status = ?, admin_notes = ? WHERE id = ?
  `).run(status, admin_notes || '', id);

  const updated = db.prepare('SELECT * FROM volunteers WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/volunteers/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM volunteers WHERE id = ?').run(id);
  res.json({ message: 'Volunteer record deleted successfully.' });
});

// ==========================================
// 9. MEMBERSHIP (APPLICATIONS & ADMIN CRUD)
// ==========================================

// Public Application Submission
router.post('/members/apply', (req: Request, res: Response) => {
  const {
    full_name, date_of_birth, email, phone, location, education,
    occupation, skills, interests, membership_type, photo_url, message, consent
  } = req.body;

  if (!full_name || !email || !phone || !membership_type) {
    res.status(400).json({ error: 'Please provide full name, email, phone, and membership type.' });
    return;
  }

  if (!consent) {
    res.status(400).json({ error: 'Consent to terms and code of conduct is required.' });
    return;
  }

  const result = db.prepare(`
    INSERT INTO members (
      full_name, date_of_birth, email, phone, location, education,
      occupation, skills, interests, membership_type, photo_url, message, status, admin_notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', '')
  `).run(
    full_name, date_of_birth || '', email, phone, location || '', education || '',
    occupation || '', skills || '', interests || '', membership_type, photo_url || '', message || ''
  );

  res.status(201).json({
    success: true,
    id: result.lastInsertRowid,
    message: 'Thank you! Your membership application has been received and is under review.'
  });
});

// Admin View Members (Protected)
router.get('/members', authenticateToken, (req: AuthRequest, res: Response) => {
  const { status, membership_type, search } = req.query;
  let query = 'SELECT * FROM members WHERE 1=1';
  const params: any[] = [];

  if (status && status !== 'all') {
    query += ' AND status = ?';
    params.push(status);
  }
  if (membership_type && membership_type !== 'all') {
    query += ' AND membership_type = ?';
    params.push(membership_type);
  }
  if (search) {
    query += ' AND (full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR location LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY id DESC';
  const members = db.prepare(query).all(...params);
  res.json(members);
});

router.put('/members/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status, admin_notes } = req.body;

  db.prepare(`
    UPDATE members SET status = ?, admin_notes = ? WHERE id = ?
  `).run(status, admin_notes || '', id);

  const updated = db.prepare('SELECT * FROM members WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/members/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM members WHERE id = ?').run(id);
  res.json({ message: 'Member record deleted successfully.' });
});

// ==========================================
// 10. NEWS & ARTICLES
// ==========================================

router.get('/news', (req: Request, res: Response) => {
  const { category, search, published } = req.query;
  let query = 'SELECT * FROM news_posts WHERE 1=1';
  const params: any[] = [];

  if (published !== undefined) {
    query += ' AND published = ?';
    params.push(published === 'true' || published === '1' ? 1 : 0);
  }
  if (category && category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }
  if (search) {
    query += ' AND (title LIKE ? OR summary LIKE ? OR content LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY date DESC, id DESC';
  const posts = db.prepare(query).all(...params);
  res.json(posts);
});

router.get('/news/:slugOrId', (req: Request, res: Response) => {
  const slugOrId = String(req.params.slugOrId);
  let post;
  if (/^\d+$/.test(slugOrId)) {
    post = db.prepare('SELECT * FROM news_posts WHERE id = ?').get(slugOrId) as any;
  } else {
    post = db.prepare('SELECT * FROM news_posts WHERE slug = ?').get(slugOrId) as any;
  }

  if (!post) {
    res.status(404).json({ error: 'Article not found' });
    return;
  }

  // Increment view count
  db.prepare('UPDATE news_posts SET views = views + 1 WHERE id = ?').run(post.id);
  post.views += 1;

  res.json(post);
});

router.post('/news', authenticateToken, (req: AuthRequest, res: Response) => {
  const p = req.body;
  const slug = p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const result = db.prepare(`
    INSERT INTO news_posts (title, slug, category, featured_image, gallery_urls, date, author, summary, content, video_url, published, views)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
  `).run(
    p.title, slug, p.category || 'News', p.featured_image,
    typeof p.gallery_urls === 'string' ? p.gallery_urls : JSON.stringify(p.gallery_urls || []),
    p.date || new Date().toISOString().split('T')[0], p.author || 'Editorial Team',
    p.summary, p.content, p.video_url || '', p.published !== undefined ? (p.published ? 1 : 0) : 1
  );

  const created = db.prepare('SELECT * FROM news_posts WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/news/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const p = req.body;
  const slug = p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  db.prepare(`
    UPDATE news_posts SET
      title = ?, slug = ?, category = ?, featured_image = ?, gallery_urls = ?,
      date = ?, author = ?, summary = ?, content = ?, video_url = ?, published = ?
    WHERE id = ?
  `).run(
    p.title, slug, p.category, p.featured_image,
    typeof p.gallery_urls === 'string' ? p.gallery_urls : JSON.stringify(p.gallery_urls || []),
    p.date, p.author, p.summary, p.content, p.video_url || '',
    p.published ? 1 : 0, id
  );

  const updated = db.prepare('SELECT * FROM news_posts WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/news/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM news_posts WHERE id = ?').run(id);
  res.json({ message: 'News post deleted successfully.' });
});

// ==========================================
// 11. IMPACT STATISTICS
// ==========================================

router.get('/impact-stats', (req: Request, res: Response) => {
  const stats = db.prepare('SELECT * FROM impact_stats ORDER BY order_index ASC, id ASC').all();
  res.json(stats);
});

router.post('/impact-stats', authenticateToken, (req: AuthRequest, res: Response) => {
  const { stat_key, label, value, numeric_value, prefix, suffix, icon, description, order_index } = req.body;
  const result = db.prepare(`
    INSERT INTO impact_stats (stat_key, label, value, numeric_value, prefix, suffix, icon, description, order_index)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(stat_key, label, value, numeric_value || 0, prefix || '', suffix || '', icon || 'Award', description || '', order_index || 0);

  const created = db.prepare('SELECT * FROM impact_stats WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/impact-stats/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { stat_key, label, value, numeric_value, prefix, suffix, icon, description, order_index } = req.body;

  db.prepare(`
    UPDATE impact_stats SET
      stat_key = ?, label = ?, value = ?, numeric_value = ?, prefix = ?,
      suffix = ?, icon = ?, description = ?, order_index = ?
    WHERE id = ?
  `).run(stat_key, label, value, numeric_value, prefix || '', suffix || '', icon, description, order_index, id);

  const updated = db.prepare('SELECT * FROM impact_stats WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/impact-stats/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM impact_stats WHERE id = ?').run(id);
  res.json({ message: 'Impact stat deleted successfully.' });
});

// ==========================================
// 12. TESTIMONIALS
// ==========================================

router.get('/testimonials', (req: Request, res: Response) => {
  const testimonials = db.prepare('SELECT * FROM testimonials ORDER BY id DESC').all();
  res.json(testimonials);
});

router.post('/testimonials', authenticateToken, (req: AuthRequest, res: Response) => {
  const { name, role, photo_url, quote, project_context, rating } = req.body;
  const result = db.prepare(`
    INSERT INTO testimonials (name, role, photo_url, quote, project_context, rating)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(name, role, photo_url || '', quote, project_context || '', rating || 5);

  const created = db.prepare('SELECT * FROM testimonials WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/testimonials/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name, role, photo_url, quote, project_context, rating } = req.body;

  db.prepare(`
    UPDATE testimonials SET
      name = ?, role = ?, photo_url = ?, quote = ?, project_context = ?, rating = ?
    WHERE id = ?
  `).run(name, role, photo_url, quote, project_context, rating, id);

  const updated = db.prepare('SELECT * FROM testimonials WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/testimonials/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM testimonials WHERE id = ?').run(id);
  res.json({ message: 'Testimonial deleted successfully.' });
});

// ==========================================
// 13. CONTACT INQUIRIES
// ==========================================

router.post('/contact', (req: Request, res: Response) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    res.status(400).json({ error: 'Name, email, subject, and message are required.' });
    return;
  }

  const result = db.prepare(`
    INSERT INTO contact_messages (name, email, phone, subject, message, status)
    VALUES (?, ?, ?, ?, ?, 'unread')
  `).run(name, email, phone || '', subject, message);

  res.status(201).json({
    success: true,
    id: result.lastInsertRowid,
    message: 'Thank you for reaching out! Our team has received your message and will respond promptly.'
  });
});

router.get('/contact', authenticateToken, (req: AuthRequest, res: Response) => {
  const { status } = req.query;
  let query = 'SELECT * FROM contact_messages WHERE 1=1';
  const params: any[] = [];

  if (status && status !== 'all') {
    query += ' AND status = ?';
    params.push(status);
  }

  query += ' ORDER BY id DESC';
  const messages = db.prepare(query).all(...params);
  res.json(messages);
});

router.put('/contact/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  db.prepare('UPDATE contact_messages SET status = ? WHERE id = ?').run(status, id);
  const updated = db.prepare('SELECT * FROM contact_messages WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/contact/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  db.prepare('DELETE FROM contact_messages WHERE id = ?').run(id);
  res.json({ message: 'Message deleted successfully.' });
});

// ==========================================
// 14. ADMIN OVERVIEW METRICS
// ==========================================

router.get('/admin/overview', authenticateToken, (req: AuthRequest, res: Response) => {
  const volunteerStats = db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending
    FROM volunteers
  `).get() as any;

  const memberStats = db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending
    FROM members
  `).get() as any;

  const contactStats = db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN status = 'unread' THEN 1 ELSE 0 END) as unread
    FROM contact_messages
  `).get() as any;

  const projectsCount = db.prepare('SELECT COUNT(*) as count FROM projects').get() as any;
  const eventsCount = db.prepare('SELECT COUNT(*) as count FROM events').get() as any;
  const newsCount = db.prepare('SELECT COUNT(*) as count FROM news_posts').get() as any;

  const recentVolunteers = db.prepare('SELECT id, full_name, email, volunteer_category, status, created_at FROM volunteers ORDER BY id DESC LIMIT 5').all();
  const recentMessages = db.prepare('SELECT id, name, email, subject, status, created_at FROM contact_messages ORDER BY id DESC LIMIT 5').all();

  res.json({
    volunteers: { total: volunteerStats.total || 0, pending: volunteerStats.pending || 0 },
    members: { total: memberStats.total || 0, pending: memberStats.pending || 0 },
    messages: { total: contactStats.total || 0, unread: contactStats.unread || 0 },
    projects: projectsCount.count || 0,
    events: eventsCount.count || 0,
    news: newsCount.count || 0,
    recentVolunteers,
    recentMessages
  });
});

// ==========================================
// 15. FILE UPLOAD ENDPOINT
// ==========================================

router.post('/upload', upload.single('file'), (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded.' });
    return;
  }

  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({
    url: fileUrl,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    size: req.file.size
  });
});

export default router;
