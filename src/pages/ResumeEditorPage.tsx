import React, { useState } from 'react';
import { Resume, SkillItem } from '../types/resume';
import { saveResume, resetResumeDesign } from '../services/resumeStorage';
import { analyzeResumeForATS } from '../services/atsChecker';
import { ResumeRenderer } from '../templates/ResumeRenderer';
import { PersonalInfoEditor } from '../components/editors/PersonalInfoEditor';
import { SummaryEditor } from '../components/editors/SummaryEditor';
import { ExperienceEditor } from '../components/editors/ExperienceEditor';
import { EducationEditor } from '../components/editors/EducationEditor';
import { SkillsEditor } from '../components/editors/SkillsEditor';
import { ProjectsEditor } from '../components/editors/ProjectsEditor';
import { CertificationsEditor } from '../components/editors/CertificationsEditor';
import { AdditionalSectionsEditor } from '../components/editors/AdditionalSectionsEditor';
import { SectionManager } from '../components/SectionManager';
import { DesignPanel } from '../components/DesignPanel';
import { ResumeCoachAgent } from '../components/ResumeCoachAgent';
import { ATSCheckerModal } from '../components/ATSCheckerModal';
import { AIAssistantModal } from '../components/AIAssistantModal';
import { PrintPreviewModal } from '../components/PrintPreviewModal';
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Layers,
  Palette,
  ShieldCheck,
  Sparkles,
  Printer,
  Download,
  ZoomIn,
  ZoomOut,
  CheckCircle,
  Clock,
  Eye,
  SlidersHorizontal,
  ChevronLeft,
  MessageSquareText,
} from 'lucide-react';

interface Props {
  resume: Resume;
  onUpdateResume: (updated: Resume) => void;
  onNavigate: (page: string) => void;
}

export const ResumeEditorPage: React.FC<Props> = ({ resume, onUpdateResume, onNavigate }) => {
  const [activeSection, setActiveSection] = useState<string>('personalInfo');
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview' | 'design' | 'coach'>('edit');
  const [previewScale, setPreviewScale] = useState<number>(0.8);
  const [isCoachOpen, setIsCoachOpen] = useState<boolean>(true);

  const [isAtsModalOpen, setIsAtsModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');

  const handleResumeChange = (updated: Resume) => {
    setSaveStatus('saving');
    onUpdateResume(updated);
    saveResume(updated);
    setTimeout(() => setSaveStatus('saved'), 400);
  };

  const handleResetDesign = () => {
    handleResumeChange(resetResumeDesign(resume));
  };

  const handleJumpFromCoach = (section: string) => {
    setActiveSection(section);
    setMobileTab(section === 'design' ? 'design' : 'edit');
  };

  const handleAddSkillsFromCoach = (newSkillNames: string[]) => {
    const existingLower = new Set(resume.skills.map((s) => s.name.toLowerCase()));
    const additions: SkillItem[] = newSkillNames
      .filter((name) => name && !existingLower.has(name.trim().toLowerCase()))
      .map((name) => ({
        id: 'sk-' + Math.random().toString(36).substring(2, 9),
        name: name.trim(),
        category: 'technical',
        level: 'Intermediate',
      }));
    if (additions.length > 0) {
      handleResumeChange({ ...resume, skills: [...resume.skills, ...additions] });
    }
    handleJumpFromCoach('skills');
  };

  const atsScore = analyzeResumeForATS(resume).overallScore;
  const extrasCount =
    (resume.internships?.length || 0) +
    (resume.awards?.length || 0) +
    (resume.publications?.length || 0) +
    (resume.volunteer?.length || 0) +
    (resume.references?.length || 0) +
    (resume.customSections?.length || 0);

  const navItems = [
    { id: 'personalInfo', label: 'Personal Info', icon: User, done: Boolean(resume.personalInfo.fullName && resume.personalInfo.email) },
    { id: 'summary', label: 'Summary', icon: FileText, done: Boolean(resume.summary && resume.summary.length > 20) },
    { id: 'experience', label: 'Experience', icon: Briefcase, count: resume.experience.length },
    { id: 'education', label: 'Education', icon: GraduationCap, count: resume.education.length },
    { id: 'skills', label: 'Skills', icon: Wrench, count: resume.skills.length },
    { id: 'projects', label: 'Projects', icon: FolderGit2, count: resume.projects.length },
    { id: 'certifications', label: 'Certifications', icon: Award, count: resume.certifications.length },
    { id: 'additional', label: 'More & Custom', icon: Layers, count: extrasCount },
  ];

  return (
    <div className="h-[calc(100vh-4rem)] bg-[#09090B] flex flex-col overflow-hidden">
      {/* Editor Toolbar */}
      <header className="no-print h-14 bg-[#111114] border-b border-[#26262C] px-4 sm:px-5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="p-1.5 text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#16161A] rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-xs font-semibold shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

          <div className="h-4 w-px bg-[#26262C] hidden sm:block" />

          <input
            type="text"
            value={resume.title}
            onChange={(e) => handleResumeChange({ ...resume, title: e.target.value })}
            className="text-xs sm:text-sm font-bold text-[#F4F4F5] border-b border-transparent hover:border-[#3F3F46] focus:border-[#DC2626] focus:outline-none px-1 py-0.5 bg-transparent max-w-[160px] sm:max-w-[260px] truncate transition-colors"
            title="Click to rename resume"
          />

          <div className="hidden md:flex items-center gap-1 text-[11px] text-[#71717A] ml-1 shrink-0">
            {saveStatus === 'saving' ? (
              <>
                <Clock className="w-3 h-3 animate-spin text-[#F87171]" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-3 h-3 text-[#4ADE80]" />
                <span>Saved</span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsAtsModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#26262C] bg-[#16161A] hover:border-[#3F3F46] text-xs font-bold text-[#E4E4E7] transition-colors cursor-pointer tabular-nums"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#EF4444]" />
            <span className="hidden sm:inline">ATS</span>
            <span className={atsScore >= 80 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>{atsScore}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAiModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#E4E4E7] bg-[#16161A] hover:bg-[#26262C] border border-[#26262C] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
            <span className="hidden md:inline">AI Writer</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCoachOpen((prev) => !prev)}
            className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              isCoachOpen
                ? 'bg-[#DC2626]/15 text-[#F87171] border-[#DC2626]/40'
                : 'bg-[#16161A] text-[#E4E4E7] border-[#26262C] hover:border-[#3F3F46]'
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            <span>Coach</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPrintModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </header>

      {/* Mobile Tabs */}
      <div className="lg:hidden no-print bg-[#111114] border-b border-[#26262C] px-2 py-1.5 flex items-center justify-around text-xs font-semibold text-[#A1A1AA] shrink-0">
        {[
          { id: 'edit', label: 'Edit', icon: FileText },
          { id: 'preview', label: 'Preview', icon: Eye },
          { id: 'design', label: 'Design', icon: Palette },
          { id: 'coach', label: 'Coach', icon: MessageSquareText },
        ].map((t) => {
          const Icon = t.icon;
          const active = mobileTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMobileTab(t.id as any)}
              className={`py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer ${
                active ? 'text-[#F87171] bg-[#DC2626]/15' : ''
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Rail: Sections */}
        <aside className="w-52 shrink-0 bg-[#111114] border-r border-[#26262C] p-3 overflow-y-auto hidden lg:flex flex-col justify-between no-print">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#71717A] px-2 block mb-2">
              Sections
            </span>

            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#DC2626]/15 text-[#F87171]'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#16161A]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.done ? (
                    <CheckCircle className="w-3 h-3 text-[#4ADE80] shrink-0" />
                  ) : typeof item.count === 'number' ? (
                    <span className="text-[10px] text-[#71717A] font-mono tabular-nums">{item.count}</span>
                  ) : null}
                </button>
              );
            })}

            <div className="pt-2 mt-2 border-t border-[#26262C]">
              <button
                type="button"
                onClick={() => setActiveSection('sectionManager')}
                className={`w-full flex items-center gap-2 px-2.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeSection === 'sectionManager'
                    ? 'bg-[#DC2626]/15 text-[#F87171]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#16161A]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Reorder / Hide
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-[#26262C]">
            <button
              type="button"
              onClick={() => setActiveSection('design')}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
                activeSection === 'design'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-[#16161A] border border-[#26262C] text-[#F4F4F5] hover:border-[#DC2626]/50'
              }`}
            >
              <Palette className="w-4 h-4" />
              Design &amp; Fonts
            </button>
          </div>
        </aside>

        {/* Center Editor Panel */}
        <main
          className={`flex-1 overflow-y-auto p-4 sm:p-6 bg-[#09090B] border-r border-[#26262C] max-w-xl mx-auto lg:mx-0 w-full no-print ${
            mobileTab !== 'edit' && mobileTab !== 'design' ? 'hidden lg:block' : ''
          }`}
        >
          {/* Mobile section quick selector */}
          {mobileTab === 'edit' && (
            <div className="lg:hidden mb-4 flex gap-1.5 overflow-x-auto pb-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#16161A] text-[#A1A1AA] border border-[#26262C]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {mobileTab === 'design' || activeSection === 'design' ? (
            <DesignPanel
              design={resume.design}
              onChange={(updatedDesign) => handleResumeChange({ ...resume, design: updatedDesign })}
              onResetDesign={handleResetDesign}
            />
          ) : activeSection === 'personalInfo' ? (
            <PersonalInfoEditor
              data={resume.personalInfo}
              onChange={(personalInfo) => handleResumeChange({ ...resume, personalInfo })}
            />
          ) : activeSection === 'summary' ? (
            <SummaryEditor
              summary={resume.summary}
              onChange={(summary) => handleResumeChange({ ...resume, summary })}
              onOpenAIModal={() => setIsAiModalOpen(true)}
            />
          ) : activeSection === 'experience' ? (
            <ExperienceEditor
              items={resume.experience}
              onChange={(experience) => handleResumeChange({ ...resume, experience })}
            />
          ) : activeSection === 'education' ? (
            <EducationEditor
              items={resume.education}
              onChange={(education) => handleResumeChange({ ...resume, education })}
            />
          ) : activeSection === 'skills' ? (
            <SkillsEditor
              items={resume.skills}
              onChange={(skills) => handleResumeChange({ ...resume, skills })}
              targetRole={resume.personalInfo.jobTitle}
            />
          ) : activeSection === 'projects' ? (
            <ProjectsEditor
              items={resume.projects}
              onChange={(projects) => handleResumeChange({ ...resume, projects })}
            />
          ) : activeSection === 'certifications' ? (
            <CertificationsEditor
              items={resume.certifications}
              onChange={(certifications) => handleResumeChange({ ...resume, certifications })}
            />
          ) : activeSection === 'additional' ? (
            <AdditionalSectionsEditor resume={resume} onChange={handleResumeChange} />
          ) : activeSection === 'sectionManager' ? (
            <SectionManager resume={resume} onChange={handleResumeChange} />
          ) : null}
        </main>

        {/* Live White Paper Preview */}
        <section
          className={`flex-1 overflow-y-auto p-5 sm:p-7 bg-[#0E0E12] flex flex-col items-center ${
            mobileTab !== 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <div className="no-print w-full max-w-[800px] mb-4 flex items-center justify-between gap-2 text-xs bg-[#111114] p-2 rounded-xl border border-[#26262C]">
            <div className="flex items-center gap-2 px-1">
              <span className="font-semibold text-[#F4F4F5]">Live Preview</span>
              <span className="text-[11px] text-[#71717A] uppercase">{resume.design.paperSize}</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPreviewScale((prev) => Math.max(0.5, prev - 0.1))}
                className="p-1 text-[#A1A1AA] hover:text-white hover:bg-[#16161A] rounded cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono text-[#E4E4E7] px-1 tabular-nums">
                {Math.round(previewScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setPreviewScale((prev) => Math.min(1.2, prev + 0.1))}
                className="p-1 text-[#A1A1AA] hover:text-white hover:bg-[#16161A] rounded cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsPrintModalOpen(true)}
                className="ml-2 px-2.5 py-1 text-xs font-semibold text-[#F4F4F5] bg-[#16161A] hover:bg-[#DC2626] border border-[#26262C] hover:border-[#DC2626] rounded-lg transition-colors cursor-pointer flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" />
                PDF
              </button>
            </div>
          </div>

          <div className="w-full flex justify-center pb-12">
            <ResumeRenderer resume={resume} scale={previewScale} />
          </div>
        </section>

        {/* Live Resume Coach Agent Panel */}
        <aside
          className={`no-print w-full lg:w-80 xl:w-[340px] shrink-0 overflow-hidden ${
            mobileTab === 'coach'
              ? 'flex flex-col'
              : isCoachOpen
              ? 'hidden lg:flex lg:flex-col'
              : 'hidden'
          }`}
        >
          <ResumeCoachAgent
            resume={resume}
            onJumpToSection={handleJumpFromCoach}
            onApplySummary={(newSummary) => {
              handleResumeChange({ ...resume, summary: newSummary });
              handleJumpFromCoach('summary');
            }}
            onAddSkills={handleAddSkillsFromCoach}
            onClose={() => {
              setIsCoachOpen(false);
              if (mobileTab === 'coach') setMobileTab('edit');
            }}
          />
        </aside>
      </div>

      {/* Modals */}
      <ATSCheckerModal
        isOpen={isAtsModalOpen}
        onClose={() => setIsAtsModalOpen(false)}
        resume={resume}
      />

      <AIAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        resume={resume}
        onApplySummary={(newSummary) => handleResumeChange({ ...resume, summary: newSummary })}
      />

      <PrintPreviewModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        resume={resume}
      />
    </div>
  );
};
