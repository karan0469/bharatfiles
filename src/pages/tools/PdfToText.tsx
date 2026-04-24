import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Download, Copy } from "lucide-react";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

export default function PdfToText() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("");

  const onFile = (f: File) => {
    if (f.type !== "application/pdf") { toast.error("Please select a PDF file"); return; }
    setFile(f); setText("");
  };

  const extract = async () => {
    if (!file) return;
    setProcessing(true); setProgress(0);
    try {
      const bytes = await file.arrayBuffer();
      const doc = await pdfjsLib.getDocument({ data: bytes }).promise;
      let fullText = "";
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map((item: any) => item.str).join(" ");
        fullText += `--- Page ${i} ---\n${pageText}\n\n`;
        setProgress(Math.round((i / doc.numPages) * 100));
      }
      setText(fullText.trim());
      toast.success("Text extracted!");
    } catch {
      toast.error("Failed to extract text");
    } finally {
      setProcessing(false);
    }
  };

  const copyText = () => { navigator.clipboard.writeText(text); toast.success("Copied!"); };
  const downloadText = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "extracted-text.txt"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">PDF to Text</h1>
        <p className="mb-6 text-muted-foreground">Extract all text content from a PDF file.</p>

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

        <Button onClick={extract} disabled={!file || processing} className="bg-tool-pdf hover:bg-tool-pdf/90">
          {processing ? "Extracting..." : "Extract Text"}
        </Button>

        {text && (
          <div className="mt-6">
            <div className="mb-2 flex gap-2">
              <Button size="sm" variant="outline" onClick={copyText}><Copy className="mr-1 h-3 w-3" /> Copy</Button>
              <Button size="sm" variant="outline" onClick={downloadText}><Download className="mr-1 h-3 w-3" /> Download .txt</Button>
            </div>
            <Textarea value={text} readOnly className="min-h-[300px] font-mono text-sm" />
          </div>
        )}
      </div>
    </Layout>
  );
}
