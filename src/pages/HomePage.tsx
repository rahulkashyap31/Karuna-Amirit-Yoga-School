import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Heart,
  MapPin,
  MessageCircle,
  Mountain,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { CourseCategoryKey } from '../types/cms';
import { formatWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppInquiryForm } from '../components/WhatsAppInquiryForm';

const TABS: { key: CourseCategoryKey; label: string }[] = [
  { key: 'teacher-training', label: 'Teacher Training (4)' },
  { key: 'therapy', label: 'Therapy & Ayurveda (4)' },
  { key: 'hybrid-online', label: 'Hybrid & Online (3)' },
  { key: 'specialized', label: 'Specialized (4)' },
  { key: 'retreats', label: 'Retreats (2)' },
];

export const HomePage: React.FC = () => {
  const { db } = useCMS();
  const { home, settings, courses, teachers, testimonials, blogs, gallery } = db;
  const [activeTab, setActiveTab] = useState<CourseCategoryKey>('teacher-training');

  const publishedCourses = courses.filter((c) => c.status === 'published');
  const filteredCourses = publishedCourses.filter((c) => c.category === activeTab);
  const publishedBlogs = blogs.filter((b) => b.status === 'published').slice(0, 6);

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[86vh] flex items-center bg-[#12231D] text-[#FAF7F2]">
        <img
          src={home.heroImage}
          alt={settings.schoolName}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12231D]/95 via-[#12231D]/75 to-[#12231D]/30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C6A15B]/40 text-xs uppercase tracking-[0.2em] text-[#C6A15B] font-semibold">
              <Mountain className="w-3.5 h-3.5" />
              <span>{home.heroEyebrow}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.06] text-white">
              {home.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed max-w-2xl">
              {home.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 bg-[#C86D3B] hover:bg-[#b55e2e] text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-xl hover:shadow-2xl transition-all"
              >
                <span>{home.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={formatWhatsAppUrl(
                  settings.whatsappNumber,
                  `Namaste ${settings.schoolName}! I would like to learn more about your upcoming Himalayan programs.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-7 py-3.5 rounded-full text-sm font-semibold transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>{home.heroSecondaryCta} ({settings.whatsappNumber})</span>
              </a>
            </div>

            {/* Trust Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/15">
              {home.stats.map((stat, i) => (
                <div key={i}>
                  <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#C6A15B]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#FAF7F2]/75 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY & THREE PILLARS */}
      <section className="py-20 sm:py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#1B342B]/10 aspect-[4/3]">
                <img
                  src={home.philosophyImage}
                  alt="Himalayan Yoga Practice"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#1B342B] text-[#FAF7F2] p-6 rounded-2xl shadow-xl max-w-xs border border-[#C6A15B]/30">
                <div className="flex items-center gap-2 text-[#C6A15B] text-xs uppercase tracking-widest font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5" /> {settings.tagline}
                </div>
                <div className="font-editorial text-xl font-semibold">
                  Small Cohorts • Pure Cedar Air • Living Tradition
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                {home.philosophyEyebrow}
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] leading-tight">
                {home.philosophyTitle}
              </h2>
              <p className="text-base text-[#1E2421]/80 leading-relaxed">{home.philosophyBody}</p>

              <div className="space-y-4 pt-2">
                {home.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-[#1B342B]/10 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="text-[11px] uppercase tracking-widest text-[#C86D3B] font-semibold">
                      {pillar.subtitle}
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1B342B] mt-0.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#1E2421]/75 mt-1">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL 17 PROGRAMS EXPLORER */}
      <section id="programs" className="py-20 sm:py-24 bg-[#EFE9DE]/60 border-y border-[#1B342B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
              Sacred Curriculum Pathways
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B]">
              Trainings, Therapies & Retreats in the Himalayas
            </h2>
            <p className="text-sm sm:text-base text-[#1E2421]/75">
              Choose your path — from 100 to 500-Hour Teacher Trainings to Clinical Yoga Therapy, 1-Year Ayurveda, Sound Healing, and Soulful Mountain Retreats.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[#1B342B] text-[#FAF7F2] shadow-md border border-[#C6A15B]/40'
                    : 'bg-white text-[#1B342B] hover:bg-[#1B342B]/10 border border-[#1B342B]/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Program Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group bg-white rounded-3xl overflow-hidden border border-[#1B342B]/10 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={course.heroImage}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12231D]/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#FAF7F2]/95 text-[#1B342B] text-[11px] font-semibold shadow-xs">
                      {course.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#C6A15B]" /> {course.duration}
                    </span>
                    <span className="font-semibold text-[#C6A15B]">
                      {course.pricing[0]?.price}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#C86D3B] font-semibold mb-1">
                      {course.certification}
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1B342B] group-hover:text-[#C86D3B] transition-colors leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-sm text-[#1E2421]/75 mt-2 leading-relaxed">
                      {course.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1B342B]/10 flex items-center justify-between gap-3">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B342B] hover:text-[#C86D3B] transition-colors"
                    >
                      <span>View Syllabus & Dates</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={formatWhatsAppUrl(
                        settings.whatsappNumber,
                        `Namaste! I am interested in *${course.title}* at ${settings.schoolName}. Please share batch availability & details.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-full bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white transition-colors"
                      title="Inquire via WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HIMALAYAN SANCTUARY GALLERY */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                Ashram Life & Environment
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] mt-1">
                Inside Our Himalayan Sanctuary
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B342B] hover:text-[#C86D3B]"
            >
              Read Our Ashram Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {gallery.map((item, idx) => (
              <div
                key={item.id}
                className={`group relative rounded-2xl overflow-hidden shadow-md ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-2 h-72 sm:h-80' : 'h-72 sm:h-80'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12231D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-[#C6A15B] font-semibold">
                    {item.category}
                  </span>
                  <h4 className="font-editorial text-xl font-semibold">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FACULTY / TEACHERS */}
      <section className="py-20 bg-[#1B342B] text-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] font-semibold">
              Guided By Living Lineage
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold">
              Meet Your Himalayan Teachers & Vaidyas
            </h2>
            <p className="text-sm text-[#FAF7F2]/75">
              Dedicated acharyas, Ayurvedic physicians, and somatic therapists who walk beside you every morning on the mat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {teachers.slice(0, 3).map((teacher) => (
              <div
                key={teacher.id}
                className="rounded-3xl bg-[#12231D] border border-[#C6A15B]/25 overflow-hidden flex flex-col"
              >
                <div className="h-60 overflow-hidden relative">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#12231D]/85 backdrop-blur-sm text-[11px] font-semibold text-[#C6A15B]">
                    {teacher.experience}
                  </div>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <div className="text-xs text-[#C86D3B] font-semibold">{teacher.role}</div>
                  <h3 className="font-editorial text-2xl font-semibold text-white">{teacher.name}</h3>
                  <div className="text-xs text-[#C6A15B]/90 font-medium">{teacher.specialty}</div>
                  <p className="text-sm text-[#FAF7F2]/75 leading-relaxed pt-2">{teacher.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C6A15B]/50 text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#12231D] text-sm font-semibold transition-all"
            >
              Meet All {teachers.length} Faculty Mentors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
              Global Sangha Voices
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] mt-1">
              Reflections From Past Graduates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-7 rounded-3xl bg-white border border-[#1B342B]/10 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-1 text-[#C6A15B]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C6A15B]" />
                  ))}
                </div>
                <p className="font-editorial text-xl italic text-[#1B342B] leading-relaxed">
                  “{t.quote}”
                </p>
                <div className="pt-2 border-t border-[#1B342B]/8 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#1B342B]">{t.name}</span>
                    <span className="text-[#1E2421]/60"> • {t.country}</span>
                  </div>
                  <span className="text-[#C86D3B] font-semibold">{t.program}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 6 FEATURED BLOG ARTICLES */}
      <section className="py-20 bg-[#EFE9DE]/55 border-y border-[#1B342B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
                Himalayan Wisdom Journal
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] mt-1">
                Insights on Yoga, Nervous System & Ayurveda
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C86D3B] hover:text-[#1B342B]"
            >
              Read All Blogs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {publishedBlogs.map((blog) => (
              <Link
                key={blog.id}
                to={`/blog/${blog.slug}`}
                className="group bg-white rounded-3xl overflow-hidden border border-[#1B342B]/10 shadow-xs hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={blog.featuredImage}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1B342B]/90 text-[#FAF7F2] text-[11px] font-semibold">
                    {blog.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#1E2421]/60 mb-2">
                      <span>{blog.publishedAt}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1B342B] group-hover:text-[#C86D3B] leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-sm text-[#1E2421]/75 mt-2 line-clamp-2">{blog.excerpt}</p>
                  </div>
                  <div className="pt-3 border-t border-[#1B342B]/8 flex items-center justify-between text-xs font-semibold text-[#C86D3B]">
                    <span>By {blog.author}</span>
                    <span className="inline-flex items-center gap-1">
                      Read Article <BookOpen className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL WHATSAPP ADMISSIONS & INQUIRY SECTION */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#1B342B] text-[#FAF7F2] p-8 sm:p-12 lg:p-16 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-[#C6A15B]/30">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6A15B] font-semibold">
                <Sparkles className="w-4 h-4" /> Direct Himalayan Admissions
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-tight">
                {home.ctaBannerTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed">
                {home.ctaBannerSubtitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <Award className="w-4 h-4 text-[#C6A15B] mb-1.5" />
                  <div className="font-semibold">Yoga Alliance</div>
                  <div className="text-white/70">RYT-200 / 300 / 500</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <Users className="w-4 h-4 text-[#C6A15B] mb-1.5" />
                  <div className="font-semibold">Small Cohorts</div>
                  <div className="text-white/70">Max 14 Students</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <Heart className="w-4 h-4 text-[#C6A15B] mb-1.5" />
                  <div className="font-semibold">Transferable Deposit</div>
                  <div className="text-white/70">Flexible Batch Dates</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FAF7F2] text-[#1E2421] p-6 sm:p-8 rounded-2xl shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-editorial text-2xl font-semibold text-[#1B342B]">
                  Quick WhatsApp Inquiry
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  <Calendar className="w-3.5 h-3.5" /> 2027 Open
                </span>
              </div>
              <WhatsAppInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
