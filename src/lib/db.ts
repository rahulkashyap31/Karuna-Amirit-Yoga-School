import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  AttendanceRecord,
  AttendanceSession,
  CMSDatabase,
  InquiryRecord,
} from '../types/cms';
import { SEED_DATABASE } from '../data/seedData';

const IDB_NAME = 'karuna_amrit_db';
const IDB_VERSION = 1;
const STORE_NAME = 'cms_store';
const DB_KEY = 'root_database';
const LS_FALLBACK_KEY = 'karuna_amrit_cms_fallback_v1';

function openIDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadLocalDatabase(): Promise<CMSDatabase> {
  try {
    const idb = await openIDB();
    const result = await new Promise<CMSDatabase | undefined>((resolve, reject) => {
      const tx = idb.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(DB_KEY);
      getReq.onsuccess = () => resolve(getReq.result as CMSDatabase | undefined);
      getReq.onerror = () => reject(getReq.error);
    });
    if (result && result.courses && result.settings) {
      return result;
    }
  } catch {
    // Fallback to localStorage below
  }

  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CMSDatabase;
      if (parsed && parsed.courses && parsed.settings) {
        return parsed;
      }
    }
  } catch {
    // Use seed
  }

  await saveLocalDatabase(SEED_DATABASE);
  return SEED_DATABASE;
}

export async function saveLocalDatabase(data: CMSDatabase): Promise<void> {
  const stamped: CMSDatabase = {
    ...data,
    lastUpdated: new Date().toISOString(),
  };

  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(stamped));
  } catch {
    // Ignore quota errors on localStorage
  }

  try {
    const idb = await openIDB();
    await new Promise<void>((resolve, reject) => {
      const tx = idb.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const putReq = store.put(stamped, DB_KEY);
      putReq.onsuccess = () => resolve();
      putReq.onerror = () => reject(putReq.error);
    });
  } catch {
    // IndexedDB optional if localStorage succeeded
  }
}

export function getSupabaseClient(url?: string, anonKey?: string): SupabaseClient | null {
  const finalUrl = (url || '').trim();
  const finalKey = (anonKey || '').trim();
  if (!finalUrl || !finalKey || !finalUrl.startsWith('http')) {
    return null;
  }
  return createClient(finalUrl, finalKey);
}

export async function testSupabaseConnection(
  url: string,
  anonKey: string
): Promise<{ ok: boolean; message: string }> {
  const client = getSupabaseClient(url, anonKey);
  if (!client) {
    return { ok: false, message: 'Enter a valid Supabase Project URL and Anon Key.' };
  }
  const { error } = await client.from('cms_config').select('key').limit(1);
  if (error) {
    return { ok: false, message: `Supabase error: ${error.message}` };
  }
  return { ok: true, message: 'Connected to Supabase PostgreSQL successfully!' };
}

export async function pushDatabaseToSupabase(db: CMSDatabase): Promise<{ ok: boolean; message: string }> {
  const client = getSupabaseClient(db.settings.supabaseUrl, db.settings.supabaseAnonKey);
  if (!client) {
    return { ok: false, message: 'Supabase credentials are not configured.' };
  }

  try {
    const configEntries = [
      { key: 'settings', value: db.settings },
      { key: 'home', value: db.home },
      { key: 'about', value: db.about },
      { key: 'contact', value: db.contact },
      { key: 'megaMenu', value: db.megaMenu },
      { key: 'gallery', value: db.gallery },
    ];
    const { error: cfgErr } = await client.from('cms_config').upsert(configEntries, { onConflict: 'key' });
    if (cfgErr) throw cfgErr;

    if (db.courses.length) {
      const courseRows = db.courses.map((c) => ({
        id: c.id,
        slug: c.slug,
        category: c.category,
        title: c.title,
        subtitle: c.subtitle,
        duration: c.duration,
        level: c.level,
        certification: c.certification,
        location: c.location,
        hero_image: c.heroImage,
        summary: c.summary,
        overview: JSON.stringify(c.overview),
        highlights: c.highlights,
        curriculum: c.curriculum,
        schedule: c.schedule,
        batches: c.batches,
        pricing: c.pricing,
        included: c.included,
        not_included: c.notIncluded,
        faqs: c.faqs,
        featured: c.featured,
        status: c.status,
        sort_order: c.sortOrder,
      }));
      const { error } = await client.from('courses').upsert(courseRows, { onConflict: 'id' });
      if (error) throw error;
    }

    if (db.blogs.length) {
      const blogRows = db.blogs.map((b) => ({
        id: b.id,
        slug: b.slug,
        title: b.title,
        category: b.category,
        author: b.author,
        read_time: b.readTime,
        published_at: b.publishedAt,
        featured_image: b.featuredImage,
        excerpt: b.excerpt,
        content: JSON.stringify(b.content),
        tags: b.tags,
        status: b.status,
      }));
      const { error } = await client.from('blogs').upsert(blogRows, { onConflict: 'id' });
      if (error) throw error;
    }

    if (db.teachers.length) {
      const teacherRows = db.teachers.map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        specialty: t.specialty,
        experience: t.experience,
        bio: t.bio,
        image: t.image,
        sort_order: t.sortOrder,
      }));
      const { error } = await client.from('teachers').upsert(teacherRows, { onConflict: 'id' });
      if (error) throw error;
    }

    if (db.testimonials.length) {
      const { error } = await client.from('testimonials').upsert(db.testimonials, { onConflict: 'id' });
      if (error) throw error;
    }

    if (db.students.length) {
      const studentRows = db.students.map((s) => ({
        id: s.id,
        roll_number: s.rollNumber,
        name: s.name,
        email: s.email,
        phone: s.phone,
        course_id: s.courseId,
        batch_label: s.batchLabel,
        qr_token: s.qrToken,
        status: s.status,
      }));
      const { error } = await client.from('students').upsert(studentRows, { onConflict: 'id' });
      if (error) throw error;
    }

    if (db.attendanceSessions.length) {
      const sessionRows = db.attendanceSessions.map((s) => ({
        id: s.id,
        course_id: s.courseId,
        course_title: s.courseTitle,
        session_name: s.sessionName,
        session_date: s.sessionDate,
        instructor: s.instructor,
        token: s.token,
        is_active: s.isActive,
      }));
      const { error } = await client.from('attendance_sessions').upsert(sessionRows, { onConflict: 'id' });
      if (error) throw error;
    }

    if (db.attendanceRecords.length) {
      const attRows = db.attendanceRecords.map((a) => ({
        id: a.id,
        session_id: a.sessionId,
        student_id: a.studentId,
        student_name: a.studentName,
        roll_number: a.rollNumber,
        course_id: a.courseId,
        session_date: a.sessionDate,
        status: a.status,
        method: a.method,
        checked_in_at: a.checkedInAt,
        device_info: a.deviceInfo || '',
      }));
      const { error } = await client.from('attendance_records').upsert(attRows, { onConflict: 'id' });
      if (error) throw error;
    }

    return { ok: true, message: 'All local CMS, Courses, Blogs & Attendance synced to Supabase!' };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Failed to push data to Supabase',
    };
  }
}

export async function pullDatabaseFromSupabase(
  currentDb: CMSDatabase
): Promise<{ ok: boolean; data?: CMSDatabase; message: string }> {
  const client = getSupabaseClient(currentDb.settings.supabaseUrl, currentDb.settings.supabaseAnonKey);
  if (!client) {
    return { ok: false, message: 'Supabase credentials are not configured.' };
  }

  try {
    const [cfgRes, coursesRes, blogsRes, teachersRes, testsRes, studentsRes, sessionsRes, recordsRes, inqRes] =
      await Promise.all([
        client.from('cms_config').select('*'),
        client.from('courses').select('*').order('sort_order', { ascending: true }),
        client.from('blogs').select('*'),
        client.from('teachers').select('*').order('sort_order', { ascending: true }),
        client.from('testimonials').select('*'),
        client.from('students').select('*'),
        client.from('attendance_sessions').select('*').order('created_at', { ascending: false }),
        client.from('attendance_records').select('*').order('checked_in_at', { ascending: false }),
        client.from('inquiries').select('*').order('created_at', { ascending: false }),
      ]);

    if (cfgRes.error) throw cfgRes.error;

    const next: CMSDatabase = { ...currentDb };
    const cfgMap = new Map<string, unknown>();
    (cfgRes.data || []).forEach((row) => cfgMap.set(row.key, row.value));

    if (cfgMap.has('settings')) {
      next.settings = {
        ...(cfgMap.get('settings') as CMSDatabase['settings']),
        supabaseUrl: currentDb.settings.supabaseUrl,
        supabaseAnonKey: currentDb.settings.supabaseAnonKey,
      };
    }
    if (cfgMap.has('home')) next.home = cfgMap.get('home') as CMSDatabase['home'];
    if (cfgMap.has('about')) next.about = cfgMap.get('about') as CMSDatabase['about'];
    if (cfgMap.has('contact')) next.contact = cfgMap.get('contact') as CMSDatabase['contact'];
    if (cfgMap.has('megaMenu')) next.megaMenu = cfgMap.get('megaMenu') as CMSDatabase['megaMenu'];
    if (cfgMap.has('gallery')) next.gallery = cfgMap.get('gallery') as CMSDatabase['gallery'];

    if (coursesRes.data && coursesRes.data.length > 0) {
      next.courses = coursesRes.data.map((r) => ({
        id: r.id,
        slug: r.slug,
        category: r.category,
        categoryLabel:
          currentDb.courses.find((c) => c.category === r.category)?.categoryLabel || r.category,
        title: r.title,
        shortTitle: r.title,
        subtitle: r.subtitle || '',
        duration: r.duration || '',
        level: r.level || '',
        certification: r.certification || '',
        location: r.location || 'Himalayas',
        heroImage: r.hero_image || './images/hero-himalaya-shala.jpg',
        summary: r.summary || '',
        overview: typeof r.overview === 'string' ? JSON.parse(r.overview) : r.overview || [],
        highlights: r.highlights || [],
        curriculum: r.curriculum || [],
        schedule: r.schedule || [],
        batches: r.batches || [],
        pricing: r.pricing || [],
        included: r.included || [],
        notIncluded: r.not_included || [],
        faqs: r.faqs || [],
        featured: Boolean(r.featured),
        status: r.status || 'published',
        sortOrder: r.sort_order || 0,
      }));
    }

    if (blogsRes.data && blogsRes.data.length > 0) {
      next.blogs = blogsRes.data.map((b) => ({
        id: b.id,
        slug: b.slug,
        title: b.title,
        category: b.category,
        author: b.author,
        readTime: b.read_time || '5 min read',
        publishedAt: b.published_at || '',
        featuredImage: b.featured_image || './images/hero-himalaya-shala.jpg',
        excerpt: b.excerpt || '',
        content: typeof b.content === 'string' ? JSON.parse(b.content) : b.content || [],
        tags: b.tags || [],
        status: b.status || 'published',
      }));
    }

    if (teachersRes.data && teachersRes.data.length > 0) {
      next.teachers = teachersRes.data.map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        specialty: t.specialty || '',
        experience: t.experience || '',
        bio: t.bio || '',
        image: t.image || './images/ttc-practice.jpg',
        sortOrder: t.sort_order || 0,
      }));
    }

    if (testsRes.data && testsRes.data.length > 0) {
      next.testimonials = testsRes.data;
    }

    if (studentsRes.data && studentsRes.data.length > 0) {
      next.students = studentsRes.data.map((s) => ({
        id: s.id,
        rollNumber: s.roll_number,
        name: s.name,
        email: s.email || '',
        phone: s.phone || '',
        courseId: s.course_id || '',
        courseTitle:
          next.courses.find((c) => c.id === s.course_id)?.title || 'Yoga Program',
        batchLabel: s.batch_label || '',
        qrToken: s.qr_token,
        status: s.status || 'active',
        createdAt: s.created_at || new Date().toISOString(),
      }));
    }

    if (sessionsRes.data && sessionsRes.data.length > 0) {
      next.attendanceSessions = sessionsRes.data.map((s) => ({
        id: s.id,
        courseId: s.course_id,
        courseTitle: s.course_title,
        sessionName: s.session_name,
        sessionDate: s.session_date,
        instructor: s.instructor || '',
        token: s.token,
        isActive: Boolean(s.is_active),
        createdAt: s.created_at || new Date().toISOString(),
      }));
    }

    if (recordsRes.data && recordsRes.data.length > 0) {
      next.attendanceRecords = recordsRes.data.map((r) => ({
        id: r.id,
        sessionId: r.session_id,
        studentId: r.student_id,
        studentName: r.student_name,
        rollNumber: r.roll_number || '',
        courseId: r.course_id || '',
        sessionDate: r.session_date,
        status: r.status || 'present',
        method: r.method || 'qr_mobile',
        checkedInAt: r.checked_in_at || new Date().toISOString(),
        deviceInfo: r.device_info || '',
      }));
    }

    if (inqRes.data && inqRes.data.length > 0) {
      next.inquiries = inqRes.data.map((i) => ({
        id: i.id,
        name: i.name,
        email: i.email || '',
        phone: i.phone || '',
        courseTitle: i.course_title || '',
        accommodation: i.accommodation || '',
        batchDate: i.batch_date || '',
        message: i.message || '',
        status: i.status || 'new',
        createdAt: i.created_at || new Date().toISOString(),
      }));
    }

    await saveLocalDatabase(next);
    return { ok: true, data: next, message: 'Synced latest data from Supabase!' };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Failed to pull from Supabase',
    };
  }
}

export async function recordAttendanceRemote(
  db: CMSDatabase,
  record: AttendanceRecord,
  session?: AttendanceSession
): Promise<void> {
  const client = getSupabaseClient(db.settings.supabaseUrl, db.settings.supabaseAnonKey);
  if (!client) return;
  try {
    if (session) {
      await client.from('attendance_sessions').upsert(
        {
          id: session.id,
          course_id: session.courseId,
          course_title: session.courseTitle,
          session_name: session.sessionName,
          session_date: session.sessionDate,
          instructor: session.instructor,
          token: session.token,
          is_active: session.isActive,
        },
        { onConflict: 'id' }
      );
    }
    await client.from('attendance_records').upsert(
      {
        id: record.id,
        session_id: record.sessionId,
        student_id: record.studentId,
        student_name: record.studentName,
        roll_number: record.rollNumber,
        course_id: record.courseId,
        session_date: record.sessionDate,
        status: record.status,
        method: record.method,
        checked_in_at: record.checkedInAt,
        device_info: record.deviceInfo || '',
      },
      { onConflict: 'id' }
    );
  } catch {
    // Local storage already recorded; remote sync best-effort
  }
}

export async function saveInquiryRemote(db: CMSDatabase, inquiry: InquiryRecord): Promise<void> {
  const client = getSupabaseClient(db.settings.supabaseUrl, db.settings.supabaseAnonKey);
  if (!client) return;
  try {
    await client.from('inquiries').upsert(
      {
        id: inquiry.id,
        name: inquiry.name,
        email: inquiry.email,
        phone: inquiry.phone,
        course_title: inquiry.courseTitle,
        accommodation: inquiry.accommodation,
        batch_date: inquiry.batchDate,
        message: inquiry.message,
        status: inquiry.status,
        created_at: inquiry.createdAt,
      },
      { onConflict: 'id' }
    );
  } catch {
    // Silent fallback
  }
}
