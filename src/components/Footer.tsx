import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t bg-surface">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-xs font-bold text-primary-foreground">BK</span>
              </div>
              <span className="font-bold text-foreground">Bharat Ka Tool</span>
            </div>
            <p className="text-sm text-muted-foreground">
              All-in-one free online tools for everyday use.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">PDF Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/tools/merge-pdf" className="hover:text-foreground transition-colors">Merge PDF</Link></li>
              <li><Link to="/tools/split-pdf" className="hover:text-foreground transition-colors">Split PDF</Link></li>
              <li><Link to="/tools/compress-pdf" className="hover:text-foreground transition-colors">Compress PDF</Link></li>
              <li><Link to="/tools/pdf-to-text" className="hover:text-foreground transition-colors">PDF to Text</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Text Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/tools/word-counter" className="hover:text-foreground transition-colors">Word Counter</Link></li>
              <li><Link to="/tools/case-converter" className="hover:text-foreground transition-colors">Case Converter</Link></li>
              <li><Link to="/tools/remove-spaces" className="hover:text-foreground transition-colors">Remove Extra Spaces</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Bharat Ka Tool. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
