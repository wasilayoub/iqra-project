export interface OrgSettings {
  id?: number;
  org_name: string;
  tagline: string;
  short_intro: string;
  city: string;
  state: string;
  country: string;
  address: string;
  email: string;
  phone: string;
  office_hours: string;
  map_embed_url: string;
  instagram_url: string;
  facebook_url: string;
  linkedin_url: string;
  youtube_url: string;
  donation_info: string;
  bank_details: string;
  tax_exemption_note: string;
  about_who_we_are: string;
  about_story: string;
  about_why_started: string;
  about_mission: string;
  about_vision: string;
  about_values: string;
  about_objectives: string;
  about_work_areas: string;
  about_communities_served: string;
  whatsapp_qr_url?: string;
  ngo_upi_id?: string;
  ngo_qr_code_url?: string;
  google_form_url?: string;
  updated_at?: string;
}

export interface FounderProfile {
  id?: number;
  name: string;
  designation: string;
  photo_url: string;
  phone?: string;
  instagram_url?: string;
  bio: string;
  education: string;
  experience: string;
  founding_story: string;
  vision: string;
  message_to_youth: string;
  quote: string;
  order_index?: number;
  updated_at?: string;
}

export interface TeamMember {
  id?: number;
  name: string;
  position: string;
  category: string;
  photo_url: string;
  bio: string;
  responsibilities: string;
  skills: string;
  social_linkedin: string;
  social_twitter: string;
  order_index: number;
  created_at?: string;
}

export interface Project {
  id?: number;
  title: string;
  slug: string;
  category: string;
  image_url: string;
  gallery_urls: string | string[];
  date: string;
  location: string;
  description: string;
  objective: string;
  volunteers_count: number;
  beneficiaries_count: number;
  results_impact: string;
  video_url: string;
  status: string;
  featured: number;
  created_at?: string;
}

export interface Event {
  id?: number;
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  image_url: string;
  description: string;
  organizer: string;
  max_participants: number;
  current_participants: number;
  status: string;
  results_summary: string;
  gallery_urls: string | string[];
  featured: number;
  created_at?: string;
}

export interface EventRegistration {
  id?: number;
  event_id: number;
  full_name: string;
  email: string;
  phone: string;
  age: number;
  notes: string;
  created_at?: string;
}

export interface GalleryItem {
  id?: number;
  album_id?: number;
  media_type: 'photo' | 'video' | string;
  media_url: string;
  caption: string;
  created_at?: string;
}

export interface GalleryAlbum {
  id?: number;
  title: string;
  category: string;
  date: string;
  location: string;
  description: string;
  cover_image: string;
  items?: GalleryItem[];
  created_at?: string;
}

export interface Volunteer {
  id?: number;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  age: number;
  education: string;
  occupation: string;
  skills: string;
  areas_of_interest: string | string[];
  availability: string;
  previous_experience: string;
  motivation: string;
  volunteer_category: string;
  photo_url: string;
  status: 'pending' | 'reviewed' | 'approved' | 'archived';
  admin_notes: string;
  created_at?: string;
}

export interface Member {
  id?: number;
  full_name: string;
  date_of_birth: string;
  email: string;
  phone: string;
  location: string;
  education: string;
  occupation: string;
  skills: string;
  interests: string;
  membership_type: string;
  photo_url: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  admin_notes: string;
  created_at?: string;
}

export interface NewsPost {
  id?: number;
  title: string;
  slug: string;
  category: string;
  featured_image: string;
  gallery_urls: string | string[];
  date: string;
  author: string;
  summary: string;
  content: string;
  video_url: string;
  published: number;
  views: number;
  created_at?: string;
}

export interface ImpactStat {
  id?: number;
  stat_key: string;
  label: string;
  value: string;
  numeric_value: number;
  prefix: string;
  suffix: string;
  icon: string;
  description: string;
  order_index: number;
  created_at?: string;
}

export interface Testimonial {
  id?: number;
  name: string;
  role: string;
  photo_url: string;
  quote: string;
  project_context: string;
  rating: number;
  created_at?: string;
}

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  created_at?: string;
}

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
}
