import React from 'react';
import {
  useGetAllCourses,
  useGetAllClassSchedules,
  useGetAllWorksheets,
  useGetAllTestResults,
  useGetAllStudents,
  useGetAllPaymentRecords,
  useGetCallerUserProfile,
} from '../hooks/useQueries';
import ProtectedRoute from '../components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import {
  BookOpen, Video, FileText, CreditCard, Users, ClipboardList,
  ExternalLink, Eye, CheckCircle, AlertCircle
} from 'lucide-react';
import { GradeLevel as GradeLevelEnum } from '../backend';
import type { Principal } from '@dfinity/principal';

function formatDate(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  return new Date(ms).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

function formatGrade(grade: string): string {
  return grade.replace('grade', 'Grade ');
}

// ── Courses Section (read-only) ───────────────────────────────────────────────
function CoursesSection() {
  const { data: courses, isLoading } = useGetAllCourses();

  return (
    <Card className="shadow-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">All Courses ({courses?.length ?? 0})</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-14 rounded-lg" />)}</div>
        ) : !courses || courses.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No courses available yet.</p>
        ) : (
          <div className="space-y-2">
            {courses.map((course, idx) => (
              <div key={`course-${idx}-${course.name}`} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-colors">
                <div>
                  <span className="font-semibold text-foreground">{course.name}</span>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    <Badge variant="secondary" className="text-xs">{formatGrade(course.grade)}</Badge>
                    <Badge variant="outline" className="text-xs">{course.board}</Badge>
                    <Badge variant="outline" className="text-xs">{course.sessionType}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    <span className="font-medium text-teal-700">Timing:</span> {course.timing}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Schedules Section (read-only) ─────────────────────────────────────────────
function SchedulesSection() {
  const { data: courses } = useGetAllCourses();
  const { data: schedules, isLoading } = useGetAllClassSchedules();

  const getCourseById = (id: bigint) => courses?.find((_, idx) => BigInt(idx) === id);

  return (
    <Card className="shadow-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">Scheduled Classes ({schedules?.length ?? 0})</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
        ) : !schedules || schedules.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No classes scheduled yet.</p>
        ) : (
          <div className="space-y-3">
            {schedules.map((cls, idx) => {
              const course = getCourseById(cls.courseId);
              return (
                <div key={`schedule-${idx}-${cls.id}`} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-colors">
                  <div className="space-y-1">
                    <span className="font-semibold text-foreground">{course?.name || `Course #${Number(cls.courseId)}`}</span>
                    <div className="text-sm text-muted-foreground">{formatDate(cls.dateTime)}</div>
                    {cls.classLink && (
                      <a
                        href={cls.classLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-teal-600 hover:text-teal-700 hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" /> Join Meeting
                      </a>
                    )}
                  </div>
                  <Badge variant="outline" className="border-teal-200 text-teal-700 text-xs">Scheduled</Badge>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Materials Section (read-only) ─────────────────────────────────────────────
function MaterialsSection() {
  const { data: courses } = useGetAllCourses();
  const { data: worksheets, isLoading } = useGetAllWorksheets();

  const getCourseById = (id: bigint) => courses?.find((_, idx) => BigInt(idx) === id);

  return (
    <Card className="shadow-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">Worksheets & Materials ({worksheets?.length ?? 0})</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-14 rounded-lg" />)}</div>
        ) : !worksheets || worksheets.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No materials uploaded yet.</p>
        ) : (
          <div className="space-y-2">
            {worksheets.map((ws, idx) => {
              const course = getCourseById(ws.courseId);
              return (
                <div key={`ws-${idx}-${ws.id}`} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-colors">
                  <div>
                    <span className="font-semibold text-foreground">{ws.title}</span>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {course?.name || 'Course'} &bull; {ws.lesson}
                    </div>
                    <div className="text-xs text-muted-foreground">{formatDate(ws.uploadDate)}</div>
                  </div>
                  <a href={ws.fileBlob.getDirectURL()} target="_blank" rel="noopener noreferrer" download>
                    <Button size="sm" variant="outline" className="border-teal-500 text-teal-700 hover:bg-teal-50 text-xs">
                      <ExternalLink className="w-3 h-3 mr-1" /> View
                    </Button>
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Test Results Section (read-only) ──────────────────────────────────────────
function TestResultsSection() {
  const { data: students } = useGetAllStudents();
  const { data: testResults, isLoading } = useGetAllTestResults();

  const getStudentName = (id: Principal) => {
    const entry = students?.find(([p]) => p.toString() === id.toString());
    return entry ? entry[1].name : id.toString().slice(0, 12) + '...';
  };

  return (
    <Card className="shadow-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">Test Results ({testResults?.length ?? 0})</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
        ) : !testResults || testResults.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No test results recorded yet.</p>
        ) : (
          <div className="space-y-2">
            {[...testResults].reverse().map((result, idx) => {
              const score = Number(result.score);
              const scoreColor = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-amber-600' : 'text-red-600';
              const scoreBg = score >= 80 ? 'bg-green-50 border-green-200' : score >= 60 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200';
              return (
                <div key={`result-${idx}-${result.testId}`} className={`flex items-start justify-between p-4 rounded-lg border ${scoreBg}`}>
                  <div>
                    <span className="font-semibold text-foreground">{getStudentName(result.studentId)}</span>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      Test #{Number(result.testId)} &bull; {formatDate(result.date)}
                    </div>
                    {result.feedback && (
                      <div className="text-xs text-foreground/70 mt-1 italic">"{result.feedback}"</div>
                    )}
                  </div>
                  <div className={`text-2xl font-display font-bold ${scoreColor} ml-4`}>{score}</div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Students Section (read-only) ──────────────────────────────────────────────
function StudentsSection() {
  const { data: students, isLoading } = useGetAllStudents();
  const { data: payments } = useGetAllPaymentRecords();

  const getPendingPayment = (principal: Principal) => {
    return payments?.find(p => p.studentId.toString() === principal.toString() && !p.isPaid);
  };

  return (
    <Card className="shadow-card border-border">
      <CardHeader>
        <CardTitle className="font-display text-lg">Enrolled Students ({students?.length ?? 0})</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
        ) : !students || students.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No students enrolled yet.</p>
        ) : (
          <div className="space-y-2">
            {students.map(([principal, profile]) => {
              const pending = getPendingPayment(principal);
              return (
                <div key={principal.toString()} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-colors">
                  <div>
                    <span className="font-semibold text-foreground">{profile.name}</span>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      <Badge variant="secondary" className="text-xs">{formatGrade(profile.grade)}</Badge>
                      <Badge
                        className={`text-xs border ${profile.hasPaidFees
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-red-50 text-red-700 border-red-200'}`}
                      >
                        {profile.hasPaidFees
                          ? <><CheckCircle className="w-3 h-3 mr-1 inline" />Paid</>
                          : <><AlertCircle className="w-3 h-3 mr-1 inline" />Unpaid</>}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{profile.parentMobile}</div>
                    {pending && (
                      <div className="text-xs text-amber-600 mt-0.5">
                        Pending: &#8377;{Number(pending.amount)} (due {formatDate(pending.dueDate)})
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Main Teacher Dashboard ────────────────────────────────────────────────────
function TeacherDashboardContent() {
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: students } = useGetAllStudents();
  const { data: courses } = useGetAllCourses();
  const { data: schedules } = useGetAllClassSchedules();

  const upcomingClasses = schedules?.filter(s => {
    const ms = Number(s.dateTime / BigInt(1_000_000));
    return ms > Date.now();
  }).length ?? 0;

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-600 text-white py-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="inline-flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1 text-xs font-medium text-white/90">
              <Eye className="w-3.5 h-3.5" /> Teacher Preview
            </div>
          </div>
          <h1 className="font-display text-3xl font-bold">
            Class Overview
          </h1>
          <p className="text-indigo-100 mt-1">Read-only view of all courses, schedules, and student data</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Students', value: students?.length ?? 0, color: 'text-indigo-600' },
            { label: 'Total Courses', value: courses?.length ?? 0, color: 'text-teal-600' },
            { label: 'Upcoming Classes', value: upcomingClasses, color: upcomingClasses > 0 ? 'text-amber-600' : 'text-indigo-600' },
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
            <TabsTrigger value="materials">
              <FileText className="w-4 h-4 mr-1.5" /> Materials
            </TabsTrigger>
            <TabsTrigger value="tests">
              <ClipboardList className="w-4 h-4 mr-1.5" /> Tests
            </TabsTrigger>
            <TabsTrigger value="students">
              <Users className="w-4 h-4 mr-1.5" /> Students
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses"><CoursesSection /></TabsContent>
          <TabsContent value="schedules"><SchedulesSection /></TabsContent>
          <TabsContent value="materials"><MaterialsSection /></TabsContent>
          <TabsContent value="tests"><TestResultsSection /></TabsContent>
          <TabsContent value="students"><StudentsSection /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function TeacherDashboard() {
  return (
    <ProtectedRoute requiredRole="admin">
      <TeacherDashboardContent />
    </ProtectedRoute>
  );
}
