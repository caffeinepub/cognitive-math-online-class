import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Integrate components
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type GradeLevel = {
    #grade5;
    #grade6;
    #grade7;
    #grade8;
    #grade9;
    #grade10;
    #grade11;
    #grade12;
  };

  // UserProfile required by the frontend
  public type UserProfile = {
    name : Text;
    role : Text; // "student", "parent", "admin"
    grade : ?GradeLevel;
    parentMobile : ?Text;
    linkedStudentId : ?Principal; // for parents
  };

  public type StudentProfile = {
    name : Text;
    grade : GradeLevel;
    parentMobile : Text;
    hasPaidFees : Bool;
    paymentDueDate : ?Time.Time;
  };

  public type Course = {
    name : Text;
    board : Text;
    grade : GradeLevel;
    sessionType : Text;
    timing : Text;
  };

  public type ClassSchedule = {
    id : Nat;
    courseId : Nat;
    dateTime : Time.Time;
    classLink : Text;
  };

  public type Worksheet = {
    id : Nat;
    title : Text;
    courseId : Nat;
    lesson : Text;
    fileBlob : Storage.ExternalBlob;
    uploadDate : Time.Time;
  };

  public type TestResult = {
    studentId : Principal;
    testId : Nat;
    score : Nat;
    feedback : Text;
    date : Time.Time;
  };

  public type PaymentRecord = {
    id : Nat;
    studentId : Principal;
    amount : Nat;
    dueDate : Time.Time;
    isPaid : Bool;
  };

  public type DemoClassRegistration = {
    studentName : Text;
    grade : GradeLevel;
    parentMobile : Text;
    preferredTime : Text;
    isReviewed : Bool;
    registrationTime : Time.Time;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let studentProfiles = Map.empty<Principal, StudentProfile>();
  let courseList = List.empty<Course>();
  var nextCourseId = 0;
  let classScheduleList = List.empty<ClassSchedule>();
  var nextClassScheduleId = 0;
  let worksheetList = List.empty<Worksheet>();
  var nextWorksheetId = 0;
  let testResultList = List.empty<TestResult>();
  let paymentRecordList = List.empty<PaymentRecord>();
  var nextPaymentRecordId = 0;
  let demoClassRegistrationsList = List.empty<DemoClassRegistration>();

  // ── UserProfile management (required by frontend) ──────────────────────────

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can get their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can save their profile");
    };
    userProfiles.add(caller, profile);
  };

  // ── Demo Class Registration (public, no login required) ────────────────────

  public shared ({ caller }) func submitDemoClassRegistration(studentName : Text, grade : GradeLevel, parentMobile : Text, preferredTime : Text) : async () {
    let registration : DemoClassRegistration = {
      studentName;
      grade;
      parentMobile;
      preferredTime;
      isReviewed = false;
      registrationTime = Time.now();
    };
    demoClassRegistrationsList.add(registration);
  };

  // Admin-only: view all demo registrations
  public query ({ caller }) func getAllDemoClassRegistrations() : async [DemoClassRegistration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view demo class registrations");
    };
    demoClassRegistrationsList.toArray();
  };

  // Admin-only: mark a demo registration as reviewed
  public shared ({ caller }) func markDemoRegistrationReviewed(index : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can mark demo registrations as reviewed");
    };
    let arr = demoClassRegistrationsList.toArray();
    if (index >= arr.size()) {
      Runtime.trap("Demo registration not found");
    };
    let reg = arr[index];
    let updated : DemoClassRegistration = {
      studentName = reg.studentName;
      grade = reg.grade;
      parentMobile = reg.parentMobile;
      preferredTime = reg.preferredTime;
      isReviewed = true;
      registrationTime = reg.registrationTime;
    };
    // Rebuild list with updated entry
    demoClassRegistrationsList.clear();
    var i = 0;
    while (i < arr.size()) {
      if (i == index) {
        demoClassRegistrationsList.add(updated);
      } else {
        demoClassRegistrationsList.add(arr[i]);
      };
      i += 1;
    };
  };

  // ── Course management ──────────────────────────────────────────────────────

  public shared ({ caller }) func createCourse(name : Text, board : Text, grade : GradeLevel, sessionType : Text, timing : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create courses");
    };
    let course : Course = {
      name;
      board;
      grade;
      sessionType;
      timing;
    };
    courseList.add(course);
    nextCourseId += 1;
  };

  public shared ({ caller }) func deleteCourse(courseId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete courses");
    };
    let filtered = courseList.filter(func(_) { true });
    courseList.clear();

    let arr = filtered.toArray();
    var i = 0;
    while (i < arr.size()) {
      if (i != courseId) {
        courseList.add(arr[i]);
      };
      i += 1;
    };
  };

  // Courses are viewable by any authenticated user
  public query ({ caller }) func getAllCourses() : async [Course] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view courses");
    };
    courseList.toArray();
  };

  public query ({ caller }) func getCourseById(courseId : Nat) : async ?Course {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view courses");
    };
    if (courseId >= courseList.size()) { return null };
    ?courseList.at(courseId);
  };

  public query ({ caller }) func getCoursesForGrade(grade : GradeLevel) : async [Course] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view courses");
    };
    courseList.toArray().filter(func(course) { course.grade == grade });
  };

  // ── Class Schedule management ──────────────────────────────────────────────

  public shared ({ caller }) func scheduleClass(courseId : Nat, dateTime : Time.Time, classLink : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can schedule classes");
    };
    let classSchedule : ClassSchedule = {
      id = nextClassScheduleId;
      courseId;
      dateTime;
      classLink;
    };
    classScheduleList.add(classSchedule);
    nextClassScheduleId += 1;
  };

  public shared ({ caller }) func deleteClassSchedule(classId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete class schedules");
    };
    let filtered = classScheduleList.filter(func(c) { c.id != classId });
    classScheduleList.clear();
    classScheduleList.addAll(filtered.values());
  };

  // Class schedules viewable by authenticated users only
  public query ({ caller }) func getAllClassSchedules() : async [ClassSchedule] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view class schedules");
    };
    classScheduleList.toArray();
  };

  public query ({ caller }) func getClassScheduleById(classId : Nat) : async ?ClassSchedule {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view class schedules");
    };
    classScheduleList.values().find(func(c) { c.id == classId });
  };

  public query ({ caller }) func getUpcomingClasses(grade : GradeLevel) : async [ClassSchedule] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view upcoming classes");
    };
    let now = Time.now();
    let gradeCourses = courseList.toArray().filter(func(course) { course.grade == grade });
    let gradeCourseIds = gradeCourses.map(func(course) { courseList.toArray().findIndex(func(c) { c == course }) });

    classScheduleList.toArray().filter(
      func(cls) {
        switch (gradeCourseIds.find(func(id) { switch (id) { case (null) { false }; case (?id) { id == cls.courseId } } })) {
          case (null) { false };
          case (_) { cls.dateTime > now };
        };
      }
    );
  };

  // ── Student Profile management ─────────────────────────────────────────────

  public shared ({ caller }) func registerStudent(name : Text, grade : GradeLevel, parentMobile : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can register as students");
    };
    let profile : StudentProfile = {
      name;
      grade;
      parentMobile;
      hasPaidFees = false;
      paymentDueDate = null;
    };
    studentProfiles.add(caller, profile);
  };

  // Only the student themselves, their linked parent, or an admin can view a student profile
  public query ({ caller }) func getStudentProfile(studentId : Principal) : async ?StudentProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view student profiles");
    };
    // Allow: the student themselves, an admin, or a parent linked to this student
    let isOwner = caller == studentId;
    let isAdminCaller = AccessControl.isAdmin(accessControlState, caller);
    let isLinkedParent = switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.linkedStudentId) {
          case (?linkedId) { linkedId == studentId };
          case (null) { false };
        };
      };
      case (null) { false };
    };
    if (not isOwner and not isAdminCaller and not isLinkedParent) {
      Runtime.trap("Unauthorized: Can only view your own profile or your linked child's profile");
    };
    studentProfiles.get(studentId);
  };

  public shared ({ caller }) func updateFeesStatus(studentId : Principal, isPaid : Bool, paymentDueDate : ?Time.Time) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update fee status");
    };
    switch (studentProfiles.get(studentId)) {
      case (null) { Runtime.trap("Student profile not found") };
      case (?profile) {
        let updatedProfile : StudentProfile = {
          name = profile.name;
          grade = profile.grade;
          parentMobile = profile.parentMobile;
          hasPaidFees = isPaid;
          paymentDueDate;
        };
        studentProfiles.add(studentId, updatedProfile);
      };
    };
  };

  // Admin-only: view all students
  public query ({ caller }) func getAllStudents() : async [(Principal, StudentProfile)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all students");
    };
    studentProfiles.entries().toArray();
  };

  // ── Payment Records ────────────────────────────────────────────────────────

  public shared ({ caller }) func createPaymentRecord(studentId : Principal, amount : Nat, dueDate : Time.Time) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create payment records");
    };
    let paymentRecord : PaymentRecord = {
      id = nextPaymentRecordId;
      studentId;
      amount;
      dueDate;
      isPaid = false;
    };
    paymentRecordList.add(paymentRecord);
    nextPaymentRecordId += 1;
  };

  public shared ({ caller }) func updatePaymentRecordStatus(paymentId : Nat, isPaid : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update payment record status");
    };
    let existing = getPaymentRecordByIdInternal(paymentId);
    switch (existing) {
      case (null) { Runtime.trap("Payment record not found") };
      case (?record) {
        let updatedRecord : PaymentRecord = {
          id = record.id;
          studentId = record.studentId;
          amount = record.amount;
          dueDate = record.dueDate;
          isPaid;
        };
        let filtered = paymentRecordList.filter(func(p) { p.id != paymentId });
        paymentRecordList.clear();
        paymentRecordList.addAll(filtered.values());
        paymentRecordList.add(updatedRecord);
      };
    };
  };

  func getPaymentRecordByIdInternal(paymentId : Nat) : ?PaymentRecord {
    paymentRecordList.values().find(func(p) { p.id == paymentId });
  };

  // Admin-only: view all payment records
  public query ({ caller }) func getAllPaymentRecords() : async [PaymentRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all payment records");
    };
    paymentRecordList.toArray();
  };

  // Admin or the student whose record it is can view a specific payment record
  public query ({ caller }) func getPaymentRecordById(paymentId : Nat) : async ?PaymentRecord {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view payment records");
    };
    let record = getPaymentRecordByIdInternal(paymentId);
    switch (record) {
      case (null) { null };
      case (?r) {
        let isOwner = caller == r.studentId;
        let isAdminCaller = AccessControl.isAdmin(accessControlState, caller);
        if (not isOwner and not isAdminCaller) {
          Runtime.trap("Unauthorized: Can only view your own payment records");
        };
        ?r;
      };
    };
  };

  // Students can view their own payment records; admins can view any
  public query ({ caller }) func getPaymentRecordsForStudent(studentId : Principal) : async [PaymentRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view payment records");
    };
    let isOwner = caller == studentId;
    let isAdminCaller = AccessControl.isAdmin(accessControlState, caller);
    let isLinkedParent = switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.linkedStudentId) {
          case (?linkedId) { linkedId == studentId };
          case (null) { false };
        };
      };
      case (null) { false };
    };
    if (not isOwner and not isAdminCaller and not isLinkedParent) {
      Runtime.trap("Unauthorized: Can only view your own payment records or your linked child's records");
    };
    paymentRecordList.toArray().filter(func(p) { p.studentId == studentId });
  };

  // Student marks a payment as made (pending admin confirmation)
  public shared ({ caller }) func markPaymentMade(paymentId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can mark payments");
    };
    let existing = getPaymentRecordByIdInternal(paymentId);
    switch (existing) {
      case (null) { Runtime.trap("Payment record not found") };
      case (?record) {
        if (caller != record.studentId) {
          Runtime.trap("Unauthorized: Can only mark your own payment as made");
        };
        // Mark as pending (isPaid stays false until admin confirms; we use a separate pending flag via a new record)
        // For simplicity, we keep isPaid as-is and rely on admin to confirm via updatePaymentRecordStatus
        // This function serves as the student's acknowledgment trigger (no-op on data, frontend shows pending state)
      };
    };
  };

  // ── Worksheets ─────────────────────────────────────────────────────────────

  public shared ({ caller }) func uploadWorksheet(title : Text, courseId : Nat, lesson : Text, fileBlob : Storage.ExternalBlob) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload worksheets");
    };
    let worksheet : Worksheet = {
      id = nextWorksheetId;
      title;
      courseId;
      lesson;
      fileBlob;
      uploadDate = Time.now();
    };
    worksheetList.add(worksheet);
    nextWorksheetId += 1;
  };

  // Worksheets viewable by authenticated users only
  public query ({ caller }) func getWorksheetById(worksheetId : Nat) : async ?Worksheet {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view worksheets");
    };
    worksheetList.values().find(func(w) { w.id == worksheetId });
  };

  public query ({ caller }) func getWorksheetsForCourse(courseId : Nat) : async [Worksheet] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view worksheets");
    };
    worksheetList.toArray().filter(func(w) { w.courseId == courseId });
  };

  public query ({ caller }) func getAllWorksheets() : async [Worksheet] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view worksheets");
    };
    worksheetList.toArray();
  };

  // ── Test Results ───────────────────────────────────────────────────────────

  public shared ({ caller }) func addTestResult(studentId : Principal, testId : Nat, score : Nat, feedback : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add test results");
    };
    let result : TestResult = {
      studentId;
      testId;
      score;
      feedback;
      date = Time.now();
    };
    testResultList.add(result);
  };

  // Admin-only: view all test results
  public query ({ caller }) func getAllTestResults() : async [TestResult] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all test results");
    };
    testResultList.toArray();
  };

  // Students can view their own results; parents can view their linked child's; admins can view any
  public query ({ caller }) func getTestResultsForStudent(studentId : Principal) : async [TestResult] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view test results");
    };
    let isOwner = caller == studentId;
    let isAdminCaller = AccessControl.isAdmin(accessControlState, caller);
    let isLinkedParent = switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.linkedStudentId) {
          case (?linkedId) { linkedId == studentId };
          case (null) { false };
        };
      };
      case (null) { false };
    };
    if (not isOwner and not isAdminCaller and not isLinkedParent) {
      Runtime.trap("Unauthorized: Can only view your own test results or your linked child's results");
    };
    testResultList.toArray().filter(func(result) { result.studentId == studentId });
  };
};
