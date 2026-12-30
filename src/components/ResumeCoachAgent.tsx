import React, { useMemo, useState } from 'react';
import { Resume, CoachSuggestion, CoachMessage, SkillItem } from '../types/resume';
import { askResumeCoach } from '../services/aiService';
import {
  Sparkles,
  Send,
  Loader2,
  ArrowRight,
  AlertCircle,
  Lightbulb,
  CheckCircle2,
  Wand2,
  X,
} from 'lucide-react';

interface Props {
  resume: Resume;
  onJumpToSection: (section: string) => void;
  onApplySummary: (summary: string) => void;
  onAddSkills: (skills: string[]) => void;
  onClose?: () => void;
}

const QUICK_PROMPTS = [
  'What should I fix first?',
  'Critique my summary',
  'Suggest missing skills',
  'How do I stand out more?',
];

export const ResumeCoachAgent: React.FC<Props> = ({
  resume,
  onJumpToSection,
  onApplySummary,
  onAddSkills,
  onClose,
}) => {
  const [messages, setMessages] = useState<CoachMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'I watch your resume as you edit and flag weak spots immediately. Click any suggestion below or ask me how to sharpen a section.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Real-time deterministic suggestions as the user types
  const liveSuggestions = useMemo<CoachSuggestion[]>(() => {
    const items: CoachSuggestion[] = [];
    const { personalInfo, summary, experience, education, skills, projects, customSections, internships, awards, publications, volunteer } = resume;

    if (!personalInfo.fullName || !personalInfo.email || !personalInfo.phone || !personalInfo.location) {
      items.push({
        id: 'live-contact',
        priority: 'high',
        section: 'personalInfo',
        title: 'Complete contact details',
        explanation: 'Recruiters need your full name, email, phone, and city/country visible at the top.',
        actionLabel: 'Fix Info',
        actionType: 'jump',
      });
    } else if (!personalInfo.linkedin && !personalInfo.github && !personalInfo.website) {
      items.push({
        id: 'live-links',
        priority: 'tip',
        section: 'personalInfo',
        title: 'Add LinkedIn, GitHub, or portfolio',
        explanation: 'One credible link gives hiring managers immediate proof beyond a single page.',
        actionLabel: 'Add Link',
        actionType: 'jump',
      });
    }

    const summaryWords = (summary || '').trim().split(/\s+/).filter(Boolean).length;
    if (summaryWords < 20) {
      items.push({
        id: 'live-summary-short',
        priority: 'high',
        section: 'summary',
        title: 'Write a 35–85 word summary',
        explanation: `Currently ${summaryWords} words. State your role, core skills, and one concrete outcome.`,
        actionLabel: 'Edit Summary',
        actionType: 'jump',
      });
    } else if (summaryWords > 115) {
      items.push({
        id: 'live-summary-long',
        priority: 'medium',
        section: 'summary',
        title: 'Tighten your summary length',
        explanation: `Currently ${summaryWords} words. Trim to under 95 words so recruiters scan it in 5 seconds.`,
        actionLabel: 'Trim Summary',
        actionType: 'jump',
      });
    }

    const allBullets = (experience || []).flatMap((e) => e.bullets || []).filter((b) => b.trim().length > 0);
    const hasMetrics = allBullets.filter((b) => /\d+[%$kKmM+]?/.test(b)).length;
    const weakMatches = allBullets.filter((b) =>
      /\b(responsible for|worked on|helped with|assisted|handled)\b/i.test(b)
    ).length;

    if ((experience || []).length === 0 && (internships || []).length === 0) {
      items.push({
        id: 'live-exp-empty',
        priority: 'high',
        section: 'experience',
        title: 'Add work or internship experience',
        explanation: 'List at least one role, internship, or freelance project with 2–4 action bullets.',
        actionLabel: 'Add Role',
        actionType: 'jump',
      });
    } else if (weakMatches > 0) {
      items.push({
        id: 'live-weak-verbs',
        priority: 'high',
        section: 'experience',
        title: `Replace ${weakMatches} passive phrase${weakMatches > 1 ? 's' : ''}`,
        explanation: 'Swap phrases like "responsible for" or "worked on" for direct verbs like Led, Built, or Reduced.',
        actionLabel: 'Polish Bullets',
        actionType: 'jump',
      });
    } else if (allBullets.length >= 2 && hasMetrics < 2) {
      items.push({
        id: 'live-metrics',
        priority: 'medium',
        section: 'experience',
        title: 'Quantify your impact with numbers',
        explanation: 'Adding real percentages, revenue, users, or latency figures makes bullets stand out fast.',
        actionLabel: 'Edit Experience',
        actionType: 'jump',
      });
    }

    if ((skills || []).length < 6) {
      items.push({
        id: 'live-skills',
        priority: 'medium',
        section: 'skills',
        title: 'Add more role-specific skills',
        explanation: `You have ${(skills || []).length} skills. Aim for 8–14 categorized skills for strong ATS matching.`,
        actionLabel: 'Open Skills',
        actionType: 'jump',
      });
    }

    if ((projects || []).length === 0) {
      items.push({
        id: 'live-projects',
        priority: 'tip',
        section: 'projects',
        title: 'Showcase 1–2 notable projects',
        explanation: 'Adding projects with tools and results strengthens technical and creative credibility.',
        actionLabel: 'Add Project',
        actionType: 'jump',
      });
    }

    const extrasTotal =
      (awards?.length || 0) +
      (publications?.length || 0) +
      (volunteer?.length || 0) +
      (customSections?.length || 0);
    if (extrasTotal === 0) {
      items.push({
        id: 'live-extras',
        priority: 'tip',
        section: 'additional',
        title: 'Add awards, research, or custom notes',
        explanation: 'Use Additional & Custom Sections to include languages, talks, explanations, or honors.',
        actionLabel: 'Open Additional',
        actionType: 'jump',
      });
    }

    if ((education || []).length === 0) {
      items.push({
        id: 'live-edu',
        priority: 'medium',
        section: 'education',
        title: 'Add your education background',
        explanation: 'Include degree, institution, graduation year, or relevant training.',
        actionLabel: 'Add Education',
        actionType: 'jump',
      });
    }

    return items.slice(0, 5);
  }, [resume]);

  const sendQuestion = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const userMsg: CoachMessage = {
      id: 'u-' + Date.now(),
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await askResumeCoach({
        resume,
        question: trimmed,
        history: nextHistory.map((m) => ({ role: m.role, content: m.content })),
      });

      const assistantMsg: CoachMessage = {
        id: 'a-' + Date.now(),
        role: 'assistant',
        content: res.reply || 'Here are my top suggestions for your current resume.',
        suggestions: Array.isArray(res.suggestions) ? res.suggestions : [],
        provider: res.provider,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionAction = (s: CoachSuggestion) => {
    if (s.actionType === 'apply_summary' && typeof s.payload === 'string' && s.payload.trim()) {
      onApplySummary(s.payload.trim());
      return;
    }
    if (s.actionType === 'add_skills' && Array.isArray(s.payload) && s.payload.length > 0) {
      onAddSkills(s.payload);
      return;
    }
    onJumpToSection(s.section);
  };

  const priorityStyle = (p: CoachSuggestion['priority']) => {
    if (p === 'high') return 'text-[#F87171]';
    if (p === 'medium') return 'text-amber-400';
    return 'text-[#A1A1AA]';
  };

  return (
    <div className="h-full flex flex-col bg-[#111114] border-l border-[#26262C] text-[#F4F4F5]">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#26262C] flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#EF4444] shrink-0" />
            <h3 className="text-sm font-bold text-[#F4F4F5] truncate">Resume Coach</h3>
          </div>
          <p className="text-[11px] text-[#71717A] truncate">Live suggestions as you write</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#16161A] cursor-pointer"
            title="Hide Coach"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Live Proactive Audit */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA]">
              Live Improvements ({liveSuggestions.length})
            </h4>
            {liveSuggestions.length === 0 && (
              <span className="text-[11px] font-medium text-[#4ADE80] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Solid draft
              </span>
            )}
          </div>

          {liveSuggestions.length === 0 ? (
            <div className="p-3 bg-[#16161A] border border-[#26262C] rounded-xl text-xs text-[#A1A1AA]">
              Every core check looks complete. Ask the coach below to tailor for a specific role or tighten bullet phrasing.
            </div>
          ) : (
            <div className="space-y-2">
              {liveSuggestions.map((s) => (
                <div
                  key={s.id}
                  className="p-3 bg-[#16161A] border border-[#26262C] rounded-xl space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {s.priority === 'high' ? (
                        <AlertCircle className={`w-3.5 h-3.5 shrink-0 ${priorityStyle(s.priority)}`} />
                      ) : (
                        <Lightbulb className={`w-3.5 h-3.5 shrink-0 ${priorityStyle(s.priority)}`} />
                      )}
                      <span className="text-xs font-semibold text-[#F4F4F5] leading-snug">{s.title}</span>
                    </div>
                    <span className={`text-[10px] font-semibold uppercase shrink-0 ${priorityStyle(s.priority)}`}>
                      {s.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A1A1AA] leading-relaxed">{s.explanation}</p>
                  {s.actionLabel && (
                    <button
                      type="button"
                      onClick={() => handleSuggestionAction(s)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F87171] hover:text-[#EF4444] pt-0.5 cursor-pointer"
                    >
                      {s.actionLabel} <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Conversational Coach */}
        <section className="space-y-3 pt-3 border-t border-[#26262C]">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA]">
            Ask Coach Agent
          </h4>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                disabled={loading}
                className="px-2.5 py-1 text-[11px] font-medium bg-[#16161A] hover:bg-[#DC2626]/15 hover:border-[#DC2626]/40 hover:text-[#F87171] border border-[#26262C] rounded-lg text-[#D4D4D8] transition-colors cursor-pointer disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-3 rounded-xl text-xs leading-relaxed space-y-2 ${
                  msg.role === 'user'
                    ? 'bg-[#DC2626]/15 border border-[#DC2626]/30 text-[#F4F4F5] ml-4'
                    : 'bg-[#09090B] border border-[#26262C] text-[#E4E4E7]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-[#71717A]">
                  <span className="font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    {msg.role === 'user' ? 'You' : 'Coach'}
                  </span>
                  <span className="tabular-nums">
                    {msg.provider === 'local-engine' ? 'Local · ' : msg.provider === 'gemini' ? 'Gemini · ' : ''}
                    {msg.timestamp}
                  </span>
                </div>
                <p className="whitespace-pre-line">{msg.content}</p>

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {msg.suggestions.map((sug) => (
                      <div
                        key={sug.id}
                        className="p-2.5 bg-[#16161A] border border-[#26262C] rounded-lg space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[#F4F4F5]">{sug.title}</span>
                          <span className={`text-[9px] font-semibold uppercase ${priorityStyle(sug.priority)}`}>
                            {sug.priority}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#A1A1AA]">{sug.explanation}</p>
                        <button
                          type="button"
                          onClick={() => handleSuggestionAction(sug)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F87171] hover:text-[#EF4444] pt-0.5 cursor-pointer"
                        >
                          {sug.actionType === 'apply_summary' || sug.actionType === 'add_skills' ? (
                            <Wand2 className="w-3 h-3" />
                          ) : (
                            <ArrowRight className="w-3 h-3" />
                          )}
                          {sug.actionLabel || 'Open Section'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="p-3 rounded-xl bg-[#09090B] border border-[#26262C] text-xs text-[#A1A1AA] flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#EF4444]" />
                Reviewing your resume...
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="p-3 border-t border-[#26262C] bg-[#09090B] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your resume..."
          className="flex-1 px-3 py-2 text-xs bg-[#16161A] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-2 bg-[#DC2626] hover:bg-[#EF4444] disabled:opacity-40 text-white rounded-lg transition-colors cursor-pointer shrink-0"
          title="Send question"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
