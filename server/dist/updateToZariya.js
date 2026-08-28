"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const better_sqlite3_1 = __importDefault(require("better-sqlite3"));
const path_1 = __importDefault(require("path"));
const dbPath = path_1.default.resolve(__dirname, '../../database.sqlite');
const db = new better_sqlite3_1.default(dbPath);
console.log('Updating database to ZARIYA - The Unseen Hands...');
db.prepare(`
  UPDATE org_settings SET
    org_name = 'ZARIYA',
    tagline = 'The Unseen Hands • Empowering Lives, Transforming Communities',
    short_intro = 'ZARIYA (The Unseen Hands) is a grassroots non-profit youth organization and foundation dedicated to serving as a bridge of hope, empowering underserved young minds, providing education, health support, and transforming communities.',
    email = 'contact@zariya.org',
    instagram_url = 'https://instagram.com/zariyafoundation',
    facebook_url = 'https://facebook.com/zariyafoundation',
    linkedin_url = 'https://linkedin.com/company/zariya-foundation',
    youtube_url = 'https://youtube.com/@zariyafoundation',
    bank_details = 'Bank Name: [EDITABLE: Provide Official Bank Details]\nAccount Name: ZARIYA Foundation\nAccount Number: [EDITABLE: Set in Admin]\nSort Code / Routing: [EDITABLE: Set in Admin]\nIBAN / Swift: [EDITABLE: Set in Admin]',
    about_who_we_are = 'ZARIYA (The Unseen Hands) is a dynamic youth-driven non-profit collective founded to bridge educational, socio-economic, and leadership disparities in underserved urban and rural communities. We unite ambitious young changemakers to build sustainable solutions for local challenges.',
    about_why_started = 'We witnessed firsthand how brilliant young minds lacked mentorship, equal opportunities, and platforms to express their potential. We started ZARIYA to replace barriers with open doors, offering mentorship, resources, and real-world leadership opportunities.',
    about_mission = 'To nurture, educate, and empower young leaders from diverse backgrounds with the skills, empathy, and resources needed to lead systemic community transformation.',
    about_vision = 'A world where every young person has unfettered access to world-class education, ethical leadership pathways, and the agency to shape an equitable, sustainable future.'
`).run();
db.prepare(`
  UPDATE admins SET email = 'admin@zariya.org' WHERE email LIKE '%iqra%'
`).run();
db.prepare(`
  UPDATE founder_profile SET
    founding_story = 'During her early fieldwork, Zainab encountered countless young people brimming with brilliance and creative ideas but crippled by a lack of institutional support and mentorship. She founded ZARIYA with passionate volunteer educators to build a permanent launchpad for youth-led progress.',
    vision = 'I envision a generation of youth who do not wait for the future to happen to them, but actively design it with empathy, courage, and scientific rigor. ZARIYA exists to give you the platform, the tools, and the team to make that possible.'
`).run();
db.prepare(`
  UPDATE events SET organizer = 'ZARIYA Leadership Committee' WHERE organizer LIKE '%IQRA%'
`).run();
db.prepare(`
  UPDATE news_posts SET
    title = REPLACE(title, 'IQRA Foundation', 'ZARIYA Foundation'),
    title = REPLACE(title, 'IQRA', 'ZARIYA'),
    content = REPLACE(content, 'IQRA Foundation', 'ZARIYA Foundation'),
    content = REPLACE(content, 'IQRA', 'ZARIYA')
`).run();
db.prepare(`
  UPDATE testimonials SET
    quote = REPLACE(quote, 'IQRA Foundation', 'ZARIYA Foundation'),
    quote = REPLACE(quote, 'IQRA', 'ZARIYA')
`).run();
console.log('✅ Database successfully updated to ZARIYA branding!');
