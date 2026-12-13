import { useCallback, useMemo, useState } from 'react';
import { runAllMwes } from '../runtime/workerRunner';
import type { ApiScope, JsApiItem, JsLibrary, MweAuditSummary } from '../types/atlas';

export function useLibraryExplorer(libraries: readonly JsLibrary[]) {
  const [selectedLibraryId, setSelectedLibraryId] = useState<string>(libraries[0]?.id ?? '');
  const [selectedApiId, setSelectedApiId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [scopeFilter, setScopeFilter] = useState<'all' | ApiScope>('all');
  const [expandedPillars, setExpandedPillars] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const lib of libraries) {
      for (const mg of lib.majorGroups) {
        init[mg.id] = true;
      }
    }
    return init;
  });
  const [audit, setAudit] = useState<MweAuditSummary>({
    status: 'idle',
    total: 0,
    passed: 0,
    failed: 0,
    durationMs: 0,
    entries: [],
  });
  const [auditProgress, setAuditProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 0,
  });

  const activeLibrary = useMemo(
    () => libraries.find((l) => l.id === selectedLibraryId) ?? libraries[0]!,
    [libraries, selectedLibraryId],
  );

  const allItems = useMemo<JsApiItem[]>(() => {
    const list: JsApiItem[] = [];
    for (const mg of activeLibrary.majorGroups) {
      for (const g of mg.groups) {
        for (const item of g.items) {
          list.push(item);
        }
      }
    }
    return list;
  }, [activeLibrary]);

  const itemById = useMemo(() => {
    const map = new Map<string, JsApiItem>();
    for (const item of allItems) {
      map.set(item.id, item);
    }
    return map;
  }, [allItems]);

  const selectedApi = selectedApiId ? (itemById.get(selectedApiId) ?? null) : null;

  const selectedPillarName = useMemo(() => {
    if (!selectedApi) return null;
    for (const mg of activeLibrary.majorGroups) {
      for (const g of mg.groups) {
        if (g.items.some((i) => i.id === selectedApi.id)) {
          return mg.name;
        }
      }
    }
    return null;
  }, [activeLibrary, selectedApi]);

  const filteredMajorGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeLibrary.majorGroups
      .filter((mg) => scopeFilter === 'all' || mg.scope === scopeFilter)
      .map((mg) => ({
        ...mg,
        groups: mg.groups
          .map((g) => ({
            ...g,
            items: g.items.filter((item) => {
              if (!q) return true;
              return (
                item.name.toLowerCase().includes(q) ||
                item.title.toLowerCase().includes(q) ||
                item.summary.toLowerCase().includes(q) ||
                item.subpath.toLowerCase().includes(q)
              );
            }),
          }))
          .filter((g) => g.items.length > 0),
      }))
      .filter((mg) => mg.groups.length > 0);
  }, [activeLibrary, searchQuery, scopeFilter]);

  const togglePillar = useCallback((pillarId: string) => {
    setExpandedPillars((prev) => ({ ...prev, [pillarId]: !prev[pillarId] }));
  }, []);

  const selectLibrary = useCallback((id: string) => {
    setSelectedLibraryId(id);
    setSelectedApiId(null);
    setSearchQuery('');
  }, []);

  const runFullMweVerification = useCallback(async () => {
    setAudit({
      status: 'running',
      total: allItems.length,
      passed: 0,
      failed: 0,
      durationMs: 0,
      entries: [],
    });
    setAuditProgress({ done: 0, total: allItems.length });

    const summary = await runAllMwes(allItems, (done, total) => {
      setAuditProgress({ done, total });
    });

    setAudit({
      status: 'done',
      ...summary,
    });
  }, [allItems]);

  return {
    libraries,
    activeLibrary,
    allItems,
    selectedApi,
    selectedApiId,
    selectedPillarName,
    searchQuery,
    scopeFilter,
    expandedPillars,
    filteredMajorGroups,
    audit,
    auditProgress,
    setSearchQuery,
    setScopeFilter,
    setSelectedApiId,
    selectLibrary,
    togglePillar,
    runFullMweVerification,
  };
}
