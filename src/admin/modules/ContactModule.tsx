import React from 'react';
import type { ContactSettings } from '../../types/portfolio';

interface ContactModuleProps {
  contact: ContactSettings;
  onChange: (next: ContactSettings) => void;
}

export function ContactModule({ contact, onChange }: ContactModuleProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
          Contact Settings
        </h2>
        <p className="mt-1 text-sm text-[#A69A92]">
          Manage direct phone, email, and headline copy used in the Contact section and product inquiry links.
        </p>
      </div>

      <div className="space-y-5 border border-white/[0.09] bg-[#15100E] p-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Section Heading
            </label>
            <input
              type="text"
              value={contact.heading}
              onChange={(e) => onChange({ ...contact, heading: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Subheading
            </label>
            <input
              type="text"
              value={contact.subheading}
              onChange={(e) => onChange({ ...contact, subheading: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Phone Number (tel:)
            </label>
            <input
              type="text"
              value={contact.phone}
              onChange={(e) => onChange({ ...contact, phone: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Email Address (mailto:)
            </label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => onChange({ ...contact, email: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
            Collaboration Note
          </label>
          <textarea
            rows={2}
            value={contact.collaborateNote}
            onChange={(e) => onChange({ ...contact, collaborateNote: e.target.value })}
            className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
