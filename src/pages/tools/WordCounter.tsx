import { Layout } from "@/components/Layout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Hash } from "lucide-react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
  const paragraphs = text.trim() ? text.split(/\n\n+/).filter((s) => s.trim()).length : 0;

  return (
    <Layout showSidebar>
      <div className="container max-w-3xl py-10">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tool-text/10">
            <Hash className="h-5 w-5 text-tool-text" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Word Counter</h1>
            <p className="text-sm text-muted-foreground">Count words, characters, sentences & paragraphs</p>
          </div>
        </div>

        <Textarea
          placeholder="Type or paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mb-6 min-h-[200px] resize-y"
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {[
            { label: "Words", value: words },
            { label: "Characters", value: characters },
            { label: "No Spaces", value: charactersNoSpaces },
            { label: "Sentences", value: sentences },
            { label: "Paragraphs", value: paragraphs },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {text && (
          <Button variant="outline" className="mt-4" onClick={() => setText("")}>
            Clear Text
          </Button>
        )}
      </div>
    </Layout>
  );
}
