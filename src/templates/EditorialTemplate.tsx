import React from 'react';
import { Resume } from '../types/resume';
import { ExtraSectionsBlock } from './ExtraSectionsBlock';

interface TemplateProps {
  resume: Resume;
}

export const EditorialTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, sectionVisibility, design } = resume;
  const accent = design.primaryColor || '#7F1D1D';

  return (
    <div className="w-full text-slate-900 leading-relaxed">
      {/* Centered Broadsheet Masthead */}
      <header className="text-center pb-5 mb-6 border-t-2 border-b border-zinc-900 pt-5">
        <p className="text-[11px] tracking-[0.2em] uppercase text-zinc-500 mb-1.5">
          {personalInfo.jobTitle || 'Curriculum Vitae'}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-950" style={{ color: accent }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-zinc-600 mt-3">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.email && <span>· {personalInfo.email}</span>}
          {personalInfo.phone && <span>· {personalInfo.phone}</span>}
          {personalInfo.linkedin && <span>· {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>· {personalInfo.website}</span>}
        </div>
      </header>

      {/* Summary & Skills 2-column strip */}
      {(sectionVisibility.summary && summary) || (sectionVisibility.skills && skills.length > 0) ? (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-5 mb-6 border-b border-zinc-200">
          {sectionVisibility.summary && summary && (
            <div className="md:col-span-2">
              <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: accent }}>
                Editorial Profile
              </h2>
              <p className="text-xs text-zinc-700 leading-relaxed">{summary}</p>
            </div>
          )}
          {sectionVisibility.skills && skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: accent }}>
                Specialties
              </h2>
              <p className="text-xs text-zinc-700 leading-relaxed">
                {skills.map((s) => s.name).join(', ')}
              </p>
            </div>
          )}
        </section>
      ) : null}

      {/* Experience */}
      {sectionVisibility.experience && experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-3 border-b border-zinc-300" style={{ color: accent }}>
            Career Chronicle
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-bold text-zinc-950">
                    {exp.role}, <span className="font-normal italic text-zinc-700">{exp.company}</span>
                  </h3>
                  <span className="text-[11px] text-zinc-500 tabular-nums">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.location && <p className="text-[11px] text-zinc-500 mb-1">{exp.location}</p>}
                {exp.bullets.filter((b) => b.trim()).length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-zinc-700">
                    {exp.bullets.filter((b) => b.trim()).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {exp.achievements && (
                  <p className="text-xs text-zinc-800 italic mt-1">{exp.achievements}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {sectionVisibility.projects && projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-3 border-b border-zinc-300" style={{ color: accent }}>
            Selected Works &amp; Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-bold text-zinc-950">{proj.title}</span>
                  {proj.technologies.length > 0 && (
                    <span className="text-[10px] text-zinc-500 italic">{proj.technologies.join(', ')}</span>
                  )}
                </div>
                <p className="text-xs text-zinc-700 mt-0.5">{proj.description}</p>
                {proj.outcome && <p className="text-xs text-zinc-800 font-medium mt-0.5">{proj.outcome}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certs */}
      {sectionVisibility.education && education.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-2.5 border-b border-zinc-300" style={{ color: accent }}>
            Academic Background
          </h2>
          <div className="space-y-2 text-xs">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-zinc-950">{edu.degree}</span> — {edu.institution}
                  {edu.grade && <span className="text-zinc-600"> ({edu.grade})</span>}
                  {edu.coursework && <p className="text-[11px] text-zinc-500">{edu.coursework}</p>}
                </div>
                <span className="text-[11px] text-zinc-500 tabular-nums">{edu.startDate} – {edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {sectionVisibility.certifications && certifications.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest pb-1 mb-2 border-b border-zinc-300" style={{ color: accent }}>
            Certifications
          </h2>
          <p className="text-xs text-zinc-700">
            {certifications.map((c) => `${c.name} (${c.issuer}, ${c.date})`).join(' · ')}
          </p>
        </section>
      )}

      <ExtraSectionsBlock
        resume={resume}
        primary={accent}
        headingClassName="text-xs font-bold uppercase tracking-widest pb-1 mb-2.5 border-b border-zinc-300"
      />
    </div>
  );
};
