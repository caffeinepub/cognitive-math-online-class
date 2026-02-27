import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { GradeLevel, UserProfile, Course, ClassSchedule, Worksheet, TestResult, PaymentRecord, DemoClassRegistration, StudentProfile } from '../backend';
import { ExternalBlob } from '../backend';
import type { Principal } from '@dfinity/principal';

// ── User Profile ──────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetUserProfile(user: Principal | null) {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ['userProfile', user?.toString()],
    queryFn: async () => {
      if (!actor || !user) return null;
      return actor.getUserProfile(user);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<boolean>({
    queryKey: ['isCallerAdmin', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

// ── Demo Registration ─────────────────────────────────────────────────────────

export function useSubmitDemoRegistration() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: { studentName: string; grade: GradeLevel; parentMobile: string; preferredTime: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitDemoClassRegistration(data.studentName, data.grade, data.parentMobile, data.preferredTime);
    },
  });
}

export function useGetAllDemoRegistrations() {
  const { actor, isFetching } = useActor();
  return useQuery<DemoClassRegistration[]>({
    queryKey: ['demoRegistrations'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDemoClassRegistrations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkDemoReviewed() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (index: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.markDemoRegistrationReviewed(index);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['demoRegistrations'] });
    },
  });
}

// ── Courses ───────────────────────────────────────────────────────────────────

export function useGetAllCourses() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<Course[]>({
    queryKey: ['courses'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCourses();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useCreateCourse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { name: string; board: string; grade: GradeLevel; sessionType: string; timing: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createCourse(data.name, data.board, data.grade, data.sessionType, data.timing);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
}

export function useDeleteCourse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (courseId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteCourse(courseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
}

// ── Class Schedules ───────────────────────────────────────────────────────────

export function useGetAllClassSchedules() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<ClassSchedule[]>({
    queryKey: ['classSchedules'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllClassSchedules();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useGetUpcomingClasses(grade: GradeLevel | null) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<ClassSchedule[]>({
    queryKey: ['upcomingClasses', grade],
    queryFn: async () => {
      if (!actor || !grade) return [];
      return actor.getUpcomingClasses(grade);
    },
    enabled: !!actor && !isFetching && !!identity && !!grade,
  });
}

export function useScheduleClass() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { courseId: bigint; dateTime: bigint; classLink: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.scheduleClass(data.courseId, data.dateTime, data.classLink);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classSchedules'] });
      queryClient.invalidateQueries({ queryKey: ['upcomingClasses'] });
    },
  });
}

export function useDeleteClassSchedule() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (classId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteClassSchedule(classId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classSchedules'] });
      queryClient.invalidateQueries({ queryKey: ['upcomingClasses'] });
    },
  });
}

// ── Students ──────────────────────────────────────────────────────────────────

export function useGetAllStudents() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<[Principal, StudentProfile][]>({
    queryKey: ['students'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllStudents();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useGetStudentProfile(studentId: Principal | null) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<StudentProfile | null>({
    queryKey: ['studentProfile', studentId?.toString()],
    queryFn: async () => {
      if (!actor || !studentId) return null;
      return actor.getStudentProfile(studentId);
    },
    enabled: !!actor && !isFetching && !!identity && !!studentId,
  });
}

export function useRegisterStudent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { name: string; grade: GradeLevel; parentMobile: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.registerStudent(data.name, data.grade, data.parentMobile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['studentProfile'] });
    },
  });
}

export function useUpdateFeesStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { studentId: Principal; isPaid: boolean; paymentDueDate: bigint | null }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateFeesStatus(data.studentId, data.isPaid, data.paymentDueDate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['studentProfile'] });
    },
  });
}

// ── Worksheets ────────────────────────────────────────────────────────────────

export function useGetAllWorksheets() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<Worksheet[]>({
    queryKey: ['worksheets'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWorksheets();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useGetWorksheetsForCourse(courseId: bigint | null) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<Worksheet[]>({
    queryKey: ['worksheets', courseId?.toString()],
    queryFn: async () => {
      if (!actor || courseId === null) return [];
      return actor.getWorksheetsForCourse(courseId);
    },
    enabled: !!actor && !isFetching && !!identity && courseId !== null,
  });
}

export function useUploadWorksheet() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { title: string; courseId: bigint; lesson: string; file: File; onProgress?: (pct: number) => void }) => {
      if (!actor) throw new Error('Actor not available');
      const bytes = new Uint8Array(await data.file.arrayBuffer());
      let blob = ExternalBlob.fromBytes(bytes);
      if (data.onProgress) {
        blob = blob.withUploadProgress(data.onProgress);
      }
      return actor.uploadWorksheet(data.title, data.courseId, data.lesson, blob);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['worksheets'] });
    },
  });
}

// ── Test Results ──────────────────────────────────────────────────────────────

export function useGetAllTestResults() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<TestResult[]>({
    queryKey: ['testResults'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTestResults();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useGetTestResultsForStudent(studentId: Principal | null) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<TestResult[]>({
    queryKey: ['testResults', studentId?.toString()],
    queryFn: async () => {
      if (!actor || !studentId) return [];
      return actor.getTestResultsForStudent(studentId);
    },
    enabled: !!actor && !isFetching && !!identity && !!studentId,
  });
}

export function useAddTestResult() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { studentId: Principal; testId: bigint; score: bigint; feedback: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addTestResult(data.studentId, data.testId, data.score, data.feedback);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testResults'] });
    },
  });
}

// ── Payment Records ───────────────────────────────────────────────────────────

export function useGetAllPaymentRecords() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<PaymentRecord[]>({
    queryKey: ['paymentRecords'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPaymentRecords();
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useGetPaymentRecordsForStudent(studentId: Principal | null) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<PaymentRecord[]>({
    queryKey: ['paymentRecords', studentId?.toString()],
    queryFn: async () => {
      if (!actor || !studentId) return [];
      return actor.getPaymentRecordsForStudent(studentId);
    },
    enabled: !!actor && !isFetching && !!identity && !!studentId,
  });
}

export function useCreatePaymentRecord() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { studentId: Principal; amount: bigint; dueDate: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createPaymentRecord(data.studentId, data.amount, data.dueDate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paymentRecords'] });
    },
  });
}

export function useUpdatePaymentRecordStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { paymentId: bigint; isPaid: boolean }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePaymentRecordStatus(data.paymentId, data.isPaid);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paymentRecords'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
  });
}

export function useMarkPaymentMade() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (paymentId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.markPaymentMade(paymentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paymentRecords'] });
    },
  });
}
