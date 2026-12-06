import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle, Lock, QrCode, Mountain, Github } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { formatWhatsAppUrl } from '../lib/whatsapp';

export const Footer: React.FC = () => {
  const { db } = useCMS();
  const { settings, courses, blogs } = db;

  const ttcLinks = courses.filter((c) => c.category === 'teacher-training' && c.status === 'published');
  const therapyLinks = courses.filter(
    (c) => (c.category === 'therapy' || c.category === 'retreats') && c.status === 'published'
  );

  return (
    <footer className="bg-[#12231D] text-[#FAF7F2] border-t border-[#C6A15B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#1B342B] border border-[#C6A15B]/60 flex items-center justify-center">
                <span className="font-editorial text-xl text-[#C6A15B]">ॐ</span>
              </div>
              <div>
                <div className="font-editorial text-2xl font-semibold">{settings.schoolName}</div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#C6A15B]">
                  {settings.tagline} • Sacred Himalayan Sanctuary
                </div>
              </div>
            </div>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed">{settings.footerAbout}</p>
            <div className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <a href={`tel:${settings.whatsappNumber}`} className="hover:text-[#C6A15B]">
                  {settings.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#C6A15B]">
                  {settings.email}
                </a>
              </div>
            </div>
            <a
              href={formatWhatsAppUrl(
                settings.whatsappNumber,
                `Namaste ${settings.schoolName}! I would like to inquire about joining a Himalayan yoga program.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C86D3B] hover:bg-[#b55e2e] text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Direct WhatsApp: {settings.whatsappNumber}
            </a>
          </div>

          {/* Teacher Training Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-editorial text-xl font-semibold text-[#C6A15B]">
              Teacher Training
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75">
              {ttcLinks.map((c) => (
                <li key={c.id}>
                  <Link to={`/courses/${c.slug}`} className="hover:text-[#C6A15B] transition-colors">
                    {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/courses/200-hour-hybrid-yttc" className="hover:text-[#C6A15B] transition-colors">
                  200 Hour Hybrid YTTC
                </Link>
              </li>
              <li>
                <Link to="/courses/200-hour-online-yttc" className="hover:text-[#C6A15B] transition-colors">
                  200 Hour Online YTTC
                </Link>
              </li>
            </ul>
          </div>

          {/* Therapy & Retreats */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-editorial text-xl font-semibold text-[#C6A15B]">
              Therapy, Sound & Retreats
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75">
              {therapyLinks.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link to={`/courses/${c.slug}`} className="hover:text-[#C6A15B] transition-colors">
                    {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/courses/sound-healing-yin-yoga-ttc" className="hover:text-[#C6A15B] transition-colors">
                  Sound Healing & Yin Yoga TTC
                </Link>
              </li>
            </ul>
          </div>

          {/* Journal & Quick Access */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-editorial text-xl font-semibold text-[#C6A15B]">
              Journal & Portal
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75">
              <li>
                <Link to="/about" className="hover:text-[#C6A15B]">
                  About Ashram
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#C6A15B]">
                  Blog ({blogs.length} Articles)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C6A15B]">
                  Contact & Directions
                </Link>
              </li>
              <li>
                <Link to="/attendance-checkin" className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-white">
                  <QrCode className="w-3.5 h-3.5" /> Student QR Check-In
                </Link>
              </li>
              <li>
                <Link to="/wp-admin" className="inline-flex items-center gap-1.5 text-[#C6A15B] hover:text-white font-medium">
                  <Lock className="w-3.5 h-3.5" /> WP Admin Panel
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Developer Attribution */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <div className="flex items-center gap-2">
            <Mountain className="w-4 h-4 text-[#C6A15B]" />
            <span>
              © {new Date().getFullYear()} {settings.schoolName} ({settings.tagline}). All rights reserved.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span>Crafted by Developer {settings.developerName}</span>
            <a
              href={settings.developerGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#C6A15B] hover:text-white"
            >
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <span>•</span>
            <a
              href={formatWhatsAppUrl(
                settings.developerPhone,
                'Hi Rahul Kashyap, I saw the Karuna Amrit Yoga School website and wish to develop further.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 hover:text-white"
            >
              Call/WhatsApp: {settings.developerPhone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
