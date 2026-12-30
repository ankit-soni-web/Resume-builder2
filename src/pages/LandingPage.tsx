import React, { useState } from 'react';
import { TEMPLATES } from '../data/templates';
import { SAMPLE_RESUMES } from '../data/sampleResumes';
import {
  FileText,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Layers,
  ChevronRight,
  Award,
  Cpu,
  Briefcase,
  GraduationCap,
  MessageSquareText,
  Type,
  ShieldCheck,
} from 'lucide-react';

interface Props {
  onNavigate: (page: string) => void;
  onSelectTemplate: (templateId: string) => void;
  onOpenSampleResume: (resumeId: string) => void;
}

export const LandingPage: React.FC<Props> = ({
  onNavigate,
  onSelectTemplate,
  onOpenSampleResume,
}) => {
  const [selectedAudience, setSelectedAudience] = useState<
    'professionals' | 'students' | 'engineers' | 'executives'
  >('professionals');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Are all 12 resume templates ATS-friendly?',
      a: 'Yes. Every layout uses linear reading order, clear semantic section headings, standard selectable web fonts, and clean vector print rules compatible with Workday, Greenhouse, Lever, and Taleo.',
    },
    {
      q: 'Can I add custom sections and full explanations?',
      a: 'Yes. In addition to Experience, Education, Skills, Projects, and Certifications, the More & Custom tab lets you fill out Internships, Awards, Publications, Volunteer Work, References, and unlimited custom sections with explanations and bullets.',
    },
    {
      q: 'How does the live Resume Coach agent help while I build?',
      a: 'The coach panel sits alongside your editor, flags weak verbs, missing metrics, or thin summaries in real time, and lets you ask questions for tailored feedback powered by Gemini 3.8 Flash.',
    },
    {
      q: 'Will my exported PDF keep crisp white paper formatting?',
      a: 'Yes. Even though the studio uses a bold black-and-crimson dark workspace, every resume preview and exported PDF prints on crisp white paper with exact margins and selectable text.',
    },
    {
      q: 'Can I switch templates or fonts without losing my content?',
      a: 'Anytime. Your content, 12 layout templates, and 13 curated fonts are fully decoupled—switch styles with one click and keep every word intact.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-[#26262C]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-35"
          style={{
            background:
              'radial-gradient(60% 60% at 50% 0%, rgba(220, 38, 38, 0.35) 0%, rgba(9, 9, 11, 0) 75%)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EF4444]">
              12 Templates · 13 Fonts · Live AI Coach
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              Build a Resume That <span className="text-[#EF4444]">Commands Attention.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl mx-auto">
              Craft sharp, ATS-ready resumes with complete section editors, custom explanations, versatile fonts, and a live Resume Coach agent right inside your workspace.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('editor')}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Open Resume Studio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('templates')}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-bold text-[#F4F4F5] bg-[#16161A] hover:bg-[#222228] border border-[#26262C] rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Layers className="w-4 h-4 text-[#EF4444]" />
                <span>Explore 12 Templates</span>
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#A1A1AA]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EF4444]" />
                Print-Ready White PDF Export
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EF4444]" />
                Custom Sections &amp; Explanations
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EF4444]" />
                Live Autosave, No Sign-Up Required
              </span>
            </div>
          </div>

          {/* Sample Presets Deck */}
          <div className="mt-14 lg:mt-16 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SAMPLE_RESUMES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => onOpenSampleResume(sample.id)}
                  className="text-left p-5 bg-[#111114] hover:bg-[#16161A] rounded-2xl border border-[#26262C] hover:border-[#DC2626]/60 transition-colors cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-3">
                      <span className="font-mono uppercase tracking-wider text-[#F87171]">
                        {sample.design.templateId}
                      </span>
                      <span className="text-[#71717A]">Sample</span>
                    </div>
                    <h4 className="font-display text-base font-bold text-white group-hover:text-[#EF4444] transition-colors">
                      {sample.personalInfo.fullName}
                    </h4>
                    <p className="text-xs text-[#A1A1AA] font-medium mt-0.5">
                      {sample.personalInfo.jobTitle}
                    </p>
                    <p className="text-xs text-[#71717A] line-clamp-3 mt-3 leading-relaxed">
                      {sample.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#26262C] flex items-center justify-between text-xs font-semibold text-[#F87171]">
                    <span>Load &amp; Edit</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Upgrades / Features */}
      <section className="py-16 sm:py-20 bg-[#111114] border-b border-[#26262C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#EF4444]">
              Built for Serious Applications
            </p>
            <h2 className="font-display text-3xl font-extrabold text-white tracking-tight mt-1 text-balance">
              Everything you need to write, refine, and ship
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Layers,
                title: 'Full & Custom Sections',
                desc: 'Fill out internships, awards, publications, volunteer work, references, plus custom sections with your own explanations.',
              },
              {
                icon: Type,
                title: '13 Curated Typefaces',
                desc: 'Switch between Display, Sans, Serif, and Mono fonts including Outfit, Cormorant Garamond, Lora, and JetBrains Mono.',
              },
              {
                icon: MessageSquareText,
                title: 'Live Resume Coach',
                desc: 'A docked agent watches your draft in real time, flags weak phrases, and gives direct advice via Gemini 3.8 Flash.',
              },
              {
                icon: ShieldCheck,
                title: 'ATS Score & Tailoring',
                desc: 'Check structural parsing readiness, action verb density, and paste job descriptions to uncover missing keywords.',
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="p-6 bg-[#09090B] rounded-2xl border border-[#26262C] space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#DC2626]/15 text-[#EF4444] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">{f.title}</h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Template Showcase */}
      <section className="py-16 sm:py-24 bg-[#09090B] border-b border-[#26262C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#EF4444]">
                Layout Catalog
              </p>
              <h2 className="font-display text-3xl font-extrabold text-white tracking-tight mt-1">
                12 Distinct Resume Templates
              </h2>
              <p className="text-xs text-[#A1A1AA] mt-1">
                Every layout renders crisp on white paper for PDF export and supports all extra and custom sections.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('templates')}
              className="px-4 py-2 text-xs font-bold text-[#F87171] hover:text-white bg-[#DC2626]/10 hover:bg-[#DC2626] rounded-xl border border-[#DC2626]/30 self-start md:self-auto cursor-pointer transition-colors"
            >
              Open Full Gallery →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEMPLATES.slice(0, 8).map((tmpl) => (
              <div
                key={tmpl.id}
                className="bg-[#111114] rounded-2xl border border-[#26262C] hover:border-[#DC2626]/60 transition-colors p-4 flex flex-col justify-between group"
              >
                <div>
                  {/* Crisp miniature white sheet thumbnail */}
                  <div className="h-40 bg-white rounded-xl p-3 mb-3.5 flex flex-col justify-between overflow-hidden">
                    {tmpl.id === 'obsidian' || tmpl.id === 'executive' ? (
                      <div className="space-y-2">
                        <div
                          className="h-8 rounded-sm px-2 flex flex-col justify-center"
                          style={{ backgroundColor: tmpl.id === 'obsidian' ? '#09090B' : tmpl.accentColor }}
                        >
                          <div className="h-1.5 w-2/3 rounded bg-white/90" />
                          <div className="h-1 w-1/3 rounded mt-1" style={{ backgroundColor: tmpl.accentColor }} />
                        </div>
                        <div className="space-y-1.5 px-0.5">
                          <div className="h-1.5 w-1/3 rounded bg-zinc-300" />
                          <div className="h-1 w-full rounded bg-zinc-200" />
                          <div className="h-1 w-5/6 rounded bg-zinc-200" />
                          <div className="h-1 w-4/5 rounded bg-zinc-200" />
                        </div>
                      </div>
                    ) : tmpl.layout === 'two-column' ? (
                      <div className="grid grid-cols-3 gap-2 h-full pt-1">
                        <div className="bg-zinc-100 rounded-sm p-1.5 space-y-1.5">
                          <div className="h-1.5 w-3/4 rounded" style={{ backgroundColor: tmpl.accentColor }} />
                          <div className="h-1 w-full rounded bg-zinc-300" />
                          <div className="h-1 w-5/6 rounded bg-zinc-300" />
                          <div className="h-1 w-2/3 rounded bg-zinc-300" />
                        </div>
                        <div className="col-span-2 space-y-1.5 pt-1">
                          <div className="h-2 w-1/2 rounded bg-zinc-800" />
                          <div className="h-1 w-1/3 rounded" style={{ backgroundColor: tmpl.accentColor }} />
                          <div className="h-1 w-full rounded bg-zinc-200 mt-2" />
                          <div className="h-1 w-full rounded bg-zinc-200" />
                          <div className="h-1 w-4/5 rounded bg-zinc-200" />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2 pt-1">
                        <div className="border-b-2 pb-1.5" style={{ borderColor: tmpl.accentColor }}>
                          <div className="h-2 w-1/2 rounded bg-zinc-900" />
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
                      <span>{tmpl.category}</span>
                      <span>ATS</span>
                    </div>
                  </div>

                  <h3 className="font-display text-sm font-bold text-white group-hover:text-[#EF4444] transition-colors">
                    {tmpl.name}
                  </h3>
                  <p className="text-[11px] text-[#A1A1AA] line-clamp-2 mt-1">
                    {tmpl.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#26262C]">
                  <button
                    type="button"
                    onClick={() => onSelectTemplate(tmpl.id)}
                    className="w-full py-2 text-xs font-bold text-[#F4F4F5] bg-[#16161A] hover:bg-[#DC2626] border border-[#26262C] hover:border-[#DC2626] rounded-lg transition-colors cursor-pointer"
                  >
                    Use Template
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Switcher */}
      <section className="py-16 sm:py-20 bg-[#111114] border-b border-[#26262C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#EF4444]">
              Tailored Workflows
            </p>
            <h2 className="font-display text-3xl font-extrabold text-white tracking-tight mt-1">
              Engineered for Every Career Stage
            </h2>
          </div>

          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 bg-[#09090B] border border-[#26262C] rounded-xl flex-wrap justify-center gap-1">
              {(['professionals', 'students', 'engineers', 'executives'] as const).map((aud) => (
                <button
                  key={aud}
                  type="button"
                  onClick={() => setSelectedAudience(aud)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg capitalize transition-colors cursor-pointer ${
                    selectedAudience === aud
                      ? 'bg-[#DC2626] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {aud}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-3xl mx-auto p-6 bg-[#09090B] border border-[#26262C] rounded-2xl space-y-3">
            {selectedAudience === 'professionals' && (
              <>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#EF4444]" />
                  <h3 className="font-display text-lg font-bold text-white">Mid &amp; Senior Professionals</h3>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Emphasize career growth, leadership scope, and quantifiable results using Classic, Modern Minimal, or Timeline Progression.
                </p>
              </>
            )}
            {selectedAudience === 'students' && (
              <>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#EF4444]" />
                  <h3 className="font-display text-lg font-bold text-white">Students &amp; Freshers</h3>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Lead with education, coursework, internships, hackathons, awards, and custom explanations of campus projects.
                </p>
              </>
            )}
            {selectedAudience === 'engineers' && (
              <>
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#EF4444]" />
                  <h3 className="font-display text-lg font-bold text-white">Software &amp; Data Engineers</h3>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Pair categorized skill matrices, GitHub repos, ML research publications, and mono typography like JetBrains Mono or IBM Plex Mono.
                </p>
              </>
            )}
            {selectedAudience === 'executives' && (
              <>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#EF4444]" />
                  <h3 className="font-display text-lg font-bold text-white">Directors &amp; Executives</h3>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Lead with Obsidian Crimson, Corporate Executive, or Editorial Broadsheet to frame board roles, P&amp;L impact, and publications.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-[#09090B] border-b border-[#26262C]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#EF4444]">FAQ</p>
            <h2 className="font-display text-3xl font-extrabold text-white tracking-tight mt-1">
              Common Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#111114] rounded-xl border border-[#26262C] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left font-semibold text-xs sm:text-sm text-[#F4F4F5] flex justify-between items-center gap-3 cursor-pointer hover:bg-[#16161A]"
                  >
                    <span>{faq.q}</span>
                    <ChevronRight
                      className={`w-4 h-4 text-[#EF4444] shrink-0 transition-transform ${
                        isOpen ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 text-xs text-[#A1A1AA] leading-relaxed border-t border-[#26262C]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#111114] border-b border-[#26262C]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Ready to stand out on the very next application?
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-xl mx-auto">
            Open the studio, pick a template and font, and let the live Resume Coach help you sharpen every section.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('editor')}
            className="px-8 py-3.5 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-xl transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Start Building Now</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#09090B] text-[#71717A] text-xs py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#EF4444]" />
            <span className="font-display font-bold text-[#F4F4F5]">ResumeCraft</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[#A1A1AA]">
            <button type="button" onClick={() => onNavigate('templates')} className="hover:text-white cursor-pointer">
              Templates
            </button>
            <button type="button" onClick={() => onNavigate('dashboard')} className="hover:text-white cursor-pointer">
              Dashboard
            </button>
            <button type="button" onClick={() => onNavigate('editor')} className="hover:text-white cursor-pointer">
              Editor
            </button>
            <button type="button" onClick={() => onNavigate('login')} className="hover:text-white cursor-pointer">
              Account
            </button>
          </div>

          <p>© 2026 ResumeCraft. Built for high-impact careers.</p>
        </div>
      </footer>
    </div>
  );
};
