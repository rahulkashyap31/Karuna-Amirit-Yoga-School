import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export const BlogListPage: React.FC = () => {
  const { db } = useCMS();
  const published = db.blogs.filter((b) => b.status === 'published');
  const categories = ['All', ...Array.from(new Set(published.map((b) => b.category)))];

  const [selectedCat, setSelectedCat] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = published.filter((b) => {
    const matchCat = selectedCat === 'All' || b.category === selectedCat;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q) ||
      b.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  return (
    <div className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs uppercase tracking-[0.22em] text-[#C86D3B] font-semibold">
            Himalayan Wisdom Journal
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1B342B]">
            Articles on Sadhana, Science & Ayurveda
          </h1>
          <p className="text-base text-[#1E2421]/75">
            Reflections from our Himalayan acharyas, Vaidyas, and trauma-informed yoga therapists.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#1B342B] text-white'
                    : 'bg-white text-[#1B342B] border border-[#1B342B]/12 hover:bg-[#EFE9DE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#1E2421]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#1B342B]/15 text-sm focus:outline-none focus:border-[#C86D3B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((blog) => (
            <Link
              key={blog.id}
              to={`/blog/${blog.slug}`}
              className="group bg-white rounded-3xl overflow-hidden border border-[#1B342B]/10 shadow-xs hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-52 overflow-hidden relative">
                <img
                  src={blog.featuredImage}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1B342B]/90 text-white text-[11px] font-semibold">
                  {blog.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs text-[#1E2421]/60 mb-2">
                    {blog.publishedAt} • {blog.readTime}
                  </div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#1B342B] group-hover:text-[#C86D3B] leading-snug">
                    {blog.title}
                  </h2>
                  <p className="text-sm text-[#1E2421]/75 mt-2">{blog.excerpt}</p>
                </div>
                <div className="pt-3 border-t border-[#1B342B]/10 flex items-center justify-between text-xs font-semibold text-[#C86D3B]">
                  <span>{blog.author}</span>
                  <span className="inline-flex items-center gap-1">
                    Read More <BookOpen className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
