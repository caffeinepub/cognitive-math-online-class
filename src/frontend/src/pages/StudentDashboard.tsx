import React, { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import {
  useGetCallerUserProfile,
  useGetStudentProfile,
  useGetUpcomingClasses,
  useGetAllWorksheets,
  useGetTestResultsForStudent,
  useGetPaymentRecordsForStudent,
  useMarkPaymentMade,
  useGetAllCourses,
} from '../hooks/useQueries';
import ProtectedRoute from '../components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Video, Download, FileText, CreditCard, CheckCircle,
  AlertCircle, Clock, BookOpen, Loader2, ExternalLink, Copy
} from 'lucide-react';
import type { Principal } from '@dfinity/principal';

function formatDate(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  return new Date(ms).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

function formatGrade(grade: string): string {
  return grade.replace('grade', 'Grade ');
}

function StudentDashboardContent() {
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const principal = identity?.getPrincipal() as Principal | undefined;

  const { data: studentProfile, isLoading: profileLoading } = useGetStudentProfile(principal ?? null);
  const { data: upcomingClasses, isLoading: classesLoading } = useGetUpcomingClasses(
    studentProfile?.grade ?? null
  );
  const { data: worksheets, isLoading: worksheetsLoading } = useGetAllWorksheets();
  const { data: testResults, isLoading: testsLoading } = useGetTestResultsForStudent(principal ?? null);
  const { data: paymentRecords, isLoading: paymentsLoading } = useGetPaymentRecordsForStudent(principal ?? null);
  const { data: courses } = useGetAllCourses();

  const markPayment = useMarkPaymentMade();

  const hasPaidFees = studentProfile?.hasPaidFees ?? false;
  const unpaidRecords = paymentRecords?.filter(p => !p.isPaid) ?? [];
  const paidRecords = paymentRecords?.filter(p => p.isPaid) ?? [];

  const getCourseById = (id: bigint) => courses?.find((_, idx) => BigInt(idx) === id);

  const [copiedPrincipal, setCopiedPrincipal] = useState(false);
  const copyPrincipal = () => {
    if (principal) {
      navigator.clipboard.writeText(principal.toString());
      setCopiedPrincipal(true);
      setTimeout(() => setCopiedPrincipal(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-600 text-white py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-teal-200 text-sm mb-1">Student Dashboard</p>
              <h1 className="font-display text-3xl font-bold">
                Welcome, {userProfile?.name || 'Student'}! 👋
              </h1>
              {studentProfile && (
                <p className="text-teal-100 mt-1">{formatGrade(studentProfile.grade)} • {studentProfile.parentMobile}</p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Badge className={hasPaidFees ? 'bg-green-500/20 text-green-200 border-green-500/30' : 'bg-red-500/20 text-red-200 border-red-500/30'}>
                {hasPaidFees ? '✓ Fees Paid' : '⚠ Fees Pending'}
              </Badge>
              <button
                onClick={copyPrincipal}
                className="flex items-center gap-1.5 text-xs text-teal-200 hover:text-white transition-colors"
              >
                <Copy className="w-3 h-3" />
                {copiedPrincipal ? 'Copied!' : 'Copy Principal ID'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Fee Alert */}
        {!hasPaidFees && unpaidRecords.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-amber-800">Fee Payment Required</h4>
              <p className="text-amber-700 text-sm mt-0.5">
                Please pay your fees to unlock class join links and access all materials.
              </p>
            </div>
          </div>
        )}

        <Tabs defaultValue="classes">
          <TabsList className="mb-6 bg-muted">
            <TabsTrigger value="classes">
              <Video className="w-4 h-4 mr-2" /> Classes
            </TabsTrigger>
            <TabsTrigger value="worksheets">
              <BookOpen className="w-4 h-4 mr-2" /> Worksheets
            </TabsTrigger>
            <TabsTrigger value="results">
              <FileText className="w-4 h-4 mr-2" /> Test Results
            </TabsTrigger>
            <TabsTrigger value="fees">
              <CreditCard className="w-4 h-4 mr-2" /> Fees
            </TabsTrigger>
          </TabsList>

          {/* Classes Tab */}
          <TabsContent value="classes">
            <Card className="shadow-card border-border">
              <CardHeader>
                <CardTitle className="font-display text-xl flex items-center gap-2">
                  <Video className="w-5 h-5 text-teal-600" />
                  Upcoming Classes
                </CardTitle>
              </CardHeader>
              <CardContent>
                {classesLoading ? (
                  <div className="space-y-3">
                    {[1,2,3].map(i => <Skeleton key={i} className="h-20 w-full rounded-lg" />)}
                  </div>
                ) : !upcomingClasses || upcomingClasses.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No upcoming classes scheduled yet.</p>
                    <p className="text-sm mt-1">Check back later or contact your teacher.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {upcomingClasses.map((cls, idx) => {
                      const course = getCourseById(cls.courseId);
                      return (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:bg-muted/30 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                              <Video className="w-5 h-5 text-teal-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground">
                                {course?.name || `Class #${idx + 1}`}
                              </h4>
                              <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                                <Clock className="w-3.5 h-3.5" />
                                {formatDate(cls.dateTime)}
                              </p>
                            </div>
                          </div>
                          {hasPaidFees ? (
                            <a href={cls.classLink} target="_blank" rel="noopener noreferrer">
                              <Button size="sm" className="bg-teal-500 hover:bg-teal-600 text-white border-0">
                                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                                Join Class
                              </Button>
                            </a>
                          ) : (
                            <Button size="sm" disabled variant="outline" className="text-muted-foreground">
                              <AlertCircle className="w-3.5 h-3.5 mr-1.5" />
                              Pay Fees First
                            </Button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Worksheets Tab */}
          <TabsContent value="worksheets">
            <Card className="shadow-card border-border">
              <CardHeader>
                <CardTitle className="font-display text-xl flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-teal-600" />
                  Study Materials & Worksheets
                </CardTitle>
              </CardHeader>
              <CardContent>
                {worksheetsLoading ? (
                  <div className="space-y-3">
                    {[1,2,3].map(i => <Skeleton key={i} className="h-16 w-full rounded-lg" />)}
                  </div>
                ) : !worksheets || worksheets.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No worksheets uploaded yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {worksheets.map((ws, idx) => {
                      const course = getCourseById(ws.courseId);
                      return (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:bg-muted/30 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                              <FileText className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground text-sm">{ws.title}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {course?.name || 'Course'} • Lesson: {ws.lesson}
                              </p>
                            </div>
                          </div>
                          <a href={ws.fileBlob.getDirectURL()} target="_blank" rel="noopener noreferrer" download>
                            <Button size="sm" variant="outline" className="border-teal-500 text-teal-700 hover:bg-teal-50">
                              <Download className="w-3.5 h-3.5 mr-1.5" />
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
          </TabsContent>

          {/* Test Results Tab */}
          <TabsContent value="results">
            <Card className="shadow-card border-border">
              <CardHeader>
                <CardTitle className="font-display text-xl flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  Test Results & Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                {testsLoading ? (
                  <div className="space-y-3">
                    {[1,2,3].map(i => <Skeleton key={i} className="h-24 w-full rounded-lg" />)}
                  </div>
                ) : !testResults || testResults.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No test results yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {testResults.map((result, idx) => {
                      const score = Number(result.score);
                      const scoreColor = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-amber-600' : 'text-red-600';
                      const scoreBg = score >= 80 ? 'bg-green-50' : score >= 60 ? 'bg-amber-50' : 'bg-red-50';
                      return (
                        <div key={idx} className="p-4 rounded-xl border border-border bg-card">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-foreground">Test #{Number(result.testId)}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5">{formatDate(result.date)}</p>
                            </div>
                            <div className={`px-4 py-2 rounded-xl ${scoreBg} text-center`}>
                              <div className={`text-2xl font-display font-bold ${scoreColor}`}>{score}</div>
                              <div className="text-xs text-muted-foreground">/ 100</div>
                            </div>
                          </div>
                          {result.feedback && (
                            <div className="bg-muted/50 rounded-lg p-3">
                              <p className="text-xs font-medium text-muted-foreground mb-1">Teacher's Feedback:</p>
                              <p className="text-sm text-foreground">{result.feedback}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fees Tab */}
          <TabsContent value="fees">
            <Card className="shadow-card border-border">
              <CardHeader>
                <CardTitle className="font-display text-xl flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-teal-600" />
                  Fee Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                {paymentsLoading ? (
                  <div className="space-y-3">
                    {[1,2].map(i => <Skeleton key={i} className="h-20 w-full rounded-lg" />)}
                  </div>
                ) : !paymentRecords || paymentRecords.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No payment records found.</p>
                    <p className="text-sm mt-1">Contact your teacher to set up fee records.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Paid Records */}
                    {paidRecords.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Paid</h4>
                        <div className="space-y-3">
                          {paidRecords.map((record, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-green-200 bg-green-50">
                              <div>
                                <div className="font-semibold text-foreground">₹{Number(record.amount)}</div>
                                <div className="text-xs text-muted-foreground mt-0.5">Due: {formatDate(record.dueDate)}</div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 border-green-200">
                                <CheckCircle className="w-3 h-3 mr-1" /> Paid
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Unpaid Records */}
                    {unpaidRecords.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Pending</h4>
                        <div className="space-y-3">
                          {unpaidRecords.map((record, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-amber-200 bg-amber-50">
                              <div>
                                <div className="font-semibold text-foreground">₹{Number(record.amount)}</div>
                                <div className="text-xs text-muted-foreground mt-0.5">Due: {formatDate(record.dueDate)}</div>
                              </div>
                              <Button
                                size="sm"
                                onClick={() => markPayment.mutate(record.id)}
                                disabled={markPayment.isPending}
                                className="bg-amber-500 hover:bg-amber-600 text-white border-0"
                              >
                                {markPayment.isPending ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  'Mark as Paid'
                                )}
                              </Button>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-3 bg-muted/50 rounded-lg p-3">
                          💡 After marking as paid, the teacher will verify and confirm your payment. Class access will be unlocked once confirmed.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  return (
    <ProtectedRoute requiredRole="student">
      <StudentDashboardContent />
    </ProtectedRoute>
  );
}
