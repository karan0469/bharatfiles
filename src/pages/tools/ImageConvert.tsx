import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Download } from "lucide-react";
import { toast } from "sonner";

const formats = [
  { value: "image/png", label: "PNG", ext: "png" },
  { value: "image/jpeg", label: "JPG", ext: "jpg" },
  { value: "image/webp", label: "WebP", ext: "webp" },
];

export default function ImageConvert() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [targetFormat, setTargetFormat] = useState("image/png");
  const [result, setResult] = useState("");

  const onFile = (f: File) => {
    if (!f.type.startsWith("image/")) { toast.error("Please select an image"); return; }
    setFile(f); setResult("");
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const convert = () => {
    if (!preview) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width; canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      setResult(canvas.toDataURL(targetFormat, 0.92));
      toast.success("Image converted!");
    };
    img.src = preview;
  };

  const ext = formats.find(f => f.value === targetFormat)?.ext || "png";
  const download = () => {
    const a = document.createElement("a");
    a.href = result; a.download = `converted.${ext}`; a.click();
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Image Convert</h1>
        <p className="mb-6 text-muted-foreground">Convert images between PNG, JPG, and WebP formats.</p>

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
            <Select value={targetFormat} onValueChange={setTargetFormat}>
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                {formats.map(f => <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="flex gap-3">
          <Button onClick={convert} disabled={!preview} className="bg-tool-image hover:bg-tool-image/90">Convert</Button>
          {result && <Button onClick={download} variant="outline"><Download className="mr-2 h-4 w-4" /> Download .{ext}</Button>}
        </div>

        {result && <img src={result} alt="Converted" className="mt-6 max-h-64 rounded-lg border border-border" />}
      </div>
    </Layout>
  );
}
