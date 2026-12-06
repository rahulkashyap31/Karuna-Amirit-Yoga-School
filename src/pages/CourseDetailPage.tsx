import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  Sun,
  Users,
  XCircle,
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { formatWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppInquiryForm } from '../components/WhatsAppInquiryForm';

export const CourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { db } = useCMS();
  const { courses, settings, teachers, gallery } = db;

  const course = courses.find((c) => c.slug === slug) || courses[0];
  const related = courses
    .filter((c) => c.id !== course.id && c.status === 'published')
    .sort((a, b) => (a.category === course.category ? -1 : 1))
    .slice(0, 3);

  const [openModule, setOpenModule] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedBatch, setSelectedBatch] = useState<string>(
    course.batches[0]?.dates || 'Upcoming Batch'
  );
  const [selectedTier, setSelectedTier] = useState<string>(
    course.pricing[0]?.name || 'Twin Room'
  );

  useEffect(() => {
    setSelectedBatch(course.batches[0]?.dates || 'Upcoming Batch');
    setSelectedTier(course.pricing[0]?.name || 'Twin Room');
    setOpenModule(0);
    setOpenFaq(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [course.id, course.batches, course.pricing]);

  const directBookingUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    `Namaste ${settings.schoolName}! I would like to reserve a seat for:\n*Program:* ${course.title}\n*Batch:* ${selectedBatch}\n*Accommodation:* ${selectedTier}\nPlease guide me with the next steps.`
  );

  return (
    <div className="bg-[#FAF7F2]">
      {/* 1. ATMOSPHERIC HERO (Inspired by Oceanic Yoga & Elevated for Himalayas) */}
      <section className="relative bg-[#12231D] text-[#FAF7F2] py-16 sm:py-24 overflow-hidden">
        <img
          src={course.heroImage}
          alt={course.title}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12231D] via-[#12231D]/75 to-[#12231D]/55" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#C6A15B] mb-6 font-medium">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>{course.categoryLabel}</span>
            <span>/</span>
            <span className="text-white/85">{course.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C86D3B]/20 border border-[#C86D3B]/50 text-[#FAF7F2] text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                {course.certification}
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08]">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-[#FAF7F2]/85 max-w-2xl leading-relaxed">
                {course.subtitle}
              </p>

              {/* Key Meta Pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm">
                  <Clock className="w-4 h-4 text-[#C6A15B]" />
                  <span>{course.duration}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm">
                  <MapPin className="w-4 h-4 text-[#C6A15B]" />
                  <span>{course.location}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm">
                  <Users className="w-4 h-4 text-[#C6A15B]" />
                  <span>{course.level}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <a
                  href={directBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-xl transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Apply via WhatsApp ({settings.whatsappNumber})
                </a>
                <a
                  href="#dates-fees"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-7 py-3.5 rounded-full text-sm font-semibold transition-all"
                >
                  <Calendar className="w-4 h-4 text-[#C6A15B]" />
                  View Dates & Tuition
                </a>
              </div>
            </div>

            {/* Hero Right Highlight Card */}
            <div className="lg:col-span-4 bg-[#FAF7F2] text-[#1E2421] rounded-3xl p-6 shadow-2xl border border-[#C6A15B]/40">
              <div className="text-[11px] uppercase tracking-widest text-[#C86D3B] font-semibold">
                Starting Tuition
              </div>
              <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B] mt-1">
                {course.pricing[0]?.price || 'Contact Us'}
              </div>
              <div className="text-xs text-[#1E2421]/65 mt-1">
                All-inclusive Himalayan stay, meals & certification • {course.pricing[0]?.deposit}
              </div>
              <div className="my-4 pt-4 border-t border-[#1B342B]/10 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#1E2421]/70">Next Batch:</span>
                  <span className="font-semibold text-[#1B342B]">{course.batches[0]?.dates}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1E2421]/70">Cohort Cap:</span>
                  <span className="font-semibold text-[#1B342B]">Max 14 Students</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1E2421]/70">Direct Desk:</span>
                  <span className="font-semibold text-emerald-700">+91 {settings.whatsappNumber}</span>
                </div>
              </div>
              <a
                href="#inquire"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1B342B] hover:bg-[#12231D] text-white py-3 rounded-xl text-xs font-semibold transition-colors"
              >
                Reserve Your Seat <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY QUICK-JUMP ANCHOR NAV */}
      <div className="sticky top-[76px] z-30 bg-white/95 backdrop-blur-md border-b border-[#1B342B]/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto">
          <div className="flex items-center gap-6 h-12 text-xs font-semibold text-[#1B342B]/80 whitespace-nowrap">
            <a href="#overview" className="hover:text-[#C86D3B] transition-colors">Overview</a>
            <a href="#highlights" className="hover:text-[#C86D3B] transition-colors">Highlights</a>
            <a href="#curriculum" className="hover:text-[#C86D3B] transition-colors">Curriculum</a>
            <a href="#schedule" className="hover:text-[#C86D3B] transition-colors">Daily Schedule</a>
            <a href="#dates-fees" className="hover:text-[#C86D3B] transition-colors">Dates & Fees</a>
            <a href="#included" className="hover:text-[#C86D3B] transition-colors">Inclusions</a>
            <a href="#faqs" className="hover:text-[#C86D3B] transition-colors">FAQs</a>
            <a href="#inquire" className="ml-auto text-[#C86D3B] hover:underline">Quick Inquiry →</a>
          </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT + STICKY BOOKING SIDEBAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT 8 COLUMNS */}
          <div className="lg:col-span-8 space-y-16">
            {/* Overview */}
            <section id="overview" className="scroll-mt-36 space-y-5">
              <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                Program Philosophy & Essence
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B]">
                Experience {course.shortTitle} in the Heart of the Himalayas
              </h2>
              <div className="space-y-4 text-base text-[#1E2421]/80 leading-relaxed">
                {course.overview.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {/* Key Highlights */}
            <section id="highlights" className="scroll-mt-36 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                  Why Karuna Amrit
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B] mt-1">
                  Program Highlights
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {course.highlights.map((hl, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-white border border-[#1B342B]/10 shadow-xs space-y-2"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#C86D3B]/15 text-[#C86D3B] flex items-center justify-center font-editorial font-bold text-lg">
                      0{i + 1}
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                      {hl.title}
                    </h3>
                    <p className="text-sm text-[#1E2421]/75 leading-relaxed">{hl.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Curriculum Modules */}
            <section id="curriculum" className="scroll-mt-36 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                  Comprehensive Syllabus
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B] mt-1">
                  Course Curriculum & Hours Breakdown
                </h2>
              </div>

              <div className="space-y-4">
                {course.curriculum.map((mod, idx) => {
                  const isOpen = openModule === idx;
                  return (
                    <div
                      key={mod.id}
                      className="rounded-2xl bg-white border border-[#1B342B]/12 overflow-hidden shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenModule(isOpen ? -1 : idx)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAF7F2]/70 transition-colors"
                      >
                        <div>
                          {mod.hours && (
                            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#C86D3B] mb-1">
                              {mod.hours}
                            </span>
                          )}
                          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1B342B]">
                            {mod.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-[#1B342B] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#C86D3B]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6 pt-2 border-t border-[#1B342B]/8 space-y-4">
                          <p className="text-sm text-[#1E2421]/80 leading-relaxed">
                            {mod.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {mod.topics.map((topic, tIdx) => (
                              <div
                                key={tIdx}
                                className="flex items-start gap-2 text-sm text-[#1B342B] bg-[#FAF7F2] px-3.5 py-2.5 rounded-xl"
                              >
                                <Check className="w-4 h-4 text-[#C86D3B] shrink-0 mt-0.5" />
                                <span>{topic}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Daily Ashram Rhythm */}
            <section id="schedule" className="scroll-mt-36 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                  A Day in the Himalayas
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B] mt-1">
                  Daily Ashram Rhythm
                </h2>
                <p className="text-sm text-[#1E2421]/75 mt-1">
                  Structured with spacious midday pauses so learning integrates deeply into body and breath.
                </p>
              </div>

              <div className="relative border-l-2 border-[#C6A15B]/50 ml-3 pl-6 space-y-6">
                {course.schedule.map((slot, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-[#1B342B] border-2 border-[#C6A15B]" />
                    <div className="p-5 rounded-2xl bg-white border border-[#1B342B]/10 shadow-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C86D3B] uppercase tracking-wider">
                          <Sun className="w-3.5 h-3.5" /> {slot.time}
                        </span>
                      </div>
                      <h4 className="font-editorial text-xl font-semibold text-[#1B342B]">
                        {slot.activity}
                      </h4>
                      <p className="text-sm text-[#1E2421]/75 mt-1">{slot.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming Dates & Pricing Tiers */}
            <section id="dates-fees" className="scroll-mt-36 space-y-10">
              {/* Batch Dates */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                    2027 Calendar
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B] mt-1">
                    Upcoming Batch Dates
                  </h2>
                </div>
                <div className="rounded-2xl bg-white border border-[#1B342B]/10 overflow-hidden shadow-xs">
                  <div className="divide-y divide-[#1B342B]/10">
                    {course.batches.map((b) => (
                      <div
                        key={b.id}
                        className="p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 hover:bg-[#FAF7F2]/60 transition-colors"
                      >
                        <div>
                          <div className="font-semibold text-sm sm:text-base text-[#1B342B] flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#C86D3B]" />
                            {b.dates}
                          </div>
                          <div className="text-xs text-[#1E2421]/60 mt-0.5">{b.format}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              b.status === 'Filling Fast'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {b.status} • {b.seatsLeft} seats left
                          </span>
                          <a
                            href={formatWhatsAppUrl(
                              settings.whatsappNumber,
                              `Namaste! I want to check seat availability for *${course.title}* batch *${b.dates}*.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-full bg-[#1B342B] hover:bg-[#C86D3B] text-white text-xs font-semibold transition-colors"
                          >
                            Book via WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                    Tuition & Sanctuary Stay
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B] mt-1">
                    Course Fees & Accommodation Options
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {course.pricing.map((tier) => (
                    <div
                      key={tier.id}
                      className={`rounded-3xl p-6 flex flex-col justify-between border transition-all ${
                        tier.badge
                          ? 'bg-[#1B342B] text-[#FAF7F2] border-[#C6A15B] shadow-xl'
                          : 'bg-white text-[#1E2421] border-[#1B342B]/12 shadow-xs'
                      }`}
                    >
                      <div>
                        {tier.badge && (
                          <span className="inline-block px-3 py-1 rounded-full bg-[#C6A15B] text-[#12231D] text-[10px] uppercase tracking-wider font-bold mb-3">
                            {tier.badge}
                          </span>
                        )}
                        <h3 className="font-editorial text-2xl font-semibold">{tier.name}</h3>
                        <div className="text-2xl sm:text-3xl font-bold mt-2 text-[#C86D3B]">
                          {tier.price}
                        </div>
                        <div
                          className={`text-xs mt-1 ${
                            tier.badge ? 'text-white/70' : 'text-[#1E2421]/60'
                          }`}
                        >
                          {tier.deposit} (Deducted from total fee)
                        </div>
                        <ul className="mt-5 space-y-2.5 text-xs">
                          {tier.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#C6A15B] shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={formatWhatsAppUrl(
                          settings.whatsappNumber,
                          `Namaste! I want to book *${course.title}* (*${tier.name}* - ${tier.price}) for batch ${selectedBatch}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-6 w-full py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          tier.badge
                            ? 'bg-[#C86D3B] hover:bg-[#b55e2e] text-white'
                            : 'bg-[#1B342B] hover:bg-[#12231D] text-white'
                        }`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Reserve This Option
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* What is Included / Not Included */}
            <section id="included" className="scroll-mt-36 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
                <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                  What Is Included
                </h3>
                <ul className="space-y-2.5 text-sm text-[#1E2421]/85">
                  {course.included.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-[#1B342B]/10 space-y-3">
                <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                  Not Included
                </h3>
                <ul className="space-y-2.5 text-sm text-[#1E2421]/75">
                  {course.notIncluded.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-[#C86D3B]/70 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Sanctuary Gallery Strip */}
            <section className="space-y-4">
              <h3 className="font-editorial text-3xl font-semibold text-[#1B342B]">
                Himalayan Ashram Sanctuary Glimpses
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {gallery.slice(0, 4).map((g) => (
                  <div key={g.id} className="h-40 rounded-2xl overflow-hidden shadow-xs">
                    <img src={g.image} alt={g.title} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </section>

            {/* Lead Teachers Strip */}
            <section className="space-y-5">
              <h3 className="font-editorial text-3xl font-semibold text-[#1B342B]">
                Your Guiding Faculty
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {teachers.slice(0, 2).map((t) => (
                  <div
                    key={t.id}
                    className="p-5 rounded-2xl bg-white border border-[#1B342B]/10 flex gap-4 items-center"
                  >
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-20 h-20 rounded-2xl object-cover shrink-0"
                    />
                    <div>
                      <div className="text-[11px] font-semibold text-[#C86D3B]">{t.role}</div>
                      <div className="font-editorial text-xl font-semibold text-[#1B342B]">{t.name}</div>
                      <div className="text-xs text-[#1E2421]/70 mt-1">{t.specialty}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section id="faqs" className="scroll-mt-36 space-y-5">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                  Clarity & Preparation
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1B342B] mt-1">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-3">
                {course.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl bg-white border border-[#1B342B]/10 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-[#1B342B] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#C86D3B]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#1E2421]/75 leading-relaxed border-t border-[#1B342B]/8 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Final Inquiry Form */}
            <section
              id="inquire"
              className="scroll-mt-36 p-6 sm:p-10 rounded-3xl bg-[#EFE9DE] border border-[#1B342B]/12"
            >
              <div className="mb-6">
                <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                  Direct WhatsApp Admissions
                </span>
                <h2 className="font-editorial text-3xl font-semibold text-[#1B342B] mt-1">
                  Inquire or Reserve {course.shortTitle}
                </h2>
                <p className="text-sm text-[#1E2421]/75 mt-1">
                  Submitting sends your message straight to our Himalayan admissions desk on WhatsApp (+91 {settings.whatsappNumber}).
                </p>
              </div>
              <WhatsAppInquiryForm
                defaultCourse={course.title}
                batches={course.batches.map((b) => b.dates)}
                accommodations={course.pricing.map((p) => p.name)}
              />
            </section>
          </div>

          {/* RIGHT 4 COLUMNS — STICKY BOOKING WIDGET */}
          <aside className="lg:col-span-4 lg:sticky lg:top-36 space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-xl border border-[#1B342B]/12 space-y-5">
              <div className="flex items-center justify-between border-b border-[#1B342B]/10 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#C86D3B] font-semibold">
                    Quick Reservation
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                    {course.shortTitle}
                  </h3>
                </div>
                <Award className="w-8 h-8 text-[#C6A15B]" />
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1B342B] mb-1">
                    Select Batch Date
                  </label>
                  <select
                    value={selectedBatch}
                    onChange={(e) => setSelectedBatch(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-[#FAF7F2] text-xs font-medium"
                  >
                    {course.batches.map((b) => (
                      <option key={b.id} value={b.dates}>
                        {b.dates} ({b.seatsLeft} seats left)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1B342B] mb-1">
                    Select Room Option
                  </label>
                  <select
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-[#FAF7F2] text-xs font-medium"
                  >
                    {course.pricing.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} — {p.price}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <a
                href={directBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-4 rounded-xl text-sm font-semibold shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Chat & Book on WhatsApp
              </a>

              <div className="text-[11px] text-center text-[#1E2421]/65">
                Instant human response • +91 {settings.whatsappNumber}
              </div>
            </div>

            {/* Compact Sidebar Form */}
            <div className="rounded-3xl bg-[#1B342B] text-[#FAF7F2] p-6 shadow-lg border border-[#C6A15B]/30 space-y-4">
              <h4 className="font-editorial text-2xl font-semibold">
                Ask a Question Directly
              </h4>
              <p className="text-xs text-[#FAF7F2]/80">
                Not sure if {course.shortTitle} fits your schedule or experience level? Send a quick note to our acharyas.
              </p>
              <a
                href={formatWhatsAppUrl(
                  settings.whatsappNumber,
                  `Namaste! Could I speak with an advisor regarding ${course.title}?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#C86D3B] hover:bg-[#b55e2e] text-white py-3 rounded-xl text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Message Acharya on WhatsApp
              </a>
            </div>
          </aside>
        </div>

        {/* RELATED COURSES */}
        <section className="mt-20 pt-14 border-t border-[#1B342B]/12">
          <h3 className="font-editorial text-3xl font-semibold text-[#1B342B] mb-8">
            Explore Related Himalayan Programs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rc) => (
              <Link
                key={rc.id}
                to={`/courses/${rc.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#1B342B]/10 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={rc.heroImage}
                    alt={rc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-[#C86D3B]">
                      {rc.duration}
                    </span>
                    <h4 className="font-editorial text-xl font-semibold text-[#1B342B] mt-1">
                      {rc.title}
                    </h4>
                  </div>
                  <div className="mt-4 text-xs font-semibold text-[#1B342B] flex items-center justify-between">
                    <span>{rc.pricing[0]?.price}</span>
                    <span className="text-[#C86D3B] inline-flex items-center gap-1">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
