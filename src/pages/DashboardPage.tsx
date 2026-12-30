import React, { useState } from 'react';
import { Resume, JobApplication, TemplateId } from '../types/resume';
import { TEMPLATES, FONT_OPTIONS } from '../data/templates';
import { createEmptyResume } from '../data/sampleResumes';
import { analyzeResumeForATS } from '../services/atsChecker';
import {
  saveResume,
  duplicateResume,
  deleteResume,
  exportResumeAsJson,
  importResumeFromJson,
  getJobApplications,
  saveJobApplication,
  deleteJobApplication,
} from '../services/resumeStorage';
import {
  Plus,
  Search,
  Edit3,
  Copy,
  Trash2,
  FileText,
  ArrowRight,
  Briefcase,
  FileJson,
  Upload,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface Props {
  resumes: Resume[];
  onSelectResume: (resumeId: string) => void;
  onRefreshResumes: () => void;
  onNavigate: (page: string) => void;
}

export const DashboardPage: React.FC<Props> = ({
  resumes,
  onSelectResume,
  onRefreshResumes,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'updated' | 'name' | 'created'>('updated');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [newTitleValue, setNewTitleValue] = useState('');
  const [importError, setImportError] = useState('');

  const [activeTab, setActiveTab] = useState<'resumes' | 'tracker'>('resumes');
  const [applications, setApplications] = useState<JobApplication[]>(getJobApplications());
  const [newAppCompany, setNewAppCompany] = useState('');
  const [newAppRole, setNewAppRole] = useState('');
  const [newAppStatus, setNewAppStatus] = useState<JobApplication['status']>('Applied');

  const filteredResumes = resumes
    .filter(
      (r) =>
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.personalInfo.fullName.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.title.localeCompare(b.title);
      if (sortBy === 'created') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const handleCreateNew = (templateId: TemplateId = 'obsidian') => {
    const blank = createEmptyResume(templateId, 'New Professional Resume');
    saveResume(blank);
    onRefreshResumes();
    setIsCreateModalOpen(false);
    onSelectResume(blank.id);
    onNavigate('editor');
  };

  const handleDuplicate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    duplicateResume(id);
    onRefreshResumes();
  };

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      deleteResume(deleteTargetId);
      setDeleteTargetId(null);
      onRefreshResumes();
    }
  };

  const handleSaveRename = (resume: Resume) => {
    if (newTitleValue.trim()) {
      saveResume({ ...resume, title: newTitleValue.trim() });
      onRefreshResumes();
    }
    setEditingTitleId(null);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const imported = importResumeFromJson(text);
        onRefreshResumes();
        onSelectResume(imported.id);
        onNavigate('editor');
      } catch {
        setImportError('Could not import file: invalid ResumeCraft JSON format.');
      }
    };
    reader.readAsText(file);
  };

  const handleAddApplication = () => {
    if (!newAppCompany.trim() || !newAppRole.trim()) return;
    const newApp: JobApplication = {
      id: 'app-' + Math.random().toString(36).substring(2, 9),
      resumeId: resumes[0]?.id || '',
      resumeTitle: resumes[0]?.title || 'Default Resume',
      company: newAppCompany.trim(),
      role: newAppRole.trim(),
      status: newAppStatus,
      dateApplied: new Date().toISOString().split('T')[0],
    };
    saveJobApplication(newApp);
    setApplications(getJobApplications());
    setNewAppCompany('');
    setNewAppRole('');
  };

  const handleDeleteApp = (id: string) => {
    deleteJobApplication(id);
    setApplications(getJobApplications());
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] pb-20">
      {/* Header */}
      <div className="bg-[#111114] border-b border-[#26262C] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#EF4444] mb-1">
                Workspace
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Your Resumes &amp; Applications
              </h1>
              <p className="text-xs text-[#A1A1AA] mt-1">
                Manage drafts, duplicate tailored versions, export JSON backups, and track submissions.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#E4E4E7] bg-[#16161A] hover:bg-[#222228] border border-[#26262C] rounded-xl cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>Import JSON</span>
                <input type="file" accept=".json" onChange={handleFileImport} className="hidden" />
              </label>

              <button
                type="button"
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-xl transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Resume</span>
              </button>
            </div>
          </div>

          {importError && (
            <div className="mt-4 p-3 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-xs text-[#FCA5A5] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {importError}
            </div>
          )}

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 tabular-nums">
            <div className="p-4 bg-[#09090B] rounded-xl border border-[#26262C]">
              <span className="text-[11px] font-medium text-[#71717A] block">Resumes</span>
              <span className="font-display text-2xl font-extrabold text-white">{resumes.length}</span>
            </div>
            <div className="p-4 bg-[#09090B] rounded-xl border border-[#26262C]">
              <span className="text-[11px] font-medium text-[#71717A] block">Templates</span>
              <span className="font-display text-2xl font-extrabold text-[#EF4444]">{TEMPLATES.length}</span>
            </div>
            <div className="p-4 bg-[#09090B] rounded-xl border border-[#26262C]">
              <span className="text-[11px] font-medium text-[#71717A] block">Fonts</span>
              <span className="font-display text-2xl font-extrabold text-white">{FONT_OPTIONS.length}</span>
            </div>
            <div className="p-4 bg-[#09090B] rounded-xl border border-[#26262C]">
              <span className="text-[11px] font-medium text-[#71717A] block">Tracked Jobs</span>
              <span className="font-display text-2xl font-extrabold text-white">{applications.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex items-center gap-2 border-b border-[#26262C] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('resumes')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 tabular-nums ${
              activeTab === 'resumes'
                ? 'bg-[#DC2626] text-white'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#16161A]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            My Resumes ({resumes.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tracker')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 tabular-nums ${
              activeTab === 'tracker'
                ? 'bg-[#DC2626] text-white'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#16161A]'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            Applications ({applications.length})
          </button>
        </div>

        {activeTab === 'resumes' ? (
          <>
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search resumes..."
                  className="w-full pl-9 pr-3 py-2 text-xs border border-[#26262C] rounded-xl bg-[#111114] text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#71717A]">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-xs border border-[#26262C] rounded-lg px-2.5 py-1.5 bg-[#111114] text-[#F4F4F5] focus:outline-none"
                >
                  <option value="updated">Last Modified</option>
                  <option value="name">Name</option>
                  <option value="created">Created</option>
                </select>
              </div>
            </div>

            {filteredResumes.length === 0 ? (
              <div className="mt-8 p-12 text-center bg-[#111114] rounded-2xl border border-[#26262C] max-w-lg mx-auto">
                <FileText className="w-10 h-10 text-[#71717A] mx-auto mb-3" />
                <h3 className="text-sm font-bold text-white">No resumes found</h3>
                <p className="text-xs text-[#71717A] mt-1 mb-4">
                  {search ? 'Try clearing your search term.' : 'Create your first resume to get started.'}
                </p>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#DC2626] rounded-xl hover:bg-[#EF4444] cursor-pointer"
                >
                  Create Resume
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredResumes.map((resume) => {
                  const ats = analyzeResumeForATS(resume);
                  const isEditingThisTitle = editingTitleId === resume.id;
                  const templateMatch = TEMPLATES.find((t) => t.id === resume.design.templateId) || TEMPLATES[0];

                  return (
                    <div
                      key={resume.id}
                      onClick={() => {
                        onSelectResume(resume.id);
                        onNavigate('editor');
                      }}
                      className="bg-[#111114] rounded-2xl border border-[#26262C] hover:border-[#DC2626]/60 transition-colors p-5 flex flex-col justify-between cursor-pointer group"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] mb-3">
                          <span className="font-mono uppercase tracking-wider text-[#A1A1AA] flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full border border-white/20"
                              style={{ backgroundColor: templateMatch.accentColor }}
                            />
                            {templateMatch.name}
                          </span>
                          <span
                            className={`font-semibold tabular-nums ${
                              ats.overallScore >= 80 ? 'text-[#4ADE80]' : 'text-[#F87171]'
                            }`}
                          >
                            ATS {ats.overallScore}
                          </span>
                        </div>

                        {isEditingThisTitle ? (
                          <div className="flex items-center gap-1.5 mb-2" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="text"
                              value={newTitleValue}
                              onChange={(e) => setNewTitleValue(e.target.value)}
                              className="px-2 py-1 text-xs bg-[#09090B] border border-[#DC2626] rounded text-white flex-1 focus:outline-none"
                              autoFocus
                            />
                            <button
                              type="button"
                              onClick={() => handleSaveRename(resume)}
                              className="px-2.5 py-1 text-[11px] font-bold text-white bg-[#DC2626] rounded cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className="font-display text-base font-bold text-white group-hover:text-[#EF4444] transition-colors line-clamp-1">
                              {resume.title}
                            </h3>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingTitleId(resume.id);
                                setNewTitleValue(resume.title);
                              }}
                              className="text-[#71717A] hover:text-white p-0.5 cursor-pointer"
                              title="Rename"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}

                        <p className="text-xs text-[#A1A1AA]">
                          {resume.personalInfo.fullName || 'Untitled Candidate'}
                          {resume.personalInfo.jobTitle ? ` · ${resume.personalInfo.jobTitle}` : ''}
                        </p>

                        <div className="mt-4 py-2 px-2.5 bg-[#16161A] rounded-lg text-[11px] text-[#71717A] flex items-center justify-between tabular-nums">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(resume.updatedAt).toLocaleDateString()}
                          </span>
                          <span>
                            {resume.experience.length} roles · {resume.skills.length} skills
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#26262C] flex items-center justify-between">
                        <span className="text-xs font-bold text-[#F87171] flex items-center gap-1">
                          Edit <ArrowRight className="w-3.5 h-3.5" />
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              exportResumeAsJson(resume);
                            }}
                            className="p-1.5 text-[#71717A] hover:text-white rounded-md hover:bg-[#16161A] cursor-pointer"
                            title="Export JSON"
                          >
                            <FileJson className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleDuplicate(resume.id, e)}
                            className="p-1.5 text-[#71717A] hover:text-white rounded-md hover:bg-[#16161A] cursor-pointer"
                            title="Duplicate"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteTargetId(resume.id);
                            }}
                            className="p-1.5 text-[#71717A] hover:text-[#EF4444] rounded-md hover:bg-[#DC2626]/10 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="p-4 bg-[#111114] rounded-2xl border border-[#26262C] space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F4F4F5] block">
                Track Application
              </span>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newAppCompany}
                  onChange={(e) => setNewAppCompany(e.target.value)}
                  placeholder="Company"
                  className="flex-1 px-3 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-white placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
                <input
                  type="text"
                  value={newAppRole}
                  onChange={(e) => setNewAppRole(e.target.value)}
                  placeholder="Role title"
                  className="flex-1 px-3 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-white placeholder-[#71717A] focus:outline-none focus:border-[#DC2626]"
                />
                <select
                  value={newAppStatus}
                  onChange={(e) => setNewAppStatus(e.target.value as any)}
                  className="px-3 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-white"
                >
                  <option value="Draft">Draft</option>
                  <option value="Applied">Applied</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offered">Offered</option>
                  <option value="Archived">Archived</option>
                </select>
                <button
                  type="button"
                  onClick={handleAddApplication}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="bg-[#111114] rounded-2xl border border-[#26262C] overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#16161A] border-b border-[#26262C] text-[#A1A1AA] uppercase font-semibold">
                  <tr>
                    <th className="p-3.5">Company</th>
                    <th className="p-3.5">Role</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#26262C] text-[#D4D4D8]">
                  {applications.map((app) => (
                    <tr key={app.id} className="hover:bg-[#16161A]/60">
                      <td className="p-3.5 font-bold text-white">{app.company}</td>
                      <td className="p-3.5">{app.role}</td>
                      <td className="p-3.5 font-semibold text-[#F87171]">{app.status}</td>
                      <td className="p-3.5 text-[#71717A] tabular-nums">{app.dateApplied}</td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteApp(app.id)}
                          className="p-1 text-[#71717A] hover:text-[#EF4444] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#111114] rounded-2xl w-full max-w-xl p-6 border border-[#26262C] space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-white">Create New Resume</h3>
              <p className="text-xs text-[#A1A1AA]">Pick a starting layout template.</p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleCreateNew(t.id)}
                  className="p-3 text-left rounded-xl border border-[#26262C] hover:border-[#DC2626] bg-[#16161A] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ backgroundColor: t.accentColor }} />
                    <span className="text-xs font-bold text-white">{t.name}</span>
                  </div>
                  <span className="text-[10px] text-[#71717A] block line-clamp-1">{t.tagline}</span>
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#26262C] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="px-4 py-1.5 text-xs font-semibold text-[#A1A1AA] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#111114] rounded-2xl w-full max-w-sm p-5 border border-[#26262C] space-y-3">
            <h3 className="text-sm font-bold text-white">Delete this resume?</h3>
            <p className="text-xs text-[#A1A1AA]">This action cannot be undone.</p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="px-3 py-1.5 text-xs font-semibold text-[#A1A1AA] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
