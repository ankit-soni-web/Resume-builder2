import React from 'react';
import { PersonalInfo } from '../../types/resume';
import { User, Briefcase, Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

const inputCls =
  'w-full px-3 py-2 text-xs bg-[#09090B] border border-[#26262C] rounded-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:ring-1 focus:ring-[#DC2626]/30 focus:border-[#DC2626] transition-colors';
const labelCls = 'flex items-center gap-1.5 text-xs font-semibold text-[#A1A1AA] mb-1.5';

export const PersonalInfoEditor: React.FC<Props> = ({ data, onChange }) => {
  const updateField = (field: keyof PersonalInfo, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4">
      <div className="pb-2 border-b border-[#26262C]">
        <h3 className="text-sm font-bold text-[#F4F4F5]">Personal Information</h3>
        <p className="text-xs text-[#A1A1AA]">Recruiters and ATS parsers rely on this header to contact you.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className={labelCls}>
            <User className="w-3.5 h-3.5 text-[#EF4444]" />
            Full Name *
          </label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="e.g. Alex Morgan"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            <Briefcase className="w-3.5 h-3.5 text-[#EF4444]" />
            Target Professional Title *
          </label>
          <input
            type="text"
            value={data.jobTitle}
            onChange={(e) => updateField('jobTitle', e.target.value)}
            placeholder="e.g. Senior Full-Stack Engineer"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            <Mail className="w-3.5 h-3.5 text-[#EF4444]" />
            Email Address *
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="e.g. alex.morgan@example.com"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            <Phone className="w-3.5 h-3.5 text-[#EF4444]" />
            Phone Number *
          </label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="e.g. +1 (415) 555-0192"
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls}>
            <MapPin className="w-3.5 h-3.5 text-[#EF4444]" />
            City, State / Country *
          </label>
          <input
            type="text"
            value={data.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="e.g. San Francisco, CA or London, UK"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            <Linkedin className="w-3.5 h-3.5 text-[#EF4444]" />
            LinkedIn Profile
          </label>
          <input
            type="text"
            value={data.linkedin}
            onChange={(e) => updateField('linkedin', e.target.value)}
            placeholder="linkedin.com/in/alexmorgan"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            <Github className="w-3.5 h-3.5 text-[#EF4444]" />
            GitHub Profile
          </label>
          <input
            type="text"
            value={data.github}
            onChange={(e) => updateField('github', e.target.value)}
            placeholder="github.com/alexmorgan"
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls}>
            <Globe className="w-3.5 h-3.5 text-[#EF4444]" />
            Portfolio / Personal Website
          </label>
          <input
            type="text"
            value={data.website}
            onChange={(e) => updateField('website', e.target.value)}
            placeholder="alexmorgan.dev"
            className={inputCls}
          />
        </div>
      </div>
    </div>
  );
};
