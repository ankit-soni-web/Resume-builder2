import React from 'react';
import { CertificationItem } from '../../types/resume';
import { Plus, Trash2, Award } from 'lucide-react';

interface Props {
  items: CertificationItem[];
  onChange: (items: CertificationItem[]) => void;
}

const inputCls =
  'w-full px-2.5 py-1.5 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/30 transition-colors';

export const CertificationsEditor: React.FC<Props> = ({ items, onChange }) => {
  const addCert = () => {
    const newItem: CertificationItem = {
      id: 'cert-' + Math.random().toString(36).substring(2, 9),
      name: '',
      issuer: '',
      date: '',
      credentialUrl: '',
    };
    onChange([...items, newItem]);
  };

  const updateCert = (id: string, field: keyof CertificationItem, value: string) => {
    onChange(items.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const deleteCert = (id: string) => {
    onChange(items.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#26262C]">
        <div>
          <h3 className="text-sm font-bold text-[#F4F4F5]">Certifications &amp; Licenses</h3>
          <p className="text-xs text-[#A1A1AA]">Industry credentials, cloud certifications, and accredited courses.</p>
        </div>
        <button
          type="button"
          onClick={addCert}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Certification
        </button>
      </div>

      {items.length === 0 && (
        <div className="p-8 text-center border border-dashed border-[#26262C] rounded-xl bg-[#111114]">
          <Award className="w-8 h-8 text-[#71717A] mx-auto mb-2" />
          <p className="text-xs font-semibold text-[#F4F4F5]">No certifications added yet</p>
          <p className="text-[11px] text-[#71717A] mt-0.5 mb-3">Add AWS, Cisco, PMP, Meta, Google, or other credentials.</p>
          <button
            type="button"
            onClick={addCert}
            className="px-3 py-1.5 text-xs font-semibold text-[#F87171] bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-lg hover:bg-[#DC2626]/20 cursor-pointer"
          >
            + Add First Certification
          </button>
        </div>
      )}

      <div className="space-y-3">
        {items.map((c) => (
          <div key={c.id} className="p-4 bg-[#111114] border border-[#26262C] rounded-xl space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#F4F4F5]">{c.name || 'New Certification'}</span>
              <button
                type="button"
                onClick={() => deleteCert(c.id)}
                className="text-[#71717A] hover:text-[#EF4444] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Certification Name *</label>
                <input
                  type="text"
                  value={c.name}
                  onChange={(e) => updateCert(c.id, 'name', e.target.value)}
                  placeholder="e.g. AWS Certified Solutions Architect"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Issuing Body / Authority *</label>
                <input
                  type="text"
                  value={c.issuer}
                  onChange={(e) => updateCert(c.id, 'issuer', e.target.value)}
                  placeholder="e.g. Amazon Web Services, Scrum Alliance"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Issue Date</label>
                <input
                  type="text"
                  value={c.date}
                  onChange={(e) => updateCert(c.id, 'date', e.target.value)}
                  placeholder="e.g. Aug 2024"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#A1A1AA] block mb-1">Verification URL / ID (Optional)</label>
                <input
                  type="text"
                  value={c.credentialUrl || ''}
                  onChange={(e) => updateCert(c.id, 'credentialUrl', e.target.value)}
                  placeholder="https://credly.com/..."
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
