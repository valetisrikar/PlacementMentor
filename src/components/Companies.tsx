import React from 'react';
import { Building2, Sparkles, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { StudentProfile } from '../types';
import { BRANCH_DATA_MAP } from '../data/branchesData';

interface CompaniesProps {
  profile: StudentProfile;
}

export const Companies: React.FC<CompaniesProps> = ({ profile }) => {
  const branchData = BRANCH_DATA_MAP[profile.branch] || BRANCH_DATA_MAP['CSE'];
  const branchName = profile.branch === 'Other' ? profile.customBranchName || 'Other' : profile.branch;

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Recruiter Directory</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Top Recruiters for {branchName}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Typical hiring companies, eligibility criteria, selection rounds, and placement insights.
          </p>
        </div>

        <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs font-medium">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Illustrative, please verify criteria on official company careers pages.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branchData.companies.map((comp, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm hover:shadow-lg transition flex flex-col justify-between space-y-6"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {comp.name}
                    </h3>
                    <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                      {comp.tier}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                    Hired Roles:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {comp.roles.map((r, rIdx) => (
                      <span key={rIdx} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg text-xs font-medium">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                    Eligibility Criteria:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{comp.eligibility}</span>
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                    Typical Selection Rounds:
                  </span>
                  <ul className="space-y-1">
                    {comp.selectionRounds.map((round, sIdx) => (
                      <li key={sIdx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span>{round}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 italic flex items-center space-x-1.5">
              <span>⚠️ {comp.notes}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
