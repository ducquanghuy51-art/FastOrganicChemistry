import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface JsCodeBlockProps {
  code: string;
  originalCode: string;
  onChange: (nextCode: string) => void;
  onRun: () => void;
  isRunning: boolean;
}

export function JsCodeBlock({
  code,
  originalCode,
  onChange,
  onRun,
  isRunning,
}: JsCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const isModified = code !== originalCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable in restricted sandbox
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F141F]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Ví dụ chạy trực tiếp (ESM)
          </span>
          {isModified && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-amber-700 dark:text-amber-400">Đã chỉnh sửa</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isModified && (
            <button
              type="button"
              onClick={() => onChange(originalCode)}
              className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Khôi phục</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Đã sao chép' : 'Sao chép'}</span>
          </button>
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1 rounded bg-teal-700 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-600 dark:hover:bg-teal-500 whitespace-nowrap"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>{isRunning ? 'Đang chạy...' : 'Chạy mã'}</span>
          </button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Trình chỉnh sửa mã ví dụ ESM"
        spellCheck={false}
        rows={Math.min(18, Math.max(6, code.split('\n').length + 1))}
        className="block w-full resize-y bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-100 focus:outline-none"
      />
    </div>
  );
}
