import React from 'react';
import { ShieldCheck, Smartphone, Code, Check, Palette } from 'lucide-react';
import { APP_THEMES, AppTheme } from '../data/themes';

interface AboutViewProps {
  activeTheme: AppTheme;
  onSelectTheme: (theme: AppTheme) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ activeTheme, onSelectTheme }) => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Official Signature Hero */}
      <div className="glass-panel rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden emerald-glow">
        <div
          className="w-16 h-16 mx-auto rounded-2xl border flex items-center justify-center text-emerald-400 mb-5"
          style={{ borderColor: 'var(--di-border)', backgroundColor: 'rgba(255,255,255,0.05)' }}
        >
          <Smartphone className="w-8 h-8" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          DROID INSPECTOR X
        </h1>

        <p className="text-emerald-400 font-medium text-sm sm:text-base mt-1 tracking-wide">
          Cupertino Glass System Diagnostics
        </p>

        <div
          className="inline-block mt-4 px-4 py-1.5 rounded-full border"
          style={{ borderColor: 'var(--di-border)', backgroundColor: 'rgba(255,255,255,0.04)' }}
        >
          <span className="text-sm font-bold text-white tracking-wide">
            Developed by <span className="text-emerald-400">@Bienvenu</span>
          </span>
        </div>

        <p className="text-xs text-slate-400 mt-3 font-mono">
          v1.1.0 · 6 Thèmes iOS · Room & GitHub Actions CI/CD
        </p>
      </div>

      {/* 6 Theme Studio Gallery */}
      <div className="glass-panel-subtle rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--di-border)' }}>
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Studio des 6 Thèmes iOS / Cupertino</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">{activeTheme.name}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {APP_THEMES.map((theme) => {
            const selected = theme.id === activeTheme.id;
            return (
              <button
                key={theme.id}
                onClick={() => onSelectTheme(theme)}
                className="text-left p-4 rounded-2xl border transition-all flex items-center justify-between"
                style={{
                  backgroundColor: theme.isDark ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.85)',
                  borderColor: selected ? theme.primary : 'var(--di-border)',
                  boxShadow: selected ? `0 0 20px -6px ${theme.glow}` : undefined,
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-1.5">
                    <span
                      className="w-5 h-5 rounded-full border border-white/20"
                      style={{ backgroundColor: theme.bg }}
                    />
                    <span
                      className="w-5 h-5 rounded-full border border-white/20"
                      style={{ backgroundColor: theme.primary }}
                    />
                  </div>
                  <div>
                    <div
                      className="text-xs font-bold"
                      style={{ color: theme.isDark ? '#F8FAFC' : '#0F172A' }}
                    >
                      {theme.name}
                    </div>
                    <div
                      className="text-[11px]"
                      style={{ color: theme.isDark ? '#94A3B8' : '#475569' }}
                    >
                      {theme.subtitle}
                    </div>
                  </div>
                </div>
                {selected && (
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: theme.primary,
                      color: theme.isDark ? '#000' : '#FFF',
                    }}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Technical Sheet */}
      <div className="glass-panel-subtle rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: 'var(--di-border)' }}>
          <Code className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Environnement Technique & Optimisations</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Langage Natif</span>
            <span className="font-mono text-white font-medium">Kotlin 2.0.21</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Design System</span>
            <span className="font-mono text-emerald-300 font-medium">Cupertino Glass (6 thèmes)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Architecture</span>
            <span className="font-mono text-white font-medium">MVVM Clean + Hilt 2.52</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Persistance & Historique</span>
            <span className="font-mono text-white font-medium">Room 2.6.1 + DataStore</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Réseau & Stockage</span>
            <span className="font-mono text-white font-medium">ConnectivityManager + SAF</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">CI / CD GitHub Actions</span>
            <span className="font-mono text-emerald-300 font-medium">Lint, Tests, APK, AAB & Release</span>
          </div>
        </div>
      </div>

      {/* Privacy Guarantee */}
      <div className="glass-panel-subtle rounded-3xl p-6 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Charte de Confidentialité & Transparence</h3>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          DROID INSPECTOR X applique une politique stricte de confidentialité des données.
          Toutes les opérations d'analyse matérielle, d'historique Room, de lecture des capteurs et d'export PDF/JSON
          sont exécutées <strong>100% localement</strong> sur l'appareil.
        </p>
      </div>

      <div className="text-center py-4 border-t text-xs text-slate-500" style={{ borderColor: 'var(--di-border)' }}>
        <p>DROID INSPECTOR X — Développé et signé par <strong className="text-emerald-400">@Bienvenu</strong></p>
        <p className="text-[11px] mt-1 font-mono">Package : com.droidinspector.app</p>
      </div>
    </div>
  );
};
