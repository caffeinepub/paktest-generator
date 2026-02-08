import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGetSavedPapers, useDeleteSavedPaper } from '../../hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import { FileText, Trash2, Eye } from 'lucide-react';
import { toast } from 'sonner';

export default function SavedPapersPage() {
  const navigate = useNavigate();
  const { data: savedPapers = [], isLoading } = useGetSavedPapers();
  const { mutate: deletePaper } = useDeleteSavedPaper();

  const handleDelete = (paperId: string) => {
    if (confirm('Are you sure you want to delete this paper?')) {
      deletePaper(paperId, {
        onSuccess: () => {
          toast.success('Paper deleted successfully');
        },
        onError: () => {
          toast.error('Failed to delete paper');
        }
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading saved papers...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Saved Papers</h1>
          <p className="text-muted-foreground mt-1">Manage your saved test papers</p>
        </div>
        <Button onClick={() => navigate({ to: '/teacher' })}>
          <FileText className="mr-2 h-4 w-4" />
          Generate New Paper
        </Button>
      </div>

      {savedPapers.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <img
              src="/assets/generated/paktest-empty.dim_1200x800.png"
              alt="No saved papers"
              className="w-64 h-auto mb-6 opacity-50"
            />
            <h3 className="text-xl font-semibold mb-2">No Saved Papers Yet</h3>
            <p className="text-muted-foreground mb-6 text-center max-w-md">
              Generate and save test papers to access them later. Your saved papers will appear here.
            </p>
            <Button onClick={() => navigate({ to: '/teacher' })}>Generate Your First Paper</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedPapers.map((paperId) => (
            <Card key={paperId}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Paper {paperId}
                </CardTitle>
                <CardDescription>Saved test paper</CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => navigate({ to: '/teacher/preview/$paperId', params: { paperId } })}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(paperId)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
