import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProfileModal } from './components/ProfileModal';
import { Home } from './components/Home';
import { CareerPaths } from './components/CareerPaths';
import { Roadmap } from './components/Roadmap';
import { PracticeHub } from './components/PracticeHub';
import { InterviewPrep } from './components/InterviewPrep';
import { ResumeHelper } from './components/ResumeHelper';
import { Companies } from './components/Companies';
import { AdminPortal } from './components/AdminPortal';
import { Chatbot } from './components/Chatbot';
import { StudentProfile, Announcement, CompanyRecruiter } from './types';
import { BRANCH_DATA_MAP } from './data/branchesData';

const PROFILE_STORAGE_KEY = 'placement_mentor_student_profile';
const TASKS_STORAGE_KEY = 'placement_mentor_completed_tasks';
const THEME_STORAGE_KEY = 'placement_mentor_theme';
const ANNOUNCEMENTS_STORAGE_KEY = 'placement_mentor_announcements';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      branch: 'CSE',
      year: '3rd Year',
      targetRole: 'Software Engineer / SDE',
    };
  });

  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem(TASKS_STORAGE_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {};
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem(ANNOUNCEMENTS_STORAGE_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      {
        id: '1',
        title: 'Google On-Campus Drive Registration Open',
        content: 'BTech final year students with CGPA >= 7.5 are invited to register for the upcoming SDE recruitment drive.',
        branch: 'CSE',
        date: 'Oct 24',
      },
    ];
  });

  const [customRecruiters, setCustomRecruiters] = useState<CompanyRecruiter[]>([]);

  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(completedTasks));
  }, [completedTasks]);

  useEffect(() => {
    localStorage.setItem(ANNOUNCEMENTS_STORAGE_KEY, JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, String(isDark));
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTask = (taskId: string) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const handleResetRoadmapProgress = () => {
    setCompletedTasks({});
  };

  const handleStartMockInterview = () => {
    setIsChatbotOpen(true);
  };

  const handleAddAnnouncement = (ann: Announcement) => {
    setAnnouncements((prev) => [ann, ...prev]);
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  const handleAddRecruiter = (rec: CompanyRecruiter, branchKey: string) => {
    const targetMap = BRANCH_DATA_MAP[branchKey as keyof typeof BRANCH_DATA_MAP];
    if (targetMap) {
      targetMap.companies.unshift(rec);
    }
    setCustomRecruiters((prev) => [...prev, rec]);
  };

  // Calculate roadmap progress
  const branchData = BRANCH_DATA_MAP[profile.branch] || BRANCH_DATA_MAP['CSE'];
  const totalTasks = branchData.roadmap.reduce((acc, sem) => acc + sem.tasks.length, 0);
  const completedCount = branchData.roadmap.reduce(
    (acc, sem) => acc + sem.tasks.filter((t) => completedTasks[t.id]).length,
    0
  );
  const roadmapProgress = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors font-sans antialiased">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        isDark={isDark}
        setIsDark={setIsDark}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Announcements Banner */}
            {announcements.length > 0 && (
              <div className="bg-gradient-to-r from-indigo-500/10 to-violet-500/10 border border-indigo-200 dark:border-indigo-900/50 p-4 sm:p-6 rounded-3xl space-y-3">
                <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                  <span>📢 Placement Cell Urgent Announcements</span>
                </div>
                <div className="space-y-2">
                  {announcements.slice(0, 2).map((ann) => (
                    <div key={ann.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold">
                            {ann.branch}
                          </span>
                          <span className="text-xs text-slate-400">{ann.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">{ann.title}</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{ann.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Home
              profile={profile}
              setActiveTab={setActiveTab}
              onOpenProfileModal={() => setIsProfileModalOpen(true)}
              roadmapProgress={roadmapProgress}
            />
          </div>
        )}
        {activeTab === 'careers' && <CareerPaths profile={profile} />}
        {activeTab === 'roadmap' && (
          <Roadmap
            profile={profile}
            completedTasks={completedTasks}
            onToggleTask={handleToggleTask}
            onResetProgress={handleResetRoadmapProgress}
          />
        )}
        {activeTab === 'practice' && <PracticeHub profile={profile} />}
        {activeTab === 'interview' && (
          <InterviewPrep
            profile={profile}
            onStartMockInterview={handleStartMockInterview}
          />
        )}
        {activeTab === 'resume' && <ResumeHelper profile={profile} />}
        {activeTab === 'companies' && <Companies profile={profile} />}
        {activeTab === 'admin' && (
          <AdminPortal
            profile={profile}
            announcements={announcements}
            onAddAnnouncement={handleAddAnnouncement}
            onDeleteAnnouncement={handleDeleteAnnouncement}
            customRecruiters={customRecruiters}
            onAddRecruiter={handleAddRecruiter}
          />
        )}
      </main>

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSave={(newProfile) => setProfile(newProfile)}
      />

      <Chatbot
        profile={profile}
        isOpenExternal={isChatbotOpen}
        onCloseExternal={() => setIsChatbotOpen(false)}
      />
    </div>
  );
}
