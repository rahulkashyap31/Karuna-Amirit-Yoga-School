import React, { useState } from 'react';
import { Check, ExternalLink, Plus, Save, Trash2 } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { CourseCategoryKey, CourseProgram } from '../types/cms';

export const WPCourseEditor: React.FC = () => {
  const { db, upsertCourse, deleteCourse } = useCMS();
  const [selectedId, setSelectedId] = useState<string>(db.courses[0]?.id || '');
  const [savedNotice, setSavedNotice] = useState(false);

  const selectedCourse = db.courses.find((c) => c.id === selectedId) || db.courses[0];
  const [draft, setDraft] = useState<CourseProgram>(selectedCourse);

  const pickCourse = (course: CourseProgram) => {
    setSelectedId(course.id);
    setDraft(JSON.parse(JSON.stringify(course)));
    setSavedNotice(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await upsertCourse(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleCreateNew = async () => {
    const id = `custom-${Date.now()}`;
    const newCourse: CourseProgram = {
      ...db.courses[0],
      id,
      slug: `new-program-${Date.now().toString().slice(-4)}`,
      title: 'New Himalayan Yoga Course',
      shortTitle: 'New Yoga Course',
      category: 'teacher-training' as CourseCategoryKey,
      categoryLabel: 'Teacher Training',
      status: 'published',
      sortOrder: db.courses.length + 1,
    };
    await upsertCourse(newCourse);
    pickCourse(newCourse);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-[#1d2327]">
            Courses, Therapy & Retreats ({db.courses.length})
          </h2>
          <p className="text-xs text-slate-500">
            Edit any training page — curriculum, batch dates, accommodation pricing, schedule, highlights & FAQs.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreateNew}
          className="inline-flex items-center gap-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white px-3.5 py-2 rounded text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Course
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Course Selector List */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded overflow-hidden">
          <div className="p-3 bg-slate-50 border-b border-slate-200 text-xs font-bold text-[#1d2327]">
            All 17+ Training & Retreat Pages
          </div>
          <div className="max-h-[680px] overflow-y-auto divide-y divide-slate-100">
            {db.courses.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => pickCourse(c)}
                className={`w-full text-left px-4 py-3 text-xs transition-colors cursor-pointer ${
                  draft?.id === c.id ? 'bg-blue-50 border-l-4 border-[#2271b1]' : 'hover:bg-slate-50'
                }`}
              >
                <div className="text-[10px] font-bold uppercase text-[#C86D3B]">{c.categoryLabel}</div>
                <div className="font-semibold text-[#1d2327] mt-0.5">{c.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {c.duration} • {c.pricing[0]?.price}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Course Editor Form */}
        {draft && (
          <form
            onSubmit={handleSave}
            className="lg:col-span-8 bg-white border border-slate-200 rounded p-5 space-y-5 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div className="font-bold text-base text-[#1d2327]">Editing: {draft.title}</div>
              <div className="flex items-center gap-2">
                <a
                  href={`#/courses/${draft.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50 font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> View Page
                </a>
                {db.courses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      void deleteCourse(draft.id);
                      const remaining = db.courses.filter((x) => x.id !== draft.id);
                      if (remaining[0]) pickCourse(remaining[0]);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50 font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white px-4 py-1.5 rounded font-semibold cursor-pointer"
                >
                  {savedNotice ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  {savedNotice ? 'Published!' : 'Update Course'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Course Title</label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">URL Slug</label>
                <input
                  type="text"
                  value={draft.slug}
                  onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Duration</label>
                <input
                  type="text"
                  value={draft.duration}
                  onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Certification</label>
                <input
                  type="text"
                  value={draft.certification}
                  onChange={(e) => setDraft({ ...draft, certification: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Location</label>
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Hero Image Path / URL</label>
                <input
                  type="text"
                  value={draft.heroImage}
                  onChange={(e) => setDraft({ ...draft, heroImage: e.target.value })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Hero Subtitle</label>
              <textarea
                rows={2}
                value={draft.subtitle}
                onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Overview Paragraphs (one per line)</label>
              <textarea
                rows={4}
                value={draft.overview.join('\n\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    overview: e.target.value
                      .split(/\n\n+/)
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>

            {/* Pricing Tiers Editor */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="font-bold text-[#1d2327]">Accommodation Pricing Tiers</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {draft.pricing.map((tier, idx) => (
                  <div key={tier.id} className="p-3 bg-slate-50 border border-slate-200 rounded space-y-2">
                    <input
                      type="text"
                      value={tier.name}
                      onChange={(e) => {
                        const pricing = [...draft.pricing];
                        pricing[idx] = { ...tier, name: e.target.value };
                        setDraft({ ...draft, pricing });
                      }}
                      className="w-full border border-slate-300 rounded px-2 py-1 font-semibold"
                    />
                    <input
                      type="text"
                      value={tier.price}
                      onChange={(e) => {
                        const pricing = [...draft.pricing];
                        pricing[idx] = { ...tier, price: e.target.value };
                        setDraft({ ...draft, pricing });
                      }}
                      className="w-full border border-slate-300 rounded px-2 py-1"
                    />
                    <input
                      type="text"
                      value={tier.deposit}
                      onChange={(e) => {
                        const pricing = [...draft.pricing];
                        pricing[idx] = { ...tier, deposit: e.target.value };
                        setDraft({ ...draft, pricing });
                      }}
                      className="w-full border border-slate-300 rounded px-2 py-1 text-[11px]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Batches Editor */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="font-bold text-[#1d2327]">Upcoming Batch Dates</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {draft.batches.map((b, idx) => (
                  <div key={b.id} className="flex gap-2 items-center bg-slate-50 p-2 rounded border border-slate-200">
                    <input
                      type="text"
                      value={b.dates}
                      onChange={(e) => {
                        const batches = [...draft.batches];
                        batches[idx] = { ...b, dates: e.target.value };
                        setDraft({ ...draft, batches });
                      }}
                      className="flex-1 border border-slate-300 rounded px-2 py-1"
                    />
                    <input
                      type="number"
                      value={b.seatsLeft}
                      onChange={(e) => {
                        const batches = [...draft.batches];
                        batches[idx] = { ...b, seatsLeft: Number(e.target.value) };
                        setDraft({ ...draft, batches });
                      }}
                      className="w-16 border border-slate-300 rounded px-2 py-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
