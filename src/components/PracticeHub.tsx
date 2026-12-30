import React, { useState } from 'react';
import { BrainCircuit, CheckCircle2, XCircle, RotateCcw, Award, Sparkles } from 'lucide-react';
import { StudentProfile, QuizQuestion } from '../types';
import { GENERAL_APTITUDE_QUIZ, REASONING_QUIZ, VERBAL_QUIZ, BRANCH_DATA_MAP } from '../data/branchesData';

interface PracticeHubProps {
  profile: StudentProfile;
}

export const PracticeHub: React.FC<PracticeHubProps> = ({ profile }) => {
  const [activeCategory, setActiveCategory] = useState<'Aptitude' | 'Reasoning' | 'Verbal' | 'Technical'>('Aptitude');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const branchData = BRANCH_DATA_MAP[profile.branch] || BRANCH_DATA_MAP['CSE'];

  const getQuestions = (): QuizQuestion[] => {
    switch (activeCategory) {
      case 'Aptitude':
        return GENERAL_APTITUDE_QUIZ;
      case 'Reasoning':
        return REASONING_QUIZ;
      case 'Verbal':
        return VERBAL_QUIZ;
      case 'Technical':
        return branchData.technicalQuiz;
    }
  };

  const questions = getQuestions();
  const branchName = profile.branch === 'Other' ? profile.customBranchName || 'Other' : profile.branch;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const correctCount = questions.filter(
    (q) => selectedAnswers[q.id] === q.correctAnswer
  ).length;

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Placement Practice Hub</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Assessments & Technical Quizzes
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Test your aptitude, reasoning, verbal skills, and {branchName} core concepts.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
          {[
            { id: 'Aptitude', label: 'Quantitative Aptitude' },
            { id: 'Reasoning', label: 'Logical Reasoning' },
            { id: 'Verbal', label: 'Verbal Ability' },
            { id: 'Technical', label: `${branchName} Technical` },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setSelectedAnswers({});
                setSubmitted(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                activeCategory === cat.id
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {submitted && (
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 rounded-3xl shadow-xl flex items-center justify-between flex-wrap gap-4 animate-fade-in">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-white/20 backdrop-blur-md">
              <Award className="w-8 h-8 text-amber-300" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Quiz Submitted Successfully!</h3>
              <p className="text-purple-100 text-sm">
                You scored <span className="font-extrabold underline">{correctCount}</span> out of <span className="font-extrabold">{questions.length}</span> questions correctly.
              </p>
            </div>
          </div>
          <button
            onClick={handleResetQuiz}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white text-purple-700 font-bold text-sm shadow hover:bg-purple-50 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Quiz</span>
          </button>
        </div>
      )}

      {/* Quiz Questions */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const userAnswer = selectedAnswers[q.id];
          const isCorrect = submitted && userAnswer === q.correctAnswer;
          const isWrong = submitted && userAnswer !== undefined && userAnswer !== q.correctAnswer;

          return (
            <div
              key={q.id}
              className={`bg-white dark:bg-slate-900 rounded-3xl border p-6 sm:p-8 shadow-sm transition ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-300 dark:border-emerald-900'
                    : isWrong
                    ? 'border-rose-300 dark:border-rose-900'
                    : 'border-slate-200 dark:border-slate-800'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
                  Question {idx + 1} of {questions.length}
                </span>
                {submitted && (
                  <div>
                    {isCorrect ? (
                      <span className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 text-rose-600 dark:text-rose-400 text-xs font-bold">
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
                {q.question}
              </h3>

              <div className="space-y-3">
                {q.options.map((opt, oIdx) => {
                  const isSelected = userAnswer === oIdx;
                  const isTheCorrectAnswer = oIdx === q.correctAnswer;

                  let btnStyle = 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300';
                  if (submitted) {
                    if (isTheCorrectAnswer) {
                      btnStyle = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isSelected && !isTheCorrectAnswer) {
                      btnStyle = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                    }
                  } else if (isSelected) {
                    btnStyle = 'bg-purple-50 dark:bg-purple-950/50 border-purple-500 text-purple-900 dark:text-purple-200 font-semibold';
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={submitted}
                      onClick={() => handleSelectOption(q.id, oIdx)}
                      className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between ${btnStyle}`}
                    >
                      <span className="text-sm font-medium">{opt}</span>
                      <span className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-bold">
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-slate-900 dark:text-white block mb-1">Explanation:</span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}

        {!submitted && (
          <div className="flex justify-end pt-4">
            <button
              onClick={handleSubmitQuiz}
              className="px-8 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-lg shadow-purple-500/25 transition"
            >
              Submit Quiz & View Results
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
