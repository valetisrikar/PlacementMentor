import React, { useState, useEffect } from 'react';
import { FileText, Sparkles, CheckCircle2, Download, Plus, Trash2, Printer } from 'lucide-react';
import { StudentProfile } from '../types';

interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  cgpa: string;
  college: string;
  skills: string;
  projects: { title: string; desc: string }[];
  experience: { role: string; company: string; desc: string }[];
  certifications: string;
}

interface ResumeHelperProps {
  profile: StudentProfile;
}

const STORAGE_KEY = 'placement_mentor_resume_data';

export const ResumeHelper: React.FC<ResumeHelperProps> = ({ profile }) => {
  const branchName = profile.branch === 'Other' ? profile.customBranchName || 'Other' : profile.branch;

  const [resume, setResume] = useState<ResumeData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      fullName: 'Alex Johnson',
      email: 'alex.johnson@university.edu',
      phone: '+91 98765 43210',
      linkedin: 'linkedin.com/in/alex-johnson',
      github: 'github.com/alexjohnson',
      cgpa: '8.8 / 10.0',
      college: 'National Institute of Technology',
      skills: `${branchName}, Python, C++, Problem Solving, Data Structures, Git, Team Leadership`,
      projects: [
        {
          title: 'Smart Campus Placement Portal',
          desc: 'Built a full-stack career preparation platform using React, Node.js, and Tailwind CSS serving 1,000+ students.',
        },
        {
          title: 'Automated Data Analytics Pipeline',
          desc: 'Developed Python data processing scripts reducing data cleaning time by 40% with pandas and scikit-learn.',
        },
      ],
      experience: [
        {
          role: 'Summer Engineering Intern',
          company: 'Tech Solutions Inc.',
          desc: 'Assisted in backend REST API development and automated unit testing, improving code coverage by 25%.',
        },
      ],
      certifications: 'AWS Certified Cloud Practitioner, Data Structures & Algorithms Specialization',
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
  }, [resume]);

  const handleAddProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [...prev.projects, { title: '', desc: '' }],
    }));
  };

  const handleRemoveProject = (index: number) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const handleAddExperience = () => {
    setResume((prev) => ({
      ...prev,
      experience: [...prev.experience, { role: '', company: '', desc: '' }],
    }));
  };

  const handleRemoveExperience = (index: number) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm print:hidden">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ATS Resume Builder</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            One-Page Resume Helper & Preview
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Fill in your details below to generate a clean ATS-friendly resume draft and expert improvement tips.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-lg shadow-amber-500/25 transition shrink-0"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor Form */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 print:hidden">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Enter Your Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Full Name</label>
              <input
                type="text"
                value={resume.fullName}
                onChange={(e) => setResume({ ...resume, fullName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Email Address</label>
              <input
                type="email"
                value={resume.email}
                onChange={(e) => setResume({ ...resume, email: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Phone Number</label>
              <input
                type="text"
                value={resume.phone}
                onChange={(e) => setResume({ ...resume, phone: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">CGPA / Percentage</label>
              <input
                type="text"
                value={resume.cgpa}
                onChange={(e) => setResume({ ...resume, cgpa: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">College / University</label>
            <input
              type="text"
              value={resume.college}
              onChange={(e) => setResume({ ...resume, college: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Skills (comma separated)</label>
            <textarea
              rows={2}
              value={resume.skills}
              onChange={(e) => setResume({ ...resume, skills: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
            />
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Projects</label>
              <button onClick={handleAddProject} className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center space-x-1">
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            </div>
            {resume.projects.map((proj, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3 relative">
                <button onClick={() => handleRemoveProject(idx)} className="absolute top-3 right-3 text-slate-400 hover:text-rose-500">
                  <Trash2 className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Project Title"
                  value={proj.title}
                  onChange={(e) => {
                    const updated = [...resume.projects];
                    updated[idx].title = e.target.value;
                    setResume({ ...resume, projects: updated });
                  }}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-medium"
                />
                <textarea
                  rows={2}
                  placeholder="Project Description & Impact"
                  value={proj.desc}
                  onChange={(e) => {
                    const updated = [...resume.projects];
                    updated[idx].desc = e.target.value;
                    setResume({ ...resume, projects: updated });
                  }}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Experience / Internships</label>
              <button onClick={handleAddExperience} className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center space-x-1">
                <Plus className="w-3.5 h-3.5" />
                <span>Add Experience</span>
              </button>
            </div>
            {resume.experience.map((exp, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3 relative">
                <button onClick={() => handleRemoveExperience(idx)} className="absolute top-3 right-3 text-slate-400 hover:text-rose-500">
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Role Title"
                    value={exp.role}
                    onChange={(e) => {
                      const updated = [...resume.experience];
                      updated[idx].role = e.target.value;
                      setResume({ ...resume, experience: updated });
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-medium"
                  />
                  <input
                    type="text"
                    placeholder="Company / Organization"
                    value={exp.company}
                    onChange={(e) => {
                      const updated = [...resume.experience];
                      updated[idx].company = e.target.value;
                      setResume({ ...resume, experience: updated });
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-medium"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Key Responsibilities & Achievements"
                  value={exp.desc}
                  onChange={(e) => {
                    const updated = [...resume.experience];
                    updated[idx].desc = e.target.value;
                    setResume({ ...resume, experience: updated });
                  }}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Certifications & Achievements</label>
            <input
              type="text"
              value={resume.certifications}
              onChange={(e) => setResume({ ...resume, certifications: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
            />
          </div>
        </div>

        {/* Live Resume Preview (Printable Clean One-Page Format) */}
        <div className="space-y-6">
          <div className="bg-white text-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-300 shadow-xl font-sans print:shadow-none print:border-none print:p-0">
            {/* Header */}
            <div className="text-center border-b border-slate-200 pb-5 mb-5">
              <h1 className="text-2xl font-extrabold text-slate-900 uppercase tracking-wide">
                {resume.fullName || 'Your Name'}
              </h1>
              <p className="text-xs text-slate-600 mt-1 space-x-2">
                <span>{resume.email}</span> • <span>{resume.phone}</span> • <span>{resume.college} (CGPA: {resume.cgpa})</span>
              </p>
            </div>

            {/* Skills */}
            <div className="mb-5">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                Technical Skills
              </h2>
              <p className="text-xs text-slate-700 font-medium">
                {resume.skills}
              </p>
            </div>

            {/* Experience */}
            {resume.experience.length > 0 && (
              <div className="mb-5">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                  Experience & Internships
                </h2>
                <div className="space-y-3">
                  {resume.experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs font-bold text-slate-900">
                        <span>{exp.role}</span>
                        <span>{exp.company}</span>
                      </div>
                      <p className="text-xs text-slate-700 mt-0.5">{exp.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {resume.projects.length > 0 && (
              <div className="mb-5">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                  Key Projects
                </h2>
                <div className="space-y-3">
                  {resume.projects.map((proj, idx) => (
                    <div key={idx}>
                      <span className="text-xs font-bold text-slate-900 block">{proj.title}</span>
                      <p className="text-xs text-slate-700 mt-0.5">{proj.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {resume.certifications && (
              <div>
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
                  Certifications & Achievements
                </h2>
                <p className="text-xs text-slate-700">{resume.certifications}</p>
              </div>
            )}
          </div>

          {/* Expert Tips Card */}
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 p-6 rounded-3xl space-y-3 print:hidden">
            <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Expert Resume Improvement Tips</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-800 dark:text-amber-300">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Use strong action verbs (e.g. Developed, Architected, Optimized, Spearheaded) instead of "Worked on".</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Quantify your project impact with metrics (e.g. "reduced latency by 40%", "served 1k+ active users").</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Keep your resume strictly to a single page for campus placements.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
