import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useParams, useNavigate } from '@tanstack/react-router';
import { CheckCircle, XCircle, Award } from 'lucide-react';

export default function PracticeResultsPage() {
  const { resultId } = useParams({ from: '/student/results/$resultId' });
  const navigate = useNavigate();

  const score = 15;
  const total = 20;
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Practice Test Results</h1>
        <p className="text-muted-foreground mt-1">Review your performance and learn from mistakes</p>
      </div>

      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-6 w-6 text-primary" />
            Your Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <div className="text-6xl font-bold mb-2">
              {score}/{total}
            </div>
            <div className="text-2xl text-muted-foreground mb-4">{percentage}%</div>
            <p className="text-sm text-muted-foreground">
              {percentage >= 80 ? 'Excellent work!' : percentage >= 60 ? 'Good effort!' : 'Keep practicing!'}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Question Review</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>Question 1 - Correct</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pt-2">
                  <div>
                    <p className="font-medium mb-2">Question:</p>
                    <p className="text-sm text-muted-foreground">Sample question content</p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Your Answer:</p>
                    <p className="text-sm text-green-600">Correct answer</p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Explanation:</p>
                    <p className="text-sm text-muted-foreground">Detailed explanation of the correct answer</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q2">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <XCircle className="h-5 w-5 text-red-600" />
                  <span>Question 2 - Incorrect</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pt-2">
                  <div>
                    <p className="font-medium mb-2">Question:</p>
                    <p className="text-sm text-muted-foreground">Sample question content</p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Your Answer:</p>
                    <p className="text-sm text-red-600">Incorrect answer</p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Correct Answer:</p>
                    <p className="text-sm text-green-600">Correct answer</p>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Explanation:</p>
                    <p className="text-sm text-muted-foreground">Detailed explanation of why this is correct</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button onClick={() => navigate({ to: '/student' })} className="flex-1">
          Practice Again
        </Button>
        <Button variant="outline" onClick={() => navigate({ to: '/student' })}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
