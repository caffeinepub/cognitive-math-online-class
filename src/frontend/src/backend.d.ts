import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Worksheet {
    id: bigint;
    title: string;
    fileBlob: ExternalBlob;
    lesson: string;
    courseId: bigint;
    uploadDate: Time;
}
export type Time = bigint;
export interface PaymentRecord {
    id: bigint;
    studentId: Principal;
    dueDate: Time;
    isPaid: boolean;
    amount: bigint;
}
export interface DemoClassRegistration {
    studentName: string;
    isReviewed: boolean;
    grade: GradeLevel;
    preferredTime: string;
    registrationTime: Time;
    parentMobile: string;
}
export interface ClassSchedule {
    id: bigint;
    dateTime: Time;
    classLink: string;
    courseId: bigint;
}
export interface TestResult {
    studentId: Principal;
    date: Time;
    feedback: string;
    score: bigint;
    testId: bigint;
}
export interface Course {
    timing: string;
    sessionType: string;
    name: string;
    grade: GradeLevel;
    board: string;
}
export interface StudentProfile {
    paymentDueDate?: Time;
    name: string;
    hasPaidFees: boolean;
    grade: GradeLevel;
    parentMobile: string;
}
export interface UserProfile {
    name: string;
    role: string;
    grade?: GradeLevel;
    parentMobile?: string;
    linkedStudentId?: Principal;
}
export enum GradeLevel {
    grade5 = "grade5",
    grade6 = "grade6",
    grade7 = "grade7",
    grade8 = "grade8",
    grade9 = "grade9",
    grade10 = "grade10",
    grade11 = "grade11",
    grade12 = "grade12"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addTestResult(studentId: Principal, testId: bigint, score: bigint, feedback: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCourse(name: string, board: string, grade: GradeLevel, sessionType: string, timing: string): Promise<void>;
    createPaymentRecord(studentId: Principal, amount: bigint, dueDate: Time): Promise<void>;
    deleteClassSchedule(classId: bigint): Promise<void>;
    deleteCourse(courseId: bigint): Promise<void>;
    getAllClassSchedules(): Promise<Array<ClassSchedule>>;
    getAllCourses(): Promise<Array<Course>>;
    getAllDemoClassRegistrations(): Promise<Array<DemoClassRegistration>>;
    getAllPaymentRecords(): Promise<Array<PaymentRecord>>;
    getAllStudents(): Promise<Array<[Principal, StudentProfile]>>;
    getAllTestResults(): Promise<Array<TestResult>>;
    getAllWorksheets(): Promise<Array<Worksheet>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getClassScheduleById(classId: bigint): Promise<ClassSchedule | null>;
    getCourseById(courseId: bigint): Promise<Course | null>;
    getCoursesForGrade(grade: GradeLevel): Promise<Array<Course>>;
    getPaymentRecordById(paymentId: bigint): Promise<PaymentRecord | null>;
    getPaymentRecordsForStudent(studentId: Principal): Promise<Array<PaymentRecord>>;
    getStudentProfile(studentId: Principal): Promise<StudentProfile | null>;
    getTestResultsForStudent(studentId: Principal): Promise<Array<TestResult>>;
    getUpcomingClasses(grade: GradeLevel): Promise<Array<ClassSchedule>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWorksheetById(worksheetId: bigint): Promise<Worksheet | null>;
    getWorksheetsForCourse(courseId: bigint): Promise<Array<Worksheet>>;
    isCallerAdmin(): Promise<boolean>;
    markDemoRegistrationReviewed(index: bigint): Promise<void>;
    markPaymentMade(paymentId: bigint): Promise<void>;
    registerStudent(name: string, grade: GradeLevel, parentMobile: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    scheduleClass(courseId: bigint, dateTime: Time, classLink: string): Promise<void>;
    submitDemoClassRegistration(studentName: string, grade: GradeLevel, parentMobile: string, preferredTime: string): Promise<void>;
    updateFeesStatus(studentId: Principal, isPaid: boolean, paymentDueDate: Time | null): Promise<void>;
    updatePaymentRecordStatus(paymentId: bigint, isPaid: boolean): Promise<void>;
    uploadWorksheet(title: string, courseId: bigint, lesson: string, fileBlob: ExternalBlob): Promise<void>;
}
