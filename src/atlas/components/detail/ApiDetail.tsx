import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { runMweCode } from '../../runtime/workerRunner';
import type { JsApiItem, MweExecutionOutput } from '../../types/atlas';
import { JsCodeBlock } from '../ui/JsCodeBlock';
import { JsLiveRunner } from '../ui/JsLiveRunner';

interface ApiDetailProps {
  item: JsApiItem;
  pillarName: string | null;
  onSelectApi: (id: string) => void;
  onBackOverview: () => void;
}

export function ApiDetail({
  item,
  pillarName,
  onSelectApi,
  onBackOverview,
}: ApiDetailProps) {
  const [code, setCode] = useState<string>(item.exampleCode);
  const [output, setOutput] = useState<MweExecutionOutput | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const execute = useCallback(async (sourceCode: string) => {
    setIsRunning(true);
    const result = await runMweCode(sourceCode);
    setOutput(result);
    setIsRunning(false);
  }, []);

  useEffect(() => {
    setCode(item.exampleCode);
    void execute(item.exampleCode);
  }, [item.id, item.exampleCode, execute]);

  return (
    <article className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-8 sm:py-8">
      {/* Header */}
      <header className="space-y-2.5 border-b border-slate-200 pb-5 dark:border-slate-800">
        <button
          type="button"
          onClick={onBackOverview}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại Tổng quan</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span>subpath: fastorganicchemistry{item.subpath === '.' ? '' : item.subpath.slice(1)}</span>
          <span aria-hidden="true">·</span>
          <span>kind: {item.kind}</span>
          {pillarName && (
            <>
              <span aria-hidden="true">·</span>
              <span>{pillarName}</span>
            </>
          )}
        </div>

        <h1 className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {item.title}
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.summary}
        </p>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {item.definition}
        </p>
      </header>

      {/* Signature */}
      <section aria-label="Chữ ký hàm" className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Chữ ký TypeScript
        </h2>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
          {item.syntax.signature}
        </pre>
      </section>

      {/* Parameters Table */}
      {item.syntax.parameters.length > 0 && (
        <section aria-label="Tham số đầu vào" className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Tham số đầu vào
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F141F]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/70">
                  <th className="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Tham số</th>
                  <th className="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Kiểu dữ liệu</th>
                  <th className="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Bắt buộc</th>
                  <th className="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-300">Mô tả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {item.syntax.parameters.map((param) => (
                  <tr key={param.name}>
                    <td className="px-4 py-2.5 font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {param.name}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-teal-700 dark:text-teal-400">
                      {param.type}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-400">
                      {param.required ? 'Bắt buộc' : 'Tùy chọn'}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      {param.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Interactive Code Editor + 6-Tab Live Runner */}
      <section aria-label="Sandbox chạy thử trực tiếp" className="space-y-4">
        <JsCodeBlock
          code={code}
          originalCode={item.exampleCode}
          onChange={setCode}
          onRun={() => void execute(code)}
          isRunning={isRunning}
        />

        <JsLiveRunner
          output={output}
          isRunning={isRunning}
          defaultTab={item.defaultTab}
        />
      </section>

      {/* Related APIs */}
      {item.relatedApis.length > 0 && (
        <section aria-label="API liên quan" className="space-y-2 border-t border-slate-200 pt-5 dark:border-slate-800">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            API liên quan
          </h2>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {item.relatedApis.map((rel) => (
              <div key={rel.name} className="flex items-center gap-1.5 text-xs">
                {rel.targetId ? (
                  <button
                    type="button"
                    onClick={() => onSelectApi(rel.targetId!)}
                    className="inline-flex items-center gap-0.5 font-mono font-semibold text-teal-700 hover:underline dark:text-teal-400"
                  >
                    <span>{rel.name}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                ) : (
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {rel.name}
                  </span>
                )}
                <span aria-hidden="true" className="text-slate-400">—</span>
                <span className="text-slate-600 dark:text-slate-400">{rel.note}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
