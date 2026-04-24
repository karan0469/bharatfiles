import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Upload, Download } from "lucide-react";
import { toast } from "sonner";

export default function ImageCompress() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [quality, setQuality] = useState(70);
  const [result, setResult] = useState<{ url: string; size: number } | null>(null);

  const onFile = (f: File) => {
    if (!f.type.startsWith("image/")) { toast.error("Please select an image"); return; }
    setFile(f); setResult(null);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const compress = () => {
    if (!preview) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width; canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(blob => {
        if (!blob) { toast.error("Compression failed"); return; }
        setResult({ url: URL.createObjectURL(blob), size: blob.size });
        toast.success("Image compressed!");
      }, "image/jpeg", quality / 100);
    };
    img.src = preview;
  };

  const download = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url; a.download = `compressed-${file?.name || "image.jpg"}`; a.click();
  };

  const fmt = (n: number) => n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${(n / 1024).toFixed(0)} KB`;

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Image Compress</h1>
        <p className="mb-6 text-muted-foreground">Reduce image file size with adjustable quality.</p>

        <div
          onDrop={e => { e.preventDefault(); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); }}
          onDragOver={e => e.preventDefault()}
          className="mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-10 transition hover:border-primary/50"
        >
          <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
          <p className="mb-2 text-sm text-muted-foreground">{file ? file.name : "Drag & drop an image here"}</p>
          <label className="cursor-pointer">
            <span className="text-sm font-medium text-primary hover:underline">or browse files</span>
            <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
          </label>
        </div>

        {preview && (
          <div className="mb-6">
            <Label className="mb-2 block text-sm">Quality: {quality}%</Label>
            <Slider value={[quality]} onValueChange={v => setQuality(v[0])} min={10} max={100} step={5} className="w-64" />
          </div>
        )}

        <div className="flex gap-3">
          <Button onClick={compress} disabled={!preview} className="bg-tool-image hover:bg-tool-image/90">Compress</Button>
          {result && <Button onClick={download} variant="outline"><Download className="mr-2 h-4 w-4" /> Download</Button>}
        </div>

        {result && file && (
          <div className="mt-4 text-sm text-muted-foreground">
            Original: <strong className="text-foreground">{fmt(file.size)}</strong> → Compressed: <strong className="text-foreground">{fmt(result.size)}</strong> — Saved: <strong className="text-green-500">{((1 - result.size / file.size) * 100).toFixed(1)}%</strong>
          </div>
        )}
      </div>
    </Layout>
  );
}
