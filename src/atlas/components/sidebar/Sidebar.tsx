import { ChevronDown, ChevronRight, Home, Search, X } from 'lucide-react';
import type { ApiScope, JsLibrary, JsMajorGroup } from '../../types/atlas';
import { LibrarySwitcher } from './LibrarySwitcher';

interface SidebarProps {
  libraries: readonly JsLibrary[];
  activeLibrary: JsLibrary;
  filteredMajorGroups: readonly JsMajorGroup[];
  selectedApiId: string | null;
  searchQuery: string;
  scopeFilter: 'all' | ApiScope;
  expandedPillars: Record<string, boolean>;
  onSelectLibrary: (id: string) => void;
  onSelectApi: (id: string | null) => void;
  onSearchChange: (q: string) => void;
  onScopeChange: (scope: 'all' | ApiScope) => void;
  onTogglePillar: (id: string) => void;
  onCloseMobile?: () => void;
}

export function Sidebar({
  libraries,
  activeLibrary,
  filteredMajorGroups,
  selectedApiId,
  searchQuery,
  scopeFilter,
  expandedPillars,
  onSelectLibrary,
  onSelectApi,
  onSearchChange,
  onScopeChange,
  onTogglePillar,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (id: string | null) => {
    onSelectApi(id);
    onCloseMobile?.();
  };

  return (
    <aside
      aria-label="Danh mục API fastorganicchemistry"
      className="flex h-full w-[300px] shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F141F]"
    >
      <div className="flex items-center justify-between lg:block">
        <div className="flex-1">
          <LibrarySwitcher
            libraries={libraries}
            activeLibrary={activeLibrary}
            onSelectLibrary={onSelectLibrary}
          />
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng danh mục"
            className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Search + Scope Segmented Control */}
      <div className="space-y-2.5 border-b border-slate-200 p-3 dark:border-slate-800">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm API, nhóm chức, subpath..."
            aria-label="Tìm kiếm API"
            className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-1 rounded-md bg-slate-100 p-0.5 dark:bg-slate-900">
          {(['all', 'public', 'internal'] as const).map((scope) => (
            <button
              key={scope}
              type="button"
              onClick={() => onScopeChange(scope)}
              className={`rounded px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                scopeFilter === scope
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {scope === 'all' ? 'Tất cả' : scope === 'public' ? 'Public' : 'Types'}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleSelect(null)}
          className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
            selectedApiId === null
              ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <Home className="h-3.5 w-3.5 shrink-0" />
          <span>Tổng quan thư viện &amp; Kiểm định</span>
        </button>
      </div>

      {/* 7 Pillars Tree */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        {filteredMajorGroups.length === 0 ? (
          <div className="px-3 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
            Không tìm thấy API nào khớp với &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredMajorGroups.map((pillar) => {
              const isOpen = expandedPillars[pillar.id] ?? true;
              const pillarCount = pillar.groups.reduce((s, g) => s + g.items.length, 0);
              return (
                <div key={pillar.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => onTogglePillar(pillar.id)}
                    className="flex w-full items-center justify-between gap-1.5 rounded-md px-2 py-1.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60"
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      {isOpen ? (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      )}
                      <span className="truncate">{pillar.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-normal tabular-nums text-slate-400 dark:text-slate-500">
                      {pillarCount}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-1 space-y-2 pl-3">
                      {pillar.groups.map((group) => (
                        <div key={group.id}>
                          <div className="px-2 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {group.name}
                          </div>
                          <ul className="space-y-0.5">
                            {group.items.map((item) => {
                              const active = selectedApiId === item.id;
                              return (
                                <li key={item.id}>
                                  <button
                                    type="button"
                                    onClick={() => handleSelect(item.id)}
                                    className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left transition-colors ${
                                      active
                                        ? 'bg-teal-700 text-white dark:bg-teal-600'
                                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                                    }`}
                                  >
                                    <span className="truncate font-mono text-xs">{item.name}</span>
                                    <span
                                      className={`shrink-0 font-mono text-[10px] ${
                                        active
                                          ? 'text-teal-100'
                                          : 'text-slate-400 dark:text-slate-500'
                                      }`}
                                    >
                                      {item.subpath}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </nav>
    </aside>
  );
}
