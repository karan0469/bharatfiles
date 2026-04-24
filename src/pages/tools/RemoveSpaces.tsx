import { Layout } from "@/components/Layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Space } from "lucide-react";

export default function RemoveSpaces() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const removeExtraSpaces = () => setResult(text.replace(/  +/g, " ").replace(/^ +| +$/gm, ""));
  const removeAllSpaces = () => setResult(text.replace(/\s/g, ""));
  const removeLeadingTrailing = () => setResult(text.split("\n").map((l) => l.trim()).join("\n"));
  const removeEmptyLines = () => setResult(text.replace(/^\s*[\r\n]/gm, ""));

  return (
    <Layout showSidebar>
      <div className="container max-w-3xl py-10">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tool-text/10">
            <Space className="h-5 w-5 text-tool-text" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Remove Extra Spaces</h1>
            <p className="text-sm text-muted-foreground">Clean up whitespace from your text</p>
          </div>
        </div>

        <Textarea
          placeholder="Paste text with extra spaces..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mb-4 min-h-[150px] resize-y"
        />

        <div className="flex flex-wrap gap-2 mb-6">
          <Button onClick={removeExtraSpaces}>Remove Extra Spaces</Button>
          <Button onClick={removeAllSpaces} variant="secondary">Remove All Spaces</Button>
          <Button onClick={removeLeadingTrailing} variant="secondary">Trim Lines</Button>
          <Button onClick={removeEmptyLines} variant="outline">Remove Empty Lines</Button>
        </div>

        {result && (
          <>
            <h3 className="mb-2 text-sm font-semibold text-foreground">Result:</h3>
            <Textarea value={result} readOnly className="mb-4 min-h-[150px]" />
            <div className="flex gap-2">
              <Button onClick={() => navigator.clipboard.writeText(result)} variant="outline">
                Copy Result
              </Button>
              <Button onClick={() => { setText(""); setResult(""); }} variant="ghost">Clear</Button>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
