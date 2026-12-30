import React from 'react';
import { Resume } from '../types/resume';
import { ClassicTemplate } from './ClassicTemplate';
import { ModernMinimal } from './ModernMinimal';
import { ExecutiveTemplate } from './ExecutiveTemplate';
import { FresherTemplate } from './FresherTemplate';
import { TechnicalTemplate } from './TechnicalTemplate';
import { DataScienceTemplate } from './DataScienceTemplate';
import { CreativeTemplate } from './CreativeTemplate';
import { TwoColumnTemplate } from './TwoColumnTemplate';
import { ObsidianTemplate } from './ObsidianTemplate';
import { EditorialTemplate } from './EditorialTemplate';
import { TimelineTemplate } from './TimelineTemplate';
import { CompactTemplate } from './CompactTemplate';

interface ResumeRendererProps {
  resume: Resume;
  scale?: number;
  isPrintPreview?: boolean;
}

function getFontStack(fontFamily: string): string {
  switch (fontFamily) {
    case 'Outfit':
      return "'Outfit', 'Plus Jakarta Sans', sans-serif";
    case 'DM Sans':
      return "'DM Sans', 'Plus Jakarta Sans', sans-serif";
    case 'Manrope':
      return "'Manrope', 'Plus Jakarta Sans', sans-serif";
    case 'Inter':
      return "'Inter', system-ui, sans-serif";
    case 'Oswald':
      return "'Oswald', 'Plus Jakarta Sans', sans-serif";
    case 'Cormorant Garamond':
      return "'Cormorant Garamond', Georgia, serif";
    case 'Playfair Display':
      return "'Playfair Display', Georgia, serif";
    case 'Lora':
      return "'Lora', Georgia, serif";
    case 'Merriweather':
      return "'Merriweather', Georgia, serif";
    case 'Source Serif 4':
      return "'Source Serif 4', Georgia, serif";
    case 'Georgia':
      return 'Georgia, serif';
    case 'JetBrains Mono':
      return "'JetBrains Mono', ui-monospace, monospace";
    case 'IBM Plex Mono':
      return "'IBM Plex Mono', ui-monospace, monospace";
    case 'Plus Jakarta Sans':
    default:
      return "'Plus Jakarta Sans', system-ui, sans-serif";
  }
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({
  resume,
  scale = 1,
}) => {
  const { design } = resume;

  const paddingClass = React.useMemo(() => {
    switch (design.margins) {
      case 'compact':
        return 'p-6 sm:p-7';
      case 'spacious':
        return 'p-10 sm:p-14';
      case 'normal':
      default:
        return 'p-8 sm:p-10';
    }
  }, [design.margins]);

  const fontSizeStyle = React.useMemo(() => {
    switch (design.fontSize) {
      case 'compact':
        return '0.92';
      case 'large':
        return '1.08';
      case 'normal':
      default:
        return '1';
    }
  }, [design.fontSize]);

  const lineHeightStyle = React.useMemo(() => {
    switch (design.lineHeight) {
      case 'tight':
        return '1.35';
      case 'relaxed':
        return '1.7';
      case 'normal':
      default:
        return '1.5';
    }
  }, [design.lineHeight]);

  const isA4 = design.paperSize === 'a4';
  const paperDimensions = isA4
    ? 'w-[794px] min-h-[1123px]'
    : 'w-[816px] min-h-[1056px]';

  const renderTemplateContent = () => {
    switch (design.templateId) {
      case 'obsidian':
        return <ObsidianTemplate resume={resume} />;
      case 'editorial':
        return <EditorialTemplate resume={resume} />;
      case 'timeline':
        return <TimelineTemplate resume={resume} />;
      case 'compact':
        return <CompactTemplate resume={resume} />;
      case 'modern':
        return <ModernMinimal resume={resume} />;
      case 'executive':
        return <ExecutiveTemplate resume={resume} />;
      case 'fresher':
        return <FresherTemplate resume={resume} />;
      case 'technical':
        return <TechnicalTemplate resume={resume} />;
      case 'datascience':
        return <DataScienceTemplate resume={resume} />;
      case 'creative':
        return <CreativeTemplate resume={resume} />;
      case 'twocolumn':
        return <TwoColumnTemplate resume={resume} />;
      case 'classic':
      default:
        return <ClassicTemplate resume={resume} />;
    }
  };

  return (
    <div
      className="resume-print-container flex justify-center items-start origin-top transition-transform duration-200"
      style={{
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: 'top center',
      }}
    >
      <div
        id="resume-document-root"
        className={`resume-page bg-white text-slate-800 shadow-2xl border border-zinc-800/40 rounded-xs relative ${paperDimensions} ${paddingClass}`}
        style={{
          boxSizing: 'border-box',
          backgroundColor: '#FFFFFF',
          fontFamily: getFontStack(design.fontFamily),
          lineHeight: lineHeightStyle,
          zoom: fontSizeStyle as any,
          pageBreakAfter: 'always',
          breakAfter: 'page',
        }}
      >
        {renderTemplateContent()}

        {design.showPageNumbers && (
          <div className="absolute bottom-3 right-6 text-[10px] text-slate-400 font-mono no-print">
            Page 1 · {resume.title || 'Resume'}
          </div>
        )}
      </div>
    </div>
  );
};
