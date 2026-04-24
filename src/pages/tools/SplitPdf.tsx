import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Download } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

export default function SplitPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<Blob[]>([]);

  const onFile = async (f: File) => {
    if (f.type !== "application/pdf") { toast.error("Please select a PDF file"); return; }
    setFile(f);
    setResults([]);
    const bytes = await f.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    setPageCount(doc.getPageCount());
  };

  const split = async () => {
    if (!file) return;
    setProcessing(true);
    setProgress(0);
    try {
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const blobs: Blob[] = [];
      for (let i = 0; i < doc.getPageCount(); i++) {
        const newDoc = await PDFDocument.create();
        const [page] = await newDoc.copyPages(doc, [i]);
        newDoc.addPage(page);
        const pdfBytes = await newDoc.save();
        blobs.push(new Blob([pdfBytes as unknown as ArrayBuffer], { type: "application/pdf" }));
        setProgress(Math.round(((i + 1) / doc.getPageCount()) * 100));
      }
      setResults(blobs);
      toast.success(`Split into ${blobs.length} pages!`);
    } catch {
      toast.error("Failed to split PDF");
    } finally {
      setProcessing(false);
    }
  };

  const downloadPage = (blob: Blob, idx: number) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `page-${idx + 1}.pdf`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Split PDF</h1>
        <p className="mb-6 text-muted-foreground">Split a PDF into individual pages.</p>

        <div
          onDrop={e => { e.preventDefault(); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); }}
          onDragOver={e => e.preventDefault()}
          className="mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-10 transition hover:border-primary/50"
        >
          <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
          <p className="mb-2 text-sm text-muted-foreground">{file ? `${file.name} (${pageCount} pages)` : "Drag & drop a PDF file here"}</p>
          <label className="cursor-pointer">
            <span className="text-sm font-medium text-primary hover:underline">or browse files</span>
            <input type="file" accept=".pdf" className="hidden" onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
          </label>
        </div>

        {processing && <Progress value={progress} className="mb-4" />}

        <div className="flex flex-wrap gap-3">
          <Button onClick={split} disabled={!file || processing} className="bg-tool-pdf hover:bg-tool-pdf/90">
            {processing ? "Splitting..." : "Split PDF"}
          </Button>
        </div>

        {results.length > 0 && (
          <div className="mt-6 space-y-2">
            {results.map((blob, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
                <span className="text-sm text-foreground">Page {i + 1}</span>
                <Button size="sm" variant="outline" onClick={() => downloadPage(blob, i)}>
                  <Download className="mr-1 h-3 w-3" /> Download
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
