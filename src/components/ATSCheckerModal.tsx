import React, { useState } from 'react';
import { Resume, ATSAnalysisResult } from '../types/resume';
import { analyzeResumeForATS } from '../services/atsChecker';
import { tailorResume } from '../services/aiService';
import { X, CheckCircle2, AlertTriangle, ShieldCheck, Sparkles, Target, Loader2, ArrowRight } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  resume: Resume;
}

export const ATSCheckerModal: React.FC<Props> = ({ isOpen, onClose, resume }) => {
  const [activeTab, setActiveTab] = useState<'audit' | 'tailor' | 'keywords'>('audit');
  const [jobDescription, setJobDescription] = useState('');
  const [isTailoring, setIsTailoring] = useState(false);
  const [tailorResult, setTailorResult] = useState<any>(null);

  if (!isOpen) return null;

  const analysis: ATSAnalysisResult = analyzeResumeForATS(resume);

  const handleRunTailor = async () => {
    if (!jobDescription.trim()) return;
    setIsTailoring(true);
    try {
      const resumeContent = [
        resume.personalInfo.fullName,
        resume.personalInfo.jobTitle,
        resume.summary,
        ...resume.experience.flatMap((e) => [e.role, e.company, ...e.bullets]),
        ...resume.skills.map((s) => s.name),
        ...resume.projects.map((p) => `${p.title} ${p.description}`),
      ].join('\n');

      const result = await tailorResume({
        resumeText: resumeContent,
        jobDescription,
      });
      setTailorResult(result);
    } finally {
      setIsTailoring(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-[#4ADE80] border-[#4ADE80]/30 bg-[#4ADE80]/10';
    if (score >= 70) return 'text-[#F4F4F5] border-[#26262C] bg-[#16161A]';
    if (score >= 55) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-[#F87171] border-[#DC2626]/40 bg-[#DC2626]/10';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="bg-[#111114] text-[#F4F4F5] rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border border-[#26262C]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#26262C] flex items-center justify-between bg-[#09090B]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#F4F4F5]">ATS Readiness &amp; Quality Audit</h2>
              <p className="text-xs text-[#71717A]">Parser compatibility, metrics density, and job description match</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#16161A] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 px-5 border-b border-[#26262C] bg-[#111114] overflow-x-auto">
          {[
            { id: 'audit', label: `Audit (${analysis.overallScore}/100)`, icon: ShieldCheck },
            { id: 'tailor', label: 'Match Job Description', icon: Target },
            { id: 'keywords', label: 'Action Verbs', icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'border-[#DC2626] text-[#F4F4F5]'
                    : 'border-transparent text-[#71717A] hover:text-[#F4F4F5]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#EF4444]' : ''}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'audit' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
                <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center ${getScoreColor(analysis.overallScore)}`}>
                  <span className="text-3xl font-extrabold font-display">{analysis.overallScore}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider mt-0.5">{analysis.rating}</span>
                  <span className="text-[10px] text-[#A1A1AA] mt-1">ATS Index</span>
                </div>

                <div className="p-3 bg-[#16161A] border border-[#26262C] rounded-xl flex flex-col justify-center">
                  <span className="text-xl font-bold text-[#F4F4F5]">{analysis.passedCount} / {analysis.totalChecks}</span>
                  <span className="text-[11px] text-[#A1A1AA] font-medium">Checks Passed</span>
                  <span className="text-[10px] text-[#71717A] mt-1">Structure &amp; clarity</span>
                </div>

                <div className="p-3 bg-[#16161A] border border-[#26262C] rounded-xl flex flex-col justify-center">
                  <span className="text-xl font-bold text-[#F4F4F5]">{analysis.metricsCount}</span>
                  <span className="text-[11px] text-[#A1A1AA] font-medium">Quantified Outcomes</span>
                  <span className="text-[10px] text-[#71717A] mt-1">Numbers &amp; impact</span>
                </div>

                <div className="p-3 bg-[#16161A] border border-[#26262C] rounded-xl flex flex-col justify-center">
                  <span className="text-xl font-bold text-[#F4F4F5]">{analysis.actionVerbsFound.length}</span>
                  <span className="text-[11px] text-[#A1A1AA] font-medium">Action Verbs</span>
                  <span className="text-[10px] text-[#71717A] mt-1">Leadership wording</span>
                </div>
              </div>

              <div className="p-3 bg-[#16161A] border border-[#26262C] rounded-xl text-xs text-[#A1A1AA]">
                <strong className="text-[#F4F4F5]">About this score:</strong> Evaluates structure, contact completeness, action verbs, and quantifiable results for standard ATS parsers. Use it as a practical guide alongside role-specific tailoring.
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">
                  Diagnostic Checklist
                </h3>
                {analysis.items.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                      item.passed
                        ? 'bg-[#16161A] border-[#26262C]'
                        : 'bg-[#DC2626]/5 border-[#DC2626]/30'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {item.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#4ADE80] mt-0.5 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-[#F87171] mt-0.5 shrink-0" />
                      )}
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-[#F4F4F5]">{item.title}</span>
                          <span className={`text-[9px] font-semibold uppercase ${
                            item.category === 'Critical' ? 'text-[#F87171]' : 'text-[#71717A]'
                          }`}>
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-[#A1A1AA] mt-0.5">{item.message}</p>
                        {!item.passed && (
                          <p className="text-[11px] text-[#FCA5A5] font-medium mt-1.5">
                            Fix: {item.recommendation}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#A1A1AA] shrink-0 tabular-nums">
                      {item.score}/{item.maxScore}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'tailor' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#F4F4F5] block mb-1">
                  Paste Target Job Description
                </label>
                <p className="text-[11px] text-[#71717A] mb-2">
                  Compare your resume against a job posting to spot missing keywords and tailoring ideas.
                </p>
                <textarea
                  rows={5}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the role requirements and responsibilities here..."
                  className="w-full p-3 text-xs bg-[#09090B] border border-[#26262C] rounded-xl text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626] leading-relaxed"
                />
                <button
                  type="button"
                  onClick={handleRunTailor}
                  disabled={isTailoring || !jobDescription.trim()}
                  className="mt-2.5 px-4 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  {isTailoring ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing Match...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Analyze Match
                    </>
                  )}
                </button>
              </div>

              {tailorResult && (
                <div className="p-4 bg-[#16161A] border border-[#26262C] rounded-xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#26262C]">
                    <div>
                      <span className="text-xs font-bold text-[#F4F4F5] block">Match Analysis</span>
                      <span className="text-[11px] text-[#71717A]">
                        Evaluated via {tailorResult.provider === 'gemini' ? 'Gemini 3.8 Flash' : 'Local Rule Engine'}
                      </span>
                    </div>
                    <div className="text-right tabular-nums">
                      <span className="text-2xl font-black font-display text-[#EF4444]">{tailorResult.matchScore}%</span>
                      <span className="text-[10px] text-[#71717A] block">Overlap</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-[#F4F4F5] block mb-1.5">Missing Keywords</span>
                    <div className="flex flex-wrap gap-1.5">
                      {tailorResult.missingKeywords?.map((kw: string, i: number) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 text-xs font-semibold bg-[#DC2626]/10 text-[#F87171] border border-[#DC2626]/30 rounded-md"
                        >
                          + {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-[#F4F4F5] block mb-1.5">Recommended Tweaks</span>
                    <ul className="space-y-1.5 text-xs text-[#D4D4D8]">
                      {tailorResult.recommendations?.map((rec: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <ArrowRight className="w-3.5 h-3.5 text-[#EF4444] mt-0.5 shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {tailorResult.positiveMatches && (
                    <div className="pt-2 border-t border-[#26262C]">
                      <span className="text-xs font-bold text-[#4ADE80] block mb-1">Aligned Strengths</span>
                      <ul className="space-y-1 text-xs text-[#A1A1AA]">
                        {tailorResult.positiveMatches.map((m: string, i: number) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#4ADE80]">•</span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'keywords' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] mb-1">
                  Action Verbs Detected ({analysis.actionVerbsFound.length})
                </h4>
                <p className="text-xs text-[#71717A] mb-2.5">
                  Strong opening verbs convey ownership and results immediately.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.actionVerbsFound.map((v, i) => (
                    <span key={i} className="px-2 py-1 bg-[#4ADE80]/10 border border-[#4ADE80]/25 text-[#4ADE80] rounded text-xs font-medium capitalize">
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              {analysis.weakWordsFound.length > 0 && (
                <div className="p-3.5 bg-[#DC2626]/5 border border-[#DC2626]/30 rounded-xl">
                  <h4 className="text-xs font-bold text-[#F87171] mb-1">Weak or Passive Phrases Flagged</h4>
                  <p className="text-xs text-[#A1A1AA] mb-2">Replace these with direct action verbs:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.weakWordsFound.map((w, i) => (
                      <span key={i} className="px-2 py-0.5 bg-[#09090B] border border-[#DC2626]/40 text-[#FCA5A5] rounded text-xs font-medium">
                        &ldquo;{w}&rdquo;
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#26262C] flex justify-end bg-[#09090B]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer"
          >
            Done Reviewing
          </button>
        </div>
      </div>
    </div>
  );
};
