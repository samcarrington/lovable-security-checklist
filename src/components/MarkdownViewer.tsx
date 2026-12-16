import { Check, Copy, Download, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface MarkdownViewerProps {
  content: string;
  filename: string;
  downloadUrl: string;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Modal component for viewing markdown content with syntax highlighting.
 * Uses the shared Radix dialog primitive for focus management, Escape handling,
 * outside-click dismissal, and focus return.
 */
const MarkdownViewer = ({
  content,
  filename,
  downloadUrl,
  isOpen,
  onClose,
}: MarkdownViewerProps) => {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        className={cn(
          "w-[calc(100vw-2rem)] max-w-4xl max-h-[85vh] flex flex-col overflow-hidden p-0",
        )}
      >
        <DialogHeader className="flex-row items-center justify-between space-y-0 px-6 py-4 border-b border-border text-left">
          <DialogTitle className="truncate pr-4">{filename}</DialogTitle>
          <div className="flex items-center gap-2 pr-8">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center p-2 min-w-[44px] min-h-[44px] rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={copied ? "Copied!" : "Copy to clipboard"}
            >
              {copied ? (
                <Check className="h-5 w-5 text-green-500" aria-hidden="true" />
              ) : (
                <Copy className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <a
              href={downloadUrl}
              download={filename}
              className="inline-flex items-center justify-center p-2 min-w-[44px] min-h-[44px] rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Download ${filename}`}
            >
              <Download className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center p-2 min-w-[44px] min-h-[44px] rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:hidden"
              aria-label="Close viewer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-auto p-6">
          <SyntaxHighlighter
            language="markdown"
            style={theme === "dark" ? oneDark : oneLight}
            customStyle={{
              margin: 0,
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              lineHeight: "1.5",
            }}
            showLineNumbers
            wrapLines
            wrapLongLines
          >
            {content}
          </SyntaxHighlighter>
        </div>

        <div className="flex items-center justify-end gap-4 px-6 py-4 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-4 py-2 min-h-[44px] rounded-md text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Close
          </button>
          <a
            href={downloadUrl}
            download={filename}
            className="inline-flex items-center justify-center px-4 py-2 min-h-[44px] rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Download ${filename}`}
          >
            <Download className="h-4 w-4 mr-2" aria-hidden="true" />
            Download
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MarkdownViewer;
