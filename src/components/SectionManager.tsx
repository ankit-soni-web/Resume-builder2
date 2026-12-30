import React from 'react';
import { Resume, ResumeSectionKey } from '../types/resume';
import { Eye, EyeOff, ChevronUp, ChevronDown } from 'lucide-react';

interface Props {
  resume: Resume;
  onChange: (updatedResume: Resume) => void;
}

const SECTION_LABELS: Record<ResumeSectionKey, string> = {
  personalInfo: 'Personal Information',
  summary: 'Professional Summary',
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills & Competencies',
  projects: 'Notable Projects',
  certifications: 'Certifications',
  internships: 'Internships',
  awards: 'Honors & Awards',
  publications: 'Publications & Research',
  volunteer: 'Volunteer Experience',
  references: 'Professional References',
  customSections: 'Custom Sections & Explanations',
};

export const SectionManager: React.FC<Props> = ({ resume, onChange }) => {
  const order = resume.sectionOrder.includes('customSections')
    ? resume.sectionOrder
    : [...resume.sectionOrder, 'customSections' as ResumeSectionKey];

  const toggleVisibility = (key: ResumeSectionKey) => {
    onChange({
      ...resume,
      sectionOrder: order,
      sectionVisibility: {
        ...resume.sectionVisibility,
        [key]: !(resume.sectionVisibility[key] ?? true),
      },
    });
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const next = [...order];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= next.length) return;
    const temp = next[index];
    next[index] = next[targetIdx];
    next[targetIdx] = temp;
    onChange({
      ...resume,
      sectionOrder: next,
    });
  };

  return (
    <div className="space-y-4">
      <div className="pb-2 border-b border-[#26262C]">
        <h3 className="text-sm font-bold text-[#F4F4F5]">Manage Resume Sections</h3>
        <p className="text-xs text-[#A1A1AA]">Show, hide, and reorder sections to shape your narrative.</p>
      </div>

      <div className="space-y-2">
        {order.map((key, index) => {
          const isVisible = resume.sectionVisibility[key] ?? true;
          const isPersonal = key === 'personalInfo';

          return (
            <div
              key={key}
              className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-colors ${
                isVisible
                  ? 'bg-[#16161A] border-[#26262C]'
                  : 'bg-[#09090B] border-[#26262C]/60 opacity-55'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={isPersonal}
                  onClick={() => toggleVisibility(key)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed ${
                    isVisible
                      ? 'text-[#F87171] bg-[#DC2626]/15 hover:bg-[#DC2626]/25'
                      : 'text-[#71717A] bg-[#26262C] hover:text-[#F4F4F5]'
                  }`}
                  title={isVisible ? 'Hide Section' : 'Show Section'}
                >
                  {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <span className={`text-xs font-semibold ${isVisible ? 'text-[#F4F4F5]' : 'text-[#71717A]'}`}>
                  {SECTION_LABELS[key] || key}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveSection(index, 'up')}
                  className="p-1 text-[#71717A] hover:text-[#F4F4F5] disabled:opacity-20 cursor-pointer"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={index === order.length - 1}
                  onClick={() => moveSection(index, 'down')}
                  className="p-1 text-[#71717A] hover:text-[#F4F4F5] disabled:opacity-20 cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
