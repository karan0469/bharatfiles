import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Download } from "lucide-react";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

export default function PdfToImages() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [images, setImages] = useState<string[]>([]);

  const onFile = (f: File) => {
    if (f.type !== "application/pdf") { toast.error("Please select a PDF file"); return; }
    setFile(f); setImages([]);
  };

  const convert = async () => {
    if (!file) return;
    setProcessing(true); setProgress(0);
    try {
      const bytes = await file.arrayBuffer();
      const doc = await pdfjsLib.getDocument({ data: bytes }).promise;
      const imgs: string[] = [];
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const scale = 2;
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d")!;
        await page.render({ canvasContext: ctx, viewport }).promise;
        imgs.push(canvas.toDataURL("image/png"));
        setProgress(Math.round((i / doc.numPages) * 100));
      }
      setImages(imgs);
      toast.success(`Converted ${imgs.length} pages to images!`);
    } catch {
      toast.error("Failed to convert PDF");
    } finally {
      setProcessing(false);
    }
  };

  const downloadImage = (dataUrl: string, idx: number) => {
    const a = document.createElement("a");
    a.href = dataUrl; a.download = `page-${idx + 1}.png`; a.click();
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">PDF to Images</h1>
        <p className="mb-6 text-muted-foreground">Convert each PDF page into a PNG image.</p>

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

        <Button onClick={convert} disabled={!file || processing} className="bg-tool-pdf hover:bg-tool-pdf/90">
          {processing ? "Converting..." : "Convert to Images"}
        </Button>

        {images.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {images.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-border bg-card">
                <img src={img} alt={`Page ${i + 1}`} className="w-full" />
                <div className="flex items-center justify-between p-2">
                  <span className="text-xs text-muted-foreground">Page {i + 1}</span>
                  <Button size="sm" variant="ghost" onClick={() => downloadImage(img, i)}>
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
