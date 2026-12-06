import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  Clock,
  Sparkles,
  BookOpen,
  ArrowRight,
  Lock,
  Mountain,
  QrCode,
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { CourseCategoryKey } from '../types/cms';
import { formatWhatsAppUrl } from '../lib/whatsapp';

type MegaKey = CourseCategoryKey | 'blog' | null;

const CATEGORY_META: {
  key: CourseCategoryKey;
  label: string;
  tagline: string;
  image: string;
}[] = [
  {
    key: 'teacher-training',
    label: 'Teacher Training',
    tagline: 'Yoga Alliance Certified Himalayan Immersions',
    image: './images/hero-himalaya-shala.jpg',
  },
  {
    key: 'therapy',
    label: 'Therapy',
    tagline: 'Yoga Chikitsa, Ayurveda & Polyvagal Healing',
    image: './images/ayurveda-therapy.jpg',
  },
  {
    key: 'hybrid-online',
    label: 'Hybrid & Online',
    tagline: 'Global Study + Himalayan Ashram Residencies',
    image: './images/ttc-practice.jpg',
  },
  {
    key: 'specialized',
    label: 'Specialized',
    tagline: 'Sound Healing, Yin, Yoga Nidra & Ashtanga',
    image: './images/sound-healing-meditation.jpg',
  },
  {
    key: 'retreats',
    label: 'Retreats',
    tagline: 'Sacred Women’s & Ayurveda Renewal Sanctuaries',
    image: './images/retreat-sanctuary.jpg',
  },
];

export const Navbar: React.FC = () => {
  const { db } = useCMS();
  const { settings, courses, blogs, megaMenu } = db;
  const location = useLocation();

  const [activeMega, setActiveMega] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>('teacher-training');
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleEnter = (key: MegaKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setActiveMega(key);
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => setActiveMega(null), 160);
  };

  const publishedCourses = courses.filter((c) => c.status === 'published');
  const publishedBlogs = blogs.filter((b) => b.status === 'published').slice(0, 6);

  const getPromo = (key: CourseCategoryKey) => {
    switch (key) {
      case 'teacher-training':
        return { title: megaMenu.teacherTrainingPromoTitle, desc: megaMenu.teacherTrainingPromoDesc };
      case 'therapy':
        return { title: megaMenu.therapyPromoTitle, desc: megaMenu.therapyPromoDesc };
      case 'hybrid-online':
        return { title: megaMenu.hybridPromoTitle, desc: megaMenu.hybridPromoDesc };
      case 'specialized':
        return { title: megaMenu.specializedPromoTitle, desc: megaMenu.specializedPromoDesc };
      case 'retreats':
        return { title: megaMenu.retreatsPromoTitle, desc: megaMenu.retreatsPromoDesc };
    }
  };

  const whatsappDirect = formatWhatsAppUrl(
    settings.whatsappNumber,
    `Namaste ${settings.schoolName}! I would love guidance on your upcoming Himalayan yoga programs.`
  );

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#12231D] text-[#FAF7F2]/85 text-[11px] py-1.5 px-4 border-b border-[#C6A15B]/20">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <Mountain className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
            <span className="truncate">{settings.heroAnnouncement}</span>
          </div>
          <div className="flex items-center gap-4 shrink-0 whitespace-nowrap">
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C6A15B] transition-colors flex items-center gap-1.5 font-medium"
            >
              <MessageCircle className="w-3 h-3 text-emerald-400" />
              <span>{settings.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <Link
              to="/attendance-checkin"
              className="hidden sm:inline-flex items-center gap-1 hover:text-[#C6A15B] transition-colors"
            >
              <QrCode className="w-3 h-3 text-[#C6A15B]" />
              <span>QR Check-In</span>
            </Link>
            <span className="text-white/20">|</span>
            <Link
              to="/wp-admin"
              className="inline-flex items-center gap-1 text-[#C6A15B] hover:text-white transition-colors font-semibold"
            >
              <Lock className="w-3 h-3" />
              <span>WP Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        onMouseLeave={handleLeave}
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-[#1B342B]/10'
            : 'bg-[#FAF7F2] border-[#1B342B]/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-[76px]">
            {/* Compact Brand Lockup (displays full name without crowding nav) */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-10 h-10 rounded-full bg-[#1B342B] text-[#FAF7F2] flex items-center justify-center border border-[#C6A15B]/50 shadow-xs group-hover:scale-105 transition-transform shrink-0">
                <span className="font-editorial text-lg text-[#C6A15B]">ॐ</span>
              </div>
              <div className="leading-none whitespace-nowrap">
                <div className="font-editorial text-xl sm:text-[22px] font-semibold text-[#1B342B] tracking-tight">
                  {settings.schoolName.replace(/\s*Yoga School$/i, '')}
                </div>
                <div className="text-[9.5px] uppercase tracking-[0.2em] text-[#C86D3B] font-semibold mt-0.5">
                  Yoga School • {settings.tagline}
                </div>
              </div>
            </Link>

            {/* Airy Single-Line Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-1 2xl:gap-2.5">
              <Link
                to="/"
                onMouseEnter={() => setActiveMega(null)}
                className={`whitespace-nowrap px-2.5 py-2 text-[13px] font-medium transition-colors border-b-2 ${
                  location.pathname === '/'
                    ? 'text-[#C86D3B] border-[#C86D3B]'
                    : 'text-[#1E2421]/85 border-transparent hover:text-[#C86D3B]'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                onMouseEnter={() => setActiveMega(null)}
                className={`whitespace-nowrap px-2.5 py-2 text-[13px] font-medium transition-colors border-b-2 ${
                  location.pathname === '/about'
                    ? 'text-[#C86D3B] border-[#C86D3B]'
                    : 'text-[#1E2421]/85 border-transparent hover:text-[#C86D3B]'
                }`}
              >
                About
              </Link>

              {CATEGORY_META.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onMouseEnter={() => handleEnter(cat.key)}
                  onClick={() => setActiveMega(activeMega === cat.key ? null : cat.key)}
                  className={`whitespace-nowrap flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium transition-colors border-b-2 cursor-pointer ${
                    activeMega === cat.key
                      ? 'text-[#C86D3B] border-[#C86D3B]'
                      : 'text-[#1E2421]/85 border-transparent hover:text-[#C86D3B]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronDown
                    className={`w-3 h-3 opacity-70 transition-transform duration-200 ${
                      activeMega === cat.key ? 'rotate-180 text-[#C86D3B]' : ''
                    }`}
                  />
                </button>
              ))}

              <Link
                to="/contact"
                onMouseEnter={() => setActiveMega(null)}
                className={`whitespace-nowrap px-2.5 py-2 text-[13px] font-medium transition-colors border-b-2 ${
                  location.pathname === '/contact'
                    ? 'text-[#C86D3B] border-[#C86D3B]'
                    : 'text-[#1E2421]/85 border-transparent hover:text-[#C86D3B]'
                }`}
              >
                Contact
              </Link>

              <div onMouseEnter={() => handleEnter('blog')} className="relative">
                <Link
                  to="/blog"
                  className={`whitespace-nowrap flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium transition-colors border-b-2 ${
                    activeMega === 'blog' || location.pathname.startsWith('/blog')
                      ? 'text-[#C86D3B] border-[#C86D3B]'
                      : 'text-[#1E2421]/85 border-transparent hover:text-[#C86D3B]'
                  }`}
                >
                  <span>Blog</span>
                  <ChevronDown
                    className={`w-3 h-3 opacity-70 transition-transform duration-200 ${
                      activeMega === 'blog' ? 'rotate-180 text-[#C86D3B]' : ''
                    }`}
                  />
                </Link>
              </div>
            </nav>

            {/* Right CTA & Mobile Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap bg-[#1B342B] hover:bg-[#12231D] text-[#FAF7F2] px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all shadow-xs hover:shadow-md border border-[#C6A15B]/30"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Book via WhatsApp</span>
              </a>

              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                className="xl:hidden p-2.5 rounded-xl bg-[#1B342B]/10 text-[#1B342B] hover:bg-[#1B342B] hover:text-white transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP MEGA MENU PANEL */}
        {activeMega && (
          <div
            onMouseEnter={() => handleEnter(activeMega)}
            onMouseLeave={handleLeave}
            className="hidden xl:block absolute left-0 right-0 top-full bg-[#FAF7F2] border-t border-b border-[#1B342B]/12 shadow-2xl z-50"
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              {activeMega === 'blog' ? (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#1B342B]/10">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#C86D3B] font-semibold">
                        Himalayan Wisdom Journal
                      </span>
                      <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                        6 Featured Reflections on Yoga, Nervous System & Ayurveda
                      </h3>
                    </div>
                    <Link
                      to="/blog"
                      onClick={() => setActiveMega(null)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D3B] hover:text-[#1B342B]"
                    >
                      Explore All Articles <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-5">
                    {publishedBlogs.map((blog) => (
                      <Link
                        key={blog.id}
                        to={`/blog/${blog.slug}`}
                        onClick={() => setActiveMega(null)}
                        className="group flex gap-3.5 p-3 rounded-xl bg-white/80 hover:bg-white border border-[#1B342B]/10 hover:border-[#C86D3B]/40 transition-all shadow-xs hover:shadow-md"
                      >
                        <img
                          src={blog.featuredImage}
                          alt={blog.title}
                          className="w-20 h-20 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="inline-block text-[10px] uppercase tracking-wider font-semibold text-[#C86D3B] mb-1">
                            {blog.category} • {blog.readTime}
                          </span>
                          <h4 className="font-editorial text-base font-semibold text-[#1B342B] group-hover:text-[#C86D3B] line-clamp-2 leading-snug">
                            {blog.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                (() => {
                  const meta = CATEGORY_META.find((m) => m.key === activeMega)!;
                  const catCourses = publishedCourses.filter((c) => c.category === activeMega);
                  const promo = getPromo(activeMega);
                  return (
                    <div className="grid grid-cols-12 gap-8 items-stretch">
                      {/* Left Program Cards */}
                      <div className="col-span-8">
                        <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#1B342B]/10">
                          <div>
                            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C86D3B] font-semibold">
                              {meta.tagline}
                            </span>
                            <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                              {meta.label} Programs
                            </h3>
                          </div>
                          <span className="text-xs text-[#1E2421]/60 font-medium">
                            {catCourses.length} Curated Pathways
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {catCourses.map((course) => (
                            <Link
                              key={course.id}
                              to={`/courses/${course.slug}`}
                              onClick={() => setActiveMega(null)}
                              className="group p-4 rounded-xl bg-white border border-[#1B342B]/10 hover:border-[#C86D3B]/50 hover:shadow-md transition-all flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C86D3B] bg-[#C86D3B]/10 px-2.5 py-0.5 rounded-full">
                                    <Clock className="w-3 h-3" />
                                    {course.duration}
                                  </span>
                                  {course.featured && (
                                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#1B342B] bg-[#C6A15B]/25 px-2 py-0.5 rounded-full">
                                      Signature
                                    </span>
                                  )}
                                </div>
                                <h4 className="font-editorial text-lg font-semibold text-[#1B342B] group-hover:text-[#C86D3B] transition-colors leading-snug">
                                  {course.title}
                                </h4>
                                <p className="text-xs text-[#1E2421]/70 mt-1 line-clamp-2">
                                  {course.summary}
                                </p>
                              </div>
                              <div className="mt-3 pt-2 border-t border-[#1B342B]/8 flex items-center justify-between text-xs font-semibold text-[#1B342B]">
                                <span>{course.pricing[0]?.price || 'Inquire'}</span>
                                <span className="inline-flex items-center gap-1 text-[#C86D3B] group-hover:translate-x-1 transition-transform">
                                  View Curriculum <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Right Featured Himalayan Sanctuary Card */}
                      <div className="col-span-4 rounded-2xl overflow-hidden relative bg-[#1B342B] text-white flex flex-col justify-end min-h-[260px] shadow-lg">
                        <img
                          src={meta.image}
                          alt={meta.label}
                          className="absolute inset-0 w-full h-full object-cover opacity-55"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12231D] via-[#12231D]/60 to-transparent" />
                        <div className="relative p-6 space-y-3">
                          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#C6A15B] font-semibold">
                            <Sparkles className="w-3.5 h-3.5" /> Karuna Amrit Himalaya
                          </span>
                          <h4 className="font-editorial text-2xl font-semibold leading-snug">
                            {promo.title}
                          </h4>
                          <p className="text-xs text-white/85 leading-relaxed">{promo.desc}</p>
                          <a
                            href={formatWhatsAppUrl(
                              settings.whatsappNumber,
                              `Namaste! I am interested in ${meta.label} at ${settings.schoolName}. Please share dates and fees.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#C86D3B] hover:bg-[#b55e2e] text-white px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Chat on WhatsApp ({settings.whatsappNumber})
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        )}
      </header>

      {/* MOBILE OFF-CANVAS DRAWER */}
      <div
        className={`fixed inset-0 z-50 xl:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#12231D]/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[#FAF7F2] shadow-2xl flex flex-col transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Off-Canvas Header */}
          <div className="p-5 bg-[#1B342B] text-[#FAF7F2] flex items-center justify-between">
            <div>
              <div className="font-editorial text-xl font-semibold">{settings.schoolName}</div>
              <div className="text-[11px] tracking-widest uppercase text-[#C6A15B]">
                {settings.tagline} • Off-Canvas Menu
              </div>
            </div>
            <button
              type="button"
              aria-label="Close mobile menu"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Off-Canvas Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl font-semibold text-[#1B342B] hover:bg-[#EFE9DE]"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl font-semibold text-[#1B342B] hover:bg-[#EFE9DE]"
            >
              About Us
            </Link>

            {CATEGORY_META.map((cat) => {
              const isOpen = mobileAccordion === cat.key;
              const catCourses = publishedCourses.filter((c) => c.category === cat.key);
              return (
                <div key={cat.key} className="rounded-xl border border-[#1B342B]/10 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(isOpen ? null : cat.key)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-[#1B342B]"
                  >
                    <span>{cat.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-[#C86D3B]' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-3 pb-3 space-y-1.5 border-t border-[#1B342B]/8 pt-2">
                      {catCourses.map((course) => (
                        <Link
                          key={course.id}
                          to={`/courses/${course.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 rounded-lg text-sm text-[#1E2421] hover:bg-[#FAF7F2] hover:text-[#C86D3B]"
                        >
                          <div className="font-medium">{course.title}</div>
                          <div className="text-[11px] text-[#1E2421]/60">{course.duration}</div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Blog Accordion in Off-Canvas */}
            <div className="rounded-xl border border-[#1B342B]/10 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === 'blog' ? null : 'blog')}
                className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-[#1B342B]"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#C86D3B]" />
                  Blog (6 Articles)
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'blog' ? 'rotate-180 text-[#C86D3B]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'blog' && (
                <div className="px-3 pb-3 space-y-1.5 border-t border-[#1B342B]/8 pt-2">
                  {publishedBlogs.map((blog) => (
                    <Link
                      key={blog.id}
                      to={`/blog/${blog.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2 rounded-lg text-xs font-medium text-[#1E2421] hover:bg-[#FAF7F2] hover:text-[#C86D3B]"
                    >
                      {blog.title}
                    </Link>
                  ))}
                  <Link
                    to="/blog"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-xs font-bold text-[#C86D3B]"
                  >
                    View All Blogs →
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl font-semibold text-[#1B342B] hover:bg-[#EFE9DE]"
            >
              Contact
            </Link>
            <Link
              to="/attendance-checkin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-[#1B342B] bg-[#EFE9DE]/70"
            >
              <QrCode className="w-4 h-4 text-[#C86D3B]" />
              Mobile QR Attendance Check-In
            </Link>
            <Link
              to="/wp-admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-white bg-[#1B342B]"
            >
              <Lock className="w-4 h-4 text-[#C6A15B]" />
              WordPress Admin Dashboard
            </Link>
          </div>

          {/* Off-Canvas Footer */}
          <div className="p-4 border-t border-[#1B342B]/10 bg-white">
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#C86D3B] text-white py-3 rounded-xl font-semibold text-sm shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Admissions ({settings.whatsappNumber})
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};
