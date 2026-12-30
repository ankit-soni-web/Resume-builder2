import React, { useState } from 'react';
import { Resume } from '../types/resume';
import { ResumeRenderer } from '../templates/ResumeRenderer';
import { exportResumeAsJson } from '../services/resumeStorage';
import { X, Printer, ZoomIn, ZoomOut, FileJson, Info } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  resume: Resume;
}

export const PrintPreviewModal: React.FC<Props> = ({ isOpen, onClose, resume }) => {
  const [zoom, setZoom] = useState(0.85);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-sm">
      <header className="no-print h-16 bg-[#09090B] text-[#F4F4F5] px-4 sm:px-6 flex items-center justify-between border-b border-[#26262C] shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm font-bold tracking-wide truncate">Print &amp; PDF Preview</span>
          <span className="text-xs text-[#71717A] hidden sm:inline truncate">
            {resume.title || 'Resume'} ({resume.design.paperSize.toUpperCase()})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#16161A] border border-[#26262C] rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setZoom((prev) => Math.max(0.5, prev - 0.1))}
              className="p-1.5 text-[#A1A1AA] hover:text-white rounded cursor-pointer"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono px-1.5 text-[#E4E4E7] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((prev) => Math.min(1.3, prev + 0.1))}
              className="p-1.5 text-[#A1A1AA] hover:text-white rounded cursor-pointer"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => exportResumeAsJson(resume)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E4E4E7] bg-[#16161A] hover:bg-[#26262C] border border-[#26262C] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileJson className="w-3.5 h-3.5 text-[#F87171]" />
            <span className="hidden sm:inline">Backup JSON</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#71717A] hover:text-white hover:bg-[#16161A] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="no-print bg-[#111114] text-[#A1A1AA] text-xs px-4 py-2 border-b border-[#26262C] flex items-center gap-2">
        <Info className="w-4 h-4 text-[#EF4444] shrink-0" />
        <span>
          In your print dialog, select <strong className="text-[#F4F4F5]">Save as PDF</strong>, paper size{' '}
          <strong className="text-[#F4F4F5]">{resume.design.paperSize.toUpperCase()}</strong>, and enable{' '}
          <strong className="text-[#F4F4F5]">Background graphics</strong> for crisp color headers.
        </span>
      </div>

      <main className="flex-1 overflow-auto p-6 sm:p-10 flex justify-center items-start bg-[#09090B]">
        <ResumeRenderer resume={resume} scale={zoom} isPrintPreview={true} />
      </main>
    </div>
  );
};
