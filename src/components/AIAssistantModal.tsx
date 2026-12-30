import React, { useState, useEffect } from 'react';
import { Resume } from '../types/resume';
import { checkAIStatus, generateSummaries, improveBulletPoint, checkGrammar, suggestSkills, AIStatus } from '../services/aiService';
import { Sparkles, X, Check, Copy, CheckCheck, Loader2, BookCheck, Zap, Wrench } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  resume: Resume;
  onApplySummary?: (summary: string) => void;
  onApplyBullet?: (bullet: string) => void;
  onApplySkills?: (skills: string[], category: 'technical' | 'soft' | 'tools') => void;
}

export const AIAssistantModal: React.FC<Props> = ({
  isOpen,
  onClose,
  resume,
  onApplySummary,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'bullets' | 'grammar' | 'skills'>('summary');
  const [aiStatus, setAiStatus] = useState<AIStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const [targetRole, setTargetRole] = useState(resume.personalInfo.jobTitle || '');
  const [summaryOptions, setSummaryOptions] = useState<{ title: string; summary: string }[]>([]);

  const [rawBullet, setRawBullet] = useState('');
  const [improvedBullets, setImprovedBullets] = useState<{ style: string; text: string }[]>([]);

  const [grammarText, setGrammarText] = useState(resume.summary || '');
  const [grammarResult, setGrammarResult] = useState<any>(null);

  const [skillsRole, setSkillsRole] = useState(resume.personalInfo.jobTitle || '');
  const [suggestedSkills, setSuggestedSkills] = useState<{ technical: string[]; soft: string[]; tools: string[] } | null>(null);

  useEffect(() => {
    if (isOpen) {
      checkAIStatus().then(setAiStatus);
      if (!targetRole) setTargetRole(resume.personalInfo.jobTitle || '');
    }
  }, [isOpen, resume.personalInfo.jobTitle]);

  if (!isOpen) return null;

  const handleGenerateSummary = async () => {
    setLoading(true);
    setSummaryOptions([]);
    try {
      const skillsStr = resume.skills.map((s) => s.name).slice(0, 8).join(', ');
      const expStr = resume.experience.slice(0, 2).map((e) => `${e.role} at ${e.company}`).join('; ');
      const res = await generateSummaries({
        fullName: resume.personalInfo.fullName,
        jobTitle: resume.personalInfo.jobTitle,
        targetRole,
        skills: skillsStr,
        experience: expStr,
      });
      if (res?.options) setSummaryOptions(res.options);
    } finally {
      setLoading(false);
    }
  };

  const handleImproveBullet = async () => {
    if (!rawBullet.trim()) return;
    setLoading(true);
    setImprovedBullets([]);
    try {
      const res = await improveBulletPoint({ rawText: rawBullet, role: targetRole });
      if (res?.improvedBullets) setImprovedBullets(res.improvedBullets);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckGrammar = async () => {
    if (!grammarText.trim()) return;
    setLoading(true);
    try {
      const res = await checkGrammar(grammarText);
      setGrammarResult(res);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestSkills = async () => {
    setLoading(true);
    try {
      const res = await suggestSkills({
        targetRole: skillsRole,
        existingSkills: resume.skills.map((s) => s.name).join(', '),
      });
      setSuggestedSkills(res);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(index);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="bg-[#111114] text-[#F4F4F5] rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border border-[#26262C]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#26262C] flex items-center justify-between bg-[#09090B]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#F4F4F5]">AI Writing Assistant</h2>
              <p className="text-xs text-[#71717A]">
                {aiStatus
                  ? aiStatus.configured
                    ? 'Powered by Gemini 3.8 Flash'
                    : 'Running local rule-based fallback'
                  : 'Generate summaries, polish bullets, and check clarity'}
              </p>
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
            { id: 'summary', label: 'Summary Generator', icon: Sparkles },
            { id: 'bullets', label: 'Bullet Improver', icon: Zap },
            { id: 'grammar', label: 'Grammar & Tone', icon: BookCheck },
            { id: 'skills', label: 'Skills Suggester', icon: Wrench },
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
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'summary' && (
            <div className="space-y-4">
              <div className="p-3 bg-[#16161A] rounded-xl border border-[#26262C] flex flex-col sm:flex-row items-center gap-2">
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="Target Role (e.g. Senior Software Engineer)"
                  className="w-full sm:flex-1 px-3 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
                <button
                  type="button"
                  onClick={handleGenerateSummary}
                  disabled={loading}
                  className="w-full sm:w-auto px-4 py-1.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 whitespace-nowrap"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  Generate Options
                </button>
              </div>

              {summaryOptions.length > 0 && (
                <div className="space-y-3">
                  {summaryOptions.map((opt, i) => (
                    <div key={i} className="p-3.5 bg-[#16161A] border border-[#26262C] rounded-xl space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#F87171] uppercase tracking-wider">{opt.title}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => copyToClipboard(opt.summary, i)}
                            className="p-1 text-[#71717A] hover:text-[#F4F4F5] rounded cursor-pointer"
                            title="Copy"
                          >
                            {copiedIdx === i ? <CheckCheck className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                          {onApplySummary && (
                            <button
                              type="button"
                              onClick={() => {
                                onApplySummary(opt.summary);
                                onClose();
                              }}
                              className="px-2.5 py-1 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-md cursor-pointer flex items-center gap-1"
                            >
                              <Check className="w-3 h-3" /> Apply
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-[#D4D4D8] leading-relaxed">{opt.summary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'bullets' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#F4F4F5] block mb-1">Raw Responsibility or Bullet</label>
                <textarea
                  rows={3}
                  value={rawBullet}
                  onChange={(e) => setRawBullet(e.target.value)}
                  placeholder="e.g. Worked on the website and helped fix bugs in React..."
                  className="w-full p-3 text-xs bg-[#09090B] border border-[#26262C] rounded-xl text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
                <button
                  type="button"
                  onClick={handleImproveBullet}
                  disabled={loading || !rawBullet.trim()}
                  className="mt-2.5 px-4 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                  Transform with STAR
                </button>
              </div>

              {improvedBullets.length > 0 && (
                <div className="space-y-2.5">
                  {improvedBullets.map((b, i) => (
                    <div key={i} className="p-3 bg-[#16161A] border border-[#26262C] rounded-xl space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#F87171] uppercase">{b.style}</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(b.text, i + 10)}
                          className="p-1 text-[#71717A] hover:text-[#F4F4F5] rounded cursor-pointer"
                        >
                          {copiedIdx === i + 10 ? <CheckCheck className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <p className="text-xs text-[#F4F4F5] leading-relaxed">{b.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'grammar' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#F4F4F5] block mb-1">Text to Proofread</label>
                <textarea
                  rows={4}
                  value={grammarText}
                  onChange={(e) => setGrammarText(e.target.value)}
                  placeholder="Paste text to check for passive voice and clarity..."
                  className="w-full p-3 text-xs bg-[#09090B] border border-[#26262C] rounded-xl text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
                <button
                  type="button"
                  onClick={handleCheckGrammar}
                  disabled={loading || !grammarText.trim()}
                  className="mt-2.5 px-4 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BookCheck className="w-4 h-4" />}
                  Check Grammar &amp; Tone
                </button>
              </div>

              {grammarResult && (
                <div className="p-4 bg-[#16161A] border border-[#26262C] rounded-xl space-y-3">
                  <span className="text-xs font-bold text-[#F4F4F5] block tabular-nums">
                    {grammarResult.issuesCount || 0} Suggestion(s)
                  </span>

                  {grammarResult.suggestions && grammarResult.suggestions.length > 0 ? (
                    <div className="space-y-2">
                      {grammarResult.suggestions.map((s: any, idx: number) => (
                        <div key={idx} className="p-2.5 bg-[#09090B] rounded-lg border border-[#26262C] text-xs space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="line-through text-[#F87171] font-semibold">{s.original}</span>
                            <span className="text-[#71717A]">→</span>
                            <span className="text-[#4ADE80] font-bold">{s.replacement}</span>
                          </div>
                          <p className="text-[11px] text-[#A1A1AA]">{s.reason}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#4ADE80] font-medium">No passive phrasing or clarity issues detected.</p>
                  )}

                  {grammarResult.improvedVersion && (
                    <div className="pt-2 border-t border-[#26262C]">
                      <span className="text-xs font-bold text-[#F4F4F5] block mb-1">Polished Version</span>
                      <p className="text-xs text-[#D4D4D8] bg-[#09090B] p-2.5 rounded border border-[#26262C]">
                        {grammarResult.improvedVersion}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-4">
              <div className="p-3 bg-[#16161A] rounded-xl border border-[#26262C] flex flex-col sm:flex-row items-center gap-2">
                <input
                  type="text"
                  value={skillsRole}
                  onChange={(e) => setSkillsRole(e.target.value)}
                  placeholder="Target Role (e.g. Data Scientist, UX Designer)"
                  className="w-full sm:flex-1 px-3 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
                <button
                  type="button"
                  onClick={handleSuggestSkills}
                  disabled={loading}
                  className="w-full sm:w-auto px-4 py-1.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wrench className="w-4 h-4" />}
                  Suggest Skills
                </button>
              </div>

              {suggestedSkills && (
                <div className="space-y-3">
                  {[
                    { label: 'Technical Skills', list: suggestedSkills.technical },
                    { label: 'Tools & Frameworks', list: suggestedSkills.tools },
                    { label: 'Leadership & Soft Skills', list: suggestedSkills.soft },
                  ].map((grp) => (
                    <div key={grp.label}>
                      <span className="text-xs font-bold text-[#A1A1AA] block mb-1.5">{grp.label}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {grp.list?.map((sk, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 text-xs font-medium bg-[#16161A] text-[#F4F4F5] border border-[#26262C] rounded-md"
                          >
                            + {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#26262C] flex items-center justify-between bg-[#09090B] text-xs text-[#71717A]">
          <span>AI outputs are suggestions. Review everything before exporting.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 font-semibold text-[#E4E4E7] bg-[#16161A] border border-[#26262C] hover:border-[#3F3F46] rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
