import React from 'react';
import { Resume } from '../types/resume';
import { ExtraSectionsBlock } from './ExtraSectionsBlock';

interface TemplateProps {
  resume: Resume;
}

export const CompactTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, sectionVisibility, design } = resume;
  const accent = design.primaryColor || '#111827';

  return (
    <div className="w-full text-slate-900 leading-tight text-[11px]">
      {/* Tight header */}
      <header className="flex flex-wrap justify-between items-end pb-2 mb-3 border-b-2" style={{ borderColor: accent }}>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950 leading-none">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-xs font-semibold mt-0.5" style={{ color: accent }}>
              {personalInfo.jobTitle}
            </p>
          )}
        </div>
        <div className="text-[10px] text-zinc-600 text-right leading-snug">
          <div>{[personalInfo.location, personalInfo.phone, personalInfo.email].filter(Boolean).join(' · ')}</div>
          <div>{[personalInfo.linkedin, personalInfo.github, personalInfo.website].filter(Boolean).join(' · ')}</div>
        </div>
      </header>

      {sectionVisibility.summary && summary && (
        <section className="mb-3">
          <p className="text-[11px] text-zinc-700 leading-snug">{summary}</p>
        </section>
      )}

      {sectionVisibility.skills && skills.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[10px] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1" style={{ color: accent }}>
            Skills
          </h2>
          <p className="text-[11px] text-zinc-800">{skills.map((s) => s.name).join(', ')}</p>
        </section>
      )}

      {sectionVisibility.experience && experience.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[10px] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5" style={{ color: accent }}>
            Experience
          </h2>
          <div className="space-y-2.5">
            {experience.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between font-bold text-[11px]">
                  <span>{exp.role} — <span className="font-semibold text-zinc-700">{exp.company}</span></span>
                  <span className="font-normal text-zinc-500 tabular-nums">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.bullets.filter((b) => b.trim()).length > 0 && (
                  <ul className="list-disc list-outside ml-3.5 mt-0.5 space-y-0.5 text-[10.5px] text-zinc-700">
                    {exp.bullets.filter((b) => b.trim()).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {sectionVisibility.projects && projects.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[10px] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5" style={{ color: accent }}>
            Projects
          </h2>
          <div className="space-y-1.5">
            {projects.map((proj) => (
              <div key={proj.id} className="text-[10.5px] break-inside-avoid">
                <span className="font-bold text-zinc-950">{proj.title}</span>
                {proj.technologies.length > 0 && (
                  <span className="text-zinc-500"> ({proj.technologies.join(', ')})</span>
                )}
                <span> — {proj.description}</span>
                {proj.outcome && <span className="font-medium text-zinc-900"> {proj.outcome}</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {sectionVisibility.education && education.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[10px] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5" style={{ color: accent }}>
            Education
          </h2>
          <div className="space-y-1">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between text-[11px]">
                <span>
                  <span className="font-bold">{edu.degree}</span>, {edu.institution}
                  {edu.grade ? ` · ${edu.grade}` : ''}
                </span>
                <span className="text-zinc-500 tabular-nums">{edu.startDate} – {edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {sectionVisibility.certifications && certifications.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[10px] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1" style={{ color: accent }}>
            Certifications
          </h2>
          <p className="text-[10.5px] text-zinc-700">
            {certifications.map((c) => `${c.name} (${c.issuer}, ${c.date})`).join(' · ')}
          </p>
        </section>
      )}

      <ExtraSectionsBlock
        resume={resume}
        primary={accent}
        headingClassName="text-[10px] font-bold uppercase tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5"
      />
    </div>
  );
};
