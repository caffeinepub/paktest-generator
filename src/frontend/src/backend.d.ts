import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Chapter {
    titleEnglish: string;
    chapterNumber: bigint;
    subject: Subject;
    titleUrdu: string;
    enabled: boolean;
    classLevel: Class;
    board: Board;
}
export interface Question {
    id: string;
    marks: bigint;
    subject: Subject;
    contentUrdu: string;
    difficulty: DifficultyLevel;
    year: bigint;
    explanationEnglish: string;
    contentEnglish: string;
    questionType: QuestionType;
    explanationUrdu: string;
    classLevel: Class;
    board: Board;
    chapter: bigint;
}
export interface Syllabus {
    classLevels: Array<Class>;
    subjects: Array<Subject>;
    boards: Array<Board>;
    chapters: Array<Chapter>;
}
export interface UserProfile {
    classLevels?: Array<Class>;
    preferredLanguage: Language;
    subjects?: Array<Subject>;
    role: UserRole;
    boards?: Array<Board>;
    email?: string;
    phone?: string;
    planType: PlanType;
}
export enum Board {
    KPKBoard = "KPKBoard",
    FBISE = "FBISE",
    BalochistanBoard = "BalochistanBoard",
    SindhBoard = "SindhBoard",
    PunjabBoard = "PunjabBoard"
}
export enum Class {
    class9 = "class9",
    class10 = "class10",
    class11 = "class11",
    class12 = "class12"
}
export enum DifficultyLevel {
    boardExamLevel = "boardExamLevel",
    easy = "easy",
    medium = "medium"
}
export enum Language {
    urdu = "urdu",
    english = "english"
}
export enum PlanType {
    premium = "premium",
    school = "school",
    free = "free"
}
export enum QuestionType {
    mcq = "mcq",
    long_ = "long",
    diagramBased = "diagramBased",
    short_ = "short",
    numerical = "numerical"
}
export enum Subject {
    pakistanStudies = "pakistanStudies",
    biology = "biology",
    urdu = "urdu",
    islamiat = "islamiat",
    chemistry = "chemistry",
    mathematics = "mathematics",
    physics = "physics",
    english = "english",
    computerScience = "computerScience"
}
export enum UserRole {
    admin = "admin",
    teacher = "teacher",
    student = "student"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    createChapter(chapter: Chapter): Promise<Chapter>;
    createQuestion(question: Question): Promise<Question>;
    deleteChapter(board: Board, classLevel: Class, subject: Subject, chapterNumber: bigint): Promise<void>;
    deleteQuestion(questionId: string): Promise<void>;
    deleteSavedPaper(paperId: string): Promise<void>;
    disableChapter(board: Board, classLevel: Class, subject: Subject, chapterNumber: bigint): Promise<void>;
    downloadPaperPDF(paperId: string): Promise<Uint8Array>;
    enableChapter(board: Board, classLevel: Class, subject: Subject, chapterNumber: bigint): Promise<void>;
    generatePaper(board: Board, classLevel: Class, subject: Subject, paperType: string, config: string): Promise<string>;
    getBoard(_id: string): Promise<Board>;
    getBoardsByClass(_classLevel: Class): Promise<Array<Board>>;
    getBoardsBySubject(_subject: Subject): Promise<Array<Board>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getChapters(board: Board, classLevel: Class, subject: Subject): Promise<Array<Chapter>>;
    getCombinedSyllabus(_classLevel: Class): Promise<Syllabus>;
    getGeneratedPapersCount(): Promise<bigint>;
    getPracticeAttemptsCount(): Promise<bigint>;
    getPracticeResults(): Promise<Array<string>>;
    getQuestions(board: Board, classLevel: Class, subject: Subject): Promise<Array<Question>>;
    getSavedPapers(): Promise<Array<string>>;
    getUsageStats(): Promise<string>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    savePaper(paperId: string, paperData: string): Promise<void>;
    submitPracticeTest(testId: string, answers: string): Promise<string>;
    updateChapter(chapter: Chapter): Promise<Chapter>;
    updateQuestion(question: Question): Promise<Question>;
}
