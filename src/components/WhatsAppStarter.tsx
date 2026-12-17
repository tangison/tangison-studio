'use client';

import React, { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { trackStudioEvent } from '@/lib/analytics';
import { TANGISON_CONTACT } from '@/lib/site';
import { buildWhatsAppUrl, validateWhatsAppMessage } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';

interface WhatsAppStarterProps {
  inputId: string;
  variant: 'footer' | 'menu';
}

const DEFAULT_WHATSAPP_MESSAGE = "Hello, I'd like to discuss a project.";

export const WhatsAppStarter: React.FC<WhatsAppStarterProps> = ({ inputId, variant }) => {
  const [waMessage, setWaMessage] = useState(DEFAULT_WHATSAPP_MESSAGE);
  const [waError, setWaError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const linkRef = useRef<HTMLAnchorElement>(null);

  const validation = validateWhatsAppMessage(waMessage);
  const whatsappUrl = buildWhatsAppUrl(waMessage);
  const isFooter = variant === 'footer';

  const handleEnterKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (validation.valid) {
      trackStudioEvent('wa_click', { source: variant });
      linkRef.current?.click();
    } else {
      setWaError(validation.error ?? 'Add a short note.');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <div className={isFooter ? 'w-full sm:max-w-sm' : 'w-full md:w-auto'}>
      <label
        htmlFor={inputId}
        className={`block ${
          isFooter ? 'text-xs font-light text-[#f8f8f7]/75 mb-1.5' : 'text-[13px] font-light text-[#f8f8f7]/80 mb-2'
        }`}
      >
        {isFooter ? `WhatsApp · ${TANGISON_CONTACT.whatsappDisplay}` : 'Chat on WhatsApp'}
      </label>

      <div
        key={shakeKey}
        className={`flex items-center ${isFooter ? 'w-full' : 'w-full sm:w-88'} ${
          waError ? 'animate-collins-shake' : ''
        }`}
      >
        <div className="relative flex items-center w-full">
          <MessageCircle
            aria-hidden="true"
            className={`text-[#f8f8f7]/70 absolute pointer-events-none ${
              isFooter ? 'w-3.5 h-3.5 left-3.5' : 'w-4 h-4 left-3.5'
            }`}
          />
          <input
            id={inputId}
            type="text"
            value={waMessage}
            onChange={(e) => {
              setWaMessage(e.target.value);
              if (waError) setWaError('');
            }}
            onKeyDown={handleEnterKey}
            aria-invalid={Boolean(waError)}
            placeholder={isFooter ? 'Start a WhatsApp note...' : 'Pre-fill your WhatsApp message...'}
            className={`bg-transparent border rounded-full font-light text-[#f8f8f7] placeholder:text-[#f8f8f7]/55 focus:outline-none w-full transition-colors min-h-[46px] ${
              isFooter ? 'text-[13px] pl-9 pr-12 py-2.5' : 'text-sm pl-10 pr-12 py-2.5'
            } ${waError ? 'border-amber-400' : 'border-white/25 focus:border-white'}`}
          />
          {validation.valid ? (
            <a
              ref={linkRef}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open WhatsApp chat with pre-filled message"
              onClick={() => trackStudioEvent('wa_click', { source: variant })}
              className={`group absolute right-0.5 inline-flex items-center justify-center rounded-full transition-colors ${
                isFooter
                  ? 'w-11 h-11 text-[#f8f8f7] hover:bg-[#0f766e] hover:text-white'
                  : 'w-11 h-11 text-white hover:bg-[#0f766e]'
              }`}
            >
              <CollinsArrow direction="right" className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              type="button"
              aria-label="Open WhatsApp chat with pre-filled message"
              onClick={() => {
                setWaError(validation.error ?? 'Add a short note.');
                setShakeKey((k) => k + 1);
              }}
              className="group absolute right-0.5 inline-flex items-center justify-center rounded-full w-11 h-11 text-[#f8f8f7]/70 hover:text-white transition-colors cursor-pointer"
            >
              <CollinsArrow direction="right" className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {waError && (
        <p className="text-xs text-amber-300 mt-1.5" role="alert">
          {waError}
        </p>
      )}
    </div>
  );
};
