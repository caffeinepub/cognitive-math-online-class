import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import {
  useGetCallerUserProfile,
  useGetStudentProfile,
  useGetTestResultsForStudent,
  useGetPaymentRecordsForStudent,
  useGetUpcomingClasses,
  useGetAllCourses,
} from '../hooks/useQueries';
import ProtectedRoute from '../components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import {
  FileText, Video, CreditCard, TrendingUp, Clock,
  CheckCircle, AlertCircle, Star
} from 'lucide-react';
import type { Principal } from '@dfinity/principal';

function formatDate(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  return new Date(ms).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

function formatGrade(grade: string): string {
  return grade.replace('grade', 'Grade ');
}

function ParentDashboardContent() {
  const { data: userProfile } = useGetCallerUserProfile();

  const linkedStudentId = userProfile?.linkedStudentId as Principal | undefined;

  const { data: studentProfile, isLoading: profileLoading } = useGetStudentProfile(linkedStudentId ?? null);
  const { data: testResults, isLoading: testsLoading } = useGetTestResultsForStudent(linkedStudentId ?? null);
  const { data: paymentRecords, isLoading: paymentsLoading } = useGetPaymentRecordsForStudent(linkedStudentId ?? null);
  const { data: upcomingClasses, isLoading: classesLoading } = useGetUpcomingClasses(
    studentProfile?.grade ?? null
  );
  const { data: courses } = useGetAllCourses();

  const getCourseById = (id: bigint) => courses?.find((_, idx) => BigInt(idx) === id);

  const avgScore =
    testResults && testResults.length > 0
      ? Math.round(testResults.reduce((sum, r) => sum + Number(r.score), 0) / testResults.length)
      : null;

  const latestResults = testResults ? [...testResults].slice(-5).reverse() : [];

  if (!linkedStudentId) {
    return (
      <div className="min-h-screen bg-background animate-fade-in">
        <div className="bg-gradient-to-r from-teal-700 to-teal-600 text-white py-10">
          <div className="container mx-auto px-4">
            <p className="text-teal-200 text-sm mb-1">Parent Dashboard</p>
            <h1 className="font-display text-3xl font-bold">
              Welcome, {userProfile?.name || 'Parent'}! 👋
            </h1>
          </div>
        </div>
        <div className="container mx-auto px-4 py-16 text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-amber-600" />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-3">No Student Linked</h2>
          <p className="text-muted-foreground mb-4">
            Your account is not linked to a student yet. Please ask your child to share their{' '}
            <strong>Principal ID</strong> from their Student Dashboard, then contact the teacher to update your profile.
          </p>
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 text-left text-sm text-teal-800">
            <p className="font-semibold mb-2">How to link your child's account:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Ask your child to log in to their Student Dashboard</li>
              <li>They should click "Copy Principal ID"</li>
              <li>Contact the teacher to update your parent profile with the ID</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-600 text-white py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-teal-200 text-sm mb-1">Parent Dashboard</p>
              <h1 className="font-display text-3xl font-bold">
                Welcome, {userProfile?.name || 'Parent'}! 👋
              </h1>
              {studentProfile && (
                <p className="text-teal-100 mt-1">
                  Viewing: <strong>{studentProfile.name}</strong> • {formatGrade(studentProfile.grade)}
                </p>
              )}
            </div>
            {studentProfile && (
              <Badge
                className={
                  studentProfile.hasPaidFees
                    ? 'bg-green-500/20 text-green-200 border-green-500/30'
                    : 'bg-red-500/20 text-red-200 border-red-500/30'
                }
              >
                {studentProfile.hasPaidFees ? '✓ Fees Paid' : '⚠ Fees Pending'}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Summary Cards */}
        {profileLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="shadow-card border-border">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-display font-bold text-teal-600">
                  {testResults?.length ?? 0}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Tests Taken</div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-border">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-display font-bold text-amber-600">
                  {avgScore !== null ? `${avgScore}%` : '—'}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Avg Score</div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-border">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-display font-bold text-teal-600">
                  {upcomingClasses?.length ?? 0}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Upcoming Classes</div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-border">
              <CardContent className="p-4 text-center">
                <div
                  className={`text-3xl font-display font-bold ${
                    studentProfile?.hasPaidFees ? 'text-green-600' : 'text-red-500'
                  }`}
                >
                  {studentProfile?.hasPaidFees ? '✓' : '✗'}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Fee Status</div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="classes">
          <TabsList className="mb-6 bg-muted">
            <TabsTrigger value="classes">
              <Video className="w-4 h-4 mr-2" /> Classes
            </TabsTrigger>
            <TabsTrigger value="results">
              <FileText className="w-4 h-4 mr-2" /> Test Results
            </TabsTrigger>
            <TabsTrigger value="progress">
              <TrendingUp className="w-4 h-4 mr-2" /> Progress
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
                  Upcoming Classes for {studentProfile?.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {classesLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-20 w-full rounded-lg" />
                    ))}
                  </div>
                ) : !upcomingClasses || upcomingClasses.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No upcoming classes scheduled yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {upcomingClasses.map((cls, idx) => {
                      const course = getCourseById(cls.courseId);
                      return (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-4 rounded-xl border border-border bg-card"
                        >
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
                          <Badge variant="secondary" className="text-xs">
                            {course?.sessionType || 'Online'}
                          </Badge>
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
                  Test Results & Teacher Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                {testsLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-24 w-full rounded-lg" />
                    ))}
                  </div>
                ) : !testResults || testResults.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No test results yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {[...testResults].reverse().map((result, idx) => {
                      const score = Number(result.score);
                      const scoreColor =
                        score >= 80
                          ? 'text-green-600'
                          : score >= 60
                          ? 'text-amber-600'
                          : 'text-red-600';
                      const scoreBg =
                        score >= 80
                          ? 'bg-green-50'
                          : score >= 60
                          ? 'bg-amber-50'
                          : 'bg-red-50';
                      return (
                        <div key={idx} className="p-4 rounded-xl border border-border bg-card">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-foreground">
                                Test #{Number(result.testId)}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {formatDate(result.date)}
                              </p>
                            </div>
                            <div className={`px-4 py-2 rounded-xl ${scoreBg} text-center`}>
                              <div className={`text-2xl font-display font-bold ${scoreColor}`}>
                                {score}
                              </div>
                              <div className="text-xs text-muted-foreground">/ 100</div>
                            </div>
                          </div>
                          {result.feedback && (
                            <div className="bg-muted/50 rounded-lg p-3">
                              <p className="text-xs font-medium text-muted-foreground mb-1">
                                Teacher's Feedback:
                              </p>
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

          {/* Progress Tab */}
          <TabsContent value="progress">
            <Card className="shadow-card border-border">
              <CardHeader>
                <CardTitle className="font-display text-xl flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-teal-600" />
                  Performance Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                {testsLoading ? (
                  <div className="space-y-3">
                    {[1, 2].map((i) => (
                      <Skeleton key={i} className="h-16 w-full rounded-lg" />
                    ))}
                  </div>
                ) : !testResults || testResults.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No performance data yet.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Overall Stats */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-teal-50 rounded-xl">
                        <div className="text-2xl font-display font-bold text-teal-600">
                          {avgScore}%
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Average Score</div>
                      </div>
                      <div className="text-center p-4 bg-amber-50 rounded-xl">
                        <div className="text-2xl font-display font-bold text-amber-600">
                          {Math.max(...testResults.map((r) => Number(r.score)))}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Best Score</div>
                      </div>
                      <div className="text-center p-4 bg-teal-50 rounded-xl">
                        <div className="text-2xl font-display font-bold text-teal-600">
                          {testResults.length}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Tests Taken</div>
                      </div>
                    </div>

                    {/* Recent Tests */}
                    <div>
                      <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-3">
                        Recent Performance
                      </h4>
                      <div className="space-y-3">
                        {latestResults.map((result, idx) => {
                          const score = Number(result.score);
                          const pct = Math.min(score, 100);
                          const barColor =
                            score >= 80
                              ? 'bg-green-500'
                              : score >= 60
                              ? 'bg-amber-500'
                              : 'bg-red-500';
                          return (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-foreground">Test #{Number(result.testId)}</span>
                                <span className="font-semibold">{score}/100</span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${barColor} transition-all`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Performance Rating */}
                    <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-5 h-5 ${
                                avgScore !== null && star <= Math.round(avgScore / 20)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-muted-foreground'
                              }`}
                            />
                          ))}
                        </div>
                        <div>
                          <p className="font-semibold text-teal-800 text-sm">
                            {avgScore !== null && avgScore >= 80
                              ? 'Excellent Performance!'
                              : avgScore !== null && avgScore >= 60
                              ? 'Good Progress!'
                              : 'Needs Improvement'}
                          </p>
                          <p className="text-xs text-teal-600">
                            Based on {testResults.length} test{testResults.length !== 1 ? 's' : ''}
                          </p>
                        </div>
                      </div>
                    </div>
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
                  Fee Records
                </CardTitle>
              </CardHeader>
              <CardContent>
                {paymentsLoading ? (
                  <div className="space-y-3">
                    {[1, 2].map((i) => (
                      <Skeleton key={i} className="h-20 w-full rounded-lg" />
                    ))}
                  </div>
                ) : !paymentRecords || paymentRecords.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No payment records found.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {paymentRecords.map((record, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between p-4 rounded-xl border ${
                          record.isPaid
                            ? 'border-green-200 bg-green-50'
                            : 'border-amber-200 bg-amber-50'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-foreground">
                            ₹{Number(record.amount)}
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">
                            Due: {formatDate(record.dueDate)}
                          </div>
                        </div>
                        <Badge
                          className={
                            record.isPaid
                              ? 'bg-green-100 text-green-700 border-green-200'
                              : 'bg-amber-100 text-amber-700 border-amber-200'
                          }
                        >
                          {record.isPaid ? (
                            <>
                              <CheckCircle className="w-3 h-3 mr-1" /> Paid
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-3 h-3 mr-1" /> Pending
                            </>
                          )}
                        </Badge>
                      </div>
                    ))}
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

export default function ParentDashboard() {
  return (
    <ProtectedRoute requiredRole="parent">
      <ParentDashboardContent />
    </ProtectedRoute>
  );
}
