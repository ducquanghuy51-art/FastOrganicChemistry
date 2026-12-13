import { CheckCircle2, Menu, Moon, Play, Sun, XCircle } from 'lucide-react';
import type { UiTheme } from '../../hooks/useTheme';
import type { MweAuditSummary } from '../../types/atlas';

interface TopBarProps {
  libraryName: string;
  pillarName: string | null;
  apiName: string | null;
  theme: UiTheme;
  audit: MweAuditSummary;
  auditProgress: { done: number; total: number };
  onToggleTheme: () => void;
  onGoHome: () => void;
  onRunAllMwes: () => void;
  onOpenMobileSidebar: () => void;
}

export function TopBar({
  libraryName,
  pillarName,
  apiName,
  theme,
  audit,
  auditProgress,
  onToggleTheme,
  onGoHome,
  onRunAllMwes,
  onOpenMobileSidebar,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs dark:border-slate-800 dark:bg-[#0B0F17]/95 sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Mở danh mục API"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
          <button
            type="button"
            onClick={onGoHome}
            className="font-semibold text-slate-900 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-400 whitespace-nowrap shrink-0"
          >
            JSAtlas
          </button>
          <span aria-hidden="true" className="hidden text-slate-400 dark:text-slate-600 sm:inline">/</span>
          <button
            type="button"
            onClick={onGoHome}
            className="hidden font-mono text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 whitespace-nowrap shrink-0 sm:inline"
          >
            {libraryName}
          </button>
          {pillarName && (
            <>
              <span aria-hidden="true" className="hidden text-slate-400 dark:text-slate-600 md:inline">/</span>
              <span className="hidden max-w-[200px] truncate text-xs text-slate-500 dark:text-slate-400 md:inline">
                {pillarName}
              </span>
            </>
          )}
          {apiName && (
            <>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">/</span>
              <span className="truncate font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">
                {apiName}
              </span>
            </>
          )}
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {audit.status === 'done' && (
          <button
            type="button"
            onClick={onGoHome}
            className="hidden items-center gap-1.5 text-xs font-mono tabular-nums text-slate-700 hover:underline dark:text-slate-300 sm:inline-flex whitespace-nowrap shrink-0"
          >
            {audit.failed === 0 ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
            )}
            <span>
              {audit.passed}/{audit.total} đạt · {audit.failed} lỗi
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onRunAllMwes}
          disabled={audit.status === 'running'}
          className="inline-flex items-center gap-1.5 rounded-md bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-600 dark:hover:bg-teal-500 sm:px-3.5 whitespace-nowrap shrink-0"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          {audit.status === 'running' ? (
            <span>
              <span className="sm:hidden">({auditProgress.done}/{auditProgress.total})</span>
              <span className="hidden sm:inline">Đang kiểm định ({auditProgress.done}/{auditProgress.total})</span>
            </span>
          ) : (
            <span>
              <span className="sm:hidden">Kiểm định MWE</span>
              <span className="hidden sm:inline">Chạy kiểm định tất cả MWE</span>
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
