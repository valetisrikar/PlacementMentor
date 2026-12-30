import React, { useState } from 'react';
import { Mic, Sparkles, CheckCircle2, Lightbulb, MessageSquare, Play } from 'lucide-react';
import { StudentProfile } from '../types';
import { BRANCH_DATA_MAP } from '../data/branchesData';

interface InterviewPrepProps {
  profile: StudentProfile;
  onStartMockInterview: () => void;
}

export const InterviewPrep: React.FC<InterviewPrepProps> = ({
  profile,
  onStartMockInterview,
}) => {
  const [activeCategory, setActiveCategory] = useState<'HR' | 'Technical'>('HR');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const branchData = BRANCH_DATA_MAP[profile.branch] || BRANCH_DATA_MAP['CSE'];
  const branchName = profile.branch === 'Other' ? profile.customBranchName || 'Other' : profile.branch;

  const hrQuestions = [
    {
      id: 'hr-1',
      question: 'Tell me about yourself and your background.',
      category: 'HR' as const,
      sampleAnswer: 'Structure your answer around the Present, Past, and Future. State your current branch and year at college, highlight key projects or internships related to your target role, and express enthusiasm for contributing to dynamic engineering teams.',
      tips: ['Keep it under 2 minutes', 'Avoid reciting your entire resume word-for-word', 'Highlight passion and problem-solving mindset'],
    },
    {
      id: 'hr-2',
      question: 'What are your greatest strengths and weaknesses?',
      category: 'HR' as const,
      sampleAnswer: 'For strength, highlight adaptability or structured problem solving with a concrete example. For weakness, choose a genuine professional growth area (e.g. public speaking or deep domain mastery) and explain the active steps you are taking to improve.',
      tips: ['Avoid clichés like "I am a perfectionist"', 'Show self-awareness and continuous learning'],
    },
    {
      id: 'hr-3',
      question: 'Why do you want to join our company?',
      category: 'HR' as const,
      sampleAnswer: 'Mention the company’s recent engineering innovations, scale of products, or values that resonate with you, and explain how your skill set aligns with their engineering vision.',
      tips: ['Research the company beforehand', 'Connect their mission with your career aspirations'],
    },
  ];

  const questions = activeCategory === 'HR' ? hrQuestions : branchData.technicalInterviews;

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interview Masterclass</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            HR & Technical Interview Prep
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Common interview questions, expert sample answers, tips, and live AI mock interviews.
          </p>
        </div>

        <button
          onClick={onStartMockInterview}
          className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition shrink-0"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Start AI Mock Interview</span>
        </button>
      </div>

      {/* Category Tabs & Mock Banner */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center space-x-2">
          {[
            { id: 'HR', label: 'HR & Behavioral' },
            { id: 'Technical', label: `${branchName} Technical` },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                activeCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 dark:text-slate-400">
          Showing {questions.length} curated questions
        </span>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q) => {
          const isExpanded = expandedId === q.id;
          return (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:border-emerald-400 transition"
            >
              <div className="flex items-start justify-between gap-4 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : q.id)}>
                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      {q.category} Question
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                      {q.question}
                    </h3>
                  </div>
                </div>
                <button className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 transition">
                  {isExpanded ? 'Hide Answer' : 'View Sample Answer'}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4 animate-fade-in">
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                      Expert Sample Answer:
                    </span>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {q.sampleAnswer}
                    </p>
                  </div>

                  <div>
                    <span className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                      Pro Tips:
                    </span>
                    <ul className="space-y-1.5">
                      {q.tips.map((tip, tIdx) => (
                        <li key={tIdx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
