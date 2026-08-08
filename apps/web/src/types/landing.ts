export interface DomainTrack {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  gradient: string;
  accentColor: string;
  sampleIdeas: string[];
}

export interface TimelineItem {
  time: string;
  title: string;
  desc: string;
  category: 'opening' | 'hacking' | 'mentorship' | 'submission' | 'judging';
}

export interface DayTimeline {
  day: string;
  date: string;
  title: string;
  items: TimelineItem[];
}

export interface PrizeItem {
  title: string;
  amount: string;
  desc: string;
  highlight?: boolean;
}

export interface Coordinator {
  name: string;
  role: string;
  dept?: string;
  phone?: string;
  email?: string;
  type: 'faculty' | 'student';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'registration' | 'rules' | 'logistics';
}

export interface QuickFact {
  label: string;
  value: string;
  subtext: string;
  icon: string;
}

export interface Organizer {
  name: string;
  role: string;
  desc: string;
  badge?: string;
  isPrimary?: boolean;
}
