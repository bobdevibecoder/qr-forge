"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeftRight, Download, Copy, Check } from "lucide-react";
import { convertForward, convertBackward, detectFormat } from "@/lib/converter";

const SAMPLE_TEXT_OR_URL = `https://example.com`;

const SAMPLE_QR_CODE = `[SVG QR Code representing the URL]`;

export function HeroConverter() {
  const [input, setInput] = useState(SAMPLE_TEXT_OR_URL);
  const [output, setOutput] = useState("");
  const [direction, setDirection] = useState<"text_to_qr" | "qr_to_text">("text_to_qr");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = async () => {
    setError("");
    try {
      if (direction === "text_to_qr") {
        const result = await convertForward(input);
        setOutput(result);
      } else {
        setOutput(convertBackward(input));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  const swap = () => {
    if (direction === "text_to_qr") {
      setDirection("qr_to_text");
      setInput(SAMPLE_QR_CODE);
    } else {
      setDirection("text_to_qr");
      setInput(SAMPLE_TEXT_OR_URL);
    }
    setOutput("");
    setError("");
  };

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadOutput = () => {
    if (!output) return;
    const ext = direction === "text_to_qr" ? "svg" : "txt";
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `qr-code.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Direction toggle */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <span className={`text-sm font-medium ${direction === "text_to_qr" ? "text-primary" : "text-muted-foreground"}`}>
          TEXT OR URL
        </span>
        <button
          onClick={swap}
          className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm hover:bg-border transition-colors"
        >
          <ArrowLeftRight className="h-4 w-4" />
          {direction === "text_to_qr" ? "→ QR CODE" : "→ TEXT OR URL"}
        </button>
        <span className={`text-sm font-medium ${direction === "qr_to_text" ? "text-primary" : "text-muted-foreground"}`}>
          QR CODE
        </span>
      </div>

      {/* Converter panels */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Input */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {direction === "text_to_qr" ? "TEXT OR URL Input" : "QR CODE Input"}
            </span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-64 p-4 bg-transparent font-mono text-sm resize-none focus:outline-none"
            placeholder={direction === "text_to_qr" ? "Paste your TEXT OR URL here..." : "Paste your QR CODE here..."}
          />
        </div>

        {/* Output */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {direction === "text_to_qr" ? "QR CODE Output" : "TEXT OR URL Output"}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={copyOutput}
                disabled={!output}
                className="p-1.5 rounded hover:bg-muted disabled:opacity-30 transition-colors"
                title="Copy"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={downloadOutput}
                disabled={!output}
                className="p-1.5 rounded hover:bg-muted disabled:opacity-30 transition-colors"
                title="Download"
              >
                <Download className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <textarea
            value={output}
            readOnly
            className="w-full h-64 p-4 bg-transparent font-mono text-sm resize-none focus:outline-none"
            placeholder="Converted output will appear here..."
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Convert button */}
      <div className="flex justify-center mt-4">
        <button
          onClick={convert}
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
        >
          Convert Now <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
