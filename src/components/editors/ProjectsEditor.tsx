import React from 'react';
import { ProjectItem } from '../../types/resume';
import { Plus, Trash2, ChevronUp, ChevronDown, FolderGit2 } from 'lucide-react';

interface Props {
  items: ProjectItem[];
  onChange: (items: ProjectItem[]) => void;
}

const inputCls =
  'w-full px-2.5 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/30 transition-colors';

export const ProjectsEditor: React.FC<Props> = ({ items, onChange }) => {
  const addProject = () => {
    const newItem: ProjectItem = {
      id: 'proj-' + Math.random().toString(36).substring(2, 9),
      title: '',
      description: '',
      technologies: [],
      projectUrl: '',
      githubUrl: '',
      role: '',
      outcome: '',
    };
    onChange([...items, newItem]);
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: any) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const deleteProject = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const moveProject = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    onChange(newItems);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
        <div>
          <h3 className="text-sm font-bold text-[#F4F4F5]">Notable Projects</h3>
          <p className="text-xs text-[#A1A1AA]">Showcase technical architecture, open-source work, and outcomes.</p>
        </div>
        <button
          type="button"
          onClick={addProject}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      {items.length === 0 && (
        <div className="p-8 text-center border border-dashed border-[#26262C] rounded-xl bg-[#111114]">
          <FolderGit2 className="w-8 h-8 text-[#71717A] mx-auto mb-2" />
          <p className="text-xs font-semibold text-[#F4F4F5]">No projects added yet</p>
          <p className="text-[11px] text-[#71717A] mt-0.5 mb-3">Add side projects, capstones, or open-source software.</p>
          <button
            type="button"
            onClick={addProject}
            className="px-3 py-1.5 text-xs font-semibold text-[#F87171] bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-lg hover:bg-[#DC2626]/20 cursor-pointer"
          >
            + Add First Project
          </button>
        </div>
      )}

      <div className="space-y-4">
        {items.map((proj, index) => (
          <div key={proj.id} className="p-4 bg-[#111114] border border-[#26262C] rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#26262C] pb-2">
              <span className="text-xs font-bold text-[#F4F4F5] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#DC2626]/15 text-[#F87171] flex items-center justify-center text-[11px] tabular-nums">
                  {index + 1}
                </span>
                {proj.title || 'New Project'}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveProject(index, 'up')}
                  className="p-1 text-[#71717A] hover:text-[#F4F4F5] disabled:opacity-25 cursor-pointer"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={index === items.length - 1}
                  onClick={() => moveProject(index, 'down')}
                  className="p-1 text-[#71717A] hover:text-[#F4F4F5] disabled:opacity-25 cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteProject(proj.id)}
                  className="p-1 text-[#71717A] hover:text-[#EF4444] cursor-pointer ml-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Project Title *</label>
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                  placeholder="e.g. HyperQueue — Distributed Task Broker"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Your Role (Optional)</label>
                <input
                  type="text"
                  value={proj.role || ''}
                  onChange={(e) => updateProject(proj.id, 'role', e.target.value)}
                  placeholder="e.g. Lead Engineer / Solo Creator"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Live Demo / App URL</label>
                <input
                  type="text"
                  value={proj.projectUrl || ''}
                  onChange={(e) => updateProject(proj.id, 'projectUrl', e.target.value)}
                  placeholder="https://myproject.app"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">GitHub / Source Repo</label>
                <input
                  type="text"
                  value={proj.githubUrl || ''}
                  onChange={(e) => updateProject(proj.id, 'githubUrl', e.target.value)}
                  placeholder="github.com/user/project"
                  className={inputCls}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">
                  Technologies Used (Comma-separated)
                </label>
                <input
                  type="text"
                  value={proj.technologies ? proj.technologies.join(', ') : ''}
                  onChange={(e) => {
                    const arr = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                    updateProject(proj.id, 'technologies', arr);
                  }}
                  placeholder="e.g. React, TypeScript, Node.js, PostgreSQL, Docker"
                  className={inputCls}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Description / Explanation</label>
                <textarea
                  rows={2}
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                  placeholder="Describe the problem, architectural choices, and what it achieves..."
                  className={inputCls}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">
                  Measurable Impact / Outcome
                </label>
                <input
                  type="text"
                  value={proj.outcome || ''}
                  onChange={(e) => updateProject(proj.id, 'outcome', e.target.value)}
                  placeholder="e.g. 850+ GitHub stars, processed 50,000 tasks/second in benchmarks"
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
