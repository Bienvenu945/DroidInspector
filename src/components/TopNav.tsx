import React from 'react';
import { ScreenId } from '../types';
import { APP_THEMES, AppTheme } from '../data/themes';
import { Code2 } from 'lucide-react';

interface TopNavProps {
  currentScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  onOpenCodeExplorer: () => void;
  activeTheme: AppTheme;
  onSelectTheme: (theme: AppTheme) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentScreen,
  onSelectScreen,
  onOpenCodeExplorer,
  activeTheme,
  onSelectTheme,
}) => {
  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'hardware', label: 'Hardware' },
    { id: 'battery', label: 'Batterie' },
    { id: 'sensors', label: 'Capteurs' },
    { id: 'storage', label: 'Stockage' },
    { id: 'reports', label: 'Rapports' },
    { id: 'about', label: 'À propos' },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full border-b backdrop-blur-2xl transition-colors"
      style={{
        backgroundColor: activeTheme.isDark ? 'rgba(8, 10, 14, 0.78)' : 'rgba(255, 255, 255, 0.82)',
        borderColor: 'var(--di-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => onSelectScreen('dashboard')}
          className="text-base sm:text-lg font-bold tracking-tight text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-2.5 text-left"
        >
          <span
            className="w-3 h-3 rounded-full"
            style={{
              backgroundColor: activeTheme.primary,
              boxShadow: `0 0 12px ${activeTheme.primary}`,
            }}
          />
          <span>DROID INSPECTOR X</span>
          <span className="hidden lg:inline text-xs font-mono font-normal" style={{ color: activeTheme.primary }}>
            @Bienvenu
          </span>
        </button>

        {/* Cupertino Segmented Top Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 p-1 rounded-2xl border"
          style={{
            backgroundColor: activeTheme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
            borderColor: 'var(--di-border)',
          }}
        >
          {navItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectScreen(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs whitespace-nowrap shrink-0 transition-all ${
                  active ? 'font-semibold shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                style={
                  active
                    ? {
                        backgroundColor: activeTheme.primary,
                        color: activeTheme.isDark ? '#000000' : '#FFFFFF',
                      }
                    : undefined
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Quick 6-Theme Color Swatches */}
          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border"
            style={{
              backgroundColor: activeTheme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
              borderColor: 'var(--di-border)',
            }}
            title="Changer parmi les 6 thèmes iOS"
          >
            {APP_THEMES.map((theme) => {
              const selected = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => onSelectTheme(theme)}
                  title={`${theme.name} (${theme.subtitle})`}
                  aria-label={`Thème ${theme.name}`}
                  className={`w-4 h-4 rounded-full transition-transform ${
                    selected ? 'scale-125 ring-2 ring-offset-1' : 'opacity-70 hover:opacity-100 hover:scale-110'
                  }`}
                  style={{
                    backgroundColor: theme.primary,
                    boxShadow: selected ? `0 0 10px ${theme.primary}` : undefined,
                  }}
                />
              );
            })}
          </div>

          <button
            onClick={onOpenCodeExplorer}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-150 flex items-center gap-2 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: activeTheme.primary,
              color: activeTheme.isDark ? '#000000' : '#FFFFFF',
              boxShadow: `0 4px 16px -4px ${activeTheme.glow}`,
            }}
          >
            <Code2 className="w-4 h-4" />
            <span>Code Kotlin & ZIP</span>
          </button>
        </div>
      </div>
    </header>
  );
};
