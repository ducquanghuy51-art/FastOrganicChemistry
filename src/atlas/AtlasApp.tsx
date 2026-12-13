import { useState } from 'react';
import { ApiDetail } from './components/detail/ApiDetail';
import { TopBar } from './components/layout/TopBar';
import { LibraryOverview } from './components/overview/LibraryOverview';
import { Sidebar } from './components/sidebar/Sidebar';
import { LIBRARIES } from './data/libraries';
import { useLibraryExplorer } from './hooks/useLibraryExplorer';
import { useTheme } from './hooks/useTheme';

export function AtlasApp() {
  const { theme, toggleTheme } = useTheme();
  const explorer = useLibraryExplorer(LIBRARIES);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleRunAllMwes = () => {
    explorer.setSelectedApiId(null);
    void explorer.runFullMweVerification();
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#0B0F17] dark:text-slate-100">
      {/* Desktop Sidebar */}
      <div className="hidden h-full lg:block">
        <Sidebar
          libraries={explorer.libraries}
          activeLibrary={explorer.activeLibrary}
          filteredMajorGroups={explorer.filteredMajorGroups}
          selectedApiId={explorer.selectedApiId}
          searchQuery={explorer.searchQuery}
          scopeFilter={explorer.scopeFilter}
          expandedPillars={explorer.expandedPillars}
          onSelectLibrary={explorer.selectLibrary}
          onSelectApi={explorer.setSelectedApiId}
          onSearchChange={explorer.setSearchQuery}
          onScopeChange={explorer.setScopeFilter}
          onTogglePillar={explorer.togglePillar}
        />
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <button
            type="button"
            aria-label="Đóng lớp phủ danh mục"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-950/50"
          />
          <div className="relative z-50 h-full">
            <Sidebar
              libraries={explorer.libraries}
              activeLibrary={explorer.activeLibrary}
              filteredMajorGroups={explorer.filteredMajorGroups}
              selectedApiId={explorer.selectedApiId}
              searchQuery={explorer.searchQuery}
              scopeFilter={explorer.scopeFilter}
              expandedPillars={explorer.expandedPillars}
              onSelectLibrary={explorer.selectLibrary}
              onSelectApi={explorer.setSelectedApiId}
              onSearchChange={explorer.setSearchQuery}
              onScopeChange={explorer.setScopeFilter}
              onTogglePillar={explorer.togglePillar}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar
          libraryName={explorer.activeLibrary.packageName}
          pillarName={explorer.selectedPillarName}
          apiName={explorer.selectedApi?.name ?? null}
          theme={theme}
          audit={explorer.audit}
          auditProgress={explorer.auditProgress}
          onToggleTheme={toggleTheme}
          onGoHome={() => explorer.setSelectedApiId(null)}
          onRunAllMwes={handleRunAllMwes}
          onOpenMobileSidebar={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 overflow-y-auto">
          {explorer.selectedApi ? (
            <ApiDetail
              item={explorer.selectedApi}
              pillarName={explorer.selectedPillarName}
              onSelectApi={explorer.setSelectedApiId}
              onBackOverview={() => explorer.setSelectedApiId(null)}
            />
          ) : (
            <LibraryOverview
              library={explorer.activeLibrary}
              uiTheme={theme}
              audit={explorer.audit}
              auditProgress={explorer.auditProgress}
              onSelectApi={explorer.setSelectedApiId}
              onRunAllMwes={handleRunAllMwes}
            />
          )}
        </main>
      </div>
    </div>
  );
}
