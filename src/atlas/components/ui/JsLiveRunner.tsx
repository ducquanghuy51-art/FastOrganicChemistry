import { renderCanvas } from 'fastorganicchemistry/canvas';
import { renderSvg } from 'fastorganicchemistry/svg';
import { contrastRatio } from 'fastorganicchemistry/themes';
import type { DataTable, SceneIR, ThemeSpec } from 'fastorganicchemistry/types';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { MweExecutionOutput, PreviewTabId } from '../../types/atlas';

interface JsLiveRunnerProps {
  output: MweExecutionOutput | null;
  isRunning: boolean;
  defaultTab?: PreviewTabId | undefined;
}

const ALL_TABS: readonly { readonly id: PreviewTabId; readonly label: string }[] = [
  { id: 'svg', label: 'SVG' },
  { id: 'canvas', label: 'Canvas' },
  { id: 'metrics', label: 'Metrics' },
  { id: 'table', label: 'Table' },
  { id: 'swatches', label: 'Swatches' },
  { id: 'json', label: 'JSON' },
];

function isSceneIR(value: unknown): value is SceneIR {
  return (
    value !== null &&
    typeof value === 'object' &&
    (value as Record<string, unknown>)['kind'] === 'scene-ir'
  );
}

function isDataTable(value: unknown): value is DataTable {
  return (
    value !== null &&
    typeof value === 'object' &&
    (value as Record<string, unknown>)['kind'] === 'data-table'
  );
}

function isThemeSpecArray(value: unknown): value is ThemeSpec[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    typeof value[0] === 'object' &&
    value[0] !== null &&
    'slots' in value[0] &&
    'meta' in value[0]
  );
}

export function JsLiveRunner({ output, isRunning, defaultTab }: JsLiveRunnerProps) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>(defaultTab ?? 'metrics');
  const [hiddenLayerIds, setHiddenLayerIds] = useState<Record<string, boolean>>({});
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync preferred tab when API changes
  useEffect(() => {
    setActiveTab(defaultTab ?? 'metrics');
    setHiddenLayerIds({});
  }, [defaultTab]);

  const scene = useMemo(() => (output && isSceneIR(output.scene) ? output.scene : null), [output]);
  const table = useMemo(() => (output && isDataTable(output.table) ? output.table : null), [output]);
  const swatches = useMemo(
    () => (output && isThemeSpecArray(output.swatches) ? output.swatches : null),
    [output],
  );

  // Build filtered SceneIR when user toggles step layers
  const effectiveScene = useMemo<SceneIR | null>(() => {
    if (!scene) return null;
    const anyHidden = Object.values(hiddenLayerIds).some(Boolean);
    if (!anyHidden) return scene;
    return {
      ...scene,
      layers: scene.layers.map((layer) => ({
        ...layer,
        visible: !hiddenLayerIds[layer.id],
      })),
    };
  }, [scene, hiddenLayerIds]);

  const effectiveSvg = useMemo(() => {
    if (effectiveScene) {
      return renderSvg(effectiveScene);
    }
    return output?.svg ?? null;
  }, [effectiveScene, output?.svg]);

  // Draw to HTML5 Canvas when Canvas tab is active
  useEffect(() => {
    if (activeTab !== 'canvas' || !effectiveScene || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const dpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
    canvas.width = effectiveScene.width * dpr;
    canvas.height = effectiveScene.height * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      renderCanvas(effectiveScene, ctx as unknown as Parameters<typeof renderCanvas>[1], { dpr });
    }
  }, [activeTab, effectiveScene]);

  const metricEntries = useMemo(() => {
    if (!output?.metrics) return [];
    return Object.entries(output.metrics);
  }, [output]);

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F141F]">
      {/* Tab bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/60">
        <div role="tablist" aria-label="Chế độ xem kết quả" className="flex flex-wrap items-center gap-1">
          {ALL_TABS.map((tab) => {
            const hasContent =
              (tab.id === 'svg' && Boolean(effectiveSvg)) ||
              (tab.id === 'canvas' && Boolean(effectiveScene)) ||
              (tab.id === 'metrics' && metricEntries.length > 0) ||
              (tab.id === 'table' && Boolean(table)) ||
              (tab.id === 'swatches' && Boolean(swatches)) ||
              tab.id === 'json';

            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-teal-800 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-teal-300 dark:ring-slate-700'
                    : hasContent
                      ? 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800/60'
                      : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
          {isRunning
            ? 'Đang thực thi...'
            : output
              ? output.ok
                ? `Thành công · ${output.durationMs} ms`
                : `Lỗi · ${output.durationMs} ms`
              : 'Sẵn sàng'}
        </div>
      </div>

      {/* Output Stage */}
      <div className="p-4">
        {output && !output.ok && (
          <div
            role="alert"
            className="rounded-md border border-rose-200 bg-rose-50 p-3 font-mono text-xs text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200"
          >
            {output.error}
          </div>
        )}

        {output?.ok && activeTab === 'svg' && (
          <div className="space-y-3">
            {effectiveScene && effectiveScene.layers.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-slate-500 dark:text-slate-400">Lớp trình diễn:</span>
                {effectiveScene.layers.map((layer) => {
                  const hidden = Boolean(hiddenLayerIds[layer.id]);
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() =>
                        setHiddenLayerIds((prev) => ({ ...prev, [layer.id]: !prev[layer.id] }))
                      }
                      className={`rounded border px-2.5 py-1 text-xs transition-colors whitespace-nowrap ${
                        hidden
                          ? 'border-slate-200 bg-slate-100 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500'
                          : 'border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-900 dark:bg-teal-950/60 dark:text-teal-300'
                      }`}
                    >
                      {layer.label ?? layer.id}
                    </button>
                  );
                })}
              </div>
            )}
            {effectiveSvg ? (
              <div
                data-testid="svg-preview"
                className="flex justify-center overflow-x-auto rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                dangerouslySetInnerHTML={{ __html: effectiveSvg }}
              />
            ) : (
              <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                API này trả về dữ liệu số học / cấu trúc (không xuất SceneIR SVG). Hãy chuyển sang tab Metrics, Table hoặc JSON.
              </p>
            )}
          </div>
        )}

        {output?.ok && activeTab === 'canvas' && (
          <div>
            {effectiveScene ? (
              <div className="flex justify-center overflow-x-auto rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <canvas
                  ref={canvasRef}
                  data-testid="canvas-preview"
                  style={{
                    width: `${effectiveScene.width}px`,
                    height: `${effectiveScene.height}px`,
                    maxWidth: '100%',
                  }}
                />
              </div>
            ) : (
              <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Không có SceneIR để vẽ lên Canvas 2D cho API này.
              </p>
            )}
          </div>
        )}

        {output?.ok && activeTab === 'metrics' && (
          <div>
            {metricEntries.length > 0 ? (
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {metricEntries.map(([key, val]) => (
                  <div
                    key={key}
                    className="rounded-md border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <dt className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {key}
                    </dt>
                    <dd className="mt-1 break-words font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {String(val)}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Chưa có chỉ số phẳng. Xem chi tiết đầy đủ tại tab JSON.
              </p>
            )}
          </div>
        )}

        {output?.ok && activeTab === 'table' && (
          <div>
            {table ? (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {table.title}
                </div>
                <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/70">
                        {table.columns.map((col) => (
                          <th
                            key={col.key}
                            className={`px-3 py-2 font-semibold text-slate-700 dark:text-slate-300 ${
                              col.align === 'right'
                                ? 'text-right'
                                : col.align === 'center'
                                  ? 'text-center'
                                  : 'text-left'
                            }`}
                          >
                            {col.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-slate-50/80 dark:hover:bg-slate-900/40"
                        >
                          {table.columns.map((col) => (
                            <td
                              key={col.key}
                              className={`px-3 py-2 font-mono tabular-nums text-slate-800 dark:text-slate-200 ${
                                col.align === 'right'
                                  ? 'text-right'
                                  : col.align === 'center'
                                    ? 'text-center'
                                    : 'text-left'
                              }`}
                            >
                              {String(row[col.key] ?? '')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Ví dụ này không trả về DataTable. Xem dữ liệu ở tab Metrics hoặc JSON.
              </p>
            )}
          </div>
        )}

        {output?.ok && activeTab === 'swatches' && (
          <div>
            {swatches ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {swatches.map((t) => {
                  const ratio = contrastRatio(t.slots.ink, t.slots.canvas);
                  const slotKeys = [
                    'canvas',
                    'grid',
                    'axis',
                    'ink',
                    'primary',
                    'secondary',
                    'accent',
                    'highlight',
                    'muted',
                  ] as const;
                  return (
                    <div
                      key={t.id}
                      className="rounded-md border border-slate-200 p-3 dark:border-slate-800"
                      style={{ backgroundColor: t.slots.canvas, color: t.slots.ink }}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold">{t.id}</span>
                        <span className="font-mono tabular-nums opacity-85">
                          WCAG {ratio}:1 · {t.meta.mode}
                        </span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-9 gap-1">
                        {slotKeys.map((k) => (
                          <div key={k} title={`${k}: ${t.slots[k]}`} className="space-y-1">
                            <div
                              className="h-6 w-full rounded-xs border border-black/15"
                              style={{ backgroundColor: t.slots[k] }}
                            />
                            <div className="truncate text-center font-mono text-[9px] opacity-75">
                              {k.slice(0, 3)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Ví dụ này không trả về ThemeSpec swatches. Xem các API trong Trụ cột 4 (Themes).
              </p>
            )}
          </div>
        )}

        {output?.ok && activeTab === 'json' && (
          <pre className="max-h-[420px] overflow-auto rounded-md bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-100">
            {output.jsonText}
          </pre>
        )}
      </div>
    </div>
  );
}
