import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function QuestionBankTab() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Question Bank</CardTitle>
            <CardDescription>Manage questions for test paper generation</CardDescription>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Question
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-center text-muted-foreground py-8">
          Question bank management interface. Add, edit, and organize questions by board, class, subject, chapter, type, and
          difficulty.
        </p>
      </CardContent>
    </Card>
  );
}
