import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, MessageCircle, Sparkles } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { formatWhatsAppUrl } from '../lib/whatsapp';

export const AboutPage: React.FC = () => {
  const { db } = useCMS();
  const { about, teachers, settings } = db;

  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 bg-[#12231D] text-[#FAF7F2] overflow-hidden">
        <img
          src={about.heroImage}
          alt={settings.schoolName}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12231D] via-[#12231D]/70 to-[#12231D]/50" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#C6A15B]/40 text-xs uppercase tracking-[0.22em] text-[#C6A15B] font-semibold">
            <Mountain className="w-3.5 h-3.5" /> {about.eyebrow}
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-white leading-tight">
            {about.title}
          </h1>
          <p className="text-base sm:text-lg text-[#FAF7F2]/85 max-w-3xl mx-auto leading-relaxed">
            {about.subtitle}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
              Himalayan Sanctuary
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] leading-tight">
              {about.storyTitle}
            </h2>
            <div className="space-y-4 text-base text-[#1E2421]/80 leading-relaxed">
              {about.storyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="p-8 rounded-3xl bg-[#1B342B] text-[#FAF7F2] shadow-xl border border-[#C6A15B]/30 space-y-4">
              <Sparkles className="w-6 h-6 text-[#C6A15B]" />
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                {about.lineageTitle}
              </h3>
              <blockquote className="font-editorial italic text-xl text-[#C6A15B] leading-relaxed border-l-2 border-[#C6A15B] pl-4">
                {about.lineageQuote}
              </blockquote>
              <p className="text-sm text-[#FAF7F2]/80 leading-relaxed">
                {about.lineageDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Highlights */}
      <section className="py-16 bg-[#EFE9DE]/60 border-y border-[#1B342B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
              Life at the Ashram
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] mt-1">
              Our Himalayan Campus Sanctuary
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.campusHighlights.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-[#1B342B]/10 shadow-xs space-y-2"
              >
                <div className="text-xs font-bold text-[#C86D3B]">0{idx + 1}</div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">{item.title}</h3>
                <p className="text-sm text-[#1E2421]/75 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Faculty Directory */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
            Teachers & Vaidyas
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] mt-1">
            Our Guiding Faculty
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {teachers.map((t) => (
            <div
              key={t.id}
              className="rounded-3xl bg-white border border-[#1B342B]/10 overflow-hidden shadow-sm flex flex-col"
            >
              <div className="h-60 overflow-hidden relative">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#12231D]/85 text-[#C6A15B] text-[11px] font-semibold">
                  {t.experience}
                </span>
              </div>
              <div className="p-6 space-y-2 flex-1">
                <div className="text-xs font-semibold text-[#C86D3B]">{t.role}</div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">{t.name}</h3>
                <div className="text-xs font-medium text-[#1B342B]/70">{t.specialty}</div>
                <p className="text-sm text-[#1E2421]/75 leading-relaxed pt-2">{t.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center flex flex-wrap justify-center gap-4">
          <Link
            to="/courses/200-hours-yoga-ttc-program"
            className="inline-flex items-center gap-2 bg-[#1B342B] text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#12231D] transition-colors"
          >
            Explore 200-Hour TTC <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={formatWhatsAppUrl(
              settings.whatsappNumber,
              `Namaste ${settings.schoolName}! I would love to talk to your team after reading your About story.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> Message on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};
