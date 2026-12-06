import React, { useState } from 'react';
import {
  Check,
  Cloud,
  Database,
  Download,
  ExternalLink,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { BlogPost, InquiryRecord } from '../types/cms';
import { testSupabaseConnection } from '../lib/db';

/* ================= BLOG POSTS EDITOR ================= */
export const WPBlogEditor: React.FC = () => {
  const { db, upsertBlog, deleteBlog } = useCMS();
  const [selectedId, setSelectedId] = useState(db.blogs[0]?.id || '');
  const current = db.blogs.find((b) => b.id === selectedId) || db.blogs[0];
  const [draft, setDraft] = useState<BlogPost>(current);
  const [saved, setSaved] = useState(false);

  const pick = (b: BlogPost) => {
    setSelectedId(b.id);
    setDraft(JSON.parse(JSON.stringify(b)));
    setSaved(false);
  };

  const createNew = async () => {
    const slug = `himalayan-reflection-${Date.now().toString().slice(-4)}`;
    const post: BlogPost = {
      id: `blog-${Date.now()}`,
      slug,
      title: 'New Himalayan Wisdom Post',
      category: 'Himalayan Sadhana',
      author: db.teachers[0]?.name || 'Karuna Amrit Faculty',
      readTime: '5 min read',
      publishedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      featuredImage: './images/hero-himalaya-shala.jpg',
      excerpt: 'Write a short inspiring summary here...',
      content: ['Write your full Himalayan reflection paragraph by paragraph here.'],
      tags: ['Himalayas', 'Yoga'],
      status: 'published',
    };
    await upsertBlog(post);
    pick(post);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await upsertBlog(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-[#1d2327]">Posts (Blogs — {db.blogs.length})</h2>
          <p className="text-xs text-slate-500">
            All published posts appear automatically in the Blog Mega Menu and Journal pages.
          </p>
        </div>
        <button
          type="button"
          onClick={createNew}
          className="inline-flex items-center gap-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white px-3.5 py-2 rounded text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Post
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded divide-y divide-slate-100">
          {db.blogs.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => pick(b)}
              className={`w-full text-left p-3.5 text-xs cursor-pointer ${
                draft?.id === b.id ? 'bg-blue-50 border-l-4 border-[#2271b1]' : 'hover:bg-slate-50'
              }`}
            >
              <div className="text-[10px] font-bold uppercase text-[#C86D3B]">{b.category}</div>
              <div className="font-semibold text-[#1d2327] mt-0.5">{b.title}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{b.publishedAt}</div>
            </button>
          ))}
        </div>

        {draft && (
          <form
            onSubmit={handleSave}
            className="lg:col-span-8 bg-white border border-slate-200 rounded p-5 space-y-4 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="font-bold text-sm text-[#1d2327]">Post Editor</div>
              <div className="flex items-center gap-2">
                <a
                  href={`#/blog/${draft.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-slate-300 font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> View Post
                </a>
                {db.blogs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      void deleteBlog(draft.id);
                      const rem = db.blogs.filter((x) => x.id !== draft.id);
                      if (rem[0]) pick(rem[0]);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-red-200 text-red-600 font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Trash
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#2271b1] text-white px-4 py-1.5 rounded font-semibold cursor-pointer"
                >
                  {saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  {saved ? 'Saved!' : 'Publish / Update'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Post Title</label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Slug</label>
                <input
                  type="text"
                  value={draft.slug}
                  onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Category</label>
                <input
                  type="text"
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Author</label>
                <input
                  type="text"
                  value={draft.author}
                  onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Featured Image URL</label>
                <input
                  type="text"
                  value={draft.featuredImage}
                  onChange={(e) => setDraft({ ...draft, featuredImage: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Excerpt</label>
              <textarea
                rows={2}
                value={draft.excerpt}
                onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Article Body (Separate paragraphs with blank lines)</label>
              <textarea
                rows={8}
                value={draft.content.join('\n\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    content: e.target.value
                      .split(/\n\n+/)
                      .map((p) => p.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

/* ================= PAGES & MEGA MENU EDITOR ================= */
export const WPPagesEditor: React.FC = () => {
  const { db, updateDatabase } = useCMS();
  const [pageTab, setPageTab] = useState<'home' | 'about' | 'contact' | 'megamenu' | 'teachers'>('home');
  const [homeDraft, setHomeDraft] = useState(db.home);
  const [aboutDraft, setAboutDraft] = useState(db.about);
  const [contactDraft, setContactDraft] = useState(db.contact);
  const [megaDraft, setMegaDraft] = useState(db.megaMenu);
  const [teachersDraft, setTeachersDraft] = useState(db.teachers);
  const [saved, setSaved] = useState(false);

  const saveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateDatabase((prev) => ({
      ...prev,
      home: homeDraft,
      about: aboutDraft,
      contact: contactDraft,
      megaMenu: megaDraft,
      teachers: teachersDraft,
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form onSubmit={saveAll} className="space-y-5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-[#1d2327]">Pages, Faculty & Mega Menu</h2>
          <p className="text-xs text-slate-500">
            Customize every headline, image, story, teacher bio, and mega menu promo card.
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white px-4 py-2 rounded font-semibold cursor-pointer"
        >
          {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? 'Changes Saved!' : 'Save All Page Changes'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'home', label: 'Home Page' },
          { id: 'about', label: 'About Page' },
          { id: 'contact', label: 'Contact Page' },
          { id: 'megamenu', label: 'Mega Menu Promos' },
          { id: 'teachers', label: `Teachers (${teachersDraft.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setPageTab(t.id as typeof pageTab)}
            className={`px-3.5 py-2 rounded font-semibold border cursor-pointer ${
              pageTab === t.id
                ? 'bg-[#2271b1] text-white border-[#2271b1]'
                : 'bg-white text-[#1d2327] border-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {pageTab === 'home' && (
        <div className="bg-white border border-slate-200 rounded p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Hero Eyebrow</label>
              <input
                type="text"
                value={homeDraft.heroEyebrow}
                onChange={(e) => setHomeDraft({ ...homeDraft, heroEyebrow: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Hero Image Path / URL</label>
              <input
                type="text"
                value={homeDraft.heroImage}
                onChange={(e) => setHomeDraft({ ...homeDraft, heroImage: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1">Hero Main Headline</label>
            <input
              type="text"
              value={homeDraft.heroTitle}
              onChange={(e) => setHomeDraft({ ...homeDraft, heroTitle: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm font-semibold"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Hero Subtitle</label>
            <textarea
              rows={2}
              value={homeDraft.heroSubtitle}
              onChange={(e) => setHomeDraft({ ...homeDraft, heroSubtitle: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
            <div>
              <label className="block font-semibold mb-1">Philosophy Headline</label>
              <input
                type="text"
                value={homeDraft.philosophyTitle}
                onChange={(e) => setHomeDraft({ ...homeDraft, philosophyTitle: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">CTA Banner Title</label>
              <input
                type="text"
                value={homeDraft.ctaBannerTitle}
                onChange={(e) => setHomeDraft({ ...homeDraft, ctaBannerTitle: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
          </div>
        </div>
      )}

      {pageTab === 'about' && (
        <div className="bg-white border border-slate-200 rounded p-5 space-y-4">
          <div>
            <label className="block font-semibold mb-1">About Hero Title</label>
            <input
              type="text"
              value={aboutDraft.title}
              onChange={(e) => setAboutDraft({ ...aboutDraft, title: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">About Subtitle</label>
            <textarea
              rows={2}
              value={aboutDraft.subtitle}
              onChange={(e) => setAboutDraft({ ...aboutDraft, subtitle: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Ashram Story Paragraphs</label>
            <textarea
              rows={5}
              value={aboutDraft.storyParagraphs.join('\n\n')}
              onChange={(e) =>
                setAboutDraft({
                  ...aboutDraft,
                  storyParagraphs: e.target.value.split(/\n\n+/).filter(Boolean),
                })
              }
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Lineage Quote</label>
            <input
              type="text"
              value={aboutDraft.lineageQuote}
              onChange={(e) => setAboutDraft({ ...aboutDraft, lineageQuote: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
        </div>
      )}

      {pageTab === 'contact' && (
        <div className="bg-white border border-slate-200 rounded p-5 space-y-4">
          <div>
            <label className="block font-semibold mb-1">Contact Title</label>
            <input
              type="text"
              value={contactDraft.title}
              onChange={(e) => setContactDraft({ ...contactDraft, title: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Ashram Hours</label>
            <input
              type="text"
              value={contactDraft.campusHours}
              onChange={(e) => setContactDraft({ ...contactDraft, campusHours: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Nearest Airport</label>
              <input
                type="text"
                value={contactDraft.nearestAirport}
                onChange={(e) => setContactDraft({ ...contactDraft, nearestAirport: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Nearest Railway</label>
              <input
                type="text"
                value={contactDraft.nearestRailway}
                onChange={(e) => setContactDraft({ ...contactDraft, nearestRailway: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
          </div>
        </div>
      )}

      {pageTab === 'megamenu' && (
        <div className="bg-white border border-slate-200 rounded p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { k: 'teacherTrainingPromoTitle', d: 'teacherTrainingPromoDesc', label: 'Teacher Training Promo' },
            { k: 'therapyPromoTitle', d: 'therapyPromoDesc', label: 'Therapy Promo' },
            { k: 'hybridPromoTitle', d: 'hybridPromoDesc', label: 'Hybrid & Online Promo' },
            { k: 'specializedPromoTitle', d: 'specializedPromoDesc', label: 'Specialized Promo' },
            { k: 'retreatsPromoTitle', d: 'retreatsPromoDesc', label: 'Retreats Promo' },
          ].map((item) => (
            <div key={item.k} className="p-3 border border-slate-200 rounded bg-slate-50 space-y-2">
              <div className="font-bold text-[#1d2327]">{item.label}</div>
              <input
                type="text"
                value={megaDraft[item.k as keyof typeof megaDraft]}
                onChange={(e) => setMegaDraft({ ...megaDraft, [item.k]: e.target.value })}
                className="w-full border border-slate-300 rounded px-2.5 py-1.5"
              />
              <textarea
                rows={2}
                value={megaDraft[item.d as keyof typeof megaDraft]}
                onChange={(e) => setMegaDraft({ ...megaDraft, [item.d]: e.target.value })}
                className="w-full border border-slate-300 rounded px-2.5 py-1.5"
              />
            </div>
          ))}
        </div>
      )}

      {pageTab === 'teachers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teachersDraft.map((t, idx) => (
            <div key={t.id} className="bg-white border border-slate-200 rounded p-4 space-y-2">
              <input
                type="text"
                value={t.name}
                onChange={(e) => {
                  const next = [...teachersDraft];
                  next[idx] = { ...t, name: e.target.value };
                  setTeachersDraft(next);
                }}
                className="w-full border border-slate-300 rounded px-2.5 py-1.5 font-bold"
              />
              <input
                type="text"
                value={t.role}
                onChange={(e) => {
                  const next = [...teachersDraft];
                  next[idx] = { ...t, role: e.target.value };
                  setTeachersDraft(next);
                }}
                className="w-full border border-slate-300 rounded px-2.5 py-1.5"
              />
              <textarea
                rows={2}
                value={t.bio}
                onChange={(e) => {
                  const next = [...teachersDraft];
                  next[idx] = { ...t, bio: e.target.value };
                  setTeachersDraft(next);
                }}
                className="w-full border border-slate-300 rounded px-2.5 py-1.5"
              />
            </div>
          ))}
        </div>
      )}
    </form>
  );
};

/* ================= INQUIRIES MANAGER ================= */
export const WPInquiriesManager: React.FC = () => {
  const { db, updateInquiryStatus } = useCMS();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-[#1d2327]">
          Admissions Inquiries ({db.inquiries.length})
        </h2>
        <p className="text-xs text-slate-500">
          Every inquiry submitted on the site is logged here and redirected to WhatsApp (+91 {db.settings.whatsappNumber}).
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded shadow-xs overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="px-4 py-3">Applicant</th>
              <th className="px-4 py-3">Program & Batch</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {db.inquiries.map((inq) => (
              <tr key={inq.id}>
                <td className="px-4 py-3">
                  <div className="font-bold text-[#1d2327]">{inq.name}</div>
                  <div className="text-slate-500">{inq.phone || inq.email}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold">{inq.courseTitle}</div>
                  <div className="text-slate-500">
                    {inq.batchDate} • {inq.accommodation}
                  </div>
                </td>
                <td className="px-4 py-3 max-w-xs text-slate-600">{inq.message || '—'}</td>
                <td className="px-4 py-3">
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      void updateInquiryStatus(inq.id, e.target.value as InquiryRecord['status'])
                    }
                    className="border border-slate-300 rounded px-2 py-1 text-xs"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="enrolled">Enrolled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ================= SETTINGS & SUPABASE DATABASE ================= */
export const WPSettingsAndDatabase: React.FC = () => {
  const {
    db,
    dbMode,
    updateDatabase,
    syncPushSupabase,
    syncPullSupabase,
    resetToDefaults,
    importJson,
  } = useCMS();

  const [form, setForm] = useState(db.settings);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [busy, setBusy] = useState(false);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateDatabase((prev) => ({ ...prev, settings: form }));
    setStatusMsg('General, WhatsApp & Developer settings saved to database!');
  };

  const handleTestSupabase = async () => {
    setBusy(true);
    await updateDatabase((prev) => ({ ...prev, settings: form }));
    const res = await testSupabaseConnection(form.supabaseUrl, form.supabaseAnonKey);
    setStatusMsg(res.message);
    setBusy(false);
  };

  const handlePushCloud = async () => {
    setBusy(true);
    await updateDatabase((prev) => ({ ...prev, settings: form }));
    const res = await syncPushSupabase();
    setStatusMsg(res.message);
    setBusy(false);
  };

  const handlePullCloud = async () => {
    setBusy(true);
    const res = await syncPullSupabase();
    setStatusMsg(res.message);
    setBusy(false);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `karuna-amrit-db-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadSiteConfig = () => {
    const payload = {
      supabaseUrl: form.supabaseUrl,
      supabaseAnonKey: form.supabaseAnonKey,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadSeedOverride = () => {
    const snapshot = {
      ...db,
      settings: {
        ...form,
        supabaseUrl: '',
        supabaseAnonKey: '',
      },
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'seed-override.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await importJson(text);
    setStatusMsg(res.message);
  };

  return (
    <div className="space-y-6 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-[#1d2327]">
            Settings & Cloud Database ({dbMode})
          </h2>
          <p className="text-xs text-slate-500">
            Configure school identity, WhatsApp number, Developer 5s popup, Admin credentials, and live Supabase PostgreSQL sync for Netlify & GitHub Pages.
          </p>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded bg-blue-50 border border-blue-200 text-[#1d2327] font-semibold">
          {statusMsg}
        </div>
      )}

      <form onSubmit={saveSettings} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General School & WhatsApp */}
        <div className="bg-white border border-slate-200 rounded p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#1d2327] border-b border-slate-200 pb-2">
            General School & WhatsApp Settings
          </h3>
          <div>
            <label className="block font-semibold mb-1">School Name</label>
            <input
              type="text"
              value={form.schoolName}
              onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Tagline / Location</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">WhatsApp Number (All Inquiries)</label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2 font-bold text-emerald-700"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1">Announcement Strip</label>
            <input
              type="text"
              value={form.heroAnnouncement}
              onChange={(e) => setForm({ ...form, heroAnnouncement: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Ashram Address</label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Admin Username</label>
              <input
                type="text"
                value={form.adminUsername}
                onChange={(e) => setForm({ ...form, adminUsername: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Admin Password</label>
              <input
                type="text"
                value={form.adminPassword}
                onChange={(e) => setForm({ ...form, adminPassword: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-[#2271b1] hover:bg-[#135e96] text-white px-5 py-2 rounded font-semibold cursor-pointer"
          >
            Save Settings
          </button>
        </div>

        {/* Developer Popup & Supabase Cloud DB */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#1d2327] border-b border-slate-200 pb-2">
              5-Second Developer Info Banner
            </h3>
            <label className="flex items-center gap-2 font-semibold">
              <input
                type="checkbox"
                checked={form.showDeveloperPopup}
                onChange={(e) => setForm({ ...form, showDeveloperPopup: e.target.checked })}
              />
              Show Developer Contact Popup after 5 seconds
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Developer Name</label>
                <input
                  type="text"
                  value={form.developerName}
                  onChange={(e) => setForm({ ...form, developerName: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Call / WhatsApp</label>
                <input
                  type="text"
                  value={form.developerPhone}
                  onChange={(e) => setForm({ ...form, developerPhone: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-1">GitHub URL</label>
              <input
                type="text"
                value={form.developerGithub}
                onChange={(e) => setForm({ ...form, developerGithub: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#1d2327] border-b border-slate-200 pb-2 flex items-center gap-2">
              <Database className="w-4 h-4 text-[#2271b1]" />
              Supabase Cloud PostgreSQL (For Live Multi-Device Sync)
            </h3>
            <p className="text-[11px] text-slate-500">
              Run <code>supabase/schema.sql</code> in Supabase SQL Editor, then enter your Project URL & Anon Key so changes and Mobile QR Attendance sync across all devices on Netlify/GitHub Pages.
            </p>
            <div>
              <label className="block font-semibold mb-1">Supabase Project URL</label>
              <input
                type="url"
                value={form.supabaseUrl}
                onChange={(e) => setForm({ ...form, supabaseUrl: e.target.value })}
                placeholder="https://xyzcompany.supabase.co"
                className="w-full border border-slate-300 rounded px-3 py-2 font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Supabase Anon Key</label>
              <input
                type="password"
                value={form.supabaseAnonKey}
                onChange={(e) => setForm({ ...form, supabaseAnonKey: e.target.value })}
                placeholder="eyJhbGciOi..."
                className="w-full border border-slate-300 rounded px-3 py-2 font-mono"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={handleTestSupabase}
                className="px-3 py-1.5 rounded bg-slate-800 text-white font-semibold cursor-pointer"
              >
                Test Connection
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handlePushCloud}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#2271b1] text-white font-semibold cursor-pointer"
              >
                <Cloud className="w-3.5 h-3.5" /> Push Local → Supabase
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handlePullCloud}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-emerald-600 text-white font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Pull Supabase → Local
              </button>
            </div>
          </div>

          {/* Local Backup, GitHub Pages Export & Reset */}
          <div className="bg-white border border-slate-200 rounded p-5 space-y-3">
            <div className="text-xs font-bold text-[#1d2327]">
              GitHub Pages Static Publish & Backup
            </div>
            <p className="text-[11px] text-slate-500">
              To bake your admin edits or Supabase keys directly into GitHub Pages without rebuilding, place <code>site-config.json</code> or <code>seed-override.json</code> inside <code>public/</code> (or root of your <code>gh-pages</code> upload).
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-slate-300 font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Export JSON DB
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSiteConfig}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-slate-300 font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download site-config.json
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSeedOverride}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-slate-300 font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download seed-override.json
                </button>
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-slate-300 font-semibold hover:bg-slate-50 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" /> Import JSON DB
                  <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
                </label>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all database content back to Himalayan default seed?')) {
                    void resetToDefaults();
                    setStatusMsg('Database reset to defaults.');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-red-200 text-red-600 font-semibold hover:bg-red-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Seed DB
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
