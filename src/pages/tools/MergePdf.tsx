import { useState, useCallback } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Download, X, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

export default function MergePdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Blob | null>(null);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.type === "application/pdf");
    if (dropped.length === 0) { toast.error("Please drop PDF files only"); return; }
    setFiles(prev => [...prev, ...dropped]);
    setResult(null);
  }, []);

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files).filter(f => f.type === "application/pdf");
    setFiles(prev => [...prev, ...selected]);
    setResult(null);
  };

  const removeFile = (idx: number) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
    setResult(null);
  };

  const merge = async () => {
    if (files.length < 2) { toast.error("Add at least 2 PDF files"); return; }
    setProcessing(true);
    setProgress(0);
    try {
      const merged = await PDFDocument.create();
      for (let i = 0; i < files.length; i++) {
        const bytes = await files[i].arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        const pages = await merged.copyPages(doc, doc.getPageIndices());
        pages.forEach(p => merged.addPage(p));
        setProgress(Math.round(((i + 1) / files.length) * 100));
      }
      const pdfBytes = await merged.save();
      setResult(new Blob([pdfBytes as unknown as ArrayBuffer], { type: "application/pdf" }));
      toast.success("PDFs merged successfully!");
    } catch {
      toast.error("Failed to merge PDFs");
    } finally {
      setProcessing(false);
    }
  };

  const download = () => {
    if (!result) return;
    const url = URL.createObjectURL(result);
    const a = document.createElement("a");
    a.href = url; a.download = "merged.pdf"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Merge PDF</h1>
        <p className="mb-6 text-muted-foreground">Combine multiple PDF files into one document.</p>

        <div
          onDrop={onDrop}
          onDragOver={e => e.preventDefault()}
          className="mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-10 transition hover:border-primary/50"
        >
          <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
          <p className="mb-2 text-sm text-muted-foreground">Drag & drop PDF files here</p>
          <label className="cursor-pointer">
            <span className="text-sm font-medium text-primary hover:underline">or browse files</span>
            <input type="file" accept=".pdf" multiple className="hidden" onChange={onFileSelect} />
          </label>
        </div>

        {files.length > 0 && (
          <div className="mb-6 space-y-2">
            {files.map((f, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
                <GripVertical className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1 truncate text-sm text-foreground">{f.name}</span>
                <span className="text-xs text-muted-foreground">{(f.size / 1024).toFixed(0)} KB</span>
                <button onClick={() => removeFile(i)}><X className="h-4 w-4 text-muted-foreground hover:text-destructive" /></button>
              </div>
            ))}
          </div>
        )}

        {processing && <Progress value={progress} className="mb-4" />}

        <div className="flex gap-3">
          <Button onClick={merge} disabled={files.length < 2 || processing} className="bg-tool-pdf hover:bg-tool-pdf/90">
            {processing ? "Merging..." : "Merge PDFs"}
          </Button>
          {result && (
            <Button onClick={download} variant="outline">
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          )}
        </div>
      </div>
    </Layout>
  );
}
