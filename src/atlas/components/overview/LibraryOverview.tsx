import { createIrSpectrum, createPresetMolecule } from 'fastorganicchemistry';
import { buildIrSpectrumScene, buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { useMemo } from 'react';
import type { UiTheme } from '../../hooks/useTheme';
import type { JsLibrary, MweAuditSummary } from '../../types/atlas';

interface LibraryOverviewProps {
  library: JsLibrary;
  uiTheme: UiTheme;
  audit: MweAuditSummary;
  auditProgress: { done: number; total: number };
  onSelectApi: (id: string) => void;
  onRunAllMwes: () => void;
}

export function LibraryOverview({
  library,
  uiTheme,
  audit,
  auditProgress,
  onSelectApi,
}: LibraryOverviewProps) {
  const showcaseSvgs = useMemo(() => {
    const sceneTheme = uiTheme === 'dark' ? 'cinema-dark' : 'sgk-vietnam';
    const mol = createPresetMolecule('showcaseEthylAcetate', 'ethyl-acetate');
    const molScene = buildMoleculeScene(mol, { width: 520, height: 280, theme: sceneTheme });
    const ir = createIrSpectrum('showcaseIrAcid', 'Acetic acid (CH3COOH)', [
      { wavenumber: 3040, transmittance: 26, shape: 'broad', width: 220, label: 'O-H acid' },
      { wavenumber: 1712, transmittance: 11, shape: 'sharp', width: 36, label: 'C=O' },
      { wavenumber: 1290, transmittance: 30, shape: 'sharp', width: 45, label: 'C-O' },
    ]);
    const irScene = buildIrSpectrumScene(ir, { width: 520, height: 280, theme: sceneTheme });
    return {
      moleculeSvg: renderSvg(molScene),
      irSvg: renderSvg(irScene),
    };
  }, [uiTheme]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-8 sm:py-8">
      {/* Header Section */}
      <section className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="max-w-3xl space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span>{library.packageName}</span>
            <span aria-hidden="true">·</span>
            <span>v{library.version}</span>
            <span aria-hidden="true">·</span>
            <span>Zero Runtime Dependencies</span>
            <span aria-hidden="true">·</span>
            <span>Pure TypeScript ESM</span>
          </div>
          <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            {library.name} — Thư viện Tính toán &amp; Dựng hình Hóa học Hữu cơ
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {library.description}
          </p>
        </div>
      </section>

      {/* 4-column KPI strip */}
      <section aria-label="Thông số gói" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Tổng số API phủ MWE', value: String(library.itemCount ?? 0), unit: 'exports' },
          { label: 'Subpath Exports chuẩn', value: '8', unit: '., ./ir, ./svg...' },
          { label: 'Trụ cột JSAtlas', value: String(library.majorGroups.length), unit: 'MAJOR_PILLARS' },
          { label: 'Theme WCAG AA (≥ 4.5)', value: '12', unit: '7 sáng · 5 tối' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0F141F]"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">{kpi.label}</div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {kpi.value}
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {kpi.unit}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Live Audit Report Panel */}
      {audit.status !== 'idle' && (
        <section
          aria-label="Kết quả kiểm định tất cả MWE"
          data-testid="mwe-audit-panel"
          className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F141F]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {audit.status === 'done' && audit.failed === 0 ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : audit.status === 'done' ? (
                <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              ) : null}
              <span>
                {audit.status === 'running'
                  ? `Đang chạy kiểm định tự động (${auditProgress.done}/${auditProgress.total})...`
                  : `Kiểm định hoàn tất: ${audit.passed}/${audit.total} thành công · ${audit.failed} failed (${audit.durationMs} ms)`}
              </span>
            </div>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {audit.failed === 0 && audit.status === 'done' ? '0 failed · Đạt chuẩn nghiệm thu' : ''}
            </span>
          </div>

          {audit.entries.length > 0 && (
            <div className="max-h-72 overflow-y-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
                  <tr>
                    <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">API</th>
                    <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Subpath</th>
                    <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Kết quả</th>
                    <th className="px-4 py-2 text-right font-semibold text-slate-700 dark:text-slate-300">Thời gian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {audit.entries.map((entry) => (
                    <tr
                      key={entry.apiId}
                      className="hover:bg-slate-50 dark:hover:bg-slate-900/40"
                    >
                      <td className="px-4 py-2">
                        <button
                          type="button"
                          onClick={() => onSelectApi(entry.apiId)}
                          className="font-mono font-medium text-teal-700 hover:underline dark:text-teal-400"
                        >
                          {entry.apiName}
                        </button>
                      </td>
                      <td className="px-4 py-2 font-mono text-slate-500 dark:text-slate-400">
                        {entry.subpath}
                      </td>
                      <td className="px-4 py-2 font-mono">
                        {entry.ok ? (
                          <span className="text-emerald-700 dark:text-emerald-400">PASS</span>
                        ) : (
                          <span className="text-rose-700 dark:text-rose-400">
                            FAIL: {entry.error}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {entry.durationMs} ms
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* Live Visual Showcase */}
      <section aria-label="Minh họa trực tiếp từ SceneIR" className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F141F]">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Cấu trúc phân tử 2D · buildMoleculeScene
            </span>
            <button
              type="button"
              onClick={() => onSelectApi('buildMoleculeScene')}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
            >
              <span>Mở sandbox</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div
            className="flex justify-center overflow-x-auto p-3"
            dangerouslySetInnerHTML={{ __html: showcaseSvgs.moleculeSvg }}
          />
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F141F]">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Phổ hồng ngoại IR · buildIrSpectrumScene
            </span>
            <button
              type="button"
              onClick={() => onSelectApi('buildIrSpectrumScene')}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
            >
              <span>Mở sandbox</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div
            className="flex justify-center overflow-x-auto p-3"
            dangerouslySetInnerHTML={{ __html: showcaseSvgs.irSvg }}
          />
        </div>
      </section>

      {/* 7 Pillars Quick Access Grid */}
      <section aria-label="7 Trụ cột API" className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            Phân loại theo 7 Trụ cột Chuẩn (MAJOR_PILLARS)
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Nhấn vào từng API để chạy thử trực tiếp
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {library.majorGroups.map((pillar) => {
            const pillarItems = pillar.groups.flatMap((g) => g.items);
            return (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0F141F]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {pillar.name}
                    </h3>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {pillarItems.length} API · {pillar.scope}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800/80">
                  {pillarItems.slice(0, 8).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectApi(item.id)}
                      className="font-mono text-xs text-teal-700 hover:underline dark:text-teal-400"
                    >
                      {item.name}
                    </button>
                  ))}
                  {pillarItems.length > 8 && (
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                      +{pillarItems.length - 8} khác
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
