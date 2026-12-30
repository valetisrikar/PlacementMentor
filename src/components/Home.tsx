import React from 'react';
import { Sparkles, BookOpen, Map, BrainCircuit, Mic, FileText, Building2, ArrowRight, CheckCircle2, Award, Clock } from 'lucide-react';
import { StudentProfile } from '../types';

interface HomeProps {
  profile: StudentProfile;
  setActiveTab: (tab: string) => void;
  onOpenProfileModal: () => void;
  roadmapProgress: number;
}

export const Home: React.FC<HomeProps> = ({
  profile,
  setActiveTab,
  onOpenProfileModal,
  roadmapProgress,
}) => {
  const branchName = profile.branch === 'Other' ? profile.customBranchName || 'Other' : profile.branch;

  const features = [
    {
      id: 'careers',
      title: 'Career Paths',
      description: 'Explore core, IT/software, PSU, and higher study pathways with required skills.',
      icon: BookOpen,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900',
    },
    {
      id: 'roadmap',
      title: 'Preparation Roadmap',
      description: 'Semester-wise structured checklist (Sem 1 to 8) with interactive progress tracking.',
      icon: Map,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900',
    },
    {
      id: 'practice',
      title: 'Practice Hub',
      description: 'Aptitude, logical reasoning, verbal ability, and branch technical quizzes with explanations.',
      icon: BrainCircuit,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900',
    },
    {
      id: 'interview',
      title: 'Interview Prep',
      description: 'Common HR & technical questions, sample answers, and mock interview simulator.',
      icon: Mic,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900',
    },
    {
      id: 'resume',
      title: 'Resume Helper',
      description: 'Enter your details to generate a clean one-page resume draft and expert tips.',
      icon: FileText,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900',
    },
    {
      id: 'companies',
      title: 'Top Recruiters',
      description: 'Target recruiters for your branch, selection rounds, and eligibility criteria.',
      icon: Building2,
      color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900',
    },
  ];

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI-Powered Campus Placement Companion</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Welcome back, Future Engineer!
          </h1>
          <p className="text-indigo-100 text-base sm:text-lg mb-6 leading-relaxed">
            You are preparing for <span className="font-bold underline decoration-amber-400">{targetRoleText(profile)}</span> in <span className="font-bold">{branchName}</span> ({profile.year}). Let's get you placement-ready!
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('roadmap')}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm shadow-lg hover:bg-indigo-50 transition"
            >
              <span>View Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenProfileModal}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-indigo-500/40 hover:bg-indigo-500/60 border border-white/30 text-white font-semibold text-sm backdrop-blur-md transition"
            >
              <span>Update Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Progress Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Roadmap Progress</p>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">{roadmapProgress}%</span>
              <div className="w-24 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${roadmapProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Selected Branch</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-[200px]">
              {branchName}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Current Status</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              {profile.year}
            </p>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Placement Preparation Toolkit
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Tailored for {branchName}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                onClick={() => setActiveTab(feat.id)}
                className="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${feat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {feat.description}
                  </p>
                </div>
                <div className="flex items-center space-x-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore module</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

function targetRoleText(profile: StudentProfile): string {
  if (profile.targetRole) return profile.targetRole;
  return 'Software / Core Engineering';
}
