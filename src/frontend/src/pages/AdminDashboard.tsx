import React, { useState } from 'react';
import {
  useGetAllCourses,
  useCreateCourse,
  useDeleteCourse,
  useGetAllClassSchedules,
  useScheduleClass,
  useDeleteClassSchedule,
  useGetAllWorksheets,
  useUploadWorksheet,
  useGetAllTestResults,
  useAddTestResult,
  useGetAllStudents,
  useUpdateFeesStatus,
  useCreatePaymentRecord,
  useGetAllPaymentRecords,
  useUpdatePaymentRecordStatus,
  useGetAllDemoRegistrations,
  useMarkDemoReviewed,
  useGetUserProfile,
} from '../hooks/useQueries';
import ProtectedRoute from '../components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import {
  BookOpen, Video, FileText, CreditCard, Users, ClipboardList,
  Plus, Trash2, Loader2, CheckCircle, AlertCircle, Upload, GraduationCap
} from 'lucide-react';
import { GradeLevel as GradeLevelEnum } from '../backend';
import type { GradeLevel } from '../backend';
import type { Principal } from '@dfinity/principal';

function formatDate(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  return new Date(ms).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

function formatGrade(grade: string): string {
  return grade.replace('grade', 'Grade ');
}

const GRADE_OPTIONS: { value: GradeLevel; label: string }[] = [
  { value: GradeLevelEnum.grade5, label: 'Grade 5' },
  { value: GradeLevelEnum.grade6, label: 'Grade 6' },
  { value: GradeLevelEnum.grade7, label: 'Grade 7' },
  { value: GradeLevelEnum.grade8, label: 'Grade 8' },
  { value: GradeLevelEnum.grade9, label: 'Grade 9' },
  { value: GradeLevelEnum.grade10, label: 'Grade 10' },
  { value: GradeLevelEnum.grade11, label: 'Grade 11' },
  { value: GradeLevelEnum.grade12, label: 'Grade 12' },
];

// ── Courses Section ───────────────────────────────────────────────────────────
function CoursesSection() {
  const { data: courses, isLoading } = useGetAllCourses();
  const createCourse = useCreateCourse();
  const deleteCourse = useDeleteCourse();

  const [name, setName] = useState('');
  const [board, setBoard] = useState('');
  const [grade, setGrade] = useState<GradeLevel | ''>('');
  const [sessionType, setSessionType] = useState('');
  const [timing, setTiming] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !board || !grade || !sessionType || !timing) return;
    await createCourse.mutateAsync({ name, board, grade: grade as GradeLevel, sessionType, timing });
    setName(''); setBoard(''); setGrade(''); setSessionType(''); setTiming('');
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <Plus className="w-5 h-5 text-teal-600" /> Add New Course
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Course Name *</Label>
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Grade 8 Maths" required />
            </div>
            <div className="space-y-2">
              <Label>Board *</Label>
              <Input value={board} onChange={e => setBoard(e.target.value)} placeholder="e.g. CBSE / ICSE" required />
            </div>
            <div className="space-y-2">
              <Label>Grade *</Label>
              <Select value={grade} onValueChange={v => setGrade(v as GradeLevel)}>
                <SelectTrigger><SelectValue placeholder="Select grade" /></SelectTrigger>
                <SelectContent>
                  {GRADE_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Session Type *</Label>
              <Input value={sessionType} onChange={e => setSessionType(e.target.value)} placeholder="e.g. Group / One-on-One" required />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Timing *</Label>
              <Input value={timing} onChange={e => setTiming(e.target.value)} placeholder="e.g. 5:00 PM – 6:00 PM IST" required />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={createCourse.isPending} className="bg-teal-500 hover:bg-teal-600 text-white border-0">
                {createCourse.isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...</> : <><Plus className="w-4 h-4 mr-2" /> Add Course</>}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">All Courses ({courses?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-14 rounded-lg" />)}</div>
          ) : !courses || courses.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No courses yet. Add one above.</p>
          ) : (
            <div className="space-y-2">
              {courses.map((course, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors">
                  <div>
                    <span className="font-medium text-foreground">{course.name}</span>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">{formatGrade(course.grade)}</Badge>
                      <Badge variant="outline" className="text-xs">{course.board}</Badge>
                      <Badge variant="outline" className="text-xs">{course.sessionType}</Badge>
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteCourse.mutate(BigInt(idx))}
                    disabled={deleteCourse.isPending}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ── Class Schedules Section ───────────────────────────────────────────────────
function SchedulesSection() {
  const { data: courses } = useGetAllCourses();
  const { data: schedules, isLoading } = useGetAllClassSchedules();
  const scheduleClass = useScheduleClass();
  const deleteSchedule = useDeleteClassSchedule();

  const [courseId, setCourseId] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [classLink, setClassLink] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseId || !dateTime || !classLink) return;
    const dtMs = new Date(dateTime).getTime();
    const dtNs = BigInt(dtMs) * BigInt(1_000_000);
    await scheduleClass.mutateAsync({ courseId: BigInt(courseId), dateTime: dtNs, classLink });
    setCourseId(''); setDateTime(''); setClassLink('');
  };

  const getCourseById = (id: bigint) => courses?.find((_, idx) => BigInt(idx) === id);

  return (
    <div className="space-y-6">
      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <Plus className="w-5 h-5 text-teal-600" /> Schedule a Class
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Course *</Label>
              <Select value={courseId} onValueChange={setCourseId}>
                <SelectTrigger><SelectValue placeholder="Select course" /></SelectTrigger>
                <SelectContent>
                  {courses?.map((c, idx) => (
                    <SelectItem key={idx} value={String(idx)}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Date & Time *</Label>
              <Input type="datetime-local" value={dateTime} onChange={e => setDateTime(e.target.value)} required />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Class Link (Zoom / Google Meet) *</Label>
              <Input value={classLink} onChange={e => setClassLink(e.target.value)} placeholder="https://meet.google.com/..." required />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={scheduleClass.isPending} className="bg-teal-500 hover:bg-teal-600 text-white border-0">
                {scheduleClass.isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Scheduling...</> : <><Plus className="w-4 h-4 mr-2" /> Schedule Class</>}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">All Scheduled Classes ({schedules?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
          ) : !schedules || schedules.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No classes scheduled yet.</p>
          ) : (
            <div className="space-y-2">
              {schedules.map((cls, idx) => {
                const course = getCourseById(cls.courseId);
                return (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                    <div>
                      <span className="font-medium text-foreground">{course?.name || `Course #${Number(cls.courseId)}`}</span>
                      <div className="text-xs text-muted-foreground mt-0.5">{formatDate(cls.dateTime)}</div>
                      <a href={cls.classLink} target="_blank" rel="noopener noreferrer" className="text-xs text-teal-600 hover:underline truncate block max-w-xs">{cls.classLink}</a>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => deleteSchedule.mutate(cls.id)}
                      disabled={deleteSchedule.isPending}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ── Worksheets Section ────────────────────────────────────────────────────────
function WorksheetsSection() {
  const { data: courses } = useGetAllCourses();
  const { data: worksheets, isLoading } = useGetAllWorksheets();
  const uploadWorksheet = useUploadWorksheet();

  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState('');
  const [lesson, setLesson] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !courseId || !lesson || !file) return;
    setUploadProgress(0);
    await uploadWorksheet.mutateAsync({
      title,
      courseId: BigInt(courseId),
      lesson,
      file,
      onProgress: setUploadProgress,
    });
    setTitle(''); setCourseId(''); setLesson(''); setFile(null); setUploadProgress(0);
  };

  const getCourseById = (id: bigint) => courses?.find((_, idx) => BigInt(idx) === id);

  return (
    <div className="space-y-6">
      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <Upload className="w-5 h-5 text-teal-600" /> Upload Worksheet
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpload} className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Algebra Worksheet 1" required />
            </div>
            <div className="space-y-2">
              <Label>Course *</Label>
              <Select value={courseId} onValueChange={setCourseId}>
                <SelectTrigger><SelectValue placeholder="Select course" /></SelectTrigger>
                <SelectContent>
                  {courses?.map((c, idx) => (
                    <SelectItem key={idx} value={String(idx)}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Lesson *</Label>
              <Input value={lesson} onChange={e => setLesson(e.target.value)} placeholder="e.g. Chapter 3 - Linear Equations" required />
            </div>
            <div className="space-y-2">
              <Label>File *</Label>
              <Input type="file" onChange={e => setFile(e.target.files?.[0] ?? null)} accept=".pdf,.doc,.docx,.png,.jpg" required />
            </div>
            {uploadWorksheet.isPending && uploadProgress > 0 && (
              <div className="sm:col-span-2 space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Uploading...</span><span>{uploadProgress}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
                </div>
              </div>
            )}
            <div className="sm:col-span-2">
              <Button type="submit" disabled={uploadWorksheet.isPending} className="bg-teal-500 hover:bg-teal-600 text-white border-0">
                {uploadWorksheet.isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...</> : <><Upload className="w-4 h-4 mr-2" /> Upload Worksheet</>}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">All Worksheets ({worksheets?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-14 rounded-lg" />)}</div>
          ) : !worksheets || worksheets.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No worksheets uploaded yet.</p>
          ) : (
            <div className="space-y-2">
              {worksheets.map((ws, idx) => {
                const course = getCourseById(ws.courseId);
                return (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                    <div>
                      <span className="font-medium text-foreground">{ws.title}</span>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {course?.name || 'Course'} • {ws.lesson}
                      </div>
                    </div>
                    <a href={ws.fileBlob.getDirectURL()} target="_blank" rel="noopener noreferrer" download>
                      <Button size="sm" variant="outline" className="border-teal-500 text-teal-700 hover:bg-teal-50 text-xs">
                        Download
                      </Button>
                    </a>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ── Test Results Section ──────────────────────────────────────────────────────
function TestResultsSection() {
  const { data: students } = useGetAllStudents();
  const { data: testResults, isLoading } = useGetAllTestResults();
  const addTestResult = useAddTestResult();

  const [studentId, setStudentId] = useState('');
  const [testId, setTestId] = useState('');
  const [score, setScore] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !testId || !score) return;
    const { Principal } = await import('@dfinity/principal');
    await addTestResult.mutateAsync({
      studentId: Principal.fromText(studentId),
      testId: BigInt(testId),
      score: BigInt(score),
      feedback,
    });
    setStudentId(''); setTestId(''); setScore(''); setFeedback('');
  };

  const getStudentName = (id: Principal) => {
    const entry = students?.find(([p]) => p.toString() === id.toString());
    return entry ? entry[1].name : id.toString().slice(0, 12) + '...';
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <Plus className="w-5 h-5 text-teal-600" /> Add Test Result
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Student *</Label>
              <Select value={studentId} onValueChange={setStudentId}>
                <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
                <SelectContent>
                  {students?.map(([principal, profile]) => (
                    <SelectItem key={principal.toString()} value={principal.toString()}>
                      {profile.name} ({formatGrade(profile.grade)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Test ID *</Label>
              <Input type="number" value={testId} onChange={e => setTestId(e.target.value)} placeholder="e.g. 1" min="1" required />
            </div>
            <div className="space-y-2">
              <Label>Score (out of 100) *</Label>
              <Input type="number" value={score} onChange={e => setScore(e.target.value)} placeholder="e.g. 85" min="0" max="100" required />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Feedback</Label>
              <Textarea value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="Write feedback for the student..." rows={3} />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={addTestResult.isPending} className="bg-teal-500 hover:bg-teal-600 text-white border-0">
                {addTestResult.isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Adding...</> : <><Plus className="w-4 h-4 mr-2" /> Add Result</>}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">All Test Results ({testResults?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
          ) : !testResults || testResults.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No test results yet.</p>
          ) : (
            <div className="space-y-2">
              {[...testResults].reverse().map((result, idx) => {
                const score = Number(result.score);
                const scoreColor = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-amber-600' : 'text-red-600';
                return (
                  <div key={idx} className="flex items-start justify-between p-3 rounded-lg border border-border bg-card">
                    <div>
                      <span className="font-medium text-foreground">{getStudentName(result.studentId)}</span>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        Test #{Number(result.testId)} • {formatDate(result.date)}
                      </div>
                      {result.feedback && <div className="text-xs text-foreground/70 mt-1 italic">"{result.feedback}"</div>}
                    </div>
                    <div className={`text-xl font-display font-bold ${scoreColor} ml-4`}>{score}</div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ── Students Section ──────────────────────────────────────────────────────────
function StudentsSection() {
  const { data: students, isLoading } = useGetAllStudents();
  const updateFees = useUpdateFeesStatus();
  const createPayment = useCreatePaymentRecord();

  const [selectedStudent, setSelectedStudent] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !amount || !dueDate) return;
    const { Principal } = await import('@dfinity/principal');
    const dueDateMs = new Date(dueDate).getTime();
    const dueDateNs = BigInt(dueDateMs) * BigInt(1_000_000);
    await createPayment.mutateAsync({
      studentId: Principal.fromText(selectedStudent),
      amount: BigInt(amount),
      dueDate: dueDateNs,
    });
    setSelectedStudent(''); setAmount(''); setDueDate('');
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-teal-600" /> Create Payment Record
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreatePayment} className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Student *</Label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
                <SelectContent>
                  {students?.map(([principal, profile]) => (
                    <SelectItem key={principal.toString()} value={principal.toString()}>
                      {profile.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Amount (₹) *</Label>
              <Input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 2000" min="1" required />
            </div>
            <div className="space-y-2">
              <Label>Due Date *</Label>
              <Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
            </div>
            <div className="sm:col-span-3">
              <Button type="submit" disabled={createPayment.isPending} className="bg-teal-500 hover:bg-teal-600 text-white border-0">
                {createPayment.isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...</> : <><Plus className="w-4 h-4 mr-2" /> Create Payment Record</>}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">All Students ({students?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
          ) : !students || students.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No students registered yet.</p>
          ) : (
            <div className="space-y-2">
              {students.map(([principal, profile]) => (
                <div key={principal.toString()} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                  <div>
                    <span className="font-medium text-foreground">{profile.name}</span>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">{formatGrade(profile.grade)}</Badge>
                      <Badge
                        className={`text-xs ${profile.hasPaidFees ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}
                      >
                        {profile.hasPaidFees ? '✓ Paid' : '✗ Unpaid'}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{profile.parentMobile}</div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateFees.mutate({ studentId: principal as Principal, isPaid: !profile.hasPaidFees, paymentDueDate: null })}
                      disabled={updateFees.isPending}
                      className={`text-xs ${profile.hasPaidFees ? 'border-red-300 text-red-600 hover:bg-red-50' : 'border-green-300 text-green-600 hover:bg-green-50'}`}
                    >
                      {profile.hasPaidFees ? 'Mark Unpaid' : 'Mark Paid'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ── Payments Section ──────────────────────────────────────────────────────────
function PaymentsSection() {
  const { data: payments, isLoading } = useGetAllPaymentRecords();
  const { data: students } = useGetAllStudents();
  const updateStatus = useUpdatePaymentRecordStatus();
  const updateFees = useUpdateFeesStatus();

  const getStudentName = (id: Principal) => {
    const entry = students?.find(([p]) => p.toString() === id.toString());
    return entry ? entry[1].name : id.toString().slice(0, 12) + '...';
  };

  const handleConfirm = async (paymentId: bigint, studentId: Principal) => {
    await updateStatus.mutateAsync({ paymentId, isPaid: true });
    await updateFees.mutateAsync({ studentId, isPaid: true, paymentDueDate: null });
  };

  const handleReject = async (paymentId: bigint, studentId: Principal) => {
    await updateStatus.mutateAsync({ paymentId, isPaid: false });
    await updateFees.mutateAsync({ studentId, isPaid: false, paymentDueDate: null });
  };

  return (
    <Card className="shadow-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">Payment Records ({payments?.length ?? 0})</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
        ) : !payments || payments.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No payment records yet.</p>
        ) : (
          <div className="space-y-3">
            {payments.map((record, idx) => (
              <div key={idx} className={`flex items-center justify-between p-4 rounded-xl border ${record.isPaid ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'}`}>
                <div>
                  <div className="font-semibold text-foreground">{getStudentName(record.studentId)}</div>
                  <div className="text-sm text-foreground/80">₹{Number(record.amount)}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Due: {formatDate(record.dueDate)}</div>
                </div>
                <div className="flex items-center gap-2">
                  {record.isPaid ? (
                    <Badge className="bg-green-100 text-green-700 border-green-200">
                      <CheckCircle className="w-3 h-3 mr-1" /> Confirmed
                    </Badge>
                  ) : (
                    <>
                      <Button
                        size="sm"
                        onClick={() => handleConfirm(record.id, record.studentId as Principal)}
                        disabled={updateStatus.isPending || updateFees.isPending}
                        className="bg-green-500 hover:bg-green-600 text-white border-0 text-xs"
                      >
                        {updateStatus.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <><CheckCircle className="w-3 h-3 mr-1" /> Confirm</>}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(record.id, record.studentId as Principal)}
                        disabled={updateStatus.isPending || updateFees.isPending}
                        className="border-red-300 text-red-600 hover:bg-red-50 text-xs"
                      >
                        <AlertCircle className="w-3 h-3 mr-1" /> Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Demo Registrations Section ────────────────────────────────────────────────
function DemoRegistrationsSection() {
  const { data: registrations, isLoading } = useGetAllDemoRegistrations();
  const markReviewed = useMarkDemoReviewed();

  const pending = registrations?.filter(r => !r.isReviewed) ?? [];
  const reviewed = registrations?.filter(r => r.isReviewed) ?? [];

  return (
    <Card className="shadow-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg flex items-center gap-2">
          Demo Registrations
          {pending.length > 0 && (
            <Badge className="bg-amber-100 text-amber-700 border-amber-200 ml-2">
              {pending.length} pending
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
        ) : !registrations || registrations.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No demo registrations yet.</p>
        ) : (
          <div className="space-y-4">
            {pending.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Pending Review</h4>
                <div className="space-y-2">
                  {registrations.map((reg, idx) => {
                    if (reg.isReviewed) return null;
                    return (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-amber-200 bg-amber-50">
                        <div>
                          <span className="font-medium text-foreground">{reg.studentName}</span>
                          <div className="flex gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">{formatGrade(reg.grade)}</Badge>
                            <span className="text-xs text-muted-foreground">{reg.parentMobile}</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">Preferred: {reg.preferredTime}</div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => markReviewed.mutate(BigInt(idx))}
                          disabled={markReviewed.isPending}
                          className="bg-teal-500 hover:bg-teal-600 text-white border-0 text-xs"
                        >
                          {markReviewed.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <><CheckCircle className="w-3 h-3 mr-1" /> Mark Reviewed</>}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {reviewed.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Reviewed</h4>
                <div className="space-y-2">
                  {registrations.map((reg, idx) => {
                    if (!reg.isReviewed) return null;
                    return (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-green-200 bg-green-50">
                        <div>
                          <span className="font-medium text-foreground">{reg.studentName}</span>
                          <div className="flex gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">{formatGrade(reg.grade)}</Badge>
                            <span className="text-xs text-muted-foreground">{reg.parentMobile}</span>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">
                          <CheckCircle className="w-3 h-3 mr-1" /> Reviewed
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Main Admin Dashboard ──────────────────────────────────────────────────────
function AdminDashboardContent() {
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: students } = useGetAllStudents();
  const { data: courses } = useGetAllCourses();
  const { data: registrations } = useGetAllDemoRegistrations();
  const { data: payments } = useGetAllPaymentRecords();

  const pendingDemos = registrations?.filter(r => !r.isReviewed).length ?? 0;
  const pendingPayments = payments?.filter(p => !p.isPaid).length ?? 0;

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-600 text-white py-10">
        <div className="container mx-auto px-4">
          <p className="text-teal-200 text-sm mb-1">Admin Dashboard</p>
          <h1 className="font-display text-3xl font-bold">
            Welcome, {userProfile?.name || 'Admin'}! 👋
          </h1>
          <p className="text-teal-100 mt-1">Manage your classes, students, and materials</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Students', value: students?.length ?? 0, color: 'text-teal-600' },
            { label: 'Total Courses', value: courses?.length ?? 0, color: 'text-amber-600' },
            { label: 'Pending Demos', value: pendingDemos, color: pendingDemos > 0 ? 'text-amber-600' : 'text-teal-600' },
            { label: 'Pending Payments', value: pendingPayments, color: pendingPayments > 0 ? 'text-red-600' : 'text-teal-600' },
          ].map((stat) => (
            <Card key={stat.label} className="shadow-card border-border">
              <CardContent className="p-4 text-center">
                <div className={`text-3xl font-display font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="courses">
          <TabsList className="mb-6 bg-muted flex-wrap h-auto gap-1">
            <TabsTrigger value="courses">
              <BookOpen className="w-4 h-4 mr-1.5" /> Courses
            </TabsTrigger>
            <TabsTrigger value="schedules">
              <Video className="w-4 h-4 mr-1.5" /> Schedules
            </TabsTrigger>
            <TabsTrigger value="worksheets">
              <FileText className="w-4 h-4 mr-1.5" /> Materials
            </TabsTrigger>
            <TabsTrigger value="tests">
              <ClipboardList className="w-4 h-4 mr-1.5" /> Tests
            </TabsTrigger>
            <TabsTrigger value="students">
              <Users className="w-4 h-4 mr-1.5" /> Students
            </TabsTrigger>
            <TabsTrigger value="payments">
              <CreditCard className="w-4 h-4 mr-1.5" /> Payments
            </TabsTrigger>
            <TabsTrigger value="demos" className="relative">
              <GraduationCap className="w-4 h-4 mr-1.5" /> Demos
              {pendingDemos > 0 && (
                <span className="ml-1.5 bg-amber-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {pendingDemos}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses"><CoursesSection /></TabsContent>
          <TabsContent value="schedules"><SchedulesSection /></TabsContent>
          <TabsContent value="worksheets"><WorksheetsSection /></TabsContent>
          <TabsContent value="tests"><TestResultsSection /></TabsContent>
          <TabsContent value="students"><StudentsSection /></TabsContent>
          <TabsContent value="payments"><PaymentsSection /></TabsContent>
          <TabsContent value="demos"><DemoRegistrationsSection /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// We need to import useGetCallerUserProfile inside AdminDashboardContent
import { useGetCallerUserProfile } from '../hooks/useQueries';

export default function AdminDashboard() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
