import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import {
  Camera,
  CheckCircle2,
  Download,
  ExternalLink,
  Plus,
  QrCode,
  ScanLine,
  StopCircle,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { AttendanceSession, StudentRecord } from '../types/cms';

export const WPAttendanceModule: React.FC = () => {
  const {
    db,
    createAttendanceSession,
    toggleAttendanceSession,
    markAttendance,
    upsertStudent,
    deleteStudent,
  } = useCMS();

  const [subTab, setSubTab] = useState<'qr-class' | 'camera-scan' | 'students' | 'logs'>('qr-class');

  // --- 1. Live Class QR Generator State ---
  const [courseId, setCourseId] = useState(db.courses[1]?.id || db.courses[0]?.id || 'ttc-200');
  const [sessionName, setSessionName] = useState('Morning Hatha & Pranayama Shala');
  const [instructor, setInstructor] = useState(db.teachers[0]?.name || 'Acharya Devendra Sharma');
  const [sessionDate, setSessionDate] = useState(new Date().toISOString().slice(0, 10));
  const [selectedSessionId, setSelectedSessionId] = useState(db.attendanceSessions[0]?.id || '');
  const [sessionQrDataUrl, setSessionQrDataUrl] = useState('');

  const activeSession =
    db.attendanceSessions.find((s) => s.id === selectedSessionId) || db.attendanceSessions[0];

  const checkInUrl = activeSession
    ? (() => {
        const base = `${window.location.origin}${window.location.pathname}#/attendance-checkin`;
        const q = new URLSearchParams({
          session: activeSession.id,
          token: activeSession.token,
          name: activeSession.sessionName,
          course: activeSession.courseTitle,
          courseId: activeSession.courseId,
          date: activeSession.sessionDate,
          inst: activeSession.instructor,
        });
        if (db.settings.supabaseUrl && db.settings.supabaseAnonKey) {
          q.set(
            'sb',
            btoa(
              JSON.stringify({
                u: db.settings.supabaseUrl,
                k: db.settings.supabaseAnonKey,
              })
            )
          );
        }
        return `${base}?${q.toString()}`;
      })()
    : '';

  useEffect(() => {
    if (!checkInUrl) return;
    QRCode.toDataURL(checkInUrl, {
      width: 320,
      margin: 2,
      color: { dark: '#1B342B', light: '#FFFFFF' },
    }).then(setSessionQrDataUrl);
  }, [checkInUrl]);

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    const course = db.courses.find((c) => c.id === courseId);
    const newSession: AttendanceSession = {
      id: `sess-${Date.now()}`,
      courseId,
      courseTitle: course?.title || 'Himalayan Yoga Class',
      sessionName,
      sessionDate,
      instructor,
      token: `KA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    await createAttendanceSession(newSession);
    setSelectedSessionId(newSession.id);
  };

  // --- 2. Mobile Camera QR Scanner (jsQR) ---
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string>('');
  const [scanError, setScanError] = useState<string>('');
  const [manualToken, setManualToken] = useState('');

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const processScannedCode = async (raw: string) => {
    const clean = raw.trim();
    const student = db.students.find(
      (s) =>
        s.qrToken.toLowerCase() === clean.toLowerCase() ||
        s.rollNumber.toLowerCase() === clean.toLowerCase() ||
        clean.includes(s.qrToken)
    );

    if (!student) {
      setScanError(`Scanned QR "${clean}" did not match any registered student token.`);
      return;
    }

    if (!activeSession) {
      setScanError('Please create or select an active session first.');
      return;
    }

    const res = await markAttendance({
      id: `att-${Date.now()}`,
      sessionId: activeSession.id,
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      courseId: activeSession.courseId,
      sessionDate: activeSession.sessionDate,
      status: 'present',
      method: 'qr_scanner',
      checkedInAt: new Date().toISOString(),
      deviceInfo: 'Admin Camera QR Scanner',
    });

    setScanError('');
    setScanResult(
      res.duplicate
        ? `${student.name} (${student.rollNumber}) was already marked present for this session.`
        : `✓ Marked PRESENT: ${student.name} (${student.rollNumber}) in "${activeSession.sessionName}"!`
    );
  };

  const startCamera = async () => {
    setScanError('');
    setScanResult('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setScanning(true);

      const tick = () => {
        if (!videoRef.current || !canvasRef.current) return;
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imgData.data, imgData.width, imgData.height, {
              inversionAttempts: 'dontInvert',
            });
            if (code && code.data) {
              void processScannedCode(code.data);
              stopCamera();
              return;
            }
          }
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setScanError(
        'Camera permission denied or no camera available on this device. Use mobile browser HTTPS or test with a Student QR Token below.'
      );
      setScanning(false);
    }
  };

  // --- 3. Students & QR ID Badges ---
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const [newStudentPhone, setNewStudentPhone] = useState('');
  const [newStudentCourse, setNewStudentCourse] = useState(db.courses[1]?.id || 'ttc-200');
  const [studentQrs, setStudentQrs] = useState<Record<string, string>>({});

  useEffect(() => {
    db.students.forEach((stu) => {
      if (!studentQrs[stu.id]) {
        QRCode.toDataURL(stu.qrToken, {
          width: 180,
          margin: 1,
          color: { dark: '#1B342B', light: '#FFFFFF' },
        }).then((url) => {
          setStudentQrs((prev) => ({ ...prev, [stu.id]: url }));
        });
      }
    });
  }, [db.students, studentQrs]);

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const course = db.courses.find((c) => c.id === newStudentCourse);
    const num = String(db.students.length + 1).padStart(3, '0');
    const stu: StudentRecord = {
      id: `stu-${Date.now()}`,
      rollNumber: `KA-2027-${num}`,
      name: newStudentName.trim(),
      email: newStudentEmail.trim(),
      phone: newStudentPhone.trim(),
      courseId: newStudentCourse,
      courseTitle: course?.title || 'Yoga TTC',
      batchLabel: '2027 Himalayan Batch',
      qrToken: `KA-STU-${num}-${newStudentName.trim().split(' ')[0].toUpperCase()}`,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    await upsertStudent(stu);
    setNewStudentName('');
    setNewStudentEmail('');
    setNewStudentPhone('');
  };

  // --- 4. CSV Export ---
  const exportCsv = () => {
    const header = ['Date', 'Roll Number', 'Student Name', 'Course', 'Status', 'Method', 'Checked In At'];
    const rows = db.attendanceRecords.map((r) => [
      r.sessionDate,
      r.rollNumber,
      `"${r.studentName}"`,
      `"${db.courses.find((c) => c.id === r.courseId)?.title || r.courseId}"`,
      r.status,
      r.method,
      r.checkedInAt,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `karuna-amrit-attendance-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[#1d2327]">
            Mobile QR Attendance System
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Take attendance either by projecting a Class QR for students to scan on mobile, or by scanning student QR badges with your phone camera.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'qr-class', label: 'Class QR Generator', icon: QrCode },
            { id: 'camera-scan', label: 'Mobile Camera Scanner', icon: Camera },
            { id: 'students', label: `Students & QR IDs (${db.students.length})`, icon: Users },
            { id: 'logs', label: `Attendance Logs (${db.attendanceRecords.length})`, icon: UserCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id !== 'camera-scan') stopCamera();
                  setSubTab(tab.id as typeof subTab);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-semibold border cursor-pointer transition-colors ${
                  subTab === tab.id
                    ? 'bg-[#2271b1] text-white border-[#2271b1]'
                    : 'bg-white text-[#1d2327] border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CLASS QR GENERATOR (Students scan via mobile phone) */}
      {subTab === 'qr-class' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-[#1d2327] border-b border-slate-200 pb-2">
              Create New Class Attendance Session
            </h3>
            <form onSubmit={handleCreateSession} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Program / Batch</label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                >
                  {db.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Session Name</label>
                <input
                  type="text"
                  required
                  value={sessionName}
                  onChange={(e) => setSessionName(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Instructor</label>
                  <input
                    type="text"
                    value={instructor}
                    onChange={(e) => setInstructor(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-[#2271b1] hover:bg-[#135e96] text-white py-2.5 rounded font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Generate Session QR Code
              </button>
            </form>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div className="text-xs font-bold text-[#1d2327]">Recent Sessions</div>
              <div className="max-h-48 overflow-y-auto space-y-1.5">
                {db.attendanceSessions.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => setSelectedSessionId(s.id)}
                    className={`p-2.5 rounded border text-xs cursor-pointer flex items-center justify-between ${
                      activeSession?.id === s.id
                        ? 'bg-blue-50 border-[#2271b1]'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-[#1d2327]">{s.sessionName}</div>
                      <div className="text-[11px] text-slate-500">
                        {s.sessionDate} • {s.courseTitle}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void toggleAttendanceSession(s.id);
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        s.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {s.isActive ? 'LIVE' : 'CLOSED'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-xs">
            {activeSession ? (
              <>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  SCAN WITH MOBILE PHONE CAMERA
                </span>
                <h3 className="text-xl font-bold text-[#1d2327]">{activeSession.sessionName}</h3>
                <p className="text-xs text-slate-500">
                  {activeSession.courseTitle} • {activeSession.sessionDate} • {activeSession.instructor}
                </p>

                {sessionQrDataUrl && (
                  <div className="p-4 bg-white border-2 border-[#1B342B]/20 rounded-2xl shadow-md">
                    <img src={sessionQrDataUrl} alt="Class Attendance QR" className="w-60 h-60" />
                  </div>
                )}

                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={checkInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#1B342B] text-white text-xs font-semibold hover:bg-[#12231D]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Open Mobile Check-In Page
                  </a>
                  {sessionQrDataUrl && (
                    <a
                      href={sessionQrDataUrl}
                      download={`class-qr-${activeSession.token}.png`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-slate-300 text-xs font-semibold hover:bg-slate-50"
                    >
                      <Download className="w-3.5 h-3.5" /> Download QR Poster
                    </a>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 max-w-md break-all">
                  Check-In URL: {checkInUrl}
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-500">Create a session on the left to generate a QR code.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MOBILE CAMERA QR SCANNER */}
      {subTab === 'camera-scan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#1d2327] flex items-center gap-2">
                <ScanLine className="w-4 h-4 text-[#2271b1]" />
                Live Camera Scanner (Scan Student QR ID Cards)
              </h3>
              {!scanning ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center gap-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white px-4 py-2 rounded text-xs font-semibold cursor-pointer"
                >
                  <Camera className="w-4 h-4" /> Start Mobile/Webcam Scanner
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex items-center gap-1.5 bg-red-600 text-white px-4 py-2 rounded text-xs font-semibold cursor-pointer"
                >
                  <StopCircle className="w-4 h-4" /> Stop Camera
                </button>
              )}
            </div>

            {scanResult && (
              <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> {scanResult}
              </div>
            )}
            {scanError && (
              <div className="p-3 rounded bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                {scanError}
              </div>
            )}

            <div className="relative bg-slate-900 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
              <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
              <canvas ref={canvasRef} className="hidden" />
              {!scanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/75 text-xs gap-2">
                  <QrCode className="w-12 h-12 text-white/40" />
                  <span>Click "Start Mobile/Webcam Scanner" and point at a Student QR Badge</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#1d2327]">
              Manual / Quick Token Check-In
            </h3>
            <p className="text-xs text-slate-500">
              Active Session: <strong>{activeSession?.sessionName || 'None'}</strong>
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={manualToken}
                onChange={(e) => setManualToken(e.target.value)}
                placeholder="Enter Student Roll # or QR Token (e.g. KA-2027-001)"
                className="flex-1 border border-slate-300 rounded px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() => void processScannedCode(manualToken)}
                className="bg-[#1B342B] text-white px-4 py-2 rounded text-xs font-semibold cursor-pointer"
              >
                Check In
              </button>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-slate-600">One-Tap Demo Scan:</div>
              <div className="space-y-1.5">
                {db.students.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => void processScannedCode(s.qrToken)}
                    className="w-full text-left px-3 py-2 rounded border border-slate-200 hover:bg-blue-50 text-xs flex items-center justify-between cursor-pointer"
                  >
                    <span>
                      <strong>{s.rollNumber}</strong> — {s.name}
                    </span>
                    <span className="text-[#2271b1] font-semibold">Mark Present →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STUDENTS & PRINTABLE QR BADGES */}
      {subTab === 'students' && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddStudent}
            className="bg-white border border-slate-200 rounded p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end text-xs"
          >
            <div>
              <label className="block font-semibold mb-1">Student Name *</label>
              <input
                type="text"
                required
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="Full name"
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Email</label>
              <input
                type="email"
                value={newStudentEmail}
                onChange={(e) => setNewStudentEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Phone / WhatsApp</label>
              <input
                type="text"
                value={newStudentPhone}
                onChange={(e) => setNewStudentPhone(e.target.value)}
                placeholder="+91 ..."
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Enrolled Program</label>
              <select
                value={newStudentCourse}
                onChange={(e) => setNewStudentCourse(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-2"
              >
                {db.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="bg-[#2271b1] hover:bg-[#135e96] text-white py-2 px-4 rounded font-semibold cursor-pointer"
            >
              + Add Student & QR
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {db.students.map((stu) => (
              <div
                key={stu.id}
                className="bg-white border border-slate-200 rounded p-4 flex items-center gap-4 shadow-xs"
              >
                <div className="shrink-0 text-center">
                  {studentQrs[stu.id] && (
                    <img
                      src={studentQrs[stu.id]}
                      alt={stu.name}
                      className="w-24 h-24 border border-slate-200 rounded p-1"
                    />
                  )}
                  <div className="text-[10px] font-mono text-slate-500 mt-1">{stu.qrToken}</div>
                </div>
                <div className="flex-1 min-w-0 space-y-1 text-xs">
                  <div className="text-[11px] font-bold text-[#2271b1]">{stu.rollNumber}</div>
                  <div className="font-bold text-sm text-[#1d2327] truncate">{stu.name}</div>
                  <div className="text-slate-600 truncate">{stu.courseTitle}</div>
                  <div className="text-slate-400 truncate">{stu.phone || stu.email}</div>
                  <div className="pt-2 flex items-center gap-2">
                    {studentQrs[stu.id] && (
                      <a
                        href={studentQrs[stu.id]}
                        download={`${stu.rollNumber}-qr.png`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold"
                      >
                        <Download className="w-3 h-3" /> QR Badge
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => void deleteStudent(stu.id)}
                      className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                      title="Remove student"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ATTENDANCE LOGS & CSV EXPORT */}
      {subTab === 'logs' && (
        <div className="bg-white border border-slate-200 rounded shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="text-sm font-bold text-[#1d2327]">
              Attendance Check-In Records ({db.attendanceRecords.length})
            </div>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 bg-[#2271b1] text-white px-3.5 py-1.5 rounded text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Roll #</th>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {db.attendanceRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">{rec.sessionDate}</td>
                    <td className="px-4 py-3 font-mono text-slate-600">{rec.rollNumber}</td>
                    <td className="px-4 py-3 font-semibold text-[#1d2327]">{rec.studentName}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2271b1] font-medium">
                        {rec.method}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">
                        {rec.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {new Date(rec.checkedInAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
