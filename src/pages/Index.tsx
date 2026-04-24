import { Layout } from "@/components/Layout";
import { ToolCard } from "@/components/ToolCard";
import { AdSpace } from "@/components/AdSpace";
import {
  FileText, FileMinus, FileDown, FileSearch, Image, ImageDown,
  Type, Hash, CaseSensitive, Space, FileOutput,
  Merge, Split, Minimize2, Crop,
} from "lucide-react";

const pdfTools = [
  { title: "Merge PDF", description: "Combine multiple PDFs into one", icon: Merge, href: "/tools/merge-pdf" },
  { title: "Split PDF", description: "Extract pages from a PDF", icon: Split, href: "/tools/split-pdf" },
  { title: "Compress PDF", description: "Reduce PDF file size", icon: Minimize2, href: "/tools/compress-pdf" },
  { title: "PDF to Text", description: "Extract text from PDF", icon: FileSearch, href: "/tools/pdf-to-text" },
  { title: "PDF to Images", description: "Convert PDF pages to images", icon: Image, href: "/tools/pdf-to-images" },
  { title: "Images to PDF", description: "Create PDF from images", icon: FileOutput, href: "/tools/images-to-pdf" },
];

const imageTools = [
  { title: "Image Resize", description: "Resize images to any dimension", icon: ImageDown, href: "/tools/image-resize" },
  { title: "Image Compress", description: "Reduce image file size", icon: FileDown, href: "/tools/image-compress" },
  { title: "JPG ↔ PNG", description: "Convert between formats", icon: Image, href: "/tools/image-convert" },
  { title: "Crop Image", description: "Crop images precisely", icon: Crop, href: "/tools/crop-image" },
];

const textTools = [
  { title: "Word Counter", description: "Count words, characters & sentences", icon: Hash, href: "/tools/word-counter" },
  { title: "Case Converter", description: "Change text case instantly", icon: CaseSensitive, href: "/tools/case-converter" },
  { title: "Remove Spaces", description: "Clean up extra whitespace", icon: Space, href: "/tools/remove-spaces" },
  { title: "Text to PDF", description: "Convert text into a PDF file", icon: FileText, href: "/tools/text-to-pdf" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero */}
      <section className="container py-16 text-center md:py-24">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl animate-fade-in">
          Bharat Ka Tool
        </h1>
        <p className="mx-auto mb-2 max-w-xl text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: "0.1s" }}>
          All-in-one free online tools for everyday use
        </p>
        <p className="text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.2s" }}>
          PDF, Image & Text tools — fast, free, and private.
        </p>
      </section>

      {/* PDF Tools */}
      <section className="container pb-12">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tool-pdf/10">
            <FileText className="h-4 w-4 text-tool-pdf" />
          </div>
          <h2 className="text-xl font-bold text-foreground">PDF Tools</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {pdfTools.map((tool) => (
            <ToolCard key={tool.href} {...tool} color="pdf" />
          ))}
        </div>
      </section>

      <AdSpace size="inline" className="container mb-12" />

      {/* Image Tools */}
      <section className="container pb-12">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tool-image/10">
            <Image className="h-4 w-4 text-tool-image" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Image Tools</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {imageTools.map((tool) => (
            <ToolCard key={tool.href} {...tool} color="image" />
          ))}
        </div>
      </section>

      <AdSpace size="inline" className="container mb-12" />

      {/* Text Tools */}
      <section className="container pb-16">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tool-text/10">
            <Type className="h-4 w-4 text-tool-text" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Text Tools</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {textTools.map((tool) => (
            <ToolCard key={tool.href} {...tool} color="text" />
          ))}
        </div>
      </section>
    </Layout>
  );
}
