import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AttendanceRecord,
  AttendanceSession,
  BlogPost,
  CMSDatabase,
  CourseProgram,
  InquiryRecord,
  StudentRecord,
} from '../types/cms';
import { SEED_DATABASE } from '../data/seedData';
import {
  loadLocalDatabase,
  pullDatabaseFromSupabase,
  pushDatabaseToSupabase,
  recordAttendanceRemote,
  saveInquiryRemote,
  saveLocalDatabase,
} from '../lib/db';

interface CMSContextValue {
  db: CMSDatabase;
  loading: boolean;
  dbMode: 'IndexedDB Local' | 'Supabase Cloud';
  updateDatabase: (updater: (prev: CMSDatabase) => CMSDatabase) => Promise<void>;
  upsertCourse: (course: CourseProgram) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  upsertBlog: (blog: BlogPost) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;
  upsertStudent: (student: StudentRecord) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
  createAttendanceSession: (session: AttendanceSession) => Promise<void>;
  toggleAttendanceSession: (id: string) => Promise<void>;
  markAttendance: (record: AttendanceRecord) => Promise<{ duplicate: boolean }>;
  addInquiry: (inquiry: Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>) => Promise<void>;
  updateInquiryStatus: (id: string, status: InquiryRecord['status']) => Promise<void>;
  syncPushSupabase: () => Promise<{ ok: boolean; message: string }>;
  syncPullSupabase: () => Promise<{ ok: boolean; message: string }>;
  resetToDefaults: () => Promise<void>;
  importJson: (jsonText: string) => Promise<{ ok: boolean; message: string }>;
}

const CMSContext = createContext<CMSContextValue | null>(null);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [db, setDb] = useState<CMSDatabase>(SEED_DATABASE);
  const [loading, setLoading] = useState(true);

  const isSupabaseActive = Boolean(
    db.settings.supabaseUrl?.trim() && db.settings.supabaseAnonKey?.trim()
  );

  useEffect(() => {
    let active = true;
    (async () => {
      let local = await loadLocalDatabase();

      // Load optional GitHub Pages runtime config (site-config.json)
      try {
        const cfgRes = await fetch('./site-config.json', { cache: 'no-store' });
        if (cfgRes.ok) {
          const cfg = (await cfgRes.json()) as {
            supabaseUrl?: string;
            supabaseAnonKey?: string;
          };
          if (cfg.supabaseUrl && cfg.supabaseAnonKey && !local.settings.supabaseUrl) {
            local = {
              ...local,
              settings: {
                ...local.settings,
                supabaseUrl: cfg.supabaseUrl,
                supabaseAnonKey: cfg.supabaseAnonKey,
              },
            };
          }
        }
      } catch {
        // Optional static config
      }

      // Load optional GitHub Pages static seed override (seed-override.json) if no local edits saved yet
      try {
        const hasLocalOverride = Boolean(localStorage.getItem('karuna_amrit_cms_fallback_v1'));
        if (!hasLocalOverride) {
          const seedRes = await fetch('./seed-override.json', { cache: 'no-store' });
          if (seedRes.ok) {
            const overrideDb = (await seedRes.json()) as CMSDatabase;
            if (overrideDb && overrideDb.settings && Array.isArray(overrideDb.courses)) {
              local = overrideDb;
              await saveLocalDatabase(local);
            }
          }
        }
      } catch {
        // Optional static seed override
      }

      if (!active) return;
      setDb(local);
      if (local.settings.supabaseUrl && local.settings.supabaseAnonKey) {
        const res = await pullDatabaseFromSupabase(local);
        if (active && res.ok && res.data) {
          setDb(res.data);
        }
      }
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const updateDatabase = useCallback(async (updater: (prev: CMSDatabase) => CMSDatabase) => {
    setDb((prev) => {
      const next = updater(prev);
      void saveLocalDatabase(next);
      return next;
    });
  }, []);

  const upsertCourse = useCallback(
    async (course: CourseProgram) => {
      await updateDatabase((prev) => {
        const exists = prev.courses.some((c) => c.id === course.id);
        const courses = exists
          ? prev.courses.map((c) => (c.id === course.id ? course : c))
          : [...prev.courses, course];
        return { ...prev, courses };
      });
    },
    [updateDatabase]
  );

  const deleteCourse = useCallback(
    async (id: string) => {
      await updateDatabase((prev) => ({
        ...prev,
        courses: prev.courses.filter((c) => c.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertBlog = useCallback(
    async (blog: BlogPost) => {
      await updateDatabase((prev) => {
        const exists = prev.blogs.some((b) => b.id === blog.id);
        const blogs = exists
          ? prev.blogs.map((b) => (b.id === blog.id ? blog : b))
          : [blog, ...prev.blogs];
        return { ...prev, blogs };
      });
    },
    [updateDatabase]
  );

  const deleteBlog = useCallback(
    async (id: string) => {
      await updateDatabase((prev) => ({
        ...prev,
        blogs: prev.blogs.filter((b) => b.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertStudent = useCallback(
    async (student: StudentRecord) => {
      await updateDatabase((prev) => {
        const exists = prev.students.some((s) => s.id === student.id);
        const students = exists
          ? prev.students.map((s) => (s.id === student.id ? student : s))
          : [student, ...prev.students];
        return { ...prev, students };
      });
    },
    [updateDatabase]
  );

  const deleteStudent = useCallback(
    async (id: string) => {
      await updateDatabase((prev) => ({
        ...prev,
        students: prev.students.filter((s) => s.id !== id),
      }));
    },
    [updateDatabase]
  );

  const createAttendanceSession = useCallback(
    async (session: AttendanceSession) => {
      await updateDatabase((prev) => ({
        ...prev,
        attendanceSessions: [session, ...prev.attendanceSessions],
      }));
    },
    [updateDatabase]
  );

  const toggleAttendanceSession = useCallback(
    async (id: string) => {
      await updateDatabase((prev) => ({
        ...prev,
        attendanceSessions: prev.attendanceSessions.map((s) =>
          s.id === id ? { ...s, isActive: !s.isActive } : s
        ),
      }));
    },
    [updateDatabase]
  );

  const markAttendance = useCallback(
    async (record: AttendanceRecord): Promise<{ duplicate: boolean }> => {
      let duplicate = false;
      let latestDb = db;
      setDb((prev) => {
        const alreadyMarked = prev.attendanceRecords.some(
          (r) =>
            r.sessionId === record.sessionId &&
            r.studentId === record.studentId &&
            r.sessionDate === record.sessionDate
        );
        if (alreadyMarked) {
          duplicate = true;
          return prev;
        }
        const next: CMSDatabase = {
          ...prev,
          attendanceRecords: [record, ...prev.attendanceRecords],
        };
        latestDb = next;
        void saveLocalDatabase(next);
        return next;
      });

      if (!duplicate) {
        const session = latestDb.attendanceSessions.find((s) => s.id === record.sessionId);
        await recordAttendanceRemote(latestDb, record, session);
      }
      return { duplicate };
    },
    [db]
  );

  const addInquiry = useCallback(
    async (inquiry: Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>) => {
      const full: InquiryRecord = {
        ...inquiry,
        id: `inq-${Date.now()}`,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      await updateDatabase((prev) => ({
        ...prev,
        inquiries: [full, ...prev.inquiries],
      }));
      await saveInquiryRemote(db, full);
    },
    [db, updateDatabase]
  );

  const updateInquiryStatus = useCallback(
    async (id: string, status: InquiryRecord['status']) => {
      await updateDatabase((prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((i) => (i.id === id ? { ...i, status } : i)),
      }));
    },
    [updateDatabase]
  );

  const syncPushSupabase = useCallback(async () => {
    return pushDatabaseToSupabase(db);
  }, [db]);

  const syncPullSupabase = useCallback(async () => {
    const res = await pullDatabaseFromSupabase(db);
    if (res.ok && res.data) {
      setDb(res.data);
    }
    return { ok: res.ok, message: res.message };
  }, [db]);

  const resetToDefaults = useCallback(async () => {
    await saveLocalDatabase(SEED_DATABASE);
    setDb(SEED_DATABASE);
  }, []);

  const importJson = useCallback(async (jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as CMSDatabase;
      if (!parsed.settings || !Array.isArray(parsed.courses) || !Array.isArray(parsed.blogs)) {
        return { ok: false, message: 'Invalid backup JSON format.' };
      }
      await saveLocalDatabase(parsed);
      setDb(parsed);
      return { ok: true, message: 'Database backup restored successfully!' };
    } catch {
      return { ok: false, message: 'Failed to parse JSON file.' };
    }
  }, []);

  return (
    <CMSContext.Provider
      value={{
        db,
        loading,
        dbMode: isSupabaseActive ? 'Supabase Cloud' : 'IndexedDB Local',
        updateDatabase,
        upsertCourse,
        deleteCourse,
        upsertBlog,
        deleteBlog,
        upsertStudent,
        deleteStudent,
        createAttendanceSession,
        toggleAttendanceSession,
        markAttendance,
        addInquiry,
        updateInquiryStatus,
        syncPushSupabase,
        syncPullSupabase,
        resetToDefaults,
        importJson,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export function useCMS() {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error('useCMS must be used inside CMSProvider');
  return ctx;
}
