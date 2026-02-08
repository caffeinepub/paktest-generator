import Principal "mo:core/Principal";
import List "mo:core/List";
import Bool "mo:core/Bool";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type Board = {
    #FBISE;
    #PunjabBoard;
    #SindhBoard;
    #KPKBoard;
    #BalochistanBoard;
  };

  module Board {
    public func compare(board1 : Board, board2 : Board) : Order.Order {
      switch (board1, board2) {
        case (#FBISE, #FBISE) { #equal };
        case (#PunjabBoard, #PunjabBoard) { #equal };
        case (#SindhBoard, #SindhBoard) { #equal };
        case (#KPKBoard, #KPKBoard) { #equal };
        case (#BalochistanBoard, #BalochistanBoard) { #equal };
        case (#FBISE, _) { #less };
        case (#PunjabBoard, #FBISE) { #greater };
        case (#PunjabBoard, _) { #less };
        case (#SindhBoard, #BalochistanBoard) { #less };
        case (#SindhBoard, _) { #greater };
        case (#KPKBoard, #BalochistanBoard) { #less };
        case (#KPKBoard, _) { #greater };
        case (#BalochistanBoard, _) { #greater };
      };
    };
  };

  public type Class = {
    #class9;
    #class10;
    #class11;
    #class12;
  };

  module Class {
    public func compare(class1 : Class, class2 : Class) : Order.Order {
      switch (class1, class2) {
        case (#class9, #class9) { #equal };
        case (#class10, #class10) { #equal };
        case (#class11, #class11) { #equal };
        case (#class12, #class12) { #equal };
        case (#class9, _) { #less };
        case (#class10, #class9) { #greater };
        case (#class10, _) { #less };
        case (#class11, #class12) { #less };
        case (#class11, _) { #greater };
        case (#class12, _) { #greater };
      };
    };
  };

  type Subject = {
    #mathematics;
    #physics;
    #chemistry;
    #biology;
    #english;
    #urdu;
    #islamiat;
    #pakistanStudies;
    #computerScience;
  };

  module Subject {
    public func compare(subject1 : Subject, subject2 : Subject) : Order.Order {
      switch (subject1, subject2) {
        case (#mathematics, #mathematics) { #equal };
        case (#physics, #physics) { #equal };
        case (#chemistry, #chemistry) { #equal };
        case (#biology, #biology) { #equal };
        case (#english, #english) { #equal };
        case (#urdu, #urdu) { #equal };
        case (#islamiat, #islamiat) { #equal };
        case (#pakistanStudies, #pakistanStudies) { #equal };
        case (#computerScience, #computerScience) { #equal };
        case (#mathematics, _) { #less };
        case (#physics, #mathematics) { #greater };
        case (#physics, _) { #less };
        case (#chemistry, #biology) { #less };
        case (#chemistry, _) { #greater };
        case (#biology, #english) { #less };
        case (#biology, _) { #greater };
        case (#english, #urdu) { #less };
        case (#english, _) { #greater };
        case (#urdu, #islamiat) { #less };
        case (#urdu, _) { #greater };
        case (#islamiat, #pakistanStudies) { #less };
        case (#islamiat, _) { #greater };
        case (#pakistanStudies, #computerScience) { #less };
        case (#pakistanStudies, _) { #greater };
        case (#computerScience, _) { #greater };
      };
    };
  };

  type Language = {
    #english;
    #urdu;
  };

  module Language {
    public func compare(language1 : Language, language2 : Language) : Order.Order {
      switch (language1, language2) {
        case (#english, #english) { #equal };
        case (#urdu, #urdu) { #equal };
        case (#english, _) { #less };
        case (#urdu, _) { #greater };
      };
    };
  };

  type QuestionType = {
    #mcq;
    #short;
    #long;
    #numerical;
    #diagramBased;
  };

  type UserRole = {
    #admin;
    #teacher;
    #student;
  };

  type UserProfile = {
    role : UserRole;
    email : ?Text;
    phone : ?Text;
    preferredLanguage : Language;
    planType : PlanType;
    boards : ?[Board];
    classLevels : ?[Class];
    subjects : ?[Subject];
  };

  public type PlanType = {
    #free;
    #premium;
    #school;
  };

  type Chapter = {
    board : Board;
    classLevel : Class;
    subject : Subject;
    chapterNumber : Nat;
    titleEnglish : Text;
    titleUrdu : Text;
    enabled : Bool;
  };

  type Question = {
    id : Text;
    board : Board;
    classLevel : Class;
    subject : Subject;
    chapter : Nat;
    questionType : QuestionType;
    difficulty : DifficultyLevel;
    marks : Nat;
    year : Nat;
    contentEnglish : Text;
    contentUrdu : Text;
    explanationEnglish : Text;
    explanationUrdu : Text;
  };

  type DifficultyLevel = {
    #easy;
    #medium;
    #boardExamLevel;
  };

  type Syllabus = {
    boards : [Board];
    classLevels : [Class];
    subjects : [Subject];
    chapters : [Chapter];
  };

  public type SyllabusUpdateRequest = {
    operation : SyllabusUpdateOperation;
    chapter : Chapter;
  };

  public type SyllabusUpdateOperation = {
    #add;
    #update;
    #delete;
    #enable;
    #disable;
  };

  module Syllabus {
    public func compare(syllabus1 : Syllabus, syllabus2 : Syllabus) : Order.Order {
      let boardComparison = syllabus1.boards.compare(syllabus2.boards);
      switch (boardComparison) {
        case (#equal) {
          let classComparison = syllabus1.classLevels.compare(syllabus2.classLevels);
          switch (classComparison) {
            case (#equal) {
              let subjectComparison = syllabus1.subjects.compare(syllabus2.subjects);
              switch (subjectComparison) {
                case (#equal) { #less };
                case (order) { order };
              };
            };
            case (order) { order };
          };
        };
        case (order) { order };
      };
    };
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let syllabusState = Map.empty<Text, Chapter>();
  let questions = Map.empty<Text, Question>();

  // Helper function to check if user is admin based on custom role
  func isAppAdmin(caller : Principal) : Bool {
    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.role) {
          case (#admin) { true };
          case (_) { false };
        };
      };
      case (null) { false };
    };
  };

  // Helper function to check if user is teacher
  func isTeacher(caller : Principal) : Bool {
    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.role) {
          case (#teacher) { true };
          case (_) { false };
        };
      };
      case (null) { false };
    };
  };

  // Helper function to check if user is student
  func isStudent(caller : Principal) : Bool {
    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.role) {
          case (#student) { true };
          case (_) { false };
        };
      };
      case (null) { false };
    };
  };

  // Helper function to check if user has premium access
  func hasPremiumAccess(caller : Principal) : Bool {
    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.planType) {
          case (#premium) { true };
          case (#school) { true };
          case (#free) { false };
        };
      };
      case (null) { false };
    };
  };

  // Profile Management Functions (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view their profile");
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
      Runtime.trap("Unauthorized: Only authenticated users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Syllabus Management - Public Read Access
  public query ({ caller }) func getBoard(_id : Text) : async Board {
    // Public access - no authentication required
    #FBISE;
  };

  public query ({ caller }) func getBoardsByClass(_classLevel : Class) : async [Board] {
    // Public access - no authentication required
    [#FBISE, #PunjabBoard, #SindhBoard, #KPKBoard, #BalochistanBoard];
  };

  public query ({ caller }) func getBoardsBySubject(_subject : Subject) : async [Board] {
    // Public access - no authentication required
    [#FBISE, #PunjabBoard, #SindhBoard, #KPKBoard, #BalochistanBoard];
  };

  public query ({ caller }) func getCombinedSyllabus(_classLevel : Class) : async Syllabus {
    // Public access - no authentication required
    {
      boards = [#FBISE, #PunjabBoard, #SindhBoard, #KPKBoard, #BalochistanBoard];
      classLevels = [#class9, #class10, #class11, #class12];
      subjects = [#mathematics, #physics, #chemistry, #biology, #english, #urdu, #islamiat, #pakistanStudies, #computerScience];
      chapters = [];
    };
  };

  public query ({ caller }) func getChapters(board : Board, classLevel : Class, subject : Subject) : async [Chapter] {
    // Public access - no authentication required
    [];
  };

  // Syllabus Management - Admin Only
  public shared ({ caller }) func createChapter(chapter : Chapter) : async Chapter {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can create chapters");
    };
    let temp1 = (debug_show (chapter.board)).concat("_");
    let temp2 = temp1.concat(debug_show (chapter.classLevel));
    let temp3 = temp2.concat("_");
    let temp4 = temp3.concat(debug_show (chapter.subject));
    let temp5 = "_".concat(chapter.chapterNumber.toText());
    let key = temp4.concat(temp5);
    syllabusState.add(key, chapter);
    chapter;
  };

  public shared ({ caller }) func updateChapter(chapter : Chapter) : async Chapter {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can update chapters");
    };
    let temp1 = (debug_show (chapter.board)).concat("_");
    let temp2 = temp1.concat(debug_show (chapter.classLevel));
    let temp3 = temp2.concat("_");
    let temp4 = temp3.concat(debug_show (chapter.subject));
    let temp5 = "_".concat(chapter.chapterNumber.toText());
    let key = temp4.concat(temp5);
    syllabusState.add(key, chapter);
    chapter;
  };

  public shared ({ caller }) func deleteChapter(board : Board, classLevel : Class, subject : Subject, chapterNumber : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can delete chapters");
    };
    let temp1 = (debug_show (board)).concat("_");
    let temp2 = temp1.concat(debug_show (classLevel));
    let temp3 = temp2.concat("_");
    let temp4 = temp3.concat(debug_show (subject));
    let temp5 = "_".concat(chapterNumber.toText());
    let key = temp4.concat(temp5);
    syllabusState.remove(key);
  };

  public shared ({ caller }) func enableChapter(board : Board, classLevel : Class, subject : Subject, chapterNumber : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can enable chapters");
    };
    let temp1 = (debug_show (board)).concat("_");
    let temp2 = temp1.concat(debug_show (classLevel));
    let temp3 = temp2.concat("_");
    let temp4 = temp3.concat(debug_show (subject));
    let temp5 = "_".concat(chapterNumber.toText());
    let key = temp4.concat(temp5);
    switch (syllabusState.get(key)) {
      case (?chapter) {
        let updatedChapter = {
          board = chapter.board;
          classLevel = chapter.classLevel;
          subject = chapter.subject;
          chapterNumber = chapter.chapterNumber;
          titleEnglish = chapter.titleEnglish;
          titleUrdu = chapter.titleUrdu;
          enabled = true;
        };
        syllabusState.add(key, updatedChapter);
      };
      case (null) { Runtime.trap("Chapter not found") };
    };
  };

  public shared ({ caller }) func disableChapter(board : Board, classLevel : Class, subject : Subject, chapterNumber : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can disable chapters");
    };
    let temp1 = (debug_show (board)).concat("_");
    let temp2 = temp1.concat(debug_show (classLevel));
    let temp3 = temp2.concat("_");
    let temp4 = temp3.concat(debug_show (subject));
    let temp5 = "_".concat(chapterNumber.toText());
    let key = temp4.concat(temp5);
    switch (syllabusState.get(key)) {
      case (?chapter) {
        let updatedChapter = {
          board = chapter.board;
          classLevel = chapter.classLevel;
          subject = chapter.subject;
          chapterNumber = chapter.chapterNumber;
          titleEnglish = chapter.titleEnglish;
          titleUrdu = chapter.titleUrdu;
          enabled = false;
        };
        syllabusState.add(key, updatedChapter);
      };
      case (null) { Runtime.trap("Chapter not found") };
    };
  };

  // Question Bank Management - Admin Only
  public shared ({ caller }) func createQuestion(question : Question) : async Question {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can create questions");
    };
    questions.add(question.id, question);
    question;
  };

  public shared ({ caller }) func updateQuestion(question : Question) : async Question {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can update questions");
    };
    questions.add(question.id, question);
    question;
  };

  public shared ({ caller }) func deleteQuestion(questionId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can perform this action");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can delete questions");
    };
    questions.remove(questionId);
  };

  public query ({ caller }) func getQuestions(board : Board, classLevel : Class, subject : Subject) : async [Question] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view questions");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view all questions");
    };
    [];
  };

  // Paper Generation - Teacher and Student Access
  public shared ({ caller }) func generatePaper(board : Board, classLevel : Class, subject : Subject, paperType : Text, config : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can generate papers");
    };
    if (not (isTeacher(caller) or isStudent(caller))) {
      Runtime.trap("Unauthorized: Only teachers and students can generate papers");
    };
    // Check plan restrictions for free users
    switch (userProfiles.get(caller)) {
      case (?profile) {
        switch (profile.planType) {
          case (#free) {
            // Free users have limited access - implement restrictions here
          };
          case (_) {
            // Premium and school users have full access
          };
        };
      };
      case (null) { Runtime.trap("User profile not found") };
    };
    "paper_id_placeholder";
  };

  // Saved Papers - Teacher Only
  public shared ({ caller }) func savePaper(paperId : Text, paperData : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can save papers");
    };
    if (not isTeacher(caller)) {
      Runtime.trap("Unauthorized: Only teachers can save papers");
    };
  };

  public query ({ caller }) func getSavedPapers() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view saved papers");
    };
    if (not isTeacher(caller)) {
      Runtime.trap("Unauthorized: Only teachers can view saved papers");
    };
    [];
  };

  public shared ({ caller }) func deleteSavedPaper(paperId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can delete papers");
    };
    if (not isTeacher(caller)) {
      Runtime.trap("Unauthorized: Only teachers can delete saved papers");
    };
  };

  // Practice Tests - Student Only
  public shared ({ caller }) func submitPracticeTest(testId : Text, answers : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can submit tests");
    };
    if (not isStudent(caller)) {
      Runtime.trap("Unauthorized: Only students can submit practice tests");
    };
    "result_id_placeholder";
  };

  public query ({ caller }) func getPracticeResults() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view results");
    };
    if (not isStudent(caller)) {
      Runtime.trap("Unauthorized: Only students can view practice results");
    };
    [];
  };

  // PDF Download - Premium Only
  public shared ({ caller }) func downloadPaperPDF(paperId : Text) : async Blob {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can download PDFs");
    };
    if (not hasPremiumAccess(caller)) {
      Runtime.trap("Unauthorized: PDF download requires Premium or School plan");
    };
    "\00" : Blob;
  };

  // Usage Statistics - Admin Only
  public query ({ caller }) func getUsageStats() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view statistics");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view usage statistics");
    };
    "{}";
  };

  public query ({ caller }) func getGeneratedPapersCount() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view statistics");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view paper counts");
    };
    0;
  };

  public query ({ caller }) func getPracticeAttemptsCount() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view statistics");
    };
    if (not isAppAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can view attempt counts");
    };
    0;
  };
};
