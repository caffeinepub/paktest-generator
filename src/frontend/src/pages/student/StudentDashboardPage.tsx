import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useGeneratePaper } from '../../hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import { Board, Class as ClassLevel, Subject } from '../../backend';
import { GraduationCap, Clock, BookOpen } from 'lucide-react';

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

export default function StudentDashboardPage() {
  const navigate = useNavigate();
  const [board, setBoard] = useState<Board | null>(null);
  const [classLevel, setClassLevel] = useState<ClassLevel | null>(null);
  const [subject, setSubject] = useState<Subject | null>(null);

  const { mutate: generatePaper, isPending } = useGeneratePaper();

  const handleStartPractice = () => {
    if (!board || !classLevel || !subject) {
      toast.error('Please select board, class, and subject');
      return;
    }

    const config = JSON.stringify({ difficulty: 'medium' });

    generatePaper(
      {
        board,
        classLevel,
        subject,
        paperType: 'mixed',
        config
      },
      {
        onSuccess: (testId) => {
          toast.success('Practice test ready!');
          navigate({ to: '/student/practice/$testId', params: { testId } });
        },
        onError: (error: any) => {
          toast.error(error.message || 'Failed to generate practice test');
        }
      }
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground mt-1">Practice test papers and improve your exam preparation</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Start Practice Test
            </CardTitle>
            <CardDescription>Select your syllabus to begin practicing</CardDescription>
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

            <Button onClick={handleStartPractice} disabled={isPending || !board || !classLevel || !subject} size="lg" className="w-full">
              {isPending ? 'Preparing Test...' : 'Start Practice Test'}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="h-5 w-5" />
                Practice Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-medium mb-1">Timed Tests</p>
                <p className="text-muted-foreground">Practice under exam conditions</p>
              </div>
              <div>
                <p className="font-medium mb-1">Instant Feedback</p>
                <p className="text-muted-foreground">View answers and explanations</p>
              </div>
              <div>
                <p className="font-medium mb-1">Track Progress</p>
                <p className="text-muted-foreground">Monitor your improvement</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5" />
                Study Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Practice regularly, review your mistakes, and focus on weak areas to improve your exam performance.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
