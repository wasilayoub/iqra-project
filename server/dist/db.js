"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initDatabase = initDatabase;
const better_sqlite3_1 = __importDefault(require("better-sqlite3"));
const path_1 = __importDefault(require("path"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const dbPath = path_1.default.resolve(__dirname, '../../database.sqlite');
const db = new better_sqlite3_1.default(dbPath);
// Enable WAL mode for performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
function initDatabase() {
    // Create tables
    db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS org_settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      org_name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      short_intro TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      country TEXT NOT NULL,
      address TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      office_hours TEXT NOT NULL,
      map_embed_url TEXT NOT NULL,
      instagram_url TEXT NOT NULL,
      facebook_url TEXT NOT NULL,
      linkedin_url TEXT NOT NULL,
      youtube_url TEXT NOT NULL,
      donation_info TEXT NOT NULL,
      bank_details TEXT NOT NULL,
      tax_exemption_note TEXT NOT NULL,
      about_who_we_are TEXT NOT NULL,
      about_story TEXT NOT NULL,
      about_why_started TEXT NOT NULL,
      about_mission TEXT NOT NULL,
      about_vision TEXT NOT NULL,
      about_values TEXT NOT NULL,
      about_objectives TEXT NOT NULL,
      about_work_areas TEXT NOT NULL,
      about_communities_served TEXT NOT NULL,
      whatsapp_qr_url TEXT DEFAULT '',
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS founder_profile (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      designation TEXT NOT NULL,
      photo_url TEXT NOT NULL,
      phone TEXT DEFAULT '',
      instagram_url TEXT DEFAULT '',
      bio TEXT NOT NULL,
      education TEXT NOT NULL,
      experience TEXT NOT NULL,
      founding_story TEXT NOT NULL,
      vision TEXT NOT NULL,
      message_to_youth TEXT NOT NULL,
      quote TEXT NOT NULL,
      order_index INTEGER DEFAULT 0,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      position TEXT NOT NULL,
      category TEXT NOT NULL,
      photo_url TEXT NOT NULL,
      bio TEXT NOT NULL,
      responsibilities TEXT NOT NULL,
      skills TEXT NOT NULL,
      social_linkedin TEXT,
      social_twitter TEXT,
      order_index INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT NOT NULL,
      gallery_urls TEXT DEFAULT '[]',
      date TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT NOT NULL,
      objective TEXT NOT NULL,
      volunteers_count INTEGER DEFAULT 0,
      beneficiaries_count INTEGER DEFAULT 0,
      results_impact TEXT NOT NULL,
      video_url TEXT,
      status TEXT DEFAULT 'Active',
      featured INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      location TEXT NOT NULL,
      image_url TEXT NOT NULL,
      description TEXT NOT NULL,
      organizer TEXT NOT NULL,
      max_participants INTEGER DEFAULT 100,
      current_participants INTEGER DEFAULT 0,
      status TEXT DEFAULT 'upcoming',
      results_summary TEXT,
      gallery_urls TEXT DEFAULT '[]',
      featured INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS event_registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      age INTEGER NOT NULL,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (event_id) REFERENCES events (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS gallery_albums (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT NOT NULL,
      cover_image TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      album_id INTEGER NOT NULL,
      media_type TEXT DEFAULT 'photo',
      media_url TEXT NOT NULL,
      caption TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (album_id) REFERENCES gallery_albums (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS volunteers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      age INTEGER NOT NULL,
      education TEXT NOT NULL,
      occupation TEXT NOT NULL,
      skills TEXT NOT NULL,
      areas_of_interest TEXT NOT NULL,
      availability TEXT NOT NULL,
      previous_experience TEXT,
      motivation TEXT NOT NULL,
      volunteer_category TEXT NOT NULL,
      photo_url TEXT,
      status TEXT DEFAULT 'pending',
      admin_notes TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      date_of_birth TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      location TEXT NOT NULL,
      education TEXT NOT NULL,
      occupation TEXT NOT NULL,
      skills TEXT NOT NULL,
      interests TEXT NOT NULL,
      membership_type TEXT NOT NULL,
      photo_url TEXT,
      message TEXT,
      status TEXT DEFAULT 'pending',
      admin_notes TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS news_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      featured_image TEXT NOT NULL,
      gallery_urls TEXT DEFAULT '[]',
      date TEXT NOT NULL,
      author TEXT NOT NULL,
      summary TEXT NOT NULL,
      content TEXT NOT NULL,
      video_url TEXT,
      published INTEGER DEFAULT 1,
      views INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS impact_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      stat_key TEXT UNIQUE NOT NULL,
      label TEXT NOT NULL,
      value TEXT NOT NULL,
      numeric_value INTEGER NOT NULL,
      prefix TEXT DEFAULT '',
      suffix TEXT DEFAULT '',
      icon TEXT NOT NULL,
      description TEXT NOT NULL,
      order_index INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      photo_url TEXT NOT NULL,
      quote TEXT NOT NULL,
      project_context TEXT NOT NULL,
      rating INTEGER DEFAULT 5,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT DEFAULT 'unread',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
    try {
        db.exec("ALTER TABLE founder_profile ADD COLUMN order_index INTEGER DEFAULT 0");
    }
    catch (e) {
        // Column already exists
    }
    try {
        db.exec("ALTER TABLE founder_profile ADD COLUMN phone TEXT DEFAULT ''");
    }
    catch (e) {
        // Column already exists
    }
    try {
        db.exec("ALTER TABLE founder_profile ADD COLUMN instagram_url TEXT DEFAULT ''");
    }
    catch (e) {
        // Column already exists
    }
    try {
        db.exec("ALTER TABLE org_settings ADD COLUMN whatsapp_qr_url TEXT DEFAULT ''");
    }
    catch (e) {
        // Column already exists
    }
    seedInitialData();
}
function seedInitialData() {
    // Check admin
    const adminCount = db.prepare('SELECT COUNT(*) as count FROM admins').get();
    if (adminCount.count === 0) {
        const passwordHash = bcryptjs_1.default.hashSync('admin123', 10);
        db.prepare(`
      INSERT INTO admins (email, password_hash, name, role)
      VALUES (?, ?, ?, ?)
    `).run('admin@zariya.org', passwordHash, 'Organisation Administrator', 'superadmin');
        console.log('Seeded default admin user: admin@zariya.org / admin123');
    }
    // Check Settings
    const settingsCount = db.prepare('SELECT COUNT(*) as count FROM org_settings').get();
    if (settingsCount.count === 0) {
        db.prepare(`
      INSERT INTO org_settings (
        org_name, tagline, short_intro, city, state, country, address, email, phone, office_hours,
        map_embed_url, instagram_url, facebook_url, linkedin_url, youtube_url,
        donation_info, bank_details, tax_exemption_note,
        about_who_we_are, about_story, about_why_started, about_mission, about_vision,
        about_values, about_objectives, about_work_areas, about_communities_served,
        whatsapp_qr_url
      ) VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?
      )
    `).run('ZARIYA', 'The Unseen Hands • Empowering Lives, Transforming Communities', 'ZARIYA (The Unseen Hands) is a grassroots non-profit youth organization and foundation dedicated to serving as a bridge of hope, empowering underserved young minds, providing education, health support, and transforming communities.', 'London', 'Greater London', 'United Kingdom', '124 Community Way, Youth Hub Suite 4B, London, UK', 'contact@zariya.org', '+44 20 7946 0912', 'Mon - Sat: 9:00 AM - 6:00 PM (GMT)', 'https://maps.google.com/maps?q=London&t=&z=13&ie=UTF8&iwloc=&output=embed', 'https://instagram.com/zariyafoundation', 'https://facebook.com/zariyafoundation', 'https://linkedin.com/company/zariya-foundation', 'https://youtube.com/@zariyafoundation', 'Your generous contribution directly funds youth leadership bootcamps, digital literacy labs, clean energy projects, and emergency student grants. Every rupee is audited and 100% transparent.', 'Bank Name: State Bank of India\nAccount Name: ZARIYA Youth Foundation\nAccount Number: 389201928301\nIFSC Code: SBIN0001234\nUPI ID: zariya@upi', 'Official registered charity and non-profit organization status. Donations are tax-deductible where applicable by national law.', 'ZARIYA (The Unseen Hands) is a dynamic youth-driven non-profit collective founded to bridge educational, socio-economic, and leadership disparities in underserved urban and rural communities. We unite ambitious young changemakers to build sustainable solutions for local challenges.', 'Established in 2020 by a cohort of passionate university graduates and community organizers, our journey began with a single weekend reading club in a local community center. Over the years, the initiative scaled into an international movement reaching thousands of young minds with impactful programs in coding, vocational training, and green action.', 'We witnessed firsthand how brilliant young minds lacked mentorship, equal opportunities, and platforms to express their potential. We started ZARIYA to replace barriers with open doors, offering mentorship, resources, and real-world leadership opportunities.', 'To nurture, educate, and empower young leaders from diverse backgrounds with the skills, empathy, and resources needed to lead systemic community transformation.', 'A world where every young person has unfettered access to world-class education, ethical leadership pathways, and the agency to shape an equitable, sustainable future.', '["Integrity & Ethical Leadership", "Inclusive Empowerment", "Radical Empathy", "Innovation & Action", "Community Stewardship", "Transparency & Accountability"]', '["Train 25,000 youth in modern leadership and digital skills by 2030", "Establish 50 community learning and innovation pods", "Mobilize over 10,000 active civic volunteers across regional chapters", "Plant 100,000 trees through youth-driven climate restoration campaigns"]', '["Quality Education & Digital Literacy", "Youth Leadership & Mentorship", "Environmental Action & Climate Resilience", "Health, Mental Wellness & Sports", "Women & Girls Skill Empowerment", "Civic Engagement & Community Relief"]', '["Underserved urban neighborhoods", "Rural schools lacking digital infrastructure", "High school and university students seeking career mentorship", "Local grassroots community groups and families in transition"]', '');
    }
    // Check Founders (Ensure 3 Founders)
    const founderCount = db.prepare('SELECT COUNT(*) as count FROM founder_profile').get();
    if (founderCount.count < 3) {
        db.prepare('DELETE FROM founder_profile').run();
        const insertFounder = db.prepare(`
      INSERT INTO founder_profile (
        name, designation, photo_url, phone, instagram_url, bio, education, experience,
        founding_story, vision, message_to_youth, quote, order_index
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        const foundersData = [
            {
                name: 'Dr. Zainab Tariq Al-Mansoor',
                designation: 'Co-Founder & Executive President',
                photo_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
                phone: '+91 98765 43210',
                instagram_url: 'https://instagram.com/dr.zainab.mansoor',
                bio: 'Dr. Zainab is a social entrepreneur, educator, and youth policy advocate who has dedicated over a decade to youth empowerment, digital access, and community development. She has advised international youth forums and led grassroots education initiatives across multiple regions.',
                education: 'Ph.D. in Educational Leadership & Public Policy (University of Oxford); M.Sc. in International Development (LSE); B.A. in Social Sciences.',
                experience: '12+ years leading international NGOs, managing community-based youth education initiatives, and building digital literacy curricula across 15+ developing regions.',
                founding_story: 'During her early fieldwork, Zainab encountered countless young people brimming with brilliance and creative ideas but crippled by a lack of institutional support and mentorship. She co-founded ZARIYA in 2020 to build a permanent launchpad for youth-led progress.',
                vision: 'I envision a generation of youth who do not wait for the future to happen to them, but actively design it with empathy, courage, and scientific rigor. Our foundation exists to give you the platform, the tools, and the team to make that possible.',
                message_to_youth: 'To every young person reading this: your age is not a limitation; it is your greatest catalyst for disruption. Never let anyone convince you that you must wait until tomorrow to lead. The world needs your unique perspective, your unyielding energy, and your compassion today.',
                quote: 'Empower a single young mind with knowledge and purpose, and you ignite a chain reaction that elevates entire generations.',
                order_index: 1
            },
            {
                name: 'Syed Hamza Farooq',
                designation: 'Co-Founder & Vice President (Operations & Outreach)',
                photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
                phone: '+91 98765 43211',
                instagram_url: 'https://instagram.com/hamza.farooq.zariya',
                bio: 'Hamza is an operations strategist and grassroots mobilizer who has spearheaded community development networks, emergency response pods, and cross-city youth chapters with exceptional logistical precision.',
                education: 'M.B.A. in Operations & Social Enterprise (INSEAD); B.Tech in Civil & Environmental Engineering.',
                experience: '10+ years managing large-scale non-profit logistical networks, grassroots disaster relief operations, and youth vocational training hubs.',
                founding_story: 'Witnessing systemic delays and bureaucratic friction in traditional community aid, Hamza partnered with Zainab and Amina to engineer an agile, youth-powered action network that reaches grassroots families directly.',
                vision: 'To expand our active volunteer hubs across 100+ cities, ensuring rapid grassroots response, environmental restoration, and hyper-local youth mentorship pods.',
                message_to_youth: 'Real impact does not start in distant boardrooms; it starts on your street, in your classroom, and with your willingness to show up for others with integrity.',
                quote: 'Action is the bedrock of transformation. Small, persistent deeds by passionate youth compound into historical change.',
                order_index: 2
            },
            {
                name: 'Amina Noor',
                designation: 'Co-Founder & Head of Strategy & Talent',
                photo_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
                phone: '+91 98765 43212',
                instagram_url: 'https://instagram.com/amina.noor.lead',
                bio: 'Amina is an organizational psychologist and youth mentor specializing in leadership incubation, gender equity in education, and holistic student welfare programs.',
                education: 'M.Sc. in Organizational Psychology (Harvard University); B.A. in Behavioral Economics.',
                experience: '9+ years incubating youth leadership frameworks, designing student mental health programs, and directing women empowerment initiatives.',
                founding_story: 'Amina recognized that technical education alone is insufficient without emotional resilience and character mentorship. She co-founded the organization to nurture holistic leaders with high empathy and courage.',
                vision: 'To cultivate compassionate, ethical leaders who champion social justice, mental wellness, and gender inclusivity across every community.',
                message_to_youth: 'Believe fiercely in your inner voice. When you align your talents with service to humanity, there is no obstacle you cannot overcome.',
                quote: 'Leadership is not a title you receive; it is the courage to stand up, listen deeply, and lift others up alongside you.',
                order_index: 3
            }
        ];
        foundersData.forEach(f => {
            insertFounder.run(f.name, f.designation, f.photo_url, f.phone, f.instagram_url, f.bio, f.education, f.experience, f.founding_story, f.vision, f.message_to_youth, f.quote, f.order_index);
        });
    }
    // Check Team Members (Divided into Core Members, Executive Members, Volunteers)
    const teamCategoriesCount = db.prepare(`
    SELECT COUNT(*) as count FROM team_members 
    WHERE category IN ('Core Members', 'Executive Members', 'Volunteers')
  `).get();
    if (teamCategoriesCount.count < 12) {
        db.prepare('DELETE FROM team_members').run();
        const members = [
            // 1. CORE MEMBERS
            {
                name: 'Dr. Zainab Tariq Al-Mansoor',
                position: 'Founder & Executive President',
                category: 'Core Members',
                photo_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
                bio: 'Visionary educator and social policy advocate with a passion for grassroots youth transformation and leadership development.',
                responsibilities: 'Strategic governance, global partnerships, and institutional vision.',
                skills: 'Strategic Planning, Public Policy, Non-Profit Governance',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 1
            },
            {
                name: 'Syed Hamza Farooq',
                position: 'Vice President & Operations Head',
                category: 'Core Members',
                photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
                bio: 'Operations strategist experienced in scaling non-profit projects, emergency relief pods, and grassroots logistical frameworks.',
                responsibilities: 'Day-to-day operations, project logistics, and regional chapters oversight.',
                skills: 'Project Management, Operations Scaling, Budgeting',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 2
            },
            {
                name: 'Amina Noor',
                position: 'General Secretary & Talent Director',
                category: 'Core Members',
                photo_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
                bio: 'Organizational psychologist and human resources specialist focused on talent development, mentorship, and ethical leadership.',
                responsibilities: 'Internal governance, member records, regulatory compliance, and community strategy.',
                skills: 'Organizational Governance, Compliance, Team Leadership',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 3
            },
            {
                name: 'Rayyan Malik',
                position: 'Treasurer & Chief Financial Controller',
                category: 'Core Members',
                photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
                bio: 'Chartered accountant ensuring rigorous fiscal transparency, auditing, grant compliance, and non-profit allocation.',
                responsibilities: 'Financial reporting, audit compliance, donation tracking, and annual budgeting.',
                skills: 'Financial Audit, Non-Profit Accounting, Tax Compliance',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 4
            },
            // 2. EXECUTIVE MEMBERS
            {
                name: 'Sophia Patel',
                position: 'Executive Director of Educational Programs',
                category: 'Executive Members',
                photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
                bio: 'Curriculum designer with 8 years of experience building youth leadership, digital literacy, and STEM bootcamps.',
                responsibilities: 'Curriculum delivery, educational partnerships, workshop facilitation.',
                skills: 'Curriculum Design, Agile Program Delivery, STEM Education',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 5
            },
            {
                name: 'Bilal Siddiqui',
                position: 'Executive Director of Technology & Innovation',
                category: 'Executive Members',
                photo_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
                bio: 'Full-stack software engineer leading digital platforms, member portals, data privacy, and student coding labs.',
                responsibilities: 'Web infrastructure, platform security, data systems, digital literacy mentorship.',
                skills: 'Full Stack Engineering, Cloud Architecture, Cyber Security',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 6
            },
            {
                name: 'Fatima Zahra',
                position: 'Executive Lead for Media & Communications',
                category: 'Executive Members',
                photo_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
                bio: 'Digital storyteller and brand strategist dedicated to amplifying grassroots success stories and campaigns.',
                responsibilities: 'Social media campaigns, press relations, digital content creation, photography direction.',
                skills: 'Storytelling, Social Media Marketing, PR, Video Production',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 7
            },
            {
                name: 'Zaid Al-Hassan',
                position: 'Executive Lead for Strategic Partnerships',
                category: 'Executive Members',
                photo_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
                bio: 'Alliance builder connecting NGO programs with institutional donors, university chapters, and civic authorities.',
                responsibilities: 'Corporate partnerships, grant management, donor reporting, and institutional outreach.',
                skills: 'Partnership Building, Grant Writing, Stakeholder Relations',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 8
            },
            // 3. VOLUNTEERS
            {
                name: 'Ibrahim Khalil',
                position: 'Lead Volunteer Coordinator & Field Mobilizer',
                category: 'Volunteers',
                photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
                bio: 'Passionate community organizer managing volunteer onboarding, regional retention, safety orientations, and field welfare.',
                responsibilities: 'Volunteer recruitment, field deployment, shift scheduling, safety training.',
                skills: 'Volunteer Mobilization, Community Building, Event Logistics',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 9
            },
            {
                name: 'Mariam Farooqi',
                position: 'Youth Outreach & Mentorship Volunteer Lead',
                category: 'Volunteers',
                photo_url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
                bio: 'University peer mentor organizing school visits, girls career workshops, and textbook donation circles.',
                responsibilities: 'High school outreach, peer mentoring coordination, career guidance workshops.',
                skills: 'Student Engagement, Public Speaking, Youth Mentorship',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 10
            },
            {
                name: 'Daniyal Tariq',
                position: 'Green Initiative & Climate Action Volunteer Lead',
                category: 'Volunteers',
                photo_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
                bio: 'Environmental science student mobilizing youth for urban tree plantations, waste cleanups, and eco-workshops.',
                responsibilities: 'Plantation drive execution, sapling sourcing, eco-volunteers team coordination.',
                skills: 'Environmental Advocacy, Field Mobilization, Event Operations',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 11
            },
            {
                name: 'Ayesha Siddiqui',
                position: 'Healthcare & Community Literacy Volunteer Lead',
                category: 'Volunteers',
                photo_url: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80',
                bio: 'Medical student coordinating weekend health awareness camps, first aid trainings, and children reading circles.',
                responsibilities: 'Community health checkups organization, children tutoring volunteer shifts.',
                skills: 'Healthcare Support, Community Teaching, Volunteer Coordination',
                social_linkedin: 'https://linkedin.com',
                social_twitter: 'https://twitter.com',
                order_index: 12
            }
        ];
        const insertMember = db.prepare(`
      INSERT INTO team_members (name, position, category, photo_url, bio, responsibilities, skills, social_linkedin, social_twitter, order_index)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        members.forEach(m => insertMember.run(m.name, m.position, m.category, m.photo_url, m.bio, m.responsibilities, m.skills, m.social_linkedin, m.social_twitter, m.order_index));
    }
    // Check Impact Stats
    const statsCount = db.prepare('SELECT COUNT(*) as count FROM impact_stats').get();
    if (statsCount.count === 0) {
        const stats = [
            { stat_key: 'youth_reached', label: 'Youth Reached', value: '5,000+', numeric_value: 5000, prefix: '', suffix: '+', icon: 'Users', description: 'Empowered through workshops, mentoring, and skill development', order_index: 1 },
            { stat_key: 'volunteers', label: 'Active Volunteers', value: '1,200+', numeric_value: 1200, prefix: '', suffix: '+', icon: 'HeartHandshake', description: 'Passionate changemakers serving across local communities', order_index: 2 },
            { stat_key: 'events_conducted', label: 'Events Conducted', value: '120+', numeric_value: 120, prefix: '', suffix: '+', icon: 'Calendar', description: 'Conferences, bootcamps, community drives, and panel forums', order_index: 3 },
            { stat_key: 'community_projects', label: 'Community Projects', value: '35+', numeric_value: 35, prefix: '', suffix: '+', icon: 'Layers', description: 'Impactful long-term grassroots and environmental initiatives', order_index: 4 },
            { stat_key: 'trees_planted', label: 'Trees Planted', value: '15,000+', numeric_value: 15000, prefix: '', suffix: '+', icon: 'TreePine', description: 'Planted across urban green belts and degraded rural lands', order_index: 5 },
            { stat_key: 'students_supported', label: 'Students Supported', value: '2,400+', numeric_value: 2400, prefix: '', suffix: '+', icon: 'GraduationCap', description: 'Received educational sponsorships, textbooks, and laptops', order_index: 6 },
            { stat_key: 'communities_reached', label: 'Communities Reached', value: '45+', numeric_value: 45, prefix: '', suffix: '+', icon: 'MapPin', description: 'Neighborhoods and rural clusters transformed with local hubs', order_index: 7 },
            { stat_key: 'hours_volunteered', label: 'Volunteer Hours Logged', value: '48,000+', numeric_value: 48000, prefix: '', suffix: '+', icon: 'Clock', description: 'Dedicated by youth leaders in field initiatives and mentorship', order_index: 8 }
        ];
        const insertStat = db.prepare(`
      INSERT INTO impact_stats (stat_key, label, value, numeric_value, prefix, suffix, icon, description, order_index)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        stats.forEach(s => insertStat.run(s.stat_key, s.label, s.value, s.numeric_value, s.prefix, s.suffix, s.icon, s.description, s.order_index));
    }
    // Check Projects
    const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get();
    if (projectCount.count === 0) {
        const projects = [
            {
                title: 'Digital Literacy & Code Lab for Underserved Youth',
                slug: 'digital-literacy-code-lab',
                category: 'Education',
                image_url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([
                    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80'
                ]),
                date: '2024 - Present',
                location: 'Urban Youth Hub, London',
                description: 'A comprehensive 16-week intensive bootcamp delivering practical software coding, web design, and cyber safety training to youth from low-income households.',
                objective: 'Bridge the technological divide and equip 500+ disadvantaged teenagers with market-ready digital skills for modern careers.',
                volunteers_count: 45,
                beneficiaries_count: 620,
                results_impact: '92% of graduates built live portfolio websites; 34 participants secured tech apprenticeships and internships within 6 months.',
                video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                status: 'Active',
                featured: 1
            },
            {
                title: 'Urban Canopy & Green Neighborhood Initiative',
                slug: 'urban-canopy-green-initiative',
                category: 'Environment',
                image_url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([
                    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
                ]),
                date: '2023 - Present',
                location: 'Regional Parks & Schools',
                description: 'Youth-led ecological restoration project planting native trees, building community organic vegetable gardens, and conducting recycling workshops in public schools.',
                objective: 'Foster environmental stewardship and plant 20,000 trees while teaching organic food cultivation and climate resilience.',
                volunteers_count: 180,
                beneficiaries_count: 4500,
                results_impact: 'Over 15,000 saplings planted across 12 urban sectors; 6 community gardens established providing fresh produce to local food banks.',
                video_url: '',
                status: 'Active',
                featured: 1
            },
            {
                title: 'Youth Leadership & Civic Action Academy',
                slug: 'youth-leadership-civic-academy',
                category: 'Youth Development',
                image_url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([
                    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80'
                ]),
                date: '2022 - Present',
                location: 'Community Center & Online',
                description: 'Mentorship and public speaking residency pairing high schoolers with seasoned industry leaders, policymakers, and civic innovators.',
                objective: 'Empower emerging youth leaders with public speaking, policy debate, critical thinking, and social enterprise design competencies.',
                volunteers_count: 60,
                beneficiaries_count: 850,
                results_impact: 'Conducted 24 workshops; participants launched 18 autonomous community micro-projects impacting their immediate neighborhoods.',
                video_url: '',
                status: 'Active',
                featured: 1
            },
            {
                title: 'SheLeads: Women in STEM & Skill Empowerment',
                slug: 'sheleads-women-stem-empowerment',
                category: 'Women Empowerment',
                image_url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
                ]),
                date: '2023 - Present',
                location: 'Tech Hub & Virtual',
                description: 'Dedicated fellowship providing scholarships, technical training, and one-on-one executive mentorship for young women entering science and engineering.',
                objective: 'Increase female representation in tech careers and entrepreneurship through funded certifications and supportive networks.',
                volunteers_count: 35,
                beneficiaries_count: 380,
                results_impact: 'Awarded 120 professional cloud and data certifications; 85% of fellows completed technical projects with industry partners.',
                video_url: '',
                status: 'Active',
                featured: 0
            },
            {
                title: 'Warmth & Nutrition Winter Relief Campaign',
                slug: 'winter-relief-campaign',
                category: 'Community Service',
                image_url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([
                    'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80'
                ]),
                date: 'Annual Winter Program',
                location: 'Metropolitan Area',
                description: 'Emergency community aid distribution providing thermal apparel, hygiene packages, hot meals, and grocery boxes to vulnerable families and shelters.',
                objective: 'Ensure zero vulnerable families suffer from cold and food insecurity during winter months through targeted volunteer distribution.',
                volunteers_count: 140,
                beneficiaries_count: 3200,
                results_impact: 'Distributed 2,500 emergency winter kits and over 10,000 warm meals across 15 community shelters.',
                video_url: '',
                status: 'Completed',
                featured: 0
            },
            {
                title: 'MindMatters: Youth Mental Health & Wellness Circles',
                slug: 'mindmatters-mental-health-circles',
                category: 'Health Awareness',
                image_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([]),
                date: '2024 - Present',
                location: 'Youth Community Hubs',
                description: 'Peer-to-peer listening spaces, certified counselor webinars, mindfulness sessions, and de-stigmatization campaigns for adolescents.',
                objective: 'Provide safe, accessible mental health support and emotional resilience toolkits to students facing academic and social pressure.',
                volunteers_count: 25,
                beneficiaries_count: 1100,
                results_impact: 'Trained 60 peer support ambassadors across 10 high schools; hosted 40 facilitated wellness circles.',
                video_url: '',
                status: 'Active',
                featured: 0
            }
        ];
        const insertProject = db.prepare(`
      INSERT INTO projects (title, slug, category, image_url, gallery_urls, date, location, description, objective, volunteers_count, beneficiaries_count, results_impact, video_url, status, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        projects.forEach(p => insertProject.run(p.title, p.slug, p.category, p.image_url, p.gallery_urls, p.date, p.location, p.description, p.objective, p.volunteers_count, p.beneficiaries_count, p.results_impact, p.video_url, p.status, p.featured));
    }
    // Check Events
    const eventsCount = db.prepare('SELECT COUNT(*) as count FROM events').get();
    if (eventsCount.count === 0) {
        const events = [
            {
                title: 'Annual Youth Leadership & Social Innovation Summit 2026',
                slug: 'youth-leadership-summit-2026',
                date: '2026-09-20',
                time: '10:00 AM - 5:00 PM BST',
                location: 'Central Conference Center & Live Stream, London',
                image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
                description: 'Our flagship annual gathering bringing together 300+ youth delegates, visionary keynote speakers, workshop facilitators, and social venture mentors to collaborate on community solutions.',
                organizer: 'IQRA Leadership Committee',
                max_participants: 300,
                current_participants: 184,
                status: 'upcoming',
                results_summary: '',
                gallery_urls: JSON.stringify([]),
                featured: 1
            },
            {
                title: 'Community Clean-Up & Tree Plantation Mega Drive',
                slug: 'community-cleanup-tree-plantation-2026',
                date: '2026-10-05',
                time: '9:00 AM - 1:00 PM BST',
                location: 'Riverbank Green Corridor, London',
                image_url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
                description: 'Join hands with fellow youth volunteers for an energetic morning of riverbank debris removal, tree planting, and recycling awareness booths.',
                organizer: 'Eco Action Youth Team',
                max_participants: 150,
                current_participants: 92,
                status: 'upcoming',
                results_summary: '',
                gallery_urls: JSON.stringify([]),
                featured: 1
            },
            {
                title: 'HackForGood: 48-Hour Youth Social Tech Hackathon',
                slug: 'hackforgood-youth-hackathon-2026',
                date: '2026-11-14',
                time: 'Friday 6:00 PM - Sunday 6:00 PM',
                location: 'Tech Hub Innovation Labs, London',
                image_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
                description: 'Collaborative codefest for student developers, designers, and innovators to build working software prototypes addressing education and climate challenges.',
                organizer: 'IQRA Tech Fellowship',
                max_participants: 100,
                current_participants: 67,
                status: 'upcoming',
                results_summary: '',
                gallery_urls: JSON.stringify([]),
                featured: 0
            },
            {
                title: 'Youth Career Mentorship & Professional Networking Gala',
                slug: 'career-mentorship-gala-2025',
                date: '2025-11-18',
                time: '2:00 PM - 7:00 PM GMT',
                location: 'Grand Hall, London',
                image_url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
                description: 'An inspiring evening pairing 200 high school and college students with corporate, medical, and engineering executives for resume reviews and career guidance.',
                organizer: 'Mentorship Taskforce',
                max_participants: 200,
                current_participants: 200,
                status: 'completed',
                results_summary: 'Over 200 youth attended; 45 formal mentorship contracts established with industry mentors.',
                gallery_urls: JSON.stringify([
                    'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
                ]),
                featured: 0
            }
        ];
        const insertEvent = db.prepare(`
      INSERT INTO events (title, slug, date, time, location, image_url, description, organizer, max_participants, current_participants, status, results_summary, gallery_urls, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        events.forEach(e => insertEvent.run(e.title, e.slug, e.date, e.time, e.location, e.image_url, e.description, e.organizer, e.max_participants, e.current_participants, e.status, e.results_summary, e.gallery_urls, e.featured));
    }
    // Check Gallery Albums
    const albumCount = db.prepare('SELECT COUNT(*) as count FROM gallery_albums').get();
    if (albumCount.count === 0) {
        const albums = [
            {
                title: 'Youth Leadership & Innovation Summit',
                category: 'Events',
                date: '2025-10-15',
                location: 'City Conference Hall',
                description: 'Highlights from keynotes, interactive youth workshops, and the social enterprise award ceremony.',
                cover_image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
                items: [
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', caption: 'Keynote address to 300 delegates' },
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80', caption: 'Youth breakout debate on sustainable city policies' },
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80', caption: 'Delegates celebrating team achievement' }
                ]
            },
            {
                title: 'Eco Action: Tree Plantation & Urban Forest',
                category: 'Environmental Activities',
                date: '2025-06-22',
                location: 'Greenwood Reserve',
                description: 'Volunteers and local school children collaborating to plant 1,500 native saplings.',
                cover_image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
                items: [
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80', caption: 'Volunteers preparing organic soil beds' },
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', caption: 'Planting oak and cedar saplings' },
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', caption: 'Aerial view of the reforested section' }
                ]
            },
            {
                title: 'Youth Coding Bootcamp & Robotics Showcase',
                category: 'Youth Activities',
                date: '2025-08-10',
                location: 'Community Tech Pod',
                description: 'Students presenting web applications and interactive robotics projects to parents and tech mentors.',
                cover_image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
                items: [
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80', caption: 'Student showcasing full-stack web project' },
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80', caption: 'Pair programming and debugging session' }
                ]
            },
            {
                title: 'Community Food Drive & Warmth Aid',
                category: 'Community Service',
                date: '2025-12-20',
                location: 'East District Hub',
                description: 'Packaging and distributing essential winter nutrition and warmth supplies to 500 families.',
                cover_image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
                items: [
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80', caption: 'Volunteers sorting fresh nutrition hampers' },
                    { type: 'photo', url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80', caption: 'Distribution line at community center' }
                ]
            }
        ];
        const insertAlbum = db.prepare(`
      INSERT INTO gallery_albums (title, category, date, location, description, cover_image)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
        const insertItem = db.prepare(`
      INSERT INTO gallery_items (album_id, media_type, media_url, caption)
      VALUES (?, ?, ?, ?)
    `);
        albums.forEach(a => {
            const result = insertAlbum.run(a.title, a.category, a.date, a.location, a.description, a.cover_image);
            const albumId = result.lastInsertRowid;
            a.items.forEach(item => {
                insertItem.run(albumId, item.type, item.url, item.caption);
            });
        });
    }
    // Check News
    const newsCount = db.prepare('SELECT COUNT(*) as count FROM news_posts').get();
    if (newsCount.count === 0) {
        const posts = [
            {
                title: 'IQRA Foundation Expands Youth Digital Hub to 3 New City Sectors',
                slug: 'iqra-expands-digital-hub-new-sectors',
                category: 'Announcements',
                featured_image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([]),
                date: '2026-02-10',
                author: 'Editorial Team',
                summary: 'We are thrilled to announce the opening of three state-of-the-art community learning centers equipped with high-speed internet and coding workstations.',
                content: `### Expanding Horizons for Urban Youth\n\nWe are immensely proud to inaugurate three new community innovation labs aimed at empowering over 1,500 additional students each semester.\n\nEquipped with 30 high-performance workstations, robotics kits, and fiber connectivity, each center provides free after-school access, mentorship sessions, and certification workshops.\n\n### Why This Matters\n\nAccess to modern digital tools is no longer a luxury; it is a fundamental educational right. Our goal is to ensure no young mind is left behind due to zip code or financial constraints.\n\nStay tuned as registrations for our Spring 2026 Coding Cohort open next Monday!`,
                video_url: '',
                published: 1,
                views: 342
            },
            {
                title: 'Over 15,000 Trees Planted: Our 2025 Climate Restoration Milestone',
                slug: '15000-trees-planted-climate-milestone',
                category: 'Achievements',
                featured_image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([]),
                date: '2026-01-18',
                author: 'Eco Action Desk',
                summary: 'A heartfelt thank you to our 400+ weekend volunteers who worked tirelessly across urban riverbanks and degraded hills to restore local biodiversity.',
                content: `### Grassroots Green Action in Motion\n\nWhat started as a single weekend tree-planting drive in 2023 has now surpassed a massive milestone: **15,000 indigenous trees** rooted in community soil.\n\nWorking with arborists and local schools, our youth teams carefully selected native species that improve soil water retention and absorb tons of carbon annually.\n\nWe invite all members to join our next campaign scheduled for Earth Day 2026!`,
                video_url: '',
                published: 1,
                views: 520
            },
            {
                title: 'From Student to Tech Founder: Tariq’s Transformative Journey',
                slug: 'from-student-to-tech-founder-tariqs-story',
                category: 'Stories',
                featured_image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
                gallery_urls: JSON.stringify([]),
                date: '2025-12-05',
                author: 'Youth Spotlight',
                summary: 'Meet Tariq, an 18-year-old alumnus of our 2024 Coding Bootcamp who recently launched an accessibility app helping visually impaired students navigate public transit.',
                content: `### Inspiring Success Stories\n\nWhen Tariq joined IQRA Foundation’s bootcamp two years ago, he had never written a single line of Python or JavaScript. Driven by curiosity and paired with our senior engineering mentors, he excelled rapidly.\n\nToday, his mobile app *AccessTransit* has over 4,000 active users and was awarded the City Youth Innovation Prize.\n\n> "IQRA gave me not just technical skills, but the belief that I had something valuable to offer my community." - Tariq`,
                video_url: '',
                published: 1,
                views: 890
            }
        ];
        const insertPost = db.prepare(`
      INSERT INTO news_posts (title, slug, category, featured_image, gallery_urls, date, author, summary, content, video_url, published, views)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        posts.forEach(p => insertPost.run(p.title, p.slug, p.category, p.featured_image, p.gallery_urls, p.date, p.author, p.summary, p.content, p.video_url, p.published, p.views));
    }
    // Check Testimonials
    const testCount = db.prepare('SELECT COUNT(*) as count FROM testimonials').get();
    if (testCount.count === 0) {
        const testimonials = [
            {
                name: 'Aisha K. Mahmood',
                role: 'Youth Volunteer & Coding Mentor',
                photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                quote: 'Volunteering with IQRA Foundation completely redefined how I view leadership. Watching teenage students write their first algorithms and realize their potential is the most fulfilling feeling in the world.',
                project_context: 'Digital Literacy Bootcamp',
                rating: 5
            },
            {
                name: 'Marcus Sterling',
                role: 'Parent of Student Beneficiary',
                photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
                quote: 'The mentorship and warmth my son received here transformed his confidence and academic drive. The tutors are genuinely committed, ethical, and inspiring role models.',
                project_context: 'Youth Mentorship & STEM Academy',
                rating: 5
            },
            {
                name: 'Farhan & Sadiya Al-Hassan',
                role: 'Community Partner & Donor',
                photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
                quote: 'We have supported numerous charities, but IQRA Foundation stands out for its unmatched transparency, youth energy, and measurable real-world outcomes.',
                project_context: 'Urban Canopy & Education Funds',
                rating: 5
            }
        ];
        const insertTestimonial = db.prepare(`
      INSERT INTO testimonials (name, role, photo_url, quote, project_context, rating)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
        testimonials.forEach(t => insertTestimonial.run(t.name, t.role, t.photo_url, t.quote, t.project_context, t.rating));
    }
    // Check Volunteers sample
    const volCount = db.prepare('SELECT COUNT(*) as count FROM volunteers').get();
    if (volCount.count === 0) {
        db.prepare(`
      INSERT INTO volunteers (full_name, email, phone, city, age, education, occupation, skills, areas_of_interest, availability, previous_experience, motivation, volunteer_category, photo_url, status, admin_notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run('Yusuf Al-Bari', 'yusuf.bari@example.com', '+44 7700 900123', 'London', 22, 'Undergraduate in Computer Science', 'Student', 'React, Python, Public Speaking, Photography', '["Teaching & STEM", "Youth Mentorship", "Event Logistics"]', 'Weekends (Saturday & Sunday)', '2 years volunteering with university coding clubs', 'I want to give back to younger students in my borough and help them break into technology careers.', 'Teaching Volunteer', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80', 'pending', 'Strong technical background, recommended for STEM Lab.');
    }
    // Check Members sample
    const memCount = db.prepare('SELECT COUNT(*) as count FROM members').get();
    if (memCount.count === 0) {
        db.prepare(`
      INSERT INTO members (full_name, date_of_birth, email, phone, location, education, occupation, skills, interests, membership_type, photo_url, message, status, admin_notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run('Mariam Qureshi', '2002-05-14', 'mariam.q@example.com', '+44 7700 900456', 'London, UK', 'BSc Environmental Sciences', 'Research Assistant', 'Ecology, Event Coordination, Graphic Design', 'Climate action, Tree planting, Youth policy', 'Youth (16-25)', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80', 'Excited to contribute to the Green Neighborhood Campaign and network with fellow youth leaders.', 'approved', 'Welcome pack sent.');
    }
    // Check Contact Message sample
    const msgCount = db.prepare('SELECT COUNT(*) as count FROM contact_messages').get();
    if (msgCount.count === 0) {
        db.prepare(`
      INSERT INTO contact_messages (name, email, phone, subject, message, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run('David Chen', 'david.chen@cityacademy.edu', '+44 20 7123 4567', 'Partnership Inquiry: School STEM Workshop', 'Hello IQRA Foundation team, our secondary school would love to partner with you for a 4-week coding workshop for our year 10 students. Please let us know who to contact.', 'unread');
    }
}
exports.default = db;
