import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Download } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

export default function CompressPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ blob: Blob; originalSize: number; newSize: number } | null>(null);

  const onFile = (f: File) => {
    if (f.type !== "application/pdf") { toast.error("Please select a PDF file"); return; }
    setFile(f); setResult(null);
  };

  const compress = async () => {
    if (!file) return;
    setProcessing(true); setProgress(30);
    try {
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      setProgress(60);
      // Remove metadata to reduce size
      doc.setTitle(""); doc.setAuthor(""); doc.setSubject(""); doc.setKeywords([]);
      doc.setProducer(""); doc.setCreator("");
      const pdfBytes = await doc.save({ useObjectStreams: true });
      setProgress(100);
      const blob = new Blob([pdfBytes as unknown as ArrayBuffer], { type: "application/pdf" });
      setResult({ blob, originalSize: file.size, newSize: pdfBytes.length });
      toast.success("PDF compressed!");
    } catch {
      toast.error("Failed to compress PDF");
    } finally {
      setProcessing(false);
    }
  };

  const download = () => {
    if (!result) return;
    const url = URL.createObjectURL(result.blob);
    const a = document.createElement("a");
    a.href = url; a.download = `compressed-${file?.name || "file.pdf"}`; a.click();
    URL.revokeObjectURL(url);
  };

  const fmt = (n: number) => n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${(n / 1024).toFixed(0)} KB`;

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Compress PDF</h1>
        <p className="mb-6 text-muted-foreground">Reduce the file size of your PDF.</p>

        <div
          onDrop={e => { e.preventDefault(); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); }}
          onDragOver={e => e.preventDefault()}
          className="mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-10 transition hover:border-primary/50"
        >
          <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
          <p className="mb-2 text-sm text-muted-foreground">{file ? file.name : "Drag & drop a PDF file here"}</p>
          <label className="cursor-pointer">
            <span className="text-sm font-medium text-primary hover:underline">or browse files</span>
            <input type="file" accept=".pdf" className="hidden" onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
          </label>
        </div>

        {processing && <Progress value={progress} className="mb-4" />}

        <Button onClick={compress} disabled={!file || processing} className="bg-tool-pdf hover:bg-tool-pdf/90">
          {processing ? "Compressing..." : "Compress PDF"}
        </Button>

        {result && (
          <div className="mt-6 rounded-lg border border-border bg-card p-4">
            <div className="mb-3 flex gap-6 text-sm">
              <span className="text-muted-foreground">Original: <strong className="text-foreground">{fmt(result.originalSize)}</strong></span>
              <span className="text-muted-foreground">Compressed: <strong className="text-foreground">{fmt(result.newSize)}</strong></span>
              <span className="text-muted-foreground">Saved: <strong className="text-green-500">{Math.max(0, ((1 - result.newSize / result.originalSize) * 100)).toFixed(1)}%</strong></span>
            </div>
            <Button onClick={download} variant="outline"><Download className="mr-2 h-4 w-4" /> Download</Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
