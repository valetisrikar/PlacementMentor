import React, { useState } from 'react';
import { Map, CheckSquare, Square, Sparkles, Trophy } from 'lucide-react';
import { StudentProfile } from '../types';
import { BRANCH_DATA_MAP } from '../data/branchesData';

interface RoadmapProps {
  profile: StudentProfile;
  completedTasks: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
  onResetProgress: () => void;
}

export const Roadmap: React.FC<RoadmapProps> = ({
  profile,
  completedTasks,
  onToggleTask,
  onResetProgress,
}) => {
  const branchData = BRANCH_DATA_MAP[profile.branch] || BRANCH_DATA_MAP['CSE'];
  const [activeSem, setActiveSem] = useState<number>(3); // Default to 3rd semester or current

  const branchName = profile.branch === 'Other' ? profile.customBranchName || 'Other' : profile.branch;

  // Calculate overall completion
  const totalTasks = branchData.roadmap.reduce((acc, sem) => acc + sem.tasks.length, 0);
  const completedCount = branchData.roadmap.reduce(
    (acc, sem) => acc + sem.tasks.filter((t) => completedTasks[t.id]).length,
    0
  );
  const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Placement Roadmap</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Semester-wise Preparation Checklist
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Track your milestones from Sem 1 to Sem 8 for {branchName}.
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-md">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Overall Progress</p>
            <div className="flex items-center space-x-3 mt-1">
              <span className="text-lg font-bold text-slate-900 dark:text-white">{progressPercent}%</span>
              <div className="w-32 bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Semester Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {branchData.roadmap.map((sem) => {
          const semCompleted = sem.tasks.filter((t) => completedTasks[t.id]).length;
          const semTotal = sem.tasks.length;
          const isDone = semTotal > 0 && semCompleted === semTotal;
          const isActive = activeSem === sem.semester;

          return (
            <button
              key={sem.semester}
              onClick={() => setActiveSem(sem.semester)}
              className={`flex flex-col items-start px-4 py-3 rounded-2xl border text-left transition whitespace-nowrap min-w-[140px] ${
                isActive
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider opacity-80">
                  Semester {sem.semester}
                </span>
                {isDone && <span className="text-amber-300 text-xs font-bold">✓ Done</span>}
              </div>
              <span className="text-sm font-bold truncate max-w-[160px]">
                {sem.title}
              </span>
              <span className="text-[11px] opacity-75 mt-1">
                {semCompleted}/{semTotal} tasks completed
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Semester Details */}
      {branchData.roadmap
        .filter((s) => s.semester === activeSem)
        .map((sem) => (
          <div key={sem.semester} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                  Semester {sem.semester} Focus
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {sem.title}
                </h2>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Key Objectives:</span>
                <div className="flex flex-wrap gap-1.5">
                  {sem.goals.map((g, idx) => (
                    <span key={idx} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg text-xs font-medium">
                      🎯 {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Task Checklist */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Actionable Tasks Checklist
              </h3>
              {sem.tasks.map((task) => {
                const isChecked = !!completedTasks[task.id];
                return (
                  <div
                    key={task.id}
                    onClick={() => onToggleTask(task.id)}
                    className={`flex items-start space-x-3 p-4 rounded-2xl border transition cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50 text-slate-500 dark:text-slate-400 line-through'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:border-indigo-400'
                    }`}
                  >
                    <button type="button" className="mt-0.5 text-indigo-600 dark:text-indigo-400 shrink-0">
                      {isChecked ? <CheckSquare className="w-5 h-5 text-emerald-600" /> : <Square className="w-5 h-5 text-slate-400" />}
                    </button>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{task.text}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
                        {task.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
    </div>
  );
};
