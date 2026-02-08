import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { useGetChapters, useCreateChapter, useUpdateChapter, useDeleteChapter } from '../../hooks/useQueries';
import { toast } from 'sonner';
import { Board, Class as ClassLevel, Subject, Chapter } from '../../backend';
import { Plus, Edit, Trash2 } from 'lucide-react';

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

export default function SyllabusManagementTab() {
  const [board, setBoard] = useState<Board>(Board.FBISE);
  const [classLevel, setClassLevel] = useState<ClassLevel>(ClassLevel.class9);
  const [subject, setSubject] = useState<Subject>(Subject.mathematics);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);

  const [chapterNumber, setChapterNumber] = useState('');
  const [titleEnglish, setTitleEnglish] = useState('');
  const [titleUrdu, setTitleUrdu] = useState('');
  const [enabled, setEnabled] = useState(true);

  const { data: chapters = [] } = useGetChapters(board, classLevel, subject);
  const { mutate: createChapter, isPending: isCreating } = useCreateChapter();
  const { mutate: updateChapter, isPending: isUpdating } = useUpdateChapter();
  const { mutate: deleteChapter } = useDeleteChapter();

  const handleOpenDialog = (chapter?: Chapter) => {
    if (chapter) {
      setEditingChapter(chapter);
      setChapterNumber(chapter.chapterNumber.toString());
      setTitleEnglish(chapter.titleEnglish);
      setTitleUrdu(chapter.titleUrdu);
      setEnabled(chapter.enabled);
    } else {
      setEditingChapter(null);
      setChapterNumber('');
      setTitleEnglish('');
      setTitleUrdu('');
      setEnabled(true);
    }
    setDialogOpen(true);
  };

  const handleSave = () => {
    const chapterData: Chapter = {
      board,
      classLevel,
      subject,
      chapterNumber: BigInt(chapterNumber),
      titleEnglish,
      titleUrdu,
      enabled
    };

    const mutation = editingChapter ? updateChapter : createChapter;
    mutation(chapterData, {
      onSuccess: () => {
        toast.success(editingChapter ? 'Chapter updated' : 'Chapter created');
        setDialogOpen(false);
      },
      onError: () => {
        toast.error('Failed to save chapter');
      }
    });
  };

  const handleDelete = (chapter: Chapter) => {
    if (confirm('Are you sure you want to delete this chapter?')) {
      deleteChapter(
        {
          board: chapter.board,
          classLevel: chapter.classLevel,
          subject: chapter.subject,
          chapterNumber: chapter.chapterNumber
        },
        {
          onSuccess: () => {
            toast.success('Chapter deleted');
          },
          onError: () => {
            toast.error('Failed to delete chapter');
          }
        }
      );
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Syllabus Filters</CardTitle>
          <CardDescription>Select board, class, and subject to manage chapters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Board</Label>
              <Select value={board} onValueChange={(v) => setBoard(v as Board)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {boards.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Class</Label>
              <Select value={classLevel} onValueChange={(v) => setClassLevel(v as ClassLevel)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Subject</Label>
              <Select value={subject} onValueChange={(v) => setSubject(v as Subject)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Chapters</CardTitle>
              <CardDescription>Manage chapters for the selected syllabus</CardDescription>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => handleOpenDialog()}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Chapter
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingChapter ? 'Edit Chapter' : 'Add New Chapter'}</DialogTitle>
                  <DialogDescription>Enter chapter details in both English and Urdu</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="chapterNumber">Chapter Number</Label>
                    <Input
                      id="chapterNumber"
                      type="number"
                      value={chapterNumber}
                      onChange={(e) => setChapterNumber(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="titleEnglish">Title (English)</Label>
                    <Input id="titleEnglish" value={titleEnglish} onChange={(e) => setTitleEnglish(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="titleUrdu">Title (Urdu)</Label>
                    <Input id="titleUrdu" value={titleUrdu} onChange={(e) => setTitleUrdu(e.target.value)} />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="enabled" checked={enabled} onCheckedChange={setEnabled} />
                    <Label htmlFor="enabled">Enabled</Label>
                  </div>
                  <Button onClick={handleSave} disabled={isCreating || isUpdating} className="w-full">
                    {isCreating || isUpdating ? 'Saving...' : 'Save Chapter'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {chapters.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No chapters found. Add your first chapter to get started.</p>
          ) : (
            <div className="space-y-2">
              {chapters.map((chapter) => (
                <div key={chapter.chapterNumber.toString()} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">
                      Chapter {chapter.chapterNumber.toString()}: {chapter.titleEnglish}
                    </p>
                    <p className="text-sm text-muted-foreground">{chapter.titleUrdu}</p>
                    <p className="text-xs text-muted-foreground mt-1">{chapter.enabled ? 'Enabled' : 'Disabled'}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleOpenDialog(chapter)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(chapter)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
