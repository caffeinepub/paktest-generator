# Specification

## Summary
**Goal:** Enable real PDF downloading and printing for the Teacher Paper Preview so teachers can export the generated paper reliably.

**Planned changes:**
- Replace the current “Download PDF” placeholder on `/teacher/preview/$paperId` with a real client-side PDF export that downloads the currently displayed paper as a `.pdf`.
- Ensure the existing LockedFeature gating continues to apply so locked users cannot download the PDF.
- Add a “Print” button on `/teacher/preview/$paperId` that opens the browser print dialog and prints only the paper content.
- Refactor/structure the preview paper content into a single reusable container used consistently for on-screen preview, PDF export, and printing, and apply print-friendly styles (clean margins, no app chrome, black text on white).

**User-visible outcome:** On the Teacher Paper Preview page, eligible users can download a real PDF of the displayed paper and print a clean, print-friendly version; locked users still see the feature gated/disabled.
