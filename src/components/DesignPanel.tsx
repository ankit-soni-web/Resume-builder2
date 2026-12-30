import React from 'react';
import { DesignSettings, FontFamily, FontSize, LineHeight, Margins, PaperSize } from '../types/resume';
import { TEMPLATES, COLOR_PALETTES, FONT_OPTIONS } from '../data/templates';
import { RotateCcw, Palette, Type, Layout, Check } from 'lucide-react';

interface Props {
  design: DesignSettings;
  onChange: (updatedDesign: DesignSettings) => void;
  onResetDesign: () => void;
}

const FONT_PREVIEW_STACK: Record<string, string> = {
  Outfit: '"Outfit", sans-serif',
  'Plus Jakarta Sans': '"Plus Jakarta Sans", sans-serif',
  Manrope: '"Manrope", sans-serif',
  'DM Sans': '"DM Sans", sans-serif',
  Inter: '"Inter", sans-serif',
  Oswald: '"Oswald", sans-serif',
  'Cormorant Garamond': '"Cormorant Garamond", Georgia, serif',
  'Playfair Display': '"Playfair Display", Georgia, serif',
  Lora: '"Lora", Georgia, serif',
  Merriweather: '"Merriweather", Georgia, serif',
  'Source Serif 4': '"Source Serif 4", Georgia, serif',
  'JetBrains Mono': '"JetBrains Mono", monospace',
  'IBM Plex Mono': '"IBM Plex Mono", monospace',
};

export const DesignPanel: React.FC<Props> = ({ design, onChange, onResetDesign }) => {
  const update = (field: keyof DesignSettings, value: any) => {
    onChange({
      ...design,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6 text-[#F4F4F5]">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#26262C]">
        <div>
          <h3 className="text-sm font-bold text-[#F4F4F5] flex items-center gap-1.5">
            <Palette className="w-4 h-4 text-[#EF4444]" />
            Design &amp; Typography
          </h3>
          <p className="text-xs text-[#A1A1AA]">12 templates, 13 fonts, custom accents, and print controls.</p>
        </div>
        <button
          type="button"
          onClick={onResetDesign}
          className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#A1A1AA] hover:text-[#F87171] bg-[#16161A] border border-[#26262C] hover:border-[#DC2626]/40 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          title="Reset design styling back to template default without affecting resume content"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Template Selector Grid */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA] block mb-2.5">
          Layout Template ({TEMPLATES.length} Styles)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATES.map((t) => {
            const isSelected = design.templateId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => update('templateId', t.id)}
                className={`p-2.5 text-left rounded-xl border transition-all cursor-pointer relative ${
                  isSelected
                    ? 'border-[#DC2626] bg-[#DC2626]/10'
                    : 'border-[#26262C] hover:border-[#3F3F46] bg-[#16161A]'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#DC2626] text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
                <div className="flex items-center gap-1.5 mb-1 pr-4">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/20" style={{ backgroundColor: t.accentColor }} />
                  <span className="text-xs font-bold text-[#F4F4F5] leading-tight truncate">{t.name}</span>
                </div>
                <p className="text-[10px] text-[#71717A] line-clamp-1">{t.tagline}</p>
                <div className="flex items-center justify-between mt-2 text-[9px] font-medium text-[#A1A1AA]">
                  <span>{t.category}</span>
                  {t.isAtsFriendly && <span className="text-[#4ADE80]">ATS Ready</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Accent Picker */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA] block mb-2.5">
          Document Accent Color
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {COLOR_PALETTES.map((color) => {
            const isSelected = design.primaryColor.toLowerCase() === color.value.toLowerCase();
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => update('primaryColor', color.value)}
                title={color.name}
                className={`w-7 h-7 rounded-full transition-transform cursor-pointer relative flex items-center justify-center border border-white/15 ${
                  isSelected ? 'scale-110 ring-2 ring-offset-2 ring-offset-[#111114] ring-[#EF4444]' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: color.value }}
              >
                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
              </button>
            );
          })}
          <div className="flex items-center gap-1.5 ml-1">
            <input
              type="color"
              value={design.primaryColor}
              onChange={(e) => update('primaryColor', e.target.value)}
              className="w-7 h-7 rounded border border-[#26262C] cursor-pointer p-0.5 bg-[#09090B]"
              title="Custom hex color"
            />
            <span className="text-[11px] text-[#A1A1AA] font-mono tabular-nums">{design.primaryColor}</span>
          </div>
        </div>
      </div>

      {/* Typography Font Family */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2.5 flex items-center gap-1.5">
          <Type className="w-3.5 h-3.5 text-[#EF4444]" />
          Font Family ({FONT_OPTIONS.length} Fonts)
        </label>
        <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
          {FONT_OPTIONS.map((f) => {
            const isSelected = design.fontFamily === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => update('fontFamily', f.value as FontFamily)}
                className={`w-full p-2.5 text-left rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'border-[#DC2626] bg-[#DC2626]/10 text-[#F4F4F5]'
                    : 'border-[#26262C] hover:border-[#3F3F46] bg-[#16161A] text-[#E4E4E7]'
                }`}
              >
                <div className="min-w-0">
                  <div
                    className="text-sm font-semibold leading-tight truncate"
                    style={{ fontFamily: FONT_PREVIEW_STACK[f.value] || undefined }}
                  >
                    {f.label}
                  </div>
                  <div className="text-[10px] text-[#71717A] mt-0.5">{f.sample}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[9px] font-mono uppercase text-[#A1A1AA]">{f.category}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#EF4444]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Size, Line Height & Margins */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[#A1A1AA] block mb-1.5">Font Scale</label>
            <div className="grid grid-cols-3 gap-1 bg-[#09090B] border border-[#26262C] p-1 rounded-lg">
              {(['compact', 'normal', 'large'] as FontSize[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => update('fontSize', size)}
                  className={`py-1 text-[11px] font-medium rounded capitalize cursor-pointer transition-colors ${
                    design.fontSize === size
                      ? 'bg-[#DC2626] text-white font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#A1A1AA] block mb-1.5">Line Height</label>
            <div className="grid grid-cols-3 gap-1 bg-[#09090B] border border-[#26262C] p-1 rounded-lg">
              {(['tight', 'normal', 'relaxed'] as LineHeight[]).map((lh) => (
                <button
                  key={lh}
                  type="button"
                  onClick={() => update('lineHeight', lh)}
                  className={`py-1 text-[11px] font-medium rounded capitalize cursor-pointer transition-colors ${
                    design.lineHeight === lh
                      ? 'bg-[#DC2626] text-white font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {lh}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#A1A1AA] block mb-1.5">Page Margins</label>
          <div className="grid grid-cols-3 gap-1 bg-[#09090B] border border-[#26262C] p-1 rounded-lg">
            {(['compact', 'normal', 'spacious'] as Margins[]).map((margin) => (
              <button
                key={margin}
                type="button"
                onClick={() => update('margins', margin)}
                className={`py-1 text-[11px] font-medium rounded capitalize cursor-pointer transition-colors ${
                  design.margins === margin
                    ? 'bg-[#DC2626] text-white font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {margin}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Paper Size & Page Numbering */}
      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#26262C]">
        <div>
          <label className="text-xs font-semibold text-[#A1A1AA] mb-1.5 flex items-center gap-1">
            <Layout className="w-3.5 h-3.5 text-[#EF4444]" />
            Paper Size
          </label>
          <div className="grid grid-cols-2 gap-1 bg-[#09090B] border border-[#26262C] p-1 rounded-lg">
            {(['a4', 'letter'] as PaperSize[]).map((paper) => (
              <button
                key={paper}
                type="button"
                onClick={() => update('paperSize', paper)}
                className={`py-1 text-[11px] font-medium rounded cursor-pointer transition-colors ${
                  design.paperSize === paper
                    ? 'bg-[#DC2626] text-white font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {paper === 'a4' ? 'A4' : 'Letter'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <label className="flex items-center gap-2 p-2 bg-[#16161A] border border-[#26262C] rounded-lg text-xs text-[#E4E4E7] cursor-pointer">
            <input
              type="checkbox"
              checked={design.showPageNumbers}
              onChange={(e) => update('showPageNumbers', e.target.checked)}
              className="rounded accent-[#DC2626]"
            />
            <span>Page numbers</span>
          </label>
        </div>
      </div>
    </div>
  );
};
