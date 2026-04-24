import { useState, useRef, useCallback, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Upload, Download } from "lucide-react";
import { toast } from "sonner";

export default function CropImage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [cropping, setCropping] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });
  const [end, setEnd] = useState({ x: 0, y: 0 });
  const [selection, setSelection] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const onFile = (f: File) => {
    if (!f.type.startsWith("image/")) { toast.error("Please select an image"); return; }
    setFile(f); setResult(""); setSelection(null);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  useEffect(() => {
    if (!preview || !canvasRef.current) return;
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      const canvas = canvasRef.current!;
      const maxW = 600;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = preview;
  }, [preview]);

  const drawOverlay = useCallback(() => {
    if (!canvasRef.current || !imgRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    const img = imgRef.current;
    const scale = canvas.width / img.width;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    if (selection) {
      ctx.fillStyle = "rgba(0,0,0,0.4)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.clearRect(selection.x, selection.y, selection.w, selection.h);
      ctx.drawImage(img, selection.x / scale, selection.y / scale, selection.w / scale, selection.h / scale, selection.x, selection.y, selection.w, selection.h);
      ctx.strokeStyle = "#1a7af8";
      ctx.lineWidth = 2;
      ctx.strokeRect(selection.x, selection.y, selection.w, selection.h);
    }
  }, [selection]);

  useEffect(() => { drawOverlay(); }, [drawOverlay]);

  const getPos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const crop = () => {
    if (!selection || !imgRef.current) return;
    const canvas = canvasRef.current!;
    const img = imgRef.current;
    const scale = canvas.width / img.width;
    const sx = selection.x / scale, sy = selection.y / scale;
    const sw = selection.w / scale, sh = selection.h / scale;
    const out = document.createElement("canvas");
    out.width = sw; out.height = sh;
    out.getContext("2d")!.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    setResult(out.toDataURL(file?.type || "image/png"));
    toast.success("Image cropped!");
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = result; a.download = `cropped-${file?.name || "image.png"}`; a.click();
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Crop Image</h1>
        <p className="mb-6 text-muted-foreground">Select an area and crop your image.</p>

        {!preview && (
          <div
            onDrop={e => { e.preventDefault(); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); }}
            onDragOver={e => e.preventDefault()}
            className="mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-10 transition hover:border-primary/50"
          >
            <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
            <p className="mb-2 text-sm text-muted-foreground">Drag & drop an image here</p>
            <label className="cursor-pointer">
              <span className="text-sm font-medium text-primary hover:underline">or browse files</span>
              <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
            </label>
          </div>
        )}

        {preview && (
          <div className="mb-6">
            <p className="mb-2 text-xs text-muted-foreground">Click and drag to select crop area</p>
            <canvas
              ref={canvasRef}
              className="cursor-crosshair rounded-lg border border-border"
              onMouseDown={e => { setCropping(true); setStart(getPos(e)); setEnd(getPos(e)); }}
              onMouseMove={e => {
                if (!cropping) return;
                const pos = getPos(e);
                setEnd(pos);
                const x = Math.min(start.x, pos.x), y = Math.min(start.y, pos.y);
                const w = Math.abs(pos.x - start.x), h = Math.abs(pos.y - start.y);
                setSelection({ x, y, w, h });
              }}
              onMouseUp={() => setCropping(false)}
            />
          </div>
        )}

        <div className="flex gap-3">
          {preview && (
            <label className="cursor-pointer">
              <Button variant="ghost" asChild><span>Change Image</span></Button>
              <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
            </label>
          )}
          <Button onClick={crop} disabled={!selection} className="bg-tool-image hover:bg-tool-image/90">Crop</Button>
          {result && <Button onClick={download} variant="outline"><Download className="mr-2 h-4 w-4" /> Download</Button>}
        </div>

        {result && <img src={result} alt="Cropped" className="mt-6 max-h-64 rounded-lg border border-border" />}
      </div>
    </Layout>
  );
}
