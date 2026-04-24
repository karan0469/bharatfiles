import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Download, X } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

export default function ImagesToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Blob | null>(null);

  const addFiles = (newFiles: File[]) => {
    const imgs = newFiles.filter(f => f.type.startsWith("image/"));
    if (imgs.length === 0) { toast.error("Please select image files"); return; }
    setFiles(prev => [...prev, ...imgs]);
    imgs.forEach(f => {
      const reader = new FileReader();
      reader.onload = () => setPreviews(prev => [...prev, reader.result as string]);
      reader.readAsDataURL(f);
    });
    setResult(null);
  };

  const removeFile = (idx: number) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
    setPreviews(prev => prev.filter((_, i) => i !== idx));
    setResult(null);
  };

  const convert = async () => {
    if (files.length === 0) return;
    setProcessing(true); setProgress(0);
    try {
      const pdf = await PDFDocument.create();
      for (let i = 0; i < files.length; i++) {
        const bytes = await files[i].arrayBuffer();
        let img;
        if (files[i].type === "image/png") {
          img = await pdf.embedPng(bytes);
        } else {
          img = await pdf.embedJpg(bytes);
        }
        const page = pdf.addPage([img.width, img.height]);
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
        setProgress(Math.round(((i + 1) / files.length) * 100));
      }
      const pdfBytes = await pdf.save();
      setResult(new Blob([pdfBytes as unknown as ArrayBuffer], { type: "application/pdf" }));
      toast.success("Images converted to PDF!");
    } catch {
      toast.error("Failed to convert. Make sure images are JPG or PNG.");
    } finally {
      setProcessing(false);
    }
  };

  const download = () => {
    if (!result) return;
    const url = URL.createObjectURL(result);
    const a = document.createElement("a"); a.href = url; a.download = "images.pdf"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Images to PDF</h1>
        <p className="mb-6 text-muted-foreground">Convert images into a single PDF document.</p>

        <div
          onDrop={e => { e.preventDefault(); addFiles(Array.from(e.dataTransfer.files)); }}
          onDragOver={e => e.preventDefault()}
          className="mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-10 transition hover:border-primary/50"
        >
          <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
          <p className="mb-2 text-sm text-muted-foreground">Drag & drop images here (JPG, PNG)</p>
          <label className="cursor-pointer">
            <span className="text-sm font-medium text-primary hover:underline">or browse files</span>
            <input type="file" accept="image/jpeg,image/png" multiple className="hidden" onChange={e => e.target.files && addFiles(Array.from(e.target.files))} />
          </label>
        </div>

        {previews.length > 0 && (
          <div className="mb-6 grid grid-cols-4 gap-2">
            {previews.map((p, i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg border border-border">
                <img src={p} alt="" className="h-24 w-full object-cover" />
                <button onClick={() => removeFile(i)} className="absolute right-1 top-1 rounded-full bg-background/80 p-1 opacity-0 transition group-hover:opacity-100">
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {processing && <Progress value={progress} className="mb-4" />}

        <div className="flex gap-3">
          <Button onClick={convert} disabled={files.length === 0 || processing} className="bg-tool-pdf hover:bg-tool-pdf/90">
            {processing ? "Converting..." : "Convert to PDF"}
          </Button>
          {result && (
            <Button onClick={download} variant="outline"><Download className="mr-2 h-4 w-4" /> Download PDF</Button>
          )}
        </div>
      </div>
    </Layout>
  );
}
