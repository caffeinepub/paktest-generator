import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useParams, useNavigate } from '@tanstack/react-router';
import { Download, Save, ArrowLeft, Printer } from 'lucide-react';
import { useSavePaper } from '../../hooks/useQueries';
import { toast } from 'sonner';
import LockedFeature from '../../components/plans/LockedFeature';
import PaperContent from '../../components/teacher/PaperContent';
import { exportToPdf } from '../../utils/paperPdfExport';

export default function PaperPreviewPage() {
  const { paperId } = useParams({ from: '/teacher/preview/$paperId' });
  const navigate = useNavigate();
  const { mutate: savePaper, isPending } = useSavePaper();
  const paperContentRef = useRef<HTMLDivElement>(null);

  const handleSave = () => {
    savePaper(
      { paperId, paperData: JSON.stringify({ paperId, timestamp: Date.now() }) },
      {
        onSuccess: () => {
          toast.success('Paper saved successfully');
          navigate({ to: '/teacher/saved-papers' });
        },
        onError: () => {
          toast.error('Failed to save paper');
        },
      }
    );
  };

  const handleDownloadPDF = async () => {
    if (!paperContentRef.current) {
      toast.error('Paper content not found');
      return;
    }

    try {
      toast.info('Opening print dialog - select "Save as PDF" as your printer');
      await exportToPdf(paperContentRef.current, `paper-${paperId}.pdf`);
    } catch (error) {
      toast.error('Failed to open print dialog');
      console.error('Print dialog error:', error);
    }
  };

  const handlePrint = () => {
    toast.info('Opening print dialog');
    window.print();
  };

  const handleDownloadWord = () => {
    toast.info('Word download available');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 no-print">
        <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/teacher' })}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">Paper Preview</h1>
          <p className="text-muted-foreground mt-1">Review and download your generated paper</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap no-print">
        <Button onClick={handleSave} disabled={isPending}>
          <Save className="mr-2 h-4 w-4" />
          {isPending ? 'Saving...' : 'Save Paper'}
        </Button>

        <LockedFeature feature="PDF downloads" requiredPlan="premium">
          <Button variant="outline" onClick={handleDownloadPDF}>
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </LockedFeature>

        <Button variant="outline" onClick={handlePrint}>
          <Printer className="mr-2 h-4 w-4" />
          Print
        </Button>

        <Button variant="outline" onClick={handleDownloadWord}>
          <Download className="mr-2 h-4 w-4" />
          Download Word
        </Button>
      </div>

      <Card className="no-print">
        <CardHeader>
          <CardTitle>Generated Test Paper</CardTitle>
        </CardHeader>
        <CardContent>
          <div ref={paperContentRef}>
            <PaperContent paperId={paperId} />
          </div>
        </CardContent>
      </Card>

      {/* Print-only version */}
      <div className="print-only">
        <PaperContent paperId={paperId} />
      </div>
    </div>
  );
}
