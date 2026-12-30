import React from 'react';
import { Resume } from '../types/resume';

interface Props {
  resume: Resume;
  primary: string;
  headingClassName?: string;
  skip?: Array<'internships' | 'awards' | 'publications' | 'volunteer' | 'references' | 'customSections'>;
}

export const ExtraSectionsBlock: React.FC<Props> = ({
  resume,
  primary,
  headingClassName,
  skip = [],
}) => {
  const { internships, awards, publications, volunteer, references, customSections, sectionVisibility } = resume;
  const hClass =
    headingClassName ||
    'text-xs font-bold uppercase tracking-wider pb-1 mb-2.5 border-b border-slate-200';

  const shouldRender = (key: keyof typeof sectionVisibility) =>
    !skip.includes(key as any) && Boolean(sectionVisibility[key]);

  return (
    <>
      {shouldRender('internships') && internships && internships.length > 0 && (
        <section className="mb-5 break-inside-avoid">
          <h2 className={hClass} style={{ color: primary, borderColor: `${primary}40` }}>
            Internships
          </h2>
          <div className="space-y-3">
            {internships.map((item) => (
              <div key={item.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-bold text-slate-900">
                    {item.position}
                    {item.organization ? ` — ${item.organization}` : ''}
                  </span>
                  <span className="text-[11px] text-slate-500">{item.duration}</span>
                </div>
                {item.location && (
                  <p className="text-[11px] text-slate-500 italic">{item.location}</p>
                )}
                {item.bullets && item.bullets.filter((b) => b.trim()).length > 0 && (
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-xs text-slate-700">
                    {item.bullets
                      .filter((b) => b.trim())
                      .map((b, i) => (
                        <li key={i} className="leading-snug">{b}</li>
                      ))}
                  </ul>
                )}
                {item.achievements && (
                  <p className="text-xs text-slate-800 mt-1">
                    <span className="font-semibold">Outcome:</span> {item.achievements}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {shouldRender('awards') && awards && awards.length > 0 && (
        <section className="mb-5 break-inside-avoid">
          <h2 className={hClass} style={{ color: primary, borderColor: `${primary}40` }}>
            Honors &amp; Awards
          </h2>
          <ul className="space-y-2 text-xs text-slate-700">
            {awards.map((a) => (
              <li key={a.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-900">{a.title}</span>
                  <span className="text-[11px] text-slate-500">{a.date}</span>
                </div>
                {a.issuer && <span className="text-[11px] text-slate-600 block">{a.issuer}</span>}
                {a.description && <p className="text-xs text-slate-600 mt-0.5 leading-snug">{a.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {shouldRender('publications') && publications && publications.length > 0 && (
        <section className="mb-5 break-inside-avoid">
          <h2 className={hClass} style={{ color: primary, borderColor: `${primary}40` }}>
            Publications &amp; Research
          </h2>
          <div className="space-y-2.5 text-xs text-slate-700">
            {publications.map((pub) => (
              <div key={pub.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-bold text-slate-900">{pub.title}</span>
                  <span className="text-[11px] text-slate-500 shrink-0">{pub.date}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-slate-600">
                  {pub.publisher && <span className="italic">{pub.publisher}</span>}
                  {pub.url && (
                    <a
                      href={pub.url.startsWith('http') ? pub.url : `https://${pub.url}`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                      style={{ color: primary }}
                    >
                      Read Publication
                    </a>
                  )}
                </div>
                {pub.description && (
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">{pub.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {shouldRender('volunteer') && volunteer && volunteer.length > 0 && (
        <section className="mb-5 break-inside-avoid">
          <h2 className={hClass} style={{ color: primary, borderColor: `${primary}40` }}>
            Volunteer &amp; Community Leadership
          </h2>
          <div className="space-y-2.5 text-xs text-slate-700">
            {volunteer.map((v) => (
              <div key={v.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-900">
                    {v.role}
                    {v.organization ? ` — ${v.organization}` : ''}
                  </span>
                  <span className="text-[11px] text-slate-500">{v.duration}</span>
                </div>
                {v.description && (
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">{v.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {shouldRender('references') && references && references.length > 0 && (
        <section className="mb-5 break-inside-avoid">
          <h2 className={hClass} style={{ color: primary, borderColor: `${primary}40` }}>
            References
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
            {references.map((ref) => (
              <div key={ref.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-sm break-inside-avoid">
                <span className="font-bold text-slate-900 block">{ref.name}</span>
                <span className="text-[11px] text-slate-600 block">
                  {ref.role}
                  {ref.company ? `, ${ref.company}` : ''}
                </span>
                {ref.contact && <span className="text-[11px] text-slate-700 block mt-0.5">{ref.contact}</span>}
                {ref.relationship && (
                  <span className="text-[10px] text-slate-500 italic block mt-0.5">{ref.relationship}</span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {shouldRender('customSections') && customSections && customSections.length > 0 && (
        <>
          {customSections.map((sec) => {
            if (!sec.title && !sec.description && (!sec.entries || sec.entries.length === 0)) {
              return null;
            }
            return (
              <section key={sec.id} className="mb-5 break-inside-avoid">
                <h2 className={hClass} style={{ color: primary, borderColor: `${primary}40` }}>
                  {sec.title || 'Additional Information'}
                </h2>
                {sec.subtitle && (
                  <p className="text-[11px] font-semibold text-slate-500 mb-1.5">{sec.subtitle}</p>
                )}
                {sec.description && (
                  <p className="text-xs text-slate-700 leading-relaxed mb-2.5 whitespace-pre-line">
                    {sec.description}
                  </p>
                )}
                {sec.entries && sec.entries.length > 0 && (
                  <div className="space-y-2.5">
                    {sec.entries.map((entry) => (
                      <div key={entry.id} className="break-inside-avoid">
                        {(entry.heading || entry.date) && (
                          <div className="flex justify-between items-baseline">
                            <span className="text-xs font-bold text-slate-900">
                              {entry.heading}
                              {entry.subheading ? ` — ${entry.subheading}` : ''}
                            </span>
                            {entry.date && (
                              <span className="text-[11px] text-slate-500">{entry.date}</span>
                            )}
                          </div>
                        )}
                        {entry.details && (
                          <p className="text-xs text-slate-700 leading-snug mt-0.5 whitespace-pre-line">
                            {entry.details}
                          </p>
                        )}
                        {entry.bullets && entry.bullets.filter((b) => b.trim()).length > 0 && (
                          <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-xs text-slate-700">
                            {entry.bullets
                              .filter((b) => b.trim())
                              .map((b, i) => (
                                <li key={i} className="leading-snug">{b}</li>
                              ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </>
      )}
    </>
  );
};
