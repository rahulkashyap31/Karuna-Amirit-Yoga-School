import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, QrCode, UserCheck, Calendar, ArrowLeft, AlertCircle } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export const AttendanceCheckInPage: React.FC = () => {
  const [params] = useSearchParams();
  const { db, updateDatabase, markAttendance } = useCMS();

  const sessionParam = params.get('session') || '';
  const tokenParam = params.get('token') || '';
  const nameParam = params.get('name') || '';
  const courseParam = params.get('course') || '';
  const courseIdParam = params.get('courseId') || '';
  const dateParam = params.get('date') || '';
  const instParam = params.get('inst') || '';
  const sbParam = params.get('sb') || '';

  useEffect(() => {
    if (!sbParam || db.settings.supabaseUrl) return;
    try {
      const decoded = JSON.parse(atob(sbParam)) as { u?: string; k?: string };
      if (decoded.u && decoded.k) {
        void updateDatabase((prev) => ({
          ...prev,
          settings: {
            ...prev.settings,
            supabaseUrl: decoded.u!,
            supabaseAnonKey: decoded.k!,
          },
        }));
      }
    } catch {
      // Ignore malformed sb param
    }
  }, [sbParam, db.settings.supabaseUrl, updateDatabase]);

  const activeSession = useMemo(() => {
    if (sessionParam) {
      const existing =
        db.attendanceSessions.find((s) => s.id === sessionParam) ||
        db.attendanceSessions.find((s) => s.token === tokenParam);
      if (existing) return existing;
      if (nameParam) {
        return {
          id: sessionParam,
          courseId: courseIdParam || 'ttc-200',
          courseTitle: courseParam || 'Himalayan Yoga Class',
          sessionName: nameParam,
          sessionDate: dateParam || new Date().toISOString().slice(0, 10),
          instructor: instParam || 'Karuna Amrit Faculty',
          token: tokenParam,
          isActive: true,
          createdAt: new Date().toISOString(),
        };
      }
    }
    return db.attendanceSessions.find((s) => s.isActive) || db.attendanceSessions[0];
  }, [
    db.attendanceSessions,
    sessionParam,
    tokenParam,
    nameParam,
    courseParam,
    courseIdParam,
    dateParam,
    instParam,
  ]);

  const [selectedStudentId, setSelectedStudentId] = useState(db.students[0]?.id || '');
  const [rollInput, setRollInput] = useState('');
  const [walkInName, setWalkInName] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'warn'; text: string } | null>(null);

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSession) {
      setStatusMsg({ type: 'warn', text: 'No active attendance session found.' });
      return;
    }

    let student = db.students.find(
      (s) =>
        (rollInput.trim() &&
          (s.rollNumber.toLowerCase() === rollInput.trim().toLowerCase() ||
            s.qrToken.toLowerCase() === rollInput.trim().toLowerCase())) ||
        s.id === selectedStudentId
    );

    const finalName = walkInName.trim() || student?.name || 'Himalayan Student';
    const finalId = student?.id || `guest-${Date.now()}`;
    const finalRoll = student?.rollNumber || rollInput.trim() || 'WALK-IN';

    const res = await markAttendance({
      id: `att-${Date.now()}`,
      sessionId: activeSession.id,
      studentId: finalId,
      studentName: finalName,
      rollNumber: finalRoll,
      courseId: activeSession.courseId,
      sessionDate: activeSession.sessionDate,
      status: 'present',
      method: 'qr_mobile',
      checkedInAt: new Date().toISOString(),
      deviceInfo: navigator.userAgent.includes('Mobile') ? 'Mobile Phone QR Scan' : 'Web QR Check-In',
    });

    if (res.duplicate) {
      setStatusMsg({
        type: 'warn',
        text: `Namaste ${finalName}! Your attendance for "${activeSession.sessionName}" is already recorded today.`,
      });
    } else {
      setStatusMsg({
        type: 'ok',
        text: `Namaste ${finalName}! Checked in as PRESENT for ${activeSession.sessionName}.`,
      });
    }
  };

  return (
    <div className="min-h-[82vh] bg-[#FAF7F2] py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-[#1B342B]/12 overflow-hidden">
        <div className="bg-[#1B342B] text-[#FAF7F2] p-6 text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 border border-[#C6A15B]/50 flex items-center justify-center">
            <QrCode className="w-7 h-7 text-[#C6A15B]" />
          </div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold">
            {db.settings.schoolName}
          </div>
          <h1 className="font-editorial text-3xl font-semibold">Mobile QR Attendance</h1>
        </div>

        <div className="p-6 space-y-5">
          {activeSession ? (
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#1B342B]/10 space-y-1 text-xs">
              <div className="font-semibold text-[#C86D3B] uppercase tracking-wider">
                Active Class Session
              </div>
              <div className="font-editorial text-xl font-semibold text-[#1B342B]">
                {activeSession.sessionName}
              </div>
              <div className="text-[#1E2421]/75">{activeSession.courseTitle}</div>
              <div className="flex items-center gap-3 pt-1 text-[#1E2421]/65">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {activeSession.sessionDate}
                </span>
                <span>• {activeSession.instructor}</span>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              No active session yet. Ask your Acharya to open a Live QR Session in WP Admin.
            </div>
          )}

          {statusMsg && (
            <div
              className={`p-4 rounded-2xl border text-xs flex items-start gap-2.5 ${
                statusMsg.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {statusMsg.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          <form onSubmit={handleCheckIn} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1B342B] mb-1">
                Select Registered Student
              </label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-[#FAF7F2] text-sm"
              >
                {db.students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.rollNumber} — {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1B342B] mb-1">
                Or Enter Roll Number / Student QR ID
              </label>
              <input
                type="text"
                value={rollInput}
                onChange={(e) => setRollInput(e.target.value)}
                placeholder="e.g. KA-2027-001"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1B342B] mb-1">
                Walk-in / Guest Name (Optional)
              </label>
              <input
                type="text"
                value={walkInName}
                onChange={(e) => setWalkInName(e.target.value)}
                placeholder="Only if not in list above"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={!activeSession}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-3.5 rounded-xl text-sm font-semibold shadow-md cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              Confirm Present Now
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B342B]/70 hover:text-[#C86D3B]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Karuna Amrit Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
