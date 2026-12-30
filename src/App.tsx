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
import { Chatbot } from './components/Chatbot';
import { StudentProfile } from './types';
import { BRANCH_DATA_MAP } from './data/branchesData';

const PROFILE_STORAGE_KEY = 'placement_mentor_student_profile';
const TASKS_STORAGE_KEY = 'placement_mentor_completed_tasks';
const THEME_STORAGE_KEY = 'placement_mentor_theme';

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
          <Home
            profile={profile}
            setActiveTab={setActiveTab}
            onOpenProfileModal={() => setIsProfileModalOpen(true)}
            roadmapProgress={roadmapProgress}
          />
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
