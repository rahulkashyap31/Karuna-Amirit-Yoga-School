import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Plane, Train } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { WhatsAppInquiryForm } from '../components/WhatsAppInquiryForm';
import { formatWhatsAppUrl } from '../lib/whatsapp';

export const ContactPage: React.FC = () => {
  const { db } = useCMS();
  const { contact, settings } = db;

  return (
    <div className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
            {contact.eyebrow}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1B342B]">
            {contact.title}
          </h1>
          <p className="text-base text-[#1E2421]/75 leading-relaxed">{contact.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#1B342B] text-[#FAF7F2] shadow-xl border border-[#C6A15B]/30 space-y-5">
              <h2 className="font-editorial text-3xl font-semibold text-[#C6A15B]">
                Himalayan Ashram Desk
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Ashram Address</div>
                    <div className="text-white/80">{settings.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Direct WhatsApp & Call</div>
                    <div className="text-emerald-300 font-semibold">{settings.phoneDisplay}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Email</div>
                    <div className="text-white/80">{settings.email}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Hours</div>
                    <div className="text-white/80">{contact.campusHours}</div>
                  </div>
                </div>
              </div>

              <a
                href={formatWhatsAppUrl(
                  settings.whatsappNumber,
                  `Namaste ${settings.schoolName}! I have an admissions question.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp Chat Now
              </a>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#1B342B]/10 space-y-4">
              <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                Reaching the Himalayas
              </h3>
              <div className="flex items-start gap-3 text-sm text-[#1E2421]/80">
                <Plane className="w-4 h-4 text-[#C86D3B] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-[#1B342B]">Nearest Airport: </span>
                  {contact.nearestAirport}
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#1E2421]/80">
                <Train className="w-4 h-4 text-[#C86D3B] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-[#1B342B]">Nearest Railway: </span>
                  {contact.nearestRailway}
                </div>
              </div>
              <p className="text-xs text-[#1E2421]/65 pt-2 border-t border-[#1B342B]/10">
                {contact.mapEmbedNote}
              </p>
            </div>
          </div>

          {/* Right WhatsApp Redirect Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-10 rounded-3xl border border-[#1B342B]/10 shadow-lg">
            <h2 className="font-editorial text-3xl font-semibold text-[#1B342B] mb-2">
              Send an Inquiry Directly to WhatsApp
            </h2>
            <p className="text-sm text-[#1E2421]/70 mb-6">
              Fill in your details below — clicking send saves your inquiry and opens WhatsApp directly with our admissions coordinator ({settings.whatsappNumber}).
            </p>
            <WhatsAppInquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
};
