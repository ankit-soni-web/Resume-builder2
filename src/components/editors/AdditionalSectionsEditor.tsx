import React, { useState } from 'react';
import {
  Resume,
  InternshipItem,
  AwardItem,
  PublicationItem,
  VolunteerItem,
  ReferenceItem,
  CustomSectionItem,
  CustomSectionEntry,
} from '../../types/resume';
import {
  Plus,
  Trash2,
  Award,
  BookOpen,
  HeartHandshake,
  Users,
  Briefcase,
  Layers,
  Sparkles,
  Loader2,
  Check,
} from 'lucide-react';
import { improveBulletPoint } from '../../services/aiService';

interface Props {
  resume: Resume;
  onChange: (updatedResume: Resume) => void;
}

const inputCls =
  'w-full px-2.5 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/30 transition-colors';
const textareaCls =
  'w-full p-2.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/30 leading-relaxed transition-colors';
const cardCls = 'p-4 bg-[#111114] border border-[#26262C] rounded-xl space-y-3';
const itemCls = 'p-3 bg-[#16161A] border border-[#26262C] rounded-lg space-y-2.5';
const addBtnCls =
  'px-2.5 py-1 text-xs font-semibold text-[#F87171] bg-[#DC2626]/10 hover:bg-[#DC2626]/20 border border-[#DC2626]/30 rounded-lg transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap';

export const AdditionalSectionsEditor: React.FC<Props> = ({ resume, onChange }) => {
  const [aiBulletState, setAiBulletState] = useState<{ intId: string; idx: number } | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<{ style: string; text: string }[] | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const makeId = (prefix: string) => `${prefix}-${Math.random().toString(36).substring(2, 9)}`;

  // --- Internships ---
  const addInternship = () => {
    const newItem: InternshipItem = {
      id: makeId('int'),
      position: '',
      organization: '',
      location: '',
      duration: '',
      bullets: [''],
      achievements: '',
    };
    onChange({
      ...resume,
      internships: [...(resume.internships || []), newItem],
      sectionVisibility: { ...resume.sectionVisibility, internships: true },
    });
  };

  const updateInternship = (id: string, field: keyof InternshipItem, value: any) => {
    onChange({
      ...resume,
      internships: (resume.internships || []).map((i) => (i.id === id ? { ...i, [field]: value } : i)),
    });
  };

  const deleteInternship = (id: string) => {
    onChange({
      ...resume,
      internships: (resume.internships || []).filter((i) => i.id !== id),
    });
  };

  const addIntBullet = (id: string) => {
    const target = (resume.internships || []).find((i) => i.id === id);
    if (!target) return;
    updateInternship(id, 'bullets', [...(target.bullets || []), '']);
  };

  const updateIntBullet = (id: string, idx: number, text: string) => {
    const target = (resume.internships || []).find((i) => i.id === id);
    if (!target) return;
    const bullets = [...(target.bullets || [])];
    bullets[idx] = text;
    updateInternship(id, 'bullets', bullets);
  };

  const deleteIntBullet = (id: string, idx: number) => {
    const target = (resume.internships || []).find((i) => i.id === id);
    if (!target) return;
    const bullets = (target.bullets || []).filter((_, i) => i !== idx);
    updateInternship(id, 'bullets', bullets.length ? bullets : ['']);
  };

  const polishIntBullet = async (item: InternshipItem, idx: number) => {
    const rawText = (item.bullets || [])[idx];
    if (!rawText || !rawText.trim()) return;
    setAiBulletState({ intId: item.id, idx });
    setLoadingAi(true);
    setAiSuggestions(null);
    try {
      const res = await improveBulletPoint({
        rawText,
        role: item.position || 'Intern',
        company: item.organization || '',
      });
      if (res?.improvedBullets) setAiSuggestions(res.improvedBullets);
    } finally {
      setLoadingAi(false);
    }
  };

  // --- Awards ---
  const addAward = () => {
    const newItem: AwardItem = {
      id: makeId('aw'),
      title: '',
      issuer: '',
      date: '',
      description: '',
    };
    onChange({
      ...resume,
      awards: [...(resume.awards || []), newItem],
      sectionVisibility: { ...resume.sectionVisibility, awards: true },
    });
  };

  const updateAward = (id: string, field: keyof AwardItem, value: string) => {
    onChange({
      ...resume,
      awards: (resume.awards || []).map((a) => (a.id === id ? { ...a, [field]: value } : a)),
    });
  };

  const deleteAward = (id: string) => {
    onChange({
      ...resume,
      awards: (resume.awards || []).filter((a) => a.id !== id),
    });
  };

  // --- Publications ---
  const addPublication = () => {
    const newItem: PublicationItem = {
      id: makeId('pub'),
      title: '',
      publisher: '',
      date: '',
      url: '',
      description: '',
    };
    onChange({
      ...resume,
      publications: [...(resume.publications || []), newItem],
      sectionVisibility: { ...resume.sectionVisibility, publications: true },
    });
  };

  const updatePublication = (id: string, field: keyof PublicationItem, value: string) => {
    onChange({
      ...resume,
      publications: (resume.publications || []).map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });
  };

  const deletePublication = (id: string) => {
    onChange({
      ...resume,
      publications: (resume.publications || []).filter((p) => p.id !== id),
    });
  };

  // --- Volunteer ---
  const addVolunteer = () => {
    const newItem: VolunteerItem = {
      id: makeId('vol'),
      role: '',
      organization: '',
      duration: '',
      description: '',
    };
    onChange({
      ...resume,
      volunteer: [...(resume.volunteer || []), newItem],
      sectionVisibility: { ...resume.sectionVisibility, volunteer: true },
    });
  };

  const updateVolunteer = (id: string, field: keyof VolunteerItem, value: string) => {
    onChange({
      ...resume,
      volunteer: (resume.volunteer || []).map((v) => (v.id === id ? { ...v, [field]: value } : v)),
    });
  };

  const deleteVolunteer = (id: string) => {
    onChange({
      ...resume,
      volunteer: (resume.volunteer || []).filter((v) => v.id !== id),
    });
  };

  // --- References ---
  const addReference = () => {
    const newItem: ReferenceItem = {
      id: makeId('ref'),
      name: '',
      role: '',
      company: '',
      contact: '',
      type: 'Professional',
      relationship: '',
    };
    onChange({
      ...resume,
      references: [...(resume.references || []), newItem],
      sectionVisibility: { ...resume.sectionVisibility, references: true },
    });
  };

  const updateReference = (id: string, field: keyof ReferenceItem, value: string) => {
    onChange({
      ...resume,
      references: (resume.references || []).map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    });
  };

  const deleteReference = (id: string) => {
    onChange({
      ...resume,
      references: (resume.references || []).filter((r) => r.id !== id),
    });
  };

  // --- Custom Sections ---
  const addCustomSection = () => {
    const newSec: CustomSectionItem = {
      id: makeId('custom'),
      title: 'Languages & Explanations',
      subtitle: '',
      description: '',
      entries: [
        {
          id: makeId('ce'),
          heading: '',
          subheading: '',
          date: '',
          details: '',
          bullets: [],
        },
      ],
    };
    const nextOrder = resume.sectionOrder.includes('customSections')
      ? resume.sectionOrder
      : [...resume.sectionOrder, 'customSections'];
    onChange({
      ...resume,
      customSections: [...(resume.customSections || []), newSec],
      sectionOrder: nextOrder as any,
      sectionVisibility: { ...resume.sectionVisibility, customSections: true },
    });
  };

  const updateCustomSection = (id: string, patch: Partial<CustomSectionItem>) => {
    onChange({
      ...resume,
      customSections: (resume.customSections || []).map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  };

  const deleteCustomSection = (id: string) => {
    onChange({
      ...resume,
      customSections: (resume.customSections || []).filter((s) => s.id !== id),
    });
  };

  const addCustomEntry = (secId: string) => {
    const sec = (resume.customSections || []).find((s) => s.id === secId);
    if (!sec) return;
    const entry: CustomSectionEntry = {
      id: makeId('ce'),
      heading: '',
      subheading: '',
      date: '',
      details: '',
      bullets: [],
    };
    updateCustomSection(secId, { entries: [...(sec.entries || []), entry] });
  };

  const updateCustomEntry = (secId: string, entryId: string, patch: Partial<CustomSectionEntry>) => {
    const sec = (resume.customSections || []).find((s) => s.id === secId);
    if (!sec) return;
    updateCustomSection(secId, {
      entries: (sec.entries || []).map((e) => (e.id === entryId ? { ...e, ...patch } : e)),
    });
  };

  const deleteCustomEntry = (secId: string, entryId: string) => {
    const sec = (resume.customSections || []).find((s) => s.id === secId);
    if (!sec) return;
    updateCustomSection(secId, {
      entries: (sec.entries || []).filter((e) => e.id !== entryId),
    });
  };

  const addCustomBullet = (secId: string, entryId: string) => {
    const sec = (resume.customSections || []).find((s) => s.id === secId);
    const entry = sec?.entries?.find((e) => e.id === entryId);
    if (!entry) return;
    updateCustomEntry(secId, entryId, { bullets: [...(entry.bullets || []), ''] });
  };

  const updateCustomBullet = (secId: string, entryId: string, idx: number, val: string) => {
    const sec = (resume.customSections || []).find((s) => s.id === secId);
    const entry = sec?.entries?.find((e) => e.id === entryId);
    if (!entry) return;
    const next = [...(entry.bullets || [])];
    next[idx] = val;
    updateCustomEntry(secId, entryId, { bullets: next });
  };

  const deleteCustomBullet = (secId: string, entryId: string, idx: number) => {
    const sec = (resume.customSections || []).find((s) => s.id === secId);
    const entry = sec?.entries?.find((e) => e.id === entryId);
    if (!entry) return;
    updateCustomEntry(secId, entryId, {
      bullets: (entry.bullets || []).filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="space-y-5">
      <div className="pb-2 border-b border-[#26262C]">
        <h3 className="text-sm font-bold text-[#F4F4F5]">Additional & Custom Sections</h3>
        <p className="text-xs text-[#A1A1AA]">
          Fill out internships, awards, publications, volunteering, references, or create custom sections with your own explanations.
        </p>
      </div>

      {/* Custom Sections & Explanations */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#EF4444]" />
              Custom Sections & Explanations
            </h4>
            <p className="text-[11px] text-[#71717A]">
              Add anything else — Languages, Teaching, Speaking, Case Studies, Career Gap notes, or custom explanations.
            </p>
          </div>
          <button type="button" onClick={addCustomSection} className={addBtnCls}>
            <Plus className="w-3 h-3" /> Add Custom
          </button>
        </div>

        {(resume.customSections || []).length === 0 && (
          <p className="text-[11px] text-[#71717A] italic">
            No custom sections yet. Click &ldquo;Add Custom&rdquo; to create one with your own title, explanation, and bullet points.
          </p>
        )}

        {(resume.customSections || []).map((sec) => (
          <div key={sec.id} className={`${itemCls} space-y-3`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#F4F4F5]">{sec.title || 'Untitled Section'}</span>
              <button
                type="button"
                onClick={() => deleteCustomSection(sec.id)}
                className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
                title="Delete custom section"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] uppercase font-semibold text-[#A1A1AA] block mb-1">Section Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Spoken Languages, Open Source, Speaking"
                  value={sec.title}
                  onChange={(e) => updateCustomSection(sec.id, { title: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-semibold text-[#A1A1AA] block mb-1">Subtitle (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Additional context or focus"
                  value={sec.subtitle || ''}
                  onChange={(e) => updateCustomSection(sec.id, { subtitle: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-semibold text-[#A1A1AA] block mb-1">
                Section Explanation / Narrative (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Write a clear explanation, context, or overview paragraph that will appear directly on your resume..."
                value={sec.description || ''}
                onChange={(e) => updateCustomSection(sec.id, { description: e.target.value })}
                className={textareaCls}
              />
            </div>

            <div className="space-y-2.5 pt-1 border-t border-[#26262C]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#A1A1AA]">Entries in this Section</span>
                <button
                  type="button"
                  onClick={() => addCustomEntry(sec.id)}
                  className="text-[11px] font-semibold text-[#F87171] hover:text-[#EF4444] flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Entry
                </button>
              </div>

              {(sec.entries || []).map((entry) => (
                <div key={entry.id} className="p-2.5 bg-[#09090B] border border-[#26262C] rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#D4D4D8]">
                      {entry.heading || 'New Entry'}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteCustomEntry(sec.id, entry.id)}
                      className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="Heading / Item Name"
                      value={entry.heading}
                      onChange={(e) => updateCustomEntry(sec.id, entry.id, { heading: e.target.value })}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="Role / Subheading"
                      value={entry.subheading || ''}
                      onChange={(e) => updateCustomEntry(sec.id, entry.id, { subheading: e.target.value })}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      placeholder="Date / Year"
                      value={entry.date || ''}
                      onChange={(e) => updateCustomEntry(sec.id, entry.id, { date: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Details / explanation for this entry..."
                    value={entry.details}
                    onChange={(e) => updateCustomEntry(sec.id, entry.id, { details: e.target.value })}
                    className={textareaCls}
                  />
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-[#71717A]">Bullet Points (Optional)</span>
                      <button
                        type="button"
                        onClick={() => addCustomBullet(sec.id, entry.id)}
                        className="text-[10px] font-semibold text-[#F87171] hover:text-[#EF4444] cursor-pointer"
                      >
                        + Bullet
                      </button>
                    </div>
                    {(entry.bullets || []).map((b, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={b}
                          onChange={(e) => updateCustomBullet(sec.id, entry.id, bIdx, e.target.value)}
                          placeholder="Add concise bullet point..."
                          className={inputCls}
                        />
                        <button
                          type="button"
                          onClick={() => deleteCustomBullet(sec.id, entry.id, bIdx)}
                          className="text-[#71717A] hover:text-[#EF4444] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Internships Section */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-[#EF4444]" />
              Internships
            </h4>
            <p className="text-[11px] text-[#71717A]">Full details, responsibilities, and measurable outcomes.</p>
          </div>
          <button type="button" onClick={addInternship} className={addBtnCls}>
            <Plus className="w-3 h-3" /> Add Internship
          </button>
        </div>

        {(resume.internships || []).map((item) => (
          <div key={item.id} className={itemCls}>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-[#F4F4F5]">
                {item.position || 'Internship'}
                {item.organization ? ` @ ${item.organization}` : ''}
              </span>
              <button
                type="button"
                onClick={() => deleteInternship(item.id)}
                className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Role / Title *"
                value={item.position}
                onChange={(e) => updateInternship(item.id, 'position', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Company / Organization *"
                value={item.organization}
                onChange={(e) => updateInternship(item.id, 'organization', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Location (e.g. Remote / Austin, TX)"
                value={item.location || ''}
                onChange={(e) => updateInternship(item.id, 'location', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Duration (e.g. Jun 2024 – Aug 2024)"
                value={item.duration}
                onChange={(e) => updateInternship(item.id, 'duration', e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#A1A1AA]">Key Responsibilities & Bullets</span>
                <button
                  type="button"
                  onClick={() => addIntBullet(item.id)}
                  className="text-[11px] font-semibold text-[#F87171] hover:text-[#EF4444] cursor-pointer"
                >
                  + Add Bullet
                </button>
              </div>
              {(item.bullets || ['']).map((bullet, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-start gap-1.5">
                    <textarea
                      rows={2}
                      value={bullet}
                      onChange={(e) => updateIntBullet(item.id, idx, e.target.value)}
                      placeholder="Describe what you built, analyzed, or improved..."
                      className={textareaCls}
                    />
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => polishIntBullet(item, idx)}
                        title="Improve bullet with AI"
                        className="p-1.5 text-[#F87171] bg-[#DC2626]/10 hover:bg-[#DC2626]/20 border border-[#DC2626]/30 rounded-md cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteIntBullet(item.id, idx)}
                        title="Remove bullet"
                        className="p-1.5 text-[#71717A] hover:text-[#EF4444] rounded-md cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {aiBulletState?.intId === item.id && aiBulletState?.idx === idx && (
                    <div className="p-2.5 bg-[#09090B] border border-[#DC2626]/40 rounded-lg space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[#F87171]">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Suggested Improvements
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setAiBulletState(null);
                            setAiSuggestions(null);
                          }}
                          className="text-[#71717A] hover:text-[#F4F4F5] cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                      {loadingAi ? (
                        <div className="flex items-center gap-2 text-xs text-[#A1A1AA] py-1">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#EF4444]" /> Polishing bullet...
                        </div>
                      ) : (
                        aiSuggestions?.map((s, si) => (
                          <div key={si} className="p-2 bg-[#16161A] border border-[#26262C] rounded flex items-start justify-between gap-2">
                            <p className="text-[11px] text-[#E4E4E7]">{s.text}</p>
                            <button
                              type="button"
                              onClick={() => {
                                updateIntBullet(item.id, idx, s.text);
                                setAiBulletState(null);
                                setAiSuggestions(null);
                              }}
                              className="px-2 py-1 text-[10px] font-semibold bg-[#DC2626] hover:bg-[#EF4444] text-white rounded flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                              <Check className="w-3 h-3" /> Use
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <input
              type="text"
              placeholder="Outcome / Key Achievement (Optional)"
              value={item.achievements || ''}
              onChange={(e) => updateInternship(item.id, 'achievements', e.target.value)}
              className={inputCls}
            />
          </div>
        ))}
      </div>

      {/* Honors & Awards Section */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#EF4444]" />
              Honors & Awards
            </h4>
            <p className="text-[11px] text-[#71717A]">Hackathons, dean&apos;s list, scholarships, or professional accolades.</p>
          </div>
          <button type="button" onClick={addAward} className={addBtnCls}>
            <Plus className="w-3 h-3" /> Add Award
          </button>
        </div>

        {(resume.awards || []).map((a) => (
          <div key={a.id} className={itemCls}>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-[#F4F4F5]">{a.title || 'New Award'}</span>
              <button
                type="button"
                onClick={() => deleteAward(a.id)}
                className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="Award Title *"
                value={a.title}
                onChange={(e) => updateAward(a.id, 'title', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Issuer / Organization"
                value={a.issuer}
                onChange={(e) => updateAward(a.id, 'issuer', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Date / Year"
                value={a.date}
                onChange={(e) => updateAward(a.id, 'date', e.target.value)}
                className={inputCls}
              />
            </div>
            <textarea
              rows={2}
              placeholder="Explanation of why you earned this award and its scope..."
              value={a.description || ''}
              onChange={(e) => updateAward(a.id, 'description', e.target.value)}
              className={textareaCls}
            />
          </div>
        ))}
      </div>

      {/* Publications Section */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#EF4444]" />
              Publications & Research
            </h4>
            <p className="text-[11px] text-[#71717A]">Papers, conference talks, technical blogs, or whitepapers.</p>
          </div>
          <button type="button" onClick={addPublication} className={addBtnCls}>
            <Plus className="w-3 h-3" /> Add Publication
          </button>
        </div>

        {(resume.publications || []).map((p) => (
          <div key={p.id} className={itemCls}>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-[#F4F4F5]">{p.title || 'Publication'}</span>
              <button
                type="button"
                onClick={() => deletePublication(p.id)}
                className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Paper or Article Title *"
                value={p.title}
                onChange={(e) => updatePublication(p.id, 'title', e.target.value)}
                className={`sm:col-span-2 ${inputCls}`}
              />
              <input
                type="text"
                placeholder="Journal / Publisher / Conference"
                value={p.publisher}
                onChange={(e) => updatePublication(p.id, 'publisher', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Date / Year"
                value={p.date}
                onChange={(e) => updatePublication(p.id, 'date', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="URL / DOI Link (Optional)"
                value={p.url || ''}
                onChange={(e) => updatePublication(p.id, 'url', e.target.value)}
                className={`sm:col-span-2 ${inputCls}`}
              />
            </div>
            <textarea
              rows={2}
              placeholder="Brief abstract or explanation of key findings..."
              value={p.description || ''}
              onChange={(e) => updatePublication(p.id, 'description', e.target.value)}
              className={textareaCls}
            />
          </div>
        ))}
      </div>

      {/* Volunteer Section */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-[#EF4444]" />
              Volunteer & Community Leadership
            </h4>
            <p className="text-[11px] text-[#71717A]">Mentoring, community initiatives, or non-profit leadership.</p>
          </div>
          <button type="button" onClick={addVolunteer} className={addBtnCls}>
            <Plus className="w-3 h-3" /> Add Volunteer
          </button>
        </div>

        {(resume.volunteer || []).map((v) => (
          <div key={v.id} className={itemCls}>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-[#F4F4F5]">{v.role || 'Volunteer Role'}</span>
              <button
                type="button"
                onClick={() => deleteVolunteer(v.id)}
                className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="Role / Title *"
                value={v.role}
                onChange={(e) => updateVolunteer(v.id, 'role', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Organization *"
                value={v.organization}
                onChange={(e) => updateVolunteer(v.id, 'organization', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Duration (e.g. 2022 – Present)"
                value={v.duration}
                onChange={(e) => updateVolunteer(v.id, 'duration', e.target.value)}
                className={inputCls}
              />
            </div>
            <textarea
              rows={2}
              placeholder="Explain your impact, community reach, or responsibilities..."
              value={v.description}
              onChange={(e) => updateVolunteer(v.id, 'description', e.target.value)}
              className={textareaCls}
            />
          </div>
        ))}
      </div>

      {/* References Section */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#EF4444]" />
              Professional References
            </h4>
            <p className="text-[11px] text-[#71717A]">Managers, mentors, or professors who can vouch for your work.</p>
          </div>
          <button type="button" onClick={addReference} className={addBtnCls}>
            <Plus className="w-3 h-3" /> Add Reference
          </button>
        </div>

        {(resume.references || []).map((r) => (
          <div key={r.id} className={itemCls}>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-[#F4F4F5]">{r.name || 'New Reference'}</span>
              <button
                type="button"
                onClick={() => deleteReference(r.id)}
                className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Full Name *"
                value={r.name}
                onChange={(e) => updateReference(r.id, 'name', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Role / Title *"
                value={r.role}
                onChange={(e) => updateReference(r.id, 'role', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Company / Institution"
                value={r.company}
                onChange={(e) => updateReference(r.id, 'company', e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Email or Phone"
                value={r.contact}
                onChange={(e) => updateReference(r.id, 'contact', e.target.value)}
                className={inputCls}
              />
              <select
                value={r.type}
                onChange={(e) => updateReference(r.id, 'type', e.target.value)}
                className={inputCls}
              >
                <option value="Professional">Professional</option>
                <option value="Academic">Academic</option>
                <option value="Personal">Personal</option>
              </select>
              <input
                type="text"
                placeholder="Relationship note (e.g. Direct Manager, 2022–2025)"
                value={r.relationship || ''}
                onChange={(e) => updateReference(r.id, 'relationship', e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
