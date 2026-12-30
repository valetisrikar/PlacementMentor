import React, { useState } from 'react';
import { BookOpen, Sparkles, CheckCircle2, TrendingUp, Filter } from 'lucide-react';
import { StudentProfile } from '../types';
import { BRANCH_DATA_MAP } from '../data/branchesData';

interface CareerPathsProps {
  profile: StudentProfile;
}

export const CareerPaths: React.FC<CareerPathsProps> = ({ profile }) => {
  const branchData = BRANCH_DATA_MAP[profile.branch] || BRANCH_DATA_MAP['CSE'];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Core Engineering', 'IT / Software', 'Government / PSU', 'Higher Studies (MTech / MS / MBA)'];

  const filteredPaths = selectedCategory === 'All'
    ? branchData.careerPaths
    : branchData.careerPaths.filter((p) => p.category.includes(selectedCategory) || selectedCategory.includes(p.category));

  const branchName = profile.branch === 'Other' ? profile.customBranchName || 'Other' : profile.branch;

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Branch Career Roadmap</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Career Paths for {branchName}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Discover core engineering roles, IT/software opportunities, PSU exams, and higher study options.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPaths.map((path, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-lg transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
                  {path.category}
                </span>
                <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>High Outlook</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {path.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                {path.description}
              </p>

              <div className="mb-4">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Key Skills Required:
                </p>
                <div className="flex flex-wrap gap-2">
                  {path.keySkills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg text-xs font-medium"
                    >
                      <CheckCircle2 className="w-3 h-3 text-indigo-500" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 italic">
              💡 {path.outlook}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
