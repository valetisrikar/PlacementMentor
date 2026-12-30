export type EngineeringBranch =
  | 'CSE'
  | 'IT'
  | 'AI & Data Science'
  | 'ECE'
  | 'EE'
  | 'Mechanical'
  | 'Mechatronics/Robotics'
  | 'Civil'
  | 'Chemical'
  | 'Biotechnology'
  | 'Aerospace'
  | 'Automobile'
  | 'Other';

export interface StudentProfile {
  branch: EngineeringBranch;
  customBranchName?: string;
  year: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Recent Graduate';
  targetRole: string;
}

export interface CareerPathOption {
  category: 'Core Engineering' | 'IT / Software' | 'Government / PSU' | 'Higher Studies (MTech / MS / MBA)';
  title: string;
  description: string;
  keySkills: string[];
  outlook: string;
}

export interface RoadmapSemester {
  semester: number;
  title: string;
  goals: string[];
  tasks: { id: string; text: string; category: 'Technical' | 'Coding/Aptitude' | 'Projects' | 'Soft Skills' }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface InterviewQ {
  id: string;
  question: string;
  category: 'HR' | 'Technical' | 'Behavioral';
  sampleAnswer: string;
  tips: string[];
}

export interface CompanyRecruiter {
  name: string;
  tier: 'Tier 1 (Dream)' | 'Tier 2 (Core / IT)' | 'Tier 3 (Mass Recruiter)';
  roles: string[];
  eligibility: string;
  selectionRounds: string[];
  notes: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  branch: string;
  date: string;
}

