import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MessageCircle, User } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { formatWhatsAppUrl } from '../lib/whatsapp';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { db } = useCMS();
  const blog = db.blogs.find((b) => b.slug === slug) || db.blogs[0];
  const others = db.blogs.filter((b) => b.id !== blog.id && b.status === 'published').slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [blog.id]);

  return (
    <article className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#C86D3B] hover:text-[#1B342B] mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Articles
        </Link>

        <div className="space-y-4 mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#1B342B] text-[#C6A15B] text-xs font-semibold uppercase tracking-wider">
            {blog.category}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1B342B] leading-tight">
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#1E2421]/70">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B342B]">
              <User className="w-3.5 h-3.5 text-[#C86D3B]" /> {blog.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C86D3B]" /> {blog.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C86D3B]" /> {blog.readTime}
            </span>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-xl mb-10 h-72 sm:h-[420px]">
          <img src={blog.featuredImage} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        <div className="bg-white rounded-3xl p-7 sm:p-12 border border-[#1B342B]/10 shadow-xs space-y-6 text-base sm:text-lg text-[#1E2421]/85 leading-relaxed">
          <p className="font-editorial text-xl sm:text-2xl italic text-[#1B342B] border-l-4 border-[#C86D3B] pl-4">
            {blog.excerpt}
          </p>
          {blog.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <div className="pt-6 border-t border-[#1B342B]/10 flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#1B342B]/10 text-xs font-medium text-[#1B342B]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-10 p-7 rounded-3xl bg-[#1B342B] text-[#FAF7F2] flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-editorial text-2xl font-semibold">
              Curious to Study With Us in the Himalayas?
            </h3>
            <p className="text-xs text-white/80 mt-1">
              Message our admissions mentors directly on WhatsApp (+91 {db.settings.whatsappNumber}).
            </p>
          </div>
          <a
            href={formatWhatsAppUrl(
              db.settings.whatsappNumber,
              `Namaste! I just read "${blog.title}" and would love guidance on joining Karuna Amrit Yoga School.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-full text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>

        {/* More Articles */}
        <div className="mt-16">
          <h3 className="font-editorial text-3xl font-semibold text-[#1B342B] mb-6">
            More From Our Himalayan Journal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {others.map((o) => (
              <Link
                key={o.id}
                to={`/blog/${o.slug}`}
                className="p-4 rounded-2xl bg-white border border-[#1B342B]/10 hover:shadow-md transition-all"
              >
                <div className="text-[11px] font-semibold text-[#C86D3B]">{o.category}</div>
                <h4 className="font-editorial text-xl font-semibold text-[#1B342B] mt-1">
                  {o.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
