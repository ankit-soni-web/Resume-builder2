import React, { useState } from 'react';
import { SkillItem } from '../../types/resume';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { suggestSkills } from '../../services/aiService';

interface Props {
  items: SkillItem[];
  onChange: (items: SkillItem[]) => void;
  targetRole?: string;
}

const inputCls =
  'px-3 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]';

export const SkillsEditor: React.FC<Props> = ({ items, onChange, targetRole }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'technical' | 'soft' | 'tools' | 'languages'>('all');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<'technical' | 'soft' | 'tools' | 'languages'>('technical');
  const [newSkillLevel, setNewSkillLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'>('Advanced');

  const [loadingAi, setLoadingAi] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{
    technical: string[];
    soft: string[];
    tools: string[];
  } | null>(null);

  const addSkill = (name?: string, category?: 'technical' | 'soft' | 'tools' | 'languages') => {
    const skillNameToAdd = name || newSkillName;
    if (!skillNameToAdd || !skillNameToAdd.trim()) return;

    if (items.some((s) => s.name.toLowerCase() === skillNameToAdd.trim().toLowerCase())) {
      setNewSkillName('');
      return;
    }

    const newSkill: SkillItem = {
      id: 'sk-' + Math.random().toString(36).substring(2, 9),
      name: skillNameToAdd.trim(),
      category: category || newSkillCategory,
      level: newSkillLevel,
    };

    onChange([...items, newSkill]);
    setNewSkillName('');
  };

  const removeSkill = (id: string) => {
    onChange(items.filter((s) => s.id !== id));
  };

  const updateLevel = (id: string, level: SkillItem['level']) => {
    onChange(items.map((s) => (s.id === id ? { ...s, level } : s)));
  };

  const handleSuggestSkills = async () => {
    setLoadingAi(true);
    setAiSuggestions(null);
    try {
      const res = await suggestSkills({
        targetRole: targetRole || 'Software Professional',
        existingSkills: items.map((s) => s.name).join(', '),
      });
      if (res) {
        setAiSuggestions({
          technical: res.technical || [],
          soft: res.soft || [],
          tools: res.tools || [],
        });
      }
    } finally {
      setLoadingAi(false);
    }
  };

  const filteredSkills = activeCategory === 'all' ? items : items.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
        <div>
          <h3 className="text-sm font-bold text-[#F4F4F5]">Skills &amp; Competencies</h3>
          <p className="text-xs text-[#A1A1AA]">Group key competencies by category for ATS keyword matching.</p>
        </div>
        <button
          type="button"
          onClick={handleSuggestSkills}
          disabled={loadingAi}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F87171] bg-[#DC2626]/10 hover:bg-[#DC2626]/20 rounded-lg border border-[#DC2626]/30 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          {loadingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          Suggest Skills
        </button>
      </div>

      {aiSuggestions && (
        <div className="p-3.5 bg-[#111114] border border-[#DC2626]/40 rounded-xl space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#F87171]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Suggested for {targetRole || 'Your Role'}
            </span>
            <button
              type="button"
              onClick={() => setAiSuggestions(null)}
              className="text-[#71717A] hover:text-[#F4F4F5] text-[11px] cursor-pointer"
            >
              Dismiss
            </button>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { label: 'Technical Skills', list: aiSuggestions.technical, cat: 'technical' as const },
              { label: 'Tools & Platforms', list: aiSuggestions.tools, cat: 'tools' as const },
              { label: 'Leadership & Soft Skills', list: aiSuggestions.soft, cat: 'soft' as const },
            ].map(
              (group) =>
                group.list.length > 0 && (
                  <div key={group.cat}>
                    <span className="text-[10px] uppercase font-bold text-[#71717A] block mb-1">{group.label}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.list.map((sk, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => addSkill(sk, group.cat)}
                          className="px-2 py-0.5 bg-[#16161A] hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626] border border-[#26262C] rounded text-[#E4E4E7] text-[11px] font-medium transition-colors cursor-pointer"
                        >
                          + {sk}
                        </button>
                      ))}
                    </div>
                  </div>
                )
            )}
          </div>
        </div>
      )}

      <div className="p-3.5 bg-[#111114] border border-[#26262C] rounded-xl space-y-2.5">
        <span className="text-xs font-semibold text-[#F4F4F5] block">Add New Competency</span>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
              }
            }}
            placeholder="e.g. React, Docker, Python, Agile..."
            className={`flex-1 ${inputCls}`}
          />

          <select
            value={newSkillCategory}
            onChange={(e) => setNewSkillCategory(e.target.value as any)}
            className={inputCls}
          >
            <option value="technical">Technical</option>
            <option value="tools">Tools &amp; Cloud</option>
            <option value="soft">Soft Skills</option>
            <option value="languages">Languages</option>
          </select>

          <select
            value={newSkillLevel}
            onChange={(e) => setNewSkillLevel(e.target.value as any)}
            className={inputCls}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
          </select>

          <button
            type="button"
            onClick={() => addSkill()}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            + Add
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 border-b border-[#26262C] pb-2">
        {(['all', 'technical', 'tools', 'soft', 'languages'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer capitalize tabular-nums ${
              activeCategory === cat
                ? 'bg-[#DC2626] text-white'
                : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#16161A]'
            }`}
          >
            {cat} ({cat === 'all' ? items.length : items.filter((s) => s.category === cat).length})
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {filteredSkills.map((s) => (
          <div
            key={s.id}
            className="flex items-center gap-1.5 bg-[#16161A] border border-[#26262C] pl-2.5 pr-1.5 py-1 rounded-lg text-xs"
          >
            <span className="font-medium text-[#F4F4F5]">{s.name}</span>
            <select
              value={s.level || 'Advanced'}
              onChange={(e) => updateLevel(s.id, e.target.value as any)}
              className="text-[10px] text-[#A1A1AA] bg-[#09090B] border border-[#26262C] rounded px-1 py-0.5 focus:outline-none"
            >
              <option value="Beginner">Beg</option>
              <option value="Intermediate">Int</option>
              <option value="Advanced">Adv</option>
              <option value="Expert">Exp</option>
            </select>
            <button
              type="button"
              onClick={() => removeSkill(s.id)}
              className="p-0.5 text-[#71717A] hover:text-[#EF4444] rounded cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
