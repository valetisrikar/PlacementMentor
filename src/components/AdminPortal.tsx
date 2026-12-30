import React, { useState } from 'react';
import { ShieldAlert, Users, Building2, Bell, BrainCircuit, Plus, Trash2, CheckCircle2, Sparkles, Megaphone } from 'lucide-react';
import { StudentProfile, CompanyRecruiter, Announcement } from '../types';
import { BRANCH_LIST, BRANCH_DATA_MAP } from '../data/branchesData';

interface AdminPortalProps {
  profile: StudentProfile;
  announcements: Announcement[];
  onAddAnnouncement: (announcement: Announcement) => void;
  onDeleteAnnouncement: (id: string) => void;
  customRecruiters: CompanyRecruiter[];
  onAddRecruiter: (recruiter: CompanyRecruiter, branch: string) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  profile,
  announcements,
  onAddAnnouncement,
  onDeleteAnnouncement,
  customRecruiters,
  onAddRecruiter,
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'recruiters' | 'announcements' | 'questions'>('dashboard');

  // New Announcement Form State
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newBranch, setNewBranch] = useState<string>('All Branches');

  // New Recruiter Form State
  const [recBranch, setRecBranch] = useState<string>('CSE');
  const [recName, setRecName] = useState('');
  const [recTier, setRecTier] = useState<'Tier 1 (Dream)' | 'Tier 2 (Core / IT)' | 'Tier 3 (Mass Recruiter)'>('Tier 1 (Dream)');
  const [recRoles, setRecRoles] = useState('');
  const [recEligibility, setRecEligibility] = useState('7.0 CGPA and above');
  const [recRounds, setRecRounds] = useState('Online Test, Technical Interview, HR');
  const [recNotes, setRecNotes] = useState('Illustrative, please verify criteria.');

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    const ann: Announcement = {
      id: Date.now().toString(),
      title: newTitle,
      content: newContent,
      branch: newBranch,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    onAddAnnouncement(ann);
    setNewTitle('');
    setNewContent('');
  };

  const handleAddRecruiterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recName.trim()) return;
    const rec: CompanyRecruiter = {
      name: recName,
      tier: recTier,
      roles: recRoles.split(',').map((r) => r.trim()).filter(Boolean),
      eligibility: recEligibility,
      selectionRounds: recRounds.split(',').map((r) => r.trim()).filter(Boolean),
      notes: recNotes,
    };
    onAddRecruiter(rec, recBranch);
    setRecName('');
    setRecRoles('');
    alert('Recruiter added successfully for ' + recBranch);
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Admin Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        <div className="flex items-center space-x-4">
          <div className="p-4 rounded-2xl bg-indigo-600/30 border border-indigo-500/30 text-indigo-400">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Placement Cell Administration</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Admin & Placement Cell Portal
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Manage recruiters, broadcast urgent placement notices, and monitor student preparation metrics.
            </p>
          </div>
        </div>
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'dashboard', label: 'Dashboard & Metrics', icon: Users },
          { id: 'announcements', label: 'Broadcast Notices', icon: Megaphone },
          { id: 'recruiters', label: 'Recruiter Manager', icon: Building2 },
          { id: 'questions', label: 'Question Bank', icon: BrainCircuit },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-semibold transition whitespace-nowrap ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Dashboard & Metrics */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs text-slate-500 font-medium">Active Students Enrolled</p>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">1,428</h3>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1 inline-block">↑ 12% this month</span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs text-slate-500 font-medium">Recruiter Partners</p>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">64</h3>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-1 inline-block">Tier 1 & Tier 2</span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs text-slate-500 font-medium">Active Placement Drives</p>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">8</h3>
              <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold mt-1 inline-block">Applications Open</span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-xs text-slate-500 font-medium">Avg Quiz Score</p>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">78.4%</h3>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1 inline-block">Across all branches</span>
            </div>
          </div>

          {/* Recent System Activity */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Placement Cell Quick Status
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm">
                <span className="font-medium text-slate-800 dark:text-slate-200">Google On-Campus SDE Drive</span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">Active</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm">
                <span className="font-medium text-slate-800 dark:text-slate-200">Qualcomm VLSI Technical Assessment</span>
                <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">Scheduled (Tomorrow)</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm">
                <span className="font-medium text-slate-800 dark:text-slate-200">Resume Verification Camp (Batch 2026)</span>
                <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-semibold">In Progress</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Broadcast Notices */}
      {activeTab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
          {/* Post Form */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Megaphone className="w-5 h-5 text-indigo-600" />
              <span>Post New Notice</span>
            </h3>

            <form onSubmit={handlePostAnnouncement} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Notice Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. TCS CodeVita Registration Open"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Target Branch</label>
                <select
                  value={newBranch}
                  onChange={(e) => setNewBranch(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                >
                  <option value="All Branches">All Engineering Branches</option>
                  {BRANCH_LIST.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Notice Content</label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Provide instructions, deadline, and registration link..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Broadcast Notice</span>
              </button>
            </form>
          </div>

          {/* Active Notices List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Active Broadcasted Notices ({announcements.length})
            </h3>
            {announcements.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center text-slate-500">
                No active announcements posted yet. Use the form to broadcast a notice.
              </div>
            ) : (
              announcements.map((ann) => (
                <div key={ann.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 relative">
                  <button
                    onClick={() => onDeleteAnnouncement(ann.id)}
                    className="absolute top-6 right-6 text-slate-400 hover:text-rose-500 transition"
                    title="Delete notice"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
                      {ann.branch}
                    </span>
                    <span className="text-xs text-slate-400">{ann.date}</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{ann.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{ann.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Recruiter Manager */}
      {activeTab === 'recruiters' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-indigo-600" />
              <span>Add Recruiter Partner</span>
            </h3>

            <form onSubmit={handleAddRecruiterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Target Branch</label>
                <select
                  value={recBranch}
                  onChange={(e) => setRecBranch(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                >
                  {BRANCH_LIST.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={recName}
                  onChange={(e) => setRecName(e.target.value)}
                  placeholder="e.g. Amazon"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Tier Category</label>
                <select
                  value={recTier}
                  onChange={(e) => setRecTier(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                >
                  <option value="Tier 1 (Dream)">Tier 1 (Dream)</option>
                  <option value="Tier 2 (Core / IT)">Tier 2 (Core / IT)</option>
                  <option value="Tier 3 (Mass Recruiter)">Tier 3 (Mass Recruiter)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Roles (comma separated)</label>
                <input
                  type="text"
                  value={recRoles}
                  onChange={(e) => setRecRoles(e.target.value)}
                  placeholder="SDE-1, Cloud Engineer"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Eligibility Criteria</label>
                <input
                  type="text"
                  value={recEligibility}
                  onChange={(e) => setRecEligibility(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Selection Rounds</label>
                <input
                  type="text"
                  value={recRounds}
                  onChange={(e) => setRecRounds(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Recruiter</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Recruiter Directory Overview
            </h3>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                You can manage or add recruiter partnerships across all engineering branches. Added recruiters immediately appear in the student Companies section for that branch.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(BRANCH_DATA_MAP).slice(0, 4).map(([branchKey, data]) => (
                  <div key={branchKey} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{branchKey}</span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm mt-1">{data.companies.length} Recruiters Listed</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Question Bank */}
      {activeTab === 'questions' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Question Bank & Quizzes</h3>
              <p className="text-xs text-slate-500 mt-1">Manage aptitude, reasoning, and technical quiz questions.</p>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-indigo-900 dark:text-indigo-200 text-sm">
            💡 The default question bank is fully loaded with aptitude, reasoning, verbal, and branch technical questions. You can extend or customize questions as needed.
          </div>
        </div>
      )}
    </div>
  );
};
