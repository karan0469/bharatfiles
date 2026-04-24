import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Download } from "lucide-react";
import { toast } from "sonner";
import jsPDF from "jspdf";

export default function TextToPdf() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Blob | null>(null);

  const convert = () => {
    if (!text.trim()) { toast.error("Please enter some text"); return; }
    const doc = new jsPDF();
    const lines = doc.splitTextToSize(text, 180);
    let y = 20;
    for (const line of lines) {
      if (y > 280) { doc.addPage(); y = 20; }
      doc.text(line, 15, y);
      y += 7;
    }
    const blob = doc.output("blob");
    setResult(blob);
    toast.success("PDF created!");
  };

  const download = () => {
    if (!result) return;
    const url = URL.createObjectURL(result);
    const a = document.createElement("a"); a.href = url; a.download = "text.pdf"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Text to PDF</h1>
        <p className="mb-6 text-muted-foreground">Convert your text into a downloadable PDF document.</p>

        <Textarea
          value={text}
          onChange={e => { setText(e.target.value); setResult(null); }}
          placeholder="Paste or type your text here..."
          className="mb-6 min-h-[250px]"
        />

        <div className="flex gap-3">
          <Button onClick={convert} disabled={!text.trim()} className="bg-tool-text hover:bg-tool-text/90">
            Create PDF
          </Button>
          {result && (
            <Button onClick={download} variant="outline">
              <Download className="mr-2 h-4 w-4" /> Download PDF
            </Button>
          )}
        </div>
      </div>
    </Layout>
  );
}
