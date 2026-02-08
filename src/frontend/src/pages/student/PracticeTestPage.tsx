import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useSubmitPracticeTest } from '../../hooks/useQueries';
import { toast } from 'sonner';
import { Clock, CheckCircle } from 'lucide-react';

export default function PracticeTestPage() {
  const { testId } = useParams({ from: '/student/practice/$testId' });
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(180 * 60); // 3 hours in seconds
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const totalQuestions = 20;

  const { mutate: submitTest, isPending } = useSubmitPracticeTest();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    submitTest(
      { testId, answers: JSON.stringify({ testId, timestamp: Date.now() }) },
      {
        onSuccess: (resultId) => {
          toast.success('Test submitted successfully!');
          navigate({ to: '/student/results/$resultId', params: { resultId } });
        },
        onError: () => {
          toast.error('Failed to submit test');
        }
      }
    );
  };

  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="space-y-6">
      <Card className="border-2">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Practice Test</CardTitle>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4" />
                <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
              </div>
              <Button onClick={handleSubmit} disabled={isPending} size="sm">
                <CheckCircle className="mr-2 h-4 w-4" />
                Submit Test
              </Button>
            </div>
          </div>
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>
                Question {currentQuestion} of {totalQuestions}
              </span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} />
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Question {currentQuestion}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-base">Sample question content will appear here based on the generated test.</p>

          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
              (A) Option A
            </Button>
            <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
              (B) Option B
            </Button>
            <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
              (C) Option C
            </Button>
            <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
              (D) Option D
            </Button>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setCurrentQuestion((p) => Math.max(1, p - 1))} disabled={currentQuestion === 1}>
              Previous
            </Button>
            <Button
              className="flex-1"
              onClick={() => setCurrentQuestion((p) => Math.min(totalQuestions, p + 1))}
              disabled={currentQuestion === totalQuestions}
            >
              Next Question
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
