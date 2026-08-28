import axios from 'axios';
import {
  OrgSettings,
  FounderProfile,
  TeamMember,
  Project,
  Event,
  EventRegistration,
  GalleryAlbum,
  Volunteer,
  Member,
  NewsPost,
  ImpactStat,
  Testimonial,
  ContactMessage,
  AdminUser
} from '../types';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach Authorization Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('iqra_admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ==========================================
// AUTH API
// ==========================================
export const loginAdmin = async (credentials: { email: string; password: string }) => {
  const res = await api.post<{ token: string; user: AdminUser }>('/auth/login', credentials);
  return res.data;
};

export const getAdminProfile = async () => {
  const res = await api.get<AdminUser>('/auth/me');
  return res.data;
};

export const changeAdminPassword = async (data: { currentPassword: string; newPassword: string }) => {
  const res = await api.put<{ message: string }>('/auth/change-password', data);
  return res.data;
};

// ==========================================
// ORG SETTINGS
// ==========================================
export const getOrgSettings = async () => {
  const res = await api.get<OrgSettings>('/settings');
  return res.data;
};

export const updateOrgSettings = async (settings: Partial<OrgSettings>) => {
  const res = await api.put<OrgSettings>('/settings', settings);
  return res.data;
};

// ==========================================
// FOUNDERS PROFILE (MULTIPLE FOUNDERS)
// ==========================================
export const getFounders = async () => {
  const res = await api.get<FounderProfile[]>('/founders');
  return res.data;
};

export const getFounderProfile = async () => {
  const res = await api.get<FounderProfile>('/founder');
  return res.data;
};

export const getFounderById = async (id: number) => {
  const res = await api.get<FounderProfile>(`/founders/${id}`);
  return res.data;
};

export const createFounder = async (founder: Partial<FounderProfile>) => {
  const res = await api.post<FounderProfile>('/founders', founder);
  return res.data;
};

export const updateFounder = async (id: number, founder: Partial<FounderProfile>) => {
  const res = await api.put<FounderProfile>(`/founders/${id}`, founder);
  return res.data;
};

export const deleteFounder = async (id: number) => {
  const res = await api.delete<{ message: string }>(`/founders/${id}`);
  return res.data;
};

export const updateFounderProfile = async (founder: Partial<FounderProfile>) => {
  const res = await api.put<FounderProfile>('/founder', founder);
  return res.data;
};

// ==========================================
// TEAM MEMBERS
// ==========================================
export const getTeamMembers = async () => {
  const res = await api.get<TeamMember[]>('/team');
  return res.data;
};

export const createTeamMember = async (member: Partial<TeamMember>) => {
  const res = await api.post<TeamMember>('/team', member);
  return res.data;
};

export const updateTeamMember = async (id: number, member: Partial<TeamMember>) => {
  const res = await api.put<TeamMember>(`/team/${id}`, member);
  return res.data;
};

export const deleteTeamMember = async (id: number) => {
  const res = await api.delete(`/team/${id}`);
  return res.data;
};

// ==========================================
// PROJECTS
// ==========================================
export const getProjects = async (params?: { category?: string; featured?: boolean | number; status?: string; search?: string }) => {
  const res = await api.get<Project[]>('/projects', { params });
  return res.data;
};

export const getProjectBySlug = async (slugOrId: string | number) => {
  const res = await api.get<Project>(`/projects/${slugOrId}`);
  return res.data;
};

export const createProject = async (project: Partial<Project>) => {
  const res = await api.post<Project>('/projects', project);
  return res.data;
};

export const updateProject = async (id: number, project: Partial<Project>) => {
  const res = await api.put<Project>(`/projects/${id}`, project);
  return res.data;
};

export const deleteProject = async (id: number) => {
  const res = await api.delete(`/projects/${id}`);
  return res.data;
};

// ==========================================
// EVENTS & REGISTRATIONS
// ==========================================
export const getEvents = async (params?: { status?: string; featured?: boolean | number }) => {
  const res = await api.get<Event[]>('/events', { params });
  return res.data;
};

export const getEventBySlug = async (slugOrId: string | number) => {
  const res = await api.get<Event>(`/events/${slugOrId}`);
  return res.data;
};

export const createEvent = async (event: Partial<Event>) => {
  const res = await api.post<Event>('/events', event);
  return res.data;
};

export const updateEvent = async (id: number, event: Partial<Event>) => {
  const res = await api.put<Event>(`/events/${id}`, event);
  return res.data;
};

export const deleteEvent = async (id: number) => {
  const res = await api.delete(`/events/${id}`);
  return res.data;
};

export const registerForEvent = async (eventId: number, data: Partial<EventRegistration>) => {
  const res = await api.post(`/events/${eventId}/register`, data);
  return res.data;
};

export const getEventRegistrations = async (eventId: number) => {
  const res = await api.get<EventRegistration[]>(`/events/${eventId}/registrations`);
  return res.data;
};

// ==========================================
// GALLERY
// ==========================================
export const getGalleryAlbums = async (params?: { category?: string }) => {
  const res = await api.get<GalleryAlbum[]>('/gallery', { params });
  return res.data;
};

export const getGalleryAlbum = async (id: number) => {
  const res = await api.get<GalleryAlbum>(`/gallery/${id}`);
  return res.data;
};

export const createGalleryAlbum = async (album: Partial<GalleryAlbum>) => {
  const res = await api.post<GalleryAlbum>('/gallery', album);
  return res.data;
};

export const updateGalleryAlbum = async (id: number, album: Partial<GalleryAlbum>) => {
  const res = await api.put<GalleryAlbum>(`/gallery/${id}`, album);
  return res.data;
};

export const deleteGalleryAlbum = async (id: number) => {
  const res = await api.delete(`/gallery/${id}`);
  return res.data;
};

// ==========================================
// VOLUNTEERS
// ==========================================
export const submitVolunteerApplication = async (data: Partial<Volunteer> & { consent: boolean }) => {
  const res = await api.post<{ success: boolean; message: string; id: number }>('/volunteers/apply', data);
  return res.data;
};

export const getVolunteers = async (params?: { status?: string; category?: string; search?: string }) => {
  const res = await api.get<Volunteer[]>('/volunteers', { params });
  return res.data;
};

export const updateVolunteerStatus = async (id: number, data: { status: string; admin_notes?: string }) => {
  const res = await api.put<Volunteer>(`/volunteers/${id}`, data);
  return res.data;
};

export const deleteVolunteer = async (id: number) => {
  const res = await api.delete(`/volunteers/${id}`);
  return res.data;
};

// ==========================================
// MEMBERS
// ==========================================
export const submitMembershipApplication = async (data: Partial<Member> & { consent: boolean }) => {
  const res = await api.post<{ success: boolean; message: string; id: number }>('/members/apply', data);
  return res.data;
};

export const getMembers = async (params?: { status?: string; membership_type?: string; search?: string }) => {
  const res = await api.get<Member[]>('/members', { params });
  return res.data;
};

export const updateMemberStatus = async (id: number, data: { status: string; admin_notes?: string }) => {
  const res = await api.put<Member>(`/members/${id}`, data);
  return res.data;
};

export const deleteMember = async (id: number) => {
  const res = await api.delete(`/members/${id}`);
  return res.data;
};

// ==========================================
// NEWS & ARTICLES
// ==========================================
export const getNews = async (params?: { category?: string; search?: string; published?: boolean | number }) => {
  const res = await api.get<NewsPost[]>('/news', { params });
  return res.data;
};

export const getNewsBySlug = async (slugOrId: string | number) => {
  const res = await api.get<NewsPost>(`/news/${slugOrId}`);
  return res.data;
};

export const createNewsPost = async (post: Partial<NewsPost>) => {
  const res = await api.post<NewsPost>('/news', post);
  return res.data;
};

export const updateNewsPost = async (id: number, post: Partial<NewsPost>) => {
  const res = await api.put<NewsPost>(`/news/${id}`, post);
  return res.data;
};

export const deleteNewsPost = async (id: number) => {
  const res = await api.delete(`/news/${id}`);
  return res.data;
};

// ==========================================
// IMPACT STATS
// ==========================================
export const getImpactStats = async () => {
  const res = await api.get<ImpactStat[]>('/impact-stats');
  return res.data;
};

export const createImpactStat = async (stat: Partial<ImpactStat>) => {
  const res = await api.post<ImpactStat>('/impact-stats', stat);
  return res.data;
};

export const updateImpactStat = async (id: number, stat: Partial<ImpactStat>) => {
  const res = await api.put<ImpactStat>(`/impact-stats/${id}`, stat);
  return res.data;
};

export const deleteImpactStat = async (id: number) => {
  const res = await api.delete(`/impact-stats/${id}`);
  return res.data;
};

// ==========================================
// TESTIMONIALS
// ==========================================
export const getTestimonials = async () => {
  const res = await api.get<Testimonial[]>('/testimonials');
  return res.data;
};

export const createTestimonial = async (test: Partial<Testimonial>) => {
  const res = await api.post<Testimonial>('/testimonials', test);
  return res.data;
};

export const updateTestimonial = async (id: number, test: Partial<Testimonial>) => {
  const res = await api.put<Testimonial>(`/testimonials/${id}`, test);
  return res.data;
};

export const deleteTestimonial = async (id: number) => {
  const res = await api.delete(`/testimonials/${id}`);
  return res.data;
};

// ==========================================
// CONTACT INQUIRIES
// ==========================================
export const submitContactMessage = async (msg: { name: string; email: string; phone?: string; subject: string; message: string }) => {
  const res = await api.post<{ success: boolean; message: string; id: number }>('/contact', msg);
  return res.data;
};

export const getContactMessages = async (params?: { status?: string }) => {
  const res = await api.get<ContactMessage[]>('/contact', { params });
  return res.data;
};

export const updateContactMessageStatus = async (id: number, status: string) => {
  const res = await api.put<ContactMessage>(`/contact/${id}`, { status });
  return res.data;
};

export const deleteContactMessage = async (id: number) => {
  const res = await api.delete(`/contact/${id}`);
  return res.data;
};

// ==========================================
// ADMIN OVERVIEW METRICS
// ==========================================
export const getAdminOverview = async () => {
  const res = await api.get('/admin/overview');
  return res.data;
};

// ==========================================
// FILE UPLOAD
// ==========================================
export const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await api.post<{ url: string; filename: string }>('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data.url;
};

export default api;
