import { Layout } from "@/components/Layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CaseSensitive } from "lucide-react";

export default function CaseConverter() {
  const [text, setText] = useState("");

  const convert = (type: string) => {
    switch (type) {
      case "upper": setText(text.toUpperCase()); break;
      case "lower": setText(text.toLowerCase()); break;
      case "title": setText(text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())); break;
      case "sentence": setText(text.toLowerCase().replace(/(^\w|[.!?]\s+\w)/g, (c) => c.toUpperCase())); break;
      case "toggle": setText(text.split("").map((c) => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join("")); break;
    }
  };

  return (
    <Layout showSidebar>
      <div className="container max-w-3xl py-10">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tool-text/10">
            <CaseSensitive className="h-5 w-5 text-tool-text" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Case Converter</h1>
            <p className="text-sm text-muted-foreground">Change text case instantly</p>
          </div>
        </div>

        <Textarea
          placeholder="Type or paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mb-4 min-h-[200px] resize-y"
        />

        <div className="flex flex-wrap gap-2">
          <Button onClick={() => convert("upper")}>UPPERCASE</Button>
          <Button onClick={() => convert("lower")} variant="secondary">lowercase</Button>
          <Button onClick={() => convert("title")} variant="secondary">Title Case</Button>
          <Button onClick={() => convert("sentence")} variant="secondary">Sentence case</Button>
          <Button onClick={() => convert("toggle")} variant="outline">tOGGLE cASE</Button>
          <Button variant="outline" onClick={() => setText("")}>Clear</Button>
        </div>

        {text && (
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => { navigator.clipboard.writeText(text); }}
          >
            Copy to Clipboard
          </Button>
        )}
      </div>
    </Layout>
  );
}
