import React, { useState } from 'react';
import { TEMPLATES } from '../data/templates';
import { TemplateId, TemplateInfo, Resume } from '../types/resume';
import { ResumeRenderer } from '../templates/ResumeRenderer';
import { Search, Eye, ArrowRight, X } from 'lucide-react';

interface Props {
  currentResume: Resume;
  onSelectTemplate: (templateId: TemplateId) => void;
  onNavigate: (page: string) => void;
}

export const TemplatesPage: React.FC<Props> = ({ currentResume, onSelectTemplate, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<TemplateInfo | null>(null);

  const categories = ['All', 'ATS', 'Modern', 'Executive', 'Technical', 'Entry Level', 'Creative'];

  const filteredTemplates = TEMPLATES.filter((tmpl) => {
    const matchesCategory = selectedCategory === 'All' || tmpl.category === selectedCategory;
    const matchesSearch =
      tmpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tmpl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tmpl.bestFor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleApplyTemplate = (id: TemplateId) => {
    onSelectTemplate(id);
    onNavigate('editor');
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] pb-20">
      {/* Header */}
      <div className="bg-[#111114] border-b border-[#26262C] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#EF4444] mb-1">
              Template Gallery
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {TEMPLATES.length} Distinct Resume Templates
            </h1>
            <p className="text-sm text-[#A1A1AA] mt-2">
              Every layout prints crisp on white paper, supports 13 fonts, and renders all extra and custom sections.
            </p>
          </div>

          <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates or roles..."
                className="w-full pl-9 pr-3 py-2 text-xs border border-[#26262C] rounded-xl bg-[#09090B] text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#16161A] text-[#A1A1AA] hover:text-white border border-[#26262C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredTemplates.map((tmpl) => {
            const isCurrentlyActive = currentResume.design.templateId === tmpl.id;

            return (
              <div
                key={tmpl.id}
                className={`bg-[#111114] rounded-2xl border transition-colors flex flex-col justify-between overflow-hidden group ${
                  isCurrentlyActive
                    ? 'border-[#DC2626]'
                    : 'border-[#26262C] hover:border-[#3F3F46]'
                }`}
              >
                <div>
                  {/* Crisp miniature white sheet preview */}
                  <div className="h-52 bg-[#16161A] border-b border-[#26262C] p-4 relative flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-white rounded-md p-3 flex flex-col justify-between">
                      {tmpl.id === 'obsidian' || tmpl.id === 'executive' ? (
                        <div className="space-y-2">
                          <div
                            className="h-9 rounded-sm px-2.5 flex flex-col justify-center"
                            style={{ backgroundColor: tmpl.id === 'obsidian' ? '#09090B' : tmpl.accentColor }}
                          >
                            <div className="h-2 w-2/3 rounded bg-white/90" />
                            <div className="h-1 w-1/3 rounded mt-1" style={{ backgroundColor: tmpl.accentColor }} />
                          </div>
                          <div className="space-y-1.5">
                            <div className="h-1.5 w-1/3 rounded bg-zinc-400" />
                            <div className="h-1 w-full rounded bg-zinc-200" />
                            <div className="h-1 w-11/12 rounded bg-zinc-200" />
                            <div className="h-1 w-4/5 rounded bg-zinc-200" />
                          </div>
                        </div>
                      ) : tmpl.id === 'timeline' ? (
                        <div className="space-y-2.5">
                          <div className="border-b-2 pb-1.5" style={{ borderColor: tmpl.accentColor }}>
                            <div className="h-2 w-1/2 rounded bg-zinc-900" />
                          </div>
                          {[1, 2].map((i) => (
                            <div key={i} className="grid grid-cols-4 gap-2">
                              <div className="h-1.5 w-full rounded bg-zinc-300 mt-0.5" />
                              <div className="col-span-3 space-y-1 border-l-2 border-zinc-200 pl-2">
                                <div className="h-1.5 w-2/3 rounded bg-zinc-700" />
                                <div className="h-1 w-full rounded bg-zinc-200" />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : tmpl.layout === 'two-column' ? (
                        <div className="grid grid-cols-3 gap-2 h-full">
                          <div className="bg-zinc-100 rounded-sm p-2 space-y-1.5">
                            <div className="h-1.5 w-3/4 rounded" style={{ backgroundColor: tmpl.accentColor }} />
                            <div className="h-1 w-full rounded bg-zinc-300" />
                            <div className="h-1 w-5/6 rounded bg-zinc-300" />
                            <div className="h-1 w-2/3 rounded bg-zinc-300" />
                          </div>
                          <div className="col-span-2 space-y-1.5 pt-1">
                            <div className="h-2 w-2/3 rounded bg-zinc-900" />
                            <div className="h-1 w-1/3 rounded" style={{ backgroundColor: tmpl.accentColor }} />
                            <div className="h-1 w-full rounded bg-zinc-200 mt-2" />
                            <div className="h-1 w-full rounded bg-zinc-200" />
                            <div className="h-1 w-4/5 rounded bg-zinc-200" />
                          </div>
                        </div>
                      ) : tmpl.id === 'editorial' ? (
                        <div className="space-y-2 text-center">
                          <div className="border-t-2 border-b border-zinc-900 py-2 flex flex-col items-center">
                            <div className="h-2 w-1/2 rounded bg-zinc-900" />
                            <div className="h-1 w-1/3 rounded mt-1" style={{ backgroundColor: tmpl.accentColor }} />
                          </div>
                          <div className="space-y-1.5 text-left">
                            <div className="h-1 w-full rounded bg-zinc-200" />
                            <div className="h-1 w-11/12 rounded bg-zinc-200" />
                            <div className="h-1 w-4/5 rounded bg-zinc-200" />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="border-b-2 pb-1.5" style={{ borderColor: tmpl.accentColor }}>
                            <div className="h-2.5 w-1/2 rounded bg-zinc-900" />
                            <div className="h-1 w-1/3 rounded mt-1" style={{ backgroundColor: tmpl.accentColor }} />
                          </div>
                          <div className="space-y-1.5">
                            <div className="h-1.5 w-1/3 rounded bg-zinc-400" />
                            <div className="h-1 w-full rounded bg-zinc-200" />
                            <div className="h-1 w-11/12 rounded bg-zinc-200" />
                            <div className="h-1 w-3/4 rounded bg-zinc-200" />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[9px] font-mono uppercase text-zinc-500">
                        <span>{tmpl.layout}</span>
                        <span>{isCurrentlyActive ? 'ACTIVE' : 'ATS READY'}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(tmpl)}
                      className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-[#EF4444]" />
                      Live Preview
                    </button>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-white truncate">{tmpl.name}</h3>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/20"
                        style={{ backgroundColor: tmpl.accentColor }}
                      />
                    </div>
                    <p className="text-xs text-[#F87171] font-medium">{tmpl.tagline}</p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed line-clamp-3">{tmpl.description}</p>
                    <div className="pt-2 border-t border-[#26262C]">
                      <span className="text-[10px] uppercase font-bold text-[#71717A] block">Best For</span>
                      <p className="text-xs text-[#D4D4D8] mt-0.5">{tmpl.bestFor}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    type="button"
                    onClick={() => handleApplyTemplate(tmpl.id)}
                    className="w-full py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>{isCurrentlyActive ? 'Continue Editing' : 'Use Template'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-[#111114] rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border border-[#26262C]">
            <div className="p-4 border-b border-[#26262C] flex items-center justify-between bg-[#09090B]">
              <div>
                <h3 className="text-sm font-bold text-white">Preview: {previewTemplate.name}</h3>
                <p className="text-xs text-[#71717A]">Rendered with your active resume data</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleApplyTemplate(previewTemplate.id);
                    setPreviewTemplate(null);
                  }}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg cursor-pointer"
                >
                  Apply Template
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  className="p-1.5 text-[#71717A] hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-6 bg-[#0E0E12] flex justify-center">
              <ResumeRenderer
                resume={{
                  ...currentResume,
                  design: {
                    ...currentResume.design,
                    templateId: previewTemplate.id,
                  },
                }}
                scale={0.78}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
