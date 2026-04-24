import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import WordCounter from "./pages/tools/WordCounter";
import CaseConverter from "./pages/tools/CaseConverter";
import RemoveSpaces from "./pages/tools/RemoveSpaces";
import MergePdf from "./pages/tools/MergePdf";
import SplitPdf from "./pages/tools/SplitPdf";
import CompressPdf from "./pages/tools/CompressPdf";
import PdfToText from "./pages/tools/PdfToText";
import PdfToImages from "./pages/tools/PdfToImages";
import ImagesToPdf from "./pages/tools/ImagesToPdf";
import ImageResize from "./pages/tools/ImageResize";
import ImageCompress from "./pages/tools/ImageCompress";
import ImageConvert from "./pages/tools/ImageConvert";
import CropImage from "./pages/tools/CropImage";
import TextToPdf from "./pages/tools/TextToPdf";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/tools/word-counter" element={<WordCounter />} />
          <Route path="/tools/case-converter" element={<CaseConverter />} />
          <Route path="/tools/remove-spaces" element={<RemoveSpaces />} />
          <Route path="/tools/merge-pdf" element={<MergePdf />} />
          <Route path="/tools/split-pdf" element={<SplitPdf />} />
          <Route path="/tools/compress-pdf" element={<CompressPdf />} />
          <Route path="/tools/pdf-to-text" element={<PdfToText />} />
          <Route path="/tools/pdf-to-images" element={<PdfToImages />} />
          <Route path="/tools/images-to-pdf" element={<ImagesToPdf />} />
          <Route path="/tools/image-resize" element={<ImageResize />} />
          <Route path="/tools/image-compress" element={<ImageCompress />} />
          <Route path="/tools/image-convert" element={<ImageConvert />} />
          <Route path="/tools/crop-image" element={<CropImage />} />
          <Route path="/tools/text-to-pdf" element={<TextToPdf />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
