import React from 'react';
import { Resume } from '../types/resume';
import { ExtraSectionsBlock } from './ExtraSectionsBlock';

interface TemplateProps {
  resume: Resume;
}

export const TimelineTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, sectionVisibility, design } = resume;
  const accent = design.primaryColor || '#991B1B';

  return (
    <div className="w-full text-slate-800 leading-normal">
      {/* Header */}
      <header className="pb-4 mb-5 border-b-2" style={{ borderColor: accent }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
          <p className="text-sm font-semibold" style={{ color: accent }}>
            {personalInfo.jobTitle || 'Professional Title'}
          </p>
          <div className="flex flex-wrap gap-x-3 text-[11px] text-zinc-600">
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.email && <span>· {personalInfo.email}</span>}
            {personalInfo.phone && <span>· {personalInfo.phone}</span>}
            {personalInfo.linkedin && <span>· {personalInfo.linkedin}</span>}
          </div>
        </div>
      </header>

      {/* Summary */}
      {sectionVisibility.summary && summary && (
        <section className="mb-5">
          <p className="text-xs text-slate-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience Timeline */}
      {sectionVisibility.experience && experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: accent }}>
            Career Timeline
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-4 break-inside-avoid">
                <div className="text-right pr-2 pt-0.5 text-[11px] font-semibold text-zinc-500 tabular-nums border-r border-zinc-200">
                  <div>{exp.startDate}</div>
                  <div>{exp.current ? 'Present' : exp.endDate}</div>
                  {exp.location && <div className="text-[10px] font-normal text-zinc-400 mt-1">{exp.location}</div>}
                </div>
                <div className="col-span-3">
                  <h3 className="text-xs font-bold text-zinc-950">{exp.role}</h3>
                  <p className="text-xs font-medium text-zinc-600 mb-1">{exp.company}</p>
                  {exp.bullets.filter((b) => b.trim()).length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-slate-700">
                      {exp.bullets.filter((b) => b.trim()).map((b, i) => (
                        <li key={i} className="leading-snug">{b}</li>
                      ))}
                    </ul>
                  )}
                  {exp.achievements && (
                    <p className="text-xs text-zinc-800 mt-1 font-medium">
                      <span style={{ color: accent }}>Outcome:</span> {exp.achievements}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education Timeline */}
      {sectionVisibility.education && education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: accent }}>
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="grid grid-cols-4 gap-4 break-inside-avoid">
                <div className="text-right pr-2 text-[11px] font-semibold text-zinc-500 tabular-nums border-r border-zinc-200">
                  {edu.startDate} – {edu.endDate}
                </div>
                <div className="col-span-3 text-xs">
                  <span className="font-bold text-zinc-950 block">{edu.degree}</span>
                  <span className="text-zinc-600">{edu.institution}{edu.grade ? ` · ${edu.grade}` : ''}</span>
                  {edu.coursework && <p className="text-[11px] text-zinc-500 mt-0.5">{edu.coursework}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {sectionVisibility.skills && skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>
            Skills &amp; Technologies
          </h2>
          <p className="text-xs text-zinc-800 leading-relaxed">
            {skills.map((s) => `${s.name}${s.level ? ` (${s.level})` : ''}`).join(' · ')}
          </p>
        </section>
      )}

      {/* Projects */}
      {sectionVisibility.projects && projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2.5" style={{ color: accent }}>
            Projects
          </h2>
          <div className="space-y-2.5">
            {projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <span className="text-xs font-bold text-zinc-950">{proj.title}</span>
                {proj.technologies.length > 0 && (
                  <span className="text-[10px] text-zinc-500 ml-2">{proj.technologies.join(', ')}</span>
                )}
                <p className="text-xs text-slate-700 mt-0.5">{proj.description}</p>
                {proj.outcome && <p className="text-[11px] font-medium text-zinc-800 mt-0.5">{proj.outcome}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {sectionVisibility.certifications && certifications.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>
            Certifications
          </h2>
          <p className="text-xs text-zinc-700">
            {certifications.map((c) => `${c.name} — ${c.issuer} (${c.date})`).join(' · ')}
          </p>
        </section>
      )}

      <ExtraSectionsBlock resume={resume} primary={accent} />
    </div>
  );
};
