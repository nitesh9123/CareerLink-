export type ScreenName = 
  | 'login'
  | 'home'
  | 'search'
  | 'details'
  | 'dashboard'
  | 'chat'
  | 'resume';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  logo: string;
  type: 'Full-time' | 'Contract' | 'Part-time';
  workplace: 'Remote' | 'On-site' | 'Hybrid';
  tags: string[];
  description?: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'them';
  time: string;
  isRead?: boolean;
}

export interface ChatContact {
  id: string;
  name: string;
  role: string;
  avatar: string;
  isActive?: boolean;
}