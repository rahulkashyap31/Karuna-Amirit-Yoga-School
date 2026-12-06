import React, { useEffect, useState } from 'react';
import { Code2, Github, MessageCircle, Phone, X } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { formatWhatsAppUrl } from '../lib/whatsapp';

export const DeveloperPopup: React.FC = () => {
  const { db } = useCMS();
  const { settings } = db;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!settings.showDeveloperPopup) return;
    const dismissed = sessionStorage.getItem('karuna_dev_popup_dismissed');
    if (dismissed === '1') return;

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [settings.showDeveloperPopup]);

  if (!visible || !settings.showDeveloperPopup) return null;

  const dismiss = () => {
    sessionStorage.setItem('karuna_dev_popup_dismissed', '1');
    setVisible(false);
  };

  return (
    <div className="fixed bottom-5 left-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] animate-[fadeIn_0.4s_ease-out]">
      <div className="bg-[#12231D] text-[#FAF7F2] rounded-2xl shadow-2xl border border-[#C6A15B]/45 overflow-hidden">
        <div className="px-5 py-3.5 bg-[#1B342B] flex items-center justify-between border-b border-[#C6A15B]/25">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C6A15B]">
            <Code2 className="w-4 h-4" />
            <span>Developer Information</span>
          </div>
          <button
            type="button"
            aria-label="Close developer information"
            onClick={dismiss}
            className="p-1 rounded-lg hover:bg-white/10 text-[#FAF7F2]/80 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-3">
          <p className="text-xs text-[#FAF7F2]/85 leading-relaxed">
            If you wish to develop this website further or customize features, contact me:
          </p>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10 space-y-2">
            <div className="text-sm font-semibold text-white">
              Developer: <span className="text-[#C6A15B]">{settings.developerName}</span>
            </div>
            <a
              href={settings.developerGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-sky-300 hover:text-sky-200 underline underline-offset-2 break-all"
            >
              <Github className="w-3.5 h-3.5 shrink-0" />
              {settings.developerGithub}
            </a>
            <div className="text-xs text-[#FAF7F2]/85 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Call / WhatsApp: Contact {settings.developerPhone}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <a
              href={formatWhatsAppUrl(
                settings.developerPhone,
                `Hi ${settings.developerName}, I would like to discuss developing the ${settings.schoolName} website further.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white py-2 px-3 rounded-xl text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp {settings.developerPhone}
            </a>
            <a
              href={`tel:${settings.developerPhone}`}
              className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white py-2 px-3 rounded-xl text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Call
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
