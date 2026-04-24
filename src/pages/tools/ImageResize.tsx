import { useState, useRef } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Download } from "lucide-react";
import { toast } from "sonner";

export default function ImageResize() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lock, setLock] = useState(true);
  const [result, setResult] = useState("");
  const imgRef = useRef<HTMLImageElement>(null);

  const onFile = (f: File) => {
    if (!f.type.startsWith("image/")) { toast.error("Please select an image"); return; }
    setFile(f); setResult("");
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setPreview(url);
      const img = new Image();
      img.onload = () => { setOrigW(img.width); setOrigH(img.height); setWidth(img.width); setHeight(img.height); };
      img.src = url;
    };
    reader.readAsDataURL(f);
  };

  const updateWidth = (w: number) => {
    setWidth(w);
    if (lock && origW) setHeight(Math.round((w / origW) * origH));
  };
  const updateHeight = (h: number) => {
    setHeight(h);
    if (lock && origH) setWidth(Math.round((h / origH) * origW));
  };

  const resize = () => {
    if (!preview) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, width, height);
      setResult(canvas.toDataURL(file?.type || "image/png"));
      toast.success("Image resized!");
    };
    img.src = preview;
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = result; a.download = `resized-${file?.name || "image.png"}`; a.click();
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Image Resize</h1>
        <p className="mb-6 text-muted-foreground">Resize your images to exact dimensions.</p>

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
            <p className="mb-2 text-xs text-muted-foreground">Original: {origW} × {origH}px</p>
            <div className="flex items-end gap-3">
              <div>
                <Label className="text-xs">Width (px)</Label>
                <Input type="number" value={width} onChange={e => updateWidth(Number(e.target.value))} className="w-28" />
              </div>
              <div>
                <Label className="text-xs">Height (px)</Label>
                <Input type="number" value={height} onChange={e => updateHeight(Number(e.target.value))} className="w-28" />
              </div>
              <Button variant="ghost" size="sm" onClick={() => setLock(!lock)} className="text-xs">
                {lock ? "🔒 Locked" : "🔓 Free"}
              </Button>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Button onClick={resize} disabled={!preview} className="bg-tool-image hover:bg-tool-image/90">Resize</Button>
          {result && <Button onClick={download} variant="outline"><Download className="mr-2 h-4 w-4" /> Download</Button>}
        </div>

        {result && <img src={result} alt="Resized" className="mt-6 max-h-64 rounded-lg border border-border" />}
      </div>
    </Layout>
  );
}
