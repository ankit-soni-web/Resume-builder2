import React from 'react';
import { Resume } from '../types/resume';
import { ExtraSectionsBlock } from './ExtraSectionsBlock';

interface TemplateProps {
  resume: Resume;
}

export const ObsidianTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, sectionVisibility, design } = resume;
  const accent = design.primaryColor || '#DC2626';

  return (
    <div className="w-full text-slate-800 leading-normal">
      {/* High-contrast Obsidian Black Header with Crimson Rule */}
      <header className="bg-[#09090B] text-white p-7 mb-6 rounded-xs" style={{ borderBottom: `4px solid ${accent}` }}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {personalInfo.jobTitle && (
              <p className="text-sm font-semibold mt-1 tracking-wide" style={{ color: accent === '#09090B' ? '#F87171' : accent }}>
                {personalInfo.jobTitle}
              </p>
            )}
          </div>
          <div className="flex flex-wrap md:flex-col md:items-end gap-x-3 gap-y-1 text-[11px] text-zinc-300">
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="text-white hover:underline">
                {personalInfo.email}
              </a>
            )}
            <div className="flex items-center gap-2 text-zinc-400">
              {personalInfo.linkedin && (
                <a href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:text-white underline">
                  LinkedIn
                </a>
              )}
              {personalInfo.github && (
                <a href={`https://${personalInfo.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:text-white underline">
                  GitHub
                </a>
              )}
              {personalInfo.website && (
                <a href={`https://${personalInfo.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:text-white underline">
                  Portfolio
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      {sectionVisibility.summary && summary && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-2 border-b border-zinc-900 text-zinc-900">
            Profile Summary
          </h2>
          <p className="text-xs text-slate-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {sectionVisibility.experience && experience && experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-3 border-b flex items-center justify-between text-zinc-900" style={{ borderColor: accent }}>
            <span>Experience</span>
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-sm font-bold text-zinc-950">{exp.role}</span>
                    {exp.company && (
                      <span className="text-xs font-semibold ml-1.5" style={{ color: accent }}>
                        {exp.company}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-zinc-500 tabular-nums">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {(exp.location || exp.employmentType) && (
                  <p className="text-[11px] text-zinc-500 mb-1">
                    {[exp.location, exp.employmentType].filter(Boolean).join(' · ')}
                  </p>
                )}
                {exp.bullets && exp.bullets.filter((b) => b.trim()).length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-700">
                    {exp.bullets.filter((b) => b.trim()).map((b, i) => (
                      <li key={i} className="leading-snug">{b}</li>
                    ))}
                  </ul>
                )}
                {exp.achievements && (
                  <p className="mt-1.5 text-xs text-zinc-900 bg-zinc-50 border border-zinc-200 px-2.5 py-1.5 rounded-xs">
                    <span className="font-bold" style={{ color: accent }}>Key Outcome:</span> {exp.achievements}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {sectionVisibility.skills && skills && skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-2.5 border-b text-zinc-900" style={{ borderColor: accent }}>
            Core Competencies
          </h2>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-zinc-800">
            {skills.map((s, idx) => (
              <span key={s.id} className="font-medium">
                {s.name}
                {s.level ? <span className="text-zinc-500 text-[10px]"> ({s.level})</span> : null}
                {idx < skills.length - 1 ? <span className="ml-3 text-zinc-300">/</span> : null}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {sectionVisibility.projects && projects && projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-3 border-b text-zinc-900" style={{ borderColor: accent }}>
            Selected Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {projects.map((proj) => (
              <div key={proj.id} className="p-3 border border-zinc-200 bg-zinc-50/70 rounded-xs break-inside-avoid">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs font-bold text-zinc-950">{proj.title}</span>
                  {proj.projectUrl && (
                    <a href={proj.projectUrl} target="_blank" rel="noreferrer" className="text-[10px] font-semibold underline" style={{ color: accent }}>
                      Live
                    </a>
                  )}
                </div>
                {proj.technologies && proj.technologies.length > 0 && (
                  <p className="text-[10px] text-zinc-500 mb-1">{proj.technologies.join(' · ')}</p>
                )}
                <p className="text-xs text-slate-700 leading-snug">{proj.description}</p>
                {proj.outcome && (
                  <p className="text-[11px] font-medium text-zinc-900 mt-1">
                    <span className="font-bold" style={{ color: accent }}>Impact:</span> {proj.outcome}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        {sectionVisibility.education && education && education.length > 0 && (
          <section className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-2.5 border-b text-zinc-900" style={{ borderColor: accent }}>
              Education
            </h2>
            <div className="space-y-2.5 text-xs">
              {education.map((edu) => (
                <div key={edu.id}>
                  <span className="font-bold text-zinc-950 block">{edu.degree}</span>
                  <span className="text-zinc-600 block">
                    {edu.institution} {edu.grade ? `· ${edu.grade}` : ''}
                  </span>
                  <span className="text-[11px] text-zinc-500 tabular-nums">
                    {edu.startDate} – {edu.endDate}
                  </span>
                  {edu.coursework && (
                    <p className="text-[11px] text-zinc-600 mt-0.5">{edu.coursework}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {sectionVisibility.certifications && certifications && certifications.length > 0 && (
          <section className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-2.5 border-b text-zinc-900" style={{ borderColor: accent }}>
              Certifications
            </h2>
            <ul className="space-y-2 text-xs text-slate-700">
              {certifications.map((c) => (
                <li key={c.id}>
                  <span className="font-bold text-zinc-950 block">{c.name}</span>
                  <span className="text-[11px] text-zinc-500">
                    {c.issuer} · {c.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* All additional & custom sections */}
      <ExtraSectionsBlock
        resume={resume}
        primary={accent}
        headingClassName="text-xs font-bold uppercase tracking-widest pb-1 mb-2.5 border-b text-zinc-900"
      />
    </div>
  );
};
