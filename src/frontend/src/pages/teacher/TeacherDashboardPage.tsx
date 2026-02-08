import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useGetChapters } from '../../hooks/useQueries';
import { useGeneratePaper } from '../../hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import { Board, Class as ClassLevel, Subject, DifficultyLevel } from '../../backend';
import { FileText, BookOpen, Settings } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const boards: Board[] = [Board.FBISE, Board.PunjabBoard, Board.SindhBoard, Board.KPKBoard, Board.BalochistanBoard];
const classes: ClassLevel[] = [ClassLevel.class9, ClassLevel.class10, ClassLevel.class11, ClassLevel.class12];
const subjects: Subject[] = [
  Subject.mathematics,
  Subject.physics,
  Subject.chemistry,
  Subject.biology,
  Subject.english,
  Subject.urdu,
  Subject.islamiat,
  Subject.pakistanStudies,
  Subject.computerScience
];

const boardLabels: Record<Board, string> = {
  [Board.FBISE]: 'FBISE',
  [Board.PunjabBoard]: 'Punjab Board',
  [Board.SindhBoard]: 'Sindh Board',
  [Board.KPKBoard]: 'KPK Board',
  [Board.BalochistanBoard]: 'Balochistan Board'
};

const classLabels: Record<ClassLevel, string> = {
  [ClassLevel.class9]: 'Class 9',
  [ClassLevel.class10]: 'Class 10',
  [ClassLevel.class11]: 'Class 11',
  [ClassLevel.class12]: 'Class 12'
};

const subjectLabels: Record<Subject, string> = {
  [Subject.mathematics]: 'Mathematics',
  [Subject.physics]: 'Physics',
  [Subject.chemistry]: 'Chemistry',
  [Subject.biology]: 'Biology',
  [Subject.english]: 'English',
  [Subject.urdu]: 'Urdu',
  [Subject.islamiat]: 'Islamiat',
  [Subject.pakistanStudies]: 'Pakistan Studies',
  [Subject.computerScience]: 'Computer Science'
};

export default function TeacherDashboardPage() {
  const navigate = useNavigate();
  const { getBilingualText } = useLanguage();
  const [board, setBoard] = useState<Board | null>(null);
  const [classLevel, setClassLevel] = useState<ClassLevel | null>(null);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [paperType, setPaperType] = useState<'objective' | 'subjective' | 'mixed'>('mixed');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(DifficultyLevel.medium);
  const [selectedChapters, setSelectedChapters] = useState<number[]>([]);

  const { data: chapters = [] } = useGetChapters(board, classLevel, subject);
  const { mutate: generatePaper, isPending } = useGeneratePaper();

  const handleChapterToggle = (chapterNum: number) => {
    setSelectedChapters((prev) =>
      prev.includes(chapterNum) ? prev.filter((c) => c !== chapterNum) : [...prev, chapterNum]
    );
  };

  const handleGenerate = () => {
    if (!board || !classLevel || !subject) {
      toast.error('Please select board, class, and subject');
      return;
    }

    const config = JSON.stringify({
      difficulty,
      chapters: selectedChapters.length > 0 ? selectedChapters : undefined
    });

    generatePaper(
      {
        board,
        classLevel,
        subject,
        paperType,
        config
      },
      {
        onSuccess: (paperId) => {
          toast.success('Paper generated successfully!');
          navigate({ to: '/teacher/preview/$paperId', params: { paperId } });
        },
        onError: (error: any) => {
          toast.error(error.message || 'Failed to generate paper');
        }
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
          <p className="text-muted-foreground mt-1">Generate custom test papers for your students</p>
        </div>
        <Button variant="outline" onClick={() => navigate({ to: '/teacher/saved-papers' })}>
          <BookOpen className="mr-2 h-4 w-4" />
          Saved Papers
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Paper Configuration
            </CardTitle>
            <CardDescription>Select syllabus and paper settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Board</Label>
                <Select value={board || ''} onValueChange={(v) => setBoard(v as Board)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select board" />
                  </SelectTrigger>
                  <SelectContent>
                    {boards.map((b) => (
                      <SelectItem key={b} value={b}>
                        {boardLabels[b]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Class</Label>
                <Select value={classLevel || ''} onValueChange={(v) => setClassLevel(v as ClassLevel)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((c) => (
                      <SelectItem key={c} value={c}>
                        {classLabels[c]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Subject</Label>
                <Select value={subject || ''} onValueChange={(v) => setSubject(v as Subject)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((s) => (
                      <SelectItem key={s} value={s}>
                        {subjectLabels[s]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {chapters.length > 0 && (
              <div className="space-y-2">
                <Label>Chapters (optional - leave empty for all)</Label>
                <div className="border rounded-lg p-4 max-h-48 overflow-y-auto space-y-2">
                  {chapters.map((chapter) => (
                    <div key={chapter.chapterNumber} className="flex items-center space-x-2">
                      <Checkbox
                        id={`chapter-${chapter.chapterNumber}`}
                        checked={selectedChapters.includes(Number(chapter.chapterNumber))}
                        onCheckedChange={() => handleChapterToggle(Number(chapter.chapterNumber))}
                        disabled={!chapter.enabled}
                      />
                      <Label
                        htmlFor={`chapter-${chapter.chapterNumber}`}
                        className={`flex-1 cursor-pointer ${!chapter.enabled ? 'opacity-50' : ''}`}
                      >
                        Ch {chapter.chapterNumber.toString()}: {getBilingualText(chapter.titleEnglish, chapter.titleUrdu)}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label>Paper Type</Label>
              <RadioGroup value={paperType} onValueChange={(v) => setPaperType(v as any)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="objective" id="objective" />
                  <Label htmlFor="objective" className="cursor-pointer">
                    Objective (MCQs)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="subjective" id="subjective" />
                  <Label htmlFor="subjective" className="cursor-pointer">
                    Subjective (Short & Long Questions)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="mixed" id="mixed" />
                  <Label htmlFor="mixed" className="cursor-pointer">
                    Mixed (Objective + Subjective)
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Difficulty Level</Label>
              <RadioGroup value={difficulty} onValueChange={(v) => setDifficulty(v as DifficultyLevel)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value={DifficultyLevel.easy} id="easy" />
                  <Label htmlFor="easy" className="cursor-pointer">
                    Easy
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value={DifficultyLevel.medium} id="medium" />
                  <Label htmlFor="medium" className="cursor-pointer">
                    Medium
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value={DifficultyLevel.boardExamLevel} id="boardExamLevel" />
                  <Label htmlFor="boardExamLevel" className="cursor-pointer">
                    Board Exam Level
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button onClick={handleGenerate} disabled={isPending || !board || !classLevel || !subject} size="lg" className="w-full">
              {isPending ? 'Generating...' : 'Generate Paper'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Quick Guide
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="font-medium mb-1">1. Select Syllabus</p>
              <p className="text-muted-foreground">Choose board, class, and subject</p>
            </div>
            <div>
              <p className="font-medium mb-1">2. Choose Chapters</p>
              <p className="text-muted-foreground">Select specific chapters or leave empty for all</p>
            </div>
            <div>
              <p className="font-medium mb-1">3. Configure Paper</p>
              <p className="text-muted-foreground">Set paper type and difficulty level</p>
            </div>
            <div>
              <p className="font-medium mb-1">4. Generate & Save</p>
              <p className="text-muted-foreground">Preview, download, or save for later</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
