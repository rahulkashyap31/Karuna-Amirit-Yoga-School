import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Plus,
  QrCode,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { WPAttendanceModule } from './WPAttendanceModule';
import { WPCourseEditor } from './WPCourseEditor';
import {
  WPBlogEditor,
  WPInquiriesManager,
  WPPagesEditor,
  WPSettingsAndDatabase,
} from './WPPostAndPageEditors';

type AdminSection =
  | 'dashboard'
  | 'courses'
  | 'posts'
  | 'pages'
  | 'attendance'
  | 'inquiries'
  | 'settings';

export const WPAdminLayout: React.FC = () => {
  const { db, dbMode, upsertBlog } = useCMS();
  const [authed, setAuthed] = useState<boolean>(
    () => sessionStorage.getItem('karuna_wp_auth') === '1'
  );
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('karuna2026');
  const [loginError, setLoginError] = useState('');

  const [section, setSection] = useState<AdminSection>('dashboard');
  const [mobileNav, setMobileNav] = useState(false);

  // Quick Draft widget state (classic WP Dashboard widget!)
  const [quickTitle, setQuickTitle] = useState('');
  const [quickBody, setQuickBody] = useState('');
  const [quickSaved, setQuickSaved] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      username.trim() === db.settings.adminUsername &&
      password === db.settings.adminPassword
    ) {
      sessionStorage.setItem('karuna_wp_auth', '1');
      setAuthed(true);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('karuna_wp_auth');
    setAuthed(false);
  };

  const handleQuickDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    await upsertBlog({
      id: `blog-${Date.now()}`,
      slug: quickTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
      title: quickTitle.trim(),
      category: 'Ashram Notes',
      author: 'Acharya Admin',
      readTime: '4 min read',
      publishedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      featuredImage: './images/hero-himalaya-shala.jpg',
      excerpt: quickBody.slice(0, 140) || 'Quick draft from WordPress Dashboard.',
      content: [quickBody || 'Draft content created from WP Admin Quick Draft.'],
      tags: ['Himalaya', 'Ashram'],
      status: 'published',
    });
    setQuickTitle('');
    setQuickBody('');
    setQuickSaved(true);
    setTimeout(() => setQuickSaved(false), 3000);
  };

  // --- CLASSIC WORDPRESS LOGIN SCREEN ---
  if (!authed) {
    return (
      <div className="wp-admin-shell min-h-screen bg-[#f0f0f1] flex flex-col items-center justify-center p-4">
        <div className="mb-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#1B342B] text-[#C6A15B] flex items-center justify-center text-3xl font-editorial shadow-lg mb-3 border-2 border-[#C6A15B]/50">
            ॐ
          </div>
          <h1 className="text-xl font-semibold text-[#1d2327]">
            {db.settings.schoolName} — WP Admin
          </h1>
        </div>

        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white p-6 rounded shadow-md border border-slate-200 space-y-4 text-xs"
        >
          {loginError && (
            <div className="p-3 border-l-4 border-red-600 bg-red-50 text-red-700 font-medium">
              {loginError}
            </div>
          )}

          <div>
            <label className="block font-medium text-[#1d2327] mb-1">
              Username or Email Address
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#2271b1] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium text-[#1d2327] mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:border-[#2271b1] focus:outline-none"
            />
          </div>

          <div className="p-2.5 rounded bg-blue-50 border border-blue-100 text-[11px] text-slate-600">
            Demo Credentials: <strong>{db.settings.adminUsername}</strong> /{' '}
            <strong>{db.settings.adminPassword}</strong>
          </div>

          <button
            type="submit"
            className="w-full bg-[#2271b1] hover:bg-[#135e96] text-white py-2.5 rounded font-semibold text-sm cursor-pointer transition-colors"
          >
            Log In
          </button>
        </form>

        <Link to="/" className="mt-6 text-xs text-slate-600 hover:text-[#2271b1]">
          ← Go to {db.settings.schoolName} Website
        </Link>
      </div>
    );
  }

  const navItems: { id: AdminSection; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'Courses & Retreats', icon: GraduationCap, badge: String(db.courses.length) },
    { id: 'posts', label: 'Posts (Blogs)', icon: BookOpen, badge: String(db.blogs.length) },
    { id: 'pages', label: 'Pages & Teachers', icon: FileText },
    { id: 'attendance', label: 'Attendance (QR)', icon: QrCode, badge: 'LIVE' },
    { id: 'inquiries', label: 'Inquiries / Leads', icon: MessageSquare, badge: String(db.inquiries.length) },
    { id: 'settings', label: 'Settings & DB', icon: Settings },
  ];

  return (
    <div className="wp-admin-shell min-h-screen bg-[#f0f0f1] text-[#1d2327] flex flex-col">
      {/* CLASSIC WORDPRESS TOP ADMIN BAR */}
      <header className="h-9 bg-[#1d2327] text-white px-3 flex items-center justify-between text-xs sticky top-0 z-50 border-b border-black/30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileNav(!mobileNav)}
            className="lg:hidden p-1 hover:bg-[#2c3338] rounded"
          >
            {mobileNav ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <Link
            to="/"
            className="flex items-center gap-1.5 hover:text-[#72aee6] font-medium px-2 py-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{db.settings.schoolName}</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </Link>
          <button
            type="button"
            onClick={() => setSection('posts')}
            className="hidden sm:flex items-center gap-1 hover:text-[#72aee6] px-2 py-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> New Post
          </button>
          <button
            type="button"
            onClick={() => setSection('attendance')}
            className="hidden md:flex items-center gap-1 text-emerald-300 hover:text-emerald-200 px-2 py-1 cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5" /> QR Attendance
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span
            onClick={() => setSection('settings')}
            className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#2c3338] text-[11px] text-[#72aee6] cursor-pointer"
          >
            <Database className="w-3 h-3" /> {dbMode}
          </span>
          <span className="hidden sm:inline text-white/80">Howdy, {db.settings.adminUsername}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 hover:text-red-300 px-2 py-1 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Log Out</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* CLASSIC WORDPRESS LEFT SIDEBAR */}
        <aside
          className={`${
            mobileNav ? 'fixed inset-y-9 left-0 z-40 block' : 'hidden'
          } lg:block w-52 bg-[#1d2327] text-white shrink-0 select-none`}
        >
          <nav className="py-2 space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    setMobileNav(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2271b1] text-white'
                      : 'text-[#f0f0f1] hover:bg-[#2c3338] hover:text-[#72aee6]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        active ? 'bg-white/20 text-white' : 'bg-[#2c3338] text-[#72aee6]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* MAIN WP CONTENT AREA */}
        <main className="flex-1 p-5 sm:p-7 overflow-x-hidden">
          {section === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-normal text-[#1d2327]">Dashboard</h1>
                <div className="text-xs text-slate-500">
                  Last Database Update: {new Date(db.lastUpdated).toLocaleString()}
                </div>
              </div>

              {/* Welcome to Karuna Amrit WP Panel */}
              <div className="bg-white border border-slate-200 rounded p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-medium text-[#1d2327]">
                    Welcome to {db.settings.schoolName} CMS!
                  </h2>
                  <p className="text-xs text-slate-600 mt-1">
                    Every page, course syllabus, batch date, blog post, WhatsApp number, and mobile QR attendance session is live-editable right here.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSection('attendance')}
                    className="bg-[#2271b1] hover:bg-[#135e96] text-white px-4 py-2 rounded text-xs font-semibold cursor-pointer"
                  >
                    Open QR Attendance
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection('courses')}
                    className="border border-[#2271b1] text-[#2271b1] hover:bg-blue-50 px-4 py-2 rounded text-xs font-semibold cursor-pointer"
                  >
                    Edit 17 Courses
                  </button>
                </div>
              </div>

              {/* Classic WP Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* At a Glance Widget */}
                <div className="bg-white border border-slate-200 rounded shadow-xs">
                  <div className="px-4 py-3 border-b border-slate-200 font-semibold text-sm">
                    At a Glance
                  </div>
                  <div className="p-4 grid grid-cols-2 gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => setSection('courses')}
                      className="p-3 rounded bg-slate-50 hover:bg-blue-50 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-lg text-[#2271b1]">
                        <GraduationCap className="w-5 h-5" /> {db.courses.length}
                      </div>
                      <div className="text-slate-600 mt-0.5">Training & Retreat Pages</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSection('posts')}
                      className="p-3 rounded bg-slate-50 hover:bg-blue-50 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-lg text-[#2271b1]">
                        <BookOpen className="w-5 h-5" /> {db.blogs.length}
                      </div>
                      <div className="text-slate-600 mt-0.5">Published Blog Posts</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSection('attendance')}
                      className="p-3 rounded bg-slate-50 hover:bg-blue-50 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-lg text-emerald-700">
                        <Users className="w-5 h-5" /> {db.students.length}
                      </div>
                      <div className="text-slate-600 mt-0.5">
                        Registered Students ({db.attendanceRecords.length} QR check-ins)
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSection('inquiries')}
                      className="p-3 rounded bg-slate-50 hover:bg-blue-50 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-lg text-[#C86D3B]">
                        <MessageSquare className="w-5 h-5" /> {db.inquiries.length}
                      </div>
                      <div className="text-slate-600 mt-0.5">WhatsApp Admissions Leads</div>
                    </button>
                  </div>
                </div>

                {/* Quick Draft Widget */}
                <div className="bg-white border border-slate-200 rounded shadow-xs">
                  <div className="px-4 py-3 border-b border-slate-200 font-semibold text-sm">
                    Quick Draft (Publish New Blog)
                  </div>
                  <form onSubmit={handleQuickDraft} className="p-4 space-y-3 text-xs">
                    {quickSaved && (
                      <div className="p-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded">
                        Blog published and added to the Blog Mega Menu!
                      </div>
                    )}
                    <input
                      type="text"
                      value={quickTitle}
                      onChange={(e) => setQuickTitle(e.target.value)}
                      placeholder="Blog Post Title"
                      className="w-full border border-slate-300 rounded px-3 py-2"
                    />
                    <textarea
                      rows={3}
                      value={quickBody}
                      onChange={(e) => setQuickBody(e.target.value)}
                      placeholder="What’s on your yogic mind?"
                      className="w-full border border-slate-300 rounded px-3 py-2"
                    />
                    <button
                      type="submit"
                      className="bg-[#2271b1] hover:bg-[#135e96] text-white px-4 py-2 rounded font-semibold cursor-pointer"
                    >
                      Publish Quick Post
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {section === 'courses' && <WPCourseEditor />}
          {section === 'posts' && <WPBlogEditor />}
          {section === 'pages' && <WPPagesEditor />}
          {section === 'attendance' && <WPAttendanceModule />}
          {section === 'inquiries' && <WPInquiriesManager />}
          {section === 'settings' && <WPSettingsAndDatabase />}
        </main>
      </div>
    </div>
  );
};
