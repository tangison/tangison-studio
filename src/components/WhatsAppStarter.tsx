import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { TANGISON_CONTACT } from '../data/studioData';
import { buildWhatsAppUrl, validateWhatsAppMessage } from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';

interface WhatsAppStarterProps {
  inputId: string;
  variant: 'footer' | 'menu';
}

const WHATSAPP_STARTERS = [
  {
    label: 'Rebuild Brand',
    text: 'Hello The Tangison Studio, we want to rebuild our brand identity.',
  },
  {
    label: 'New Website',
    text: 'Hello The Tangison Studio, we need a fast flagship website with WhatsApp flow.',
  },
  {
    label: 'Applied AI',
    text: 'Hello The Tangison Studio, we want practical AI tools inside our workflow.',
  },
  {
    label: 'Free Audit',
    text: 'Hello The Tangison Studio, please run a free UX and conversion audit on our site.',
  },
];

export const WhatsAppStarter: React.FC<WhatsAppStarterProps> = ({ inputId, variant }) => {
  const [waMessage, setWaMessage] = useState(
    'Hello The Tangison Studio, I would like to discuss a project.'
  );
  const [waError, setWaError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const validation = validateWhatsAppMessage(waMessage);
  const whatsappUrl = buildWhatsAppUrl(waMessage);

  return (
    <div className={variant === 'footer' ? 'max-w-md w-full' : 'w-full md:w-auto'}>
      <label
        htmlFor={inputId}
        className={`block text-[#f8f8f7]/80 ${
          variant === 'footer' ? 'text-xs mb-3' : 'text-[13px] mb-2'
        }`}
      >
        {variant === 'footer'
          ? `Chat on WhatsApp: ${TANGISON_CONTACT.whatsappDisplay}`
          : 'Chat on WhatsApp'}
      </label>

      {variant === 'footer' && (
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {WHATSAPP_STARTERS.map((preset) => {
            const selected = waMessage === preset.text;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setWaMessage(preset.text);
                  if (waError) setWaError('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#f8f8f7] text-[#140700]'
                    : 'bg-white/10 text-[#f8f8f7]/85 hover:bg-white/18 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}

      <div
        key={shakeKey}
        className={`flex items-center ${variant === 'footer' ? 'gap-2' : 'w-full sm:w-88'} ${
          waError ? 'animate-collins-shake' : ''
        }`}
      >
        <div className="relative flex items-center w-full">
          <MessageCircle
            className={`w-4 h-4 text-[#f8f8f7]/65 absolute pointer-events-none ${
              variant === 'footer' ? 'left-4' : 'left-3.5'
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
            aria-invalid={Boolean(waError)}
            placeholder={
              variant === 'footer'
                ? 'Write your WhatsApp message...'
                : 'Pre-fill your WhatsApp message...'
            }
            className={`bg-transparent border rounded-full text-sm text-[#f8f8f7] placeholder:text-[#f8f8f7]/45 focus:outline-none w-full transition-colors ${
              variant === 'footer' ? 'pl-11 pr-32 py-2.5' : 'pl-10 pr-12 py-2'
            } ${waError ? 'border-amber-400' : 'border-white/25 focus:border-white'}`}
          />
          {validation.valid ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open WhatsApp chat with pre-filled message"
              className={
                variant === 'footer'
                  ? 'group absolute right-1.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f8f8f7] text-[#140700] text-xs font-medium hover:bg-[#0d9488] hover:text-white transition-colors'
                  : 'group absolute right-1.5 p-1.5 rounded-full text-white hover:bg-[#0d9488] transition-colors'
              }
            >
              {variant === 'footer' && <span>WhatsApp</span>}
              <CollinsArrow
                direction="right"
                className={variant === 'footer' ? 'w-3.5 h-3.5' : 'w-4 h-4'}
              />
            </a>
          ) : (
            <button
              type="button"
              aria-label="Open WhatsApp chat with pre-filled message"
              onClick={() => {
                setWaError(validation.error ?? 'Add a short note.');
                setShakeKey((k) => k + 1);
              }}
              className={
                variant === 'footer'
                  ? 'group absolute right-1.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-medium cursor-pointer'
                  : 'group absolute right-1.5 p-1.5 rounded-full text-[#f8f8f7]/60 hover:text-white transition-colors cursor-pointer'
              }
            >
              {variant === 'footer' && <span>WhatsApp</span>}
              <CollinsArrow
                direction="right"
                className={variant === 'footer' ? 'w-3.5 h-3.5' : 'w-4 h-4'}
              />
            </button>
          )}
        </div>
      </div>

      {waError && (
        <p className="text-xs text-amber-300 mt-2" role="alert">
          {waError}
        </p>
      )}
    </div>
  );
};
