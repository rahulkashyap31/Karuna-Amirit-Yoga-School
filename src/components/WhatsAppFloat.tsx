import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { formatWhatsAppUrl } from '../lib/whatsapp';

export const WhatsAppFloat: React.FC = () => {
  const { db } = useCMS();
  const { settings } = db;

  return (
    <a
      href={formatWhatsAppUrl(
        settings.whatsappNumber,
        `Namaste ${settings.schoolName}! I have a question about your Himalayan yoga programs.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all border border-white/20"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">
        WhatsApp Us ({settings.whatsappNumber})
      </span>
    </a>
  );
};
