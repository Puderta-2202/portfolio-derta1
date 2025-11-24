// Types untuk data portfolio yang akan diambil dari MySQL melalui Laravel API

export interface PersonalInfo {
  id: number;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  avatar?: string;
  cv_url?: string;
  intro_text: string;
  hero_image?: string;
  created_at: string;
  updated_at: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
  icon: string;
  is_active: boolean;
  sort_order: number;
}

export interface Skill {
  id: number;
  name: string;
  level: number;
  category_id: number;
  category: SkillCategory;
  is_featured: boolean;
  sort_order: number;
}

export interface SkillCategory {
  id: number;
  name: string;
  description?: string;
  icon: string;
  color: string;
  sort_order: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  long_description?: string;
  image: string;
  gallery?: string[];
  technologies: Technology[];
  category: ProjectCategory;
  status: 'completed' | 'in_progress' | 'on_hold';
  github_url?: string;
  live_url?: string;
  demo_url?: string;
  client?: string;
  start_date: string;
  end_date?: string;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  color: string;
}

export interface Technology {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  color?: string;
  category: string;
}

export interface Experience {
  id: number;
  position: string;
  company: string;
  company_logo?: string;
  location: string;
  employment_type: 'full_time' | 'part_time' | 'contract' | 'internship' | 'freelance';
  start_date: string;
  end_date?: string;
  is_current: boolean;
  description: string;
  responsibilities: string[];
  achievements?: string[];
  technologies: Technology[];
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  credential_id?: string;
  credential_url?: string;
  issue_date: string;
  expiry_date?: string;
  is_expired: boolean;
  badge_image?: string;
  description?: string;
  sort_order: number;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string;
  features: string[];
  price_range?: string;
  is_active: boolean;
  sort_order: number;
}

export interface Testimonial {
  id: number;
  client_name: string;
  client_position: string;
  client_company: string;
  client_avatar?: string;
  rating: number;
  comment: string;
  project_id?: number;
  project?: Project;
  is_featured: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  project_type?: string;
  budget_range?: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string;
  category: BlogCategory;
  tags: BlogTag[];
  status: 'draft' | 'published' | 'archived';
  published_at?: string;
  reading_time: number;
  views: number;
  likes: number;
  created_at: string;
  updated_at: string;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  color: string;
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
  color: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

// Request Types
export interface ContactRequest {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  project_type?: string;
  budget_range?: string;
}

export interface NewsletterSubscription {
  email: string;
}

// Dashboard Stats (untuk admin)
export interface DashboardStats {
  total_projects: number;
  total_messages: number;
  total_blog_posts: number;
  total_views: number;
  recent_messages: ContactMessage[];
  popular_projects: Project[];
  recent_posts: BlogPost[];
}