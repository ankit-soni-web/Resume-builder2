import React from 'react';
import { Sparkles, CheckCircle } from 'lucide-react';

interface Props {
  summary: string;
  onChange: (summary: string) => void;
  onOpenAIModal?: () => void;
}

export const SummaryEditor: React.FC<Props> = ({ summary, onChange, onOpenAIModal }) => {
  const words = summary ? summary.trim().split(/\s+/).filter(Boolean).length : 0;
  const isOptimal = words >= 30 && words <= 95;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
        <div>
          <h3 className="text-sm font-bold text-[#F4F4F5]">Professional Summary</h3>
          <p className="text-xs text-[#A1A1AA]">
            A sharp 3–4 sentence pitch highlighting your core value and outcomes.
          </p>
        </div>
        {onOpenAIModal && (
          <button
            type="button"
            onClick={onOpenAIModal}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F87171] bg-[#DC2626]/10 hover:bg-[#DC2626]/20 rounded-lg border border-[#DC2626]/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Writer
          </button>
        )}
      </div>

      <div>
        <textarea
          rows={6}
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Versatile Senior Full-Stack Engineer with 7+ years of expertise in distributed cloud architectures, real-time web applications, and resilient microservices..."
          className="w-full p-3 text-xs bg-[#09090B] border border-[#26262C] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#DC2626]/30 focus:border-[#DC2626] leading-relaxed text-[#F4F4F5] placeholder-[#71717A]"
        />

        <div className="flex items-center justify-between mt-1.5 text-[11px] text-[#71717A] tabular-nums">
          <div className="flex items-center gap-1.5">
            <span className={`font-medium ${isOptimal ? 'text-[#4ADE80] flex items-center gap-1' : 'text-[#A1A1AA]'}`}>
              {isOptimal && <CheckCircle className="w-3 h-3" />}
              {words} words
            </span>
            <span>({isOptimal ? 'Optimal ATS length' : 'Aim for 35–90 words'})</span>
          </div>
          <span>{summary.length} characters</span>
        </div>
      </div>

      <div className="bg-[#16161A] p-3.5 rounded-xl border border-[#26262C] text-xs text-[#A1A1AA] space-y-1.5">
        <span className="font-semibold text-[#F4F4F5] block">Summary Structure</span>
        <ul className="space-y-1 list-disc list-inside text-[#A1A1AA]">
          <li><strong className="text-[#E4E4E7]">Sentence 1:</strong> Title, years of experience, and domain focus.</li>
          <li><strong className="text-[#E4E4E7]">Sentence 2:</strong> Core technical competencies and execution strengths.</li>
          <li><strong className="text-[#E4E4E7]">Sentence 3:</strong> Quantified major accomplishment or business impact.</li>
        </ul>
      </div>
    </div>
  );
};
