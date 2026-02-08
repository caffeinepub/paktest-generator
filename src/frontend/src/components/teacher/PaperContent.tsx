import { type ReactNode } from 'react';

interface PaperContentProps {
  paperId: string;
  title?: string;
  board?: string;
  classLevel?: string;
  subject?: string;
  timeAllowed?: string;
  totalMarks?: number;
  children?: ReactNode;
}

export default function PaperContent({
  paperId,
  title = 'Test Paper',
  board,
  classLevel,
  subject,
  timeAllowed = '3 Hours',
  totalMarks = 100,
  children,
}: PaperContentProps) {
  return (
    <div className="paper-content bg-white text-black p-8 md:p-12">
      {/* Paper Header */}
      <div className="text-center mb-8 pb-6 border-b-2 border-black">
        <h1 className="text-3xl font-bold mb-4">{title}</h1>
        {board && <p className="text-lg mb-1">{board}</p>}
        {classLevel && subject && (
          <p className="text-lg mb-3">
            {classLevel} - {subject}
          </p>
        )}
        <p className="text-sm text-gray-700 mb-4">Paper ID: {paperId}</p>
        <div className="mt-4 text-base space-y-1">
          <p>
            <strong>Time Allowed:</strong> {timeAllowed}
          </p>
          <p>
            <strong>Total Marks:</strong> {totalMarks}
          </p>
        </div>
      </div>

      {/* Paper Content */}
      {children || (
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold mb-4">Section A: Objective (20 Marks)</h2>
            <p className="text-sm text-gray-700 mb-4">
              Choose the correct answer. Each question carries 1 mark.
            </p>
            <div className="space-y-4">
              <div>
                <p className="font-semibold mb-2">1. Sample MCQ question?</p>
                <div className="ml-6 space-y-1 text-sm">
                  <p>(A) Option A</p>
                  <p>(B) Option B</p>
                  <p>(C) Option C</p>
                  <p>(D) Option D</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4">Section B: Short Questions (30 Marks)</h2>
            <p className="text-sm text-gray-700 mb-4">
              Answer any 6 questions. Each question carries 5 marks.
            </p>
            <div className="space-y-3">
              <p className="font-semibold">1. Sample short question?</p>
              <p className="font-semibold">2. Another short question?</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4">Section C: Long Questions (50 Marks)</h2>
            <p className="text-sm text-gray-700 mb-4">
              Answer any 5 questions. Each question carries 10 marks.
            </p>
            <div className="space-y-3">
              <p className="font-semibold">1. Sample long question requiring detailed answer?</p>
              <p className="font-semibold">2. Another long question?</p>
            </div>
          </div>
        </div>
      )}

      {/* Paper Footer */}
      <div className="mt-12 pt-6 border-t-2 border-black text-center text-sm text-gray-700">
        <p>*** End of Paper ***</p>
      </div>
    </div>
  );
}
