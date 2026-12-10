'use client';

import React from 'react';
import { trackStudioEvent } from '@/lib/analytics';
import { TANGISON_CONTACT } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/studioLogic';

interface CareerApplyActionsProps {
  roleId: string;
  roleTitle: string;
}

export const CareerApplyActions: React.FC<CareerApplyActionsProps> = ({
  roleId,
  roleTitle,
}) => {
  const mailtoHref = `mailto:${TANGISON_CONTACT.email}?subject=${encodeURIComponent(
    `Application: ${roleTitle}`
  )}`;
  const waHref = buildWhatsAppUrl(
    `Hello The Tangison Studio, I would like to apply for the role: ${roleTitle} (${roleId}).`
  );

  return (
    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
      <a
        href={mailtoHref}
        onClick={() => trackStudioEvent('apply_click', { role: roleId, channel: 'mailto' })}
        className="collins-btn inline-flex items-center px-4 py-2 min-h-[44px] rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0f766e]"
      >
        Apply via email
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackStudioEvent('apply_click', { role: roleId, channel: 'whatsapp' })}
        className="inline-flex items-center px-4 py-2 min-h-[44px] rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#0f766e] hover:text-[#0f766e] transition-colors"
      >
        WhatsApp
      </a>
    </div>
  );
};
