import React, { useState } from 'react';
import { SAMPLE_APPS } from '../data/deviceData';
import { AppPackageItem } from '../types';
import { Layers, Search, Shield, Filter, CheckCircle2 } from 'lucide-react';

export const AppManagerView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'user' | 'system'>('all');
  const [selectedApp, setSelectedApp] = useState<AppPackageItem | null>(SAMPLE_APPS[0]);

  const filteredApps = SAMPLE_APPS.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.packageName.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;
    if (filterType === 'user') return !app.isSystem;
    if (filterType === 'system') return app.isSystem;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Module 05 · App Manager</h2>
            <p className="text-xs text-slate-300">
              Exploration des paquets installés, autorisations requises et cible SDK via PackageManager
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="glass-panel-subtle rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom d'application ou identifiant de package..."
            className="w-full bg-black/50 border border-emerald-500/20 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60"
          />
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-lg border border-white/5 shrink-0">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              filterType === 'all'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Toutes ({SAMPLE_APPS.length})
          </button>
          <button
            onClick={() => setFilterType('user')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              filterType === 'user'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Utilisateur ({SAMPLE_APPS.filter((a) => !a.isSystem).length})
          </button>
          <button
            onClick={() => setFilterType('system')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              filterType === 'system'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Système ({SAMPLE_APPS.filter((a) => a.isSystem).length})
          </button>
        </div>
      </div>

      {/* Main Content Split: List & Selected App Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Apps List */}
        <div className="lg:col-span-7 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
          {filteredApps.map((app) => {
            const isSelected = selectedApp?.packageName === app.packageName;
            return (
              <div
                key={app.packageName}
                onClick={() => setSelectedApp(app)}
                className={`glass-panel-subtle rounded-xl p-3.5 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-emerald-500/60 bg-emerald-950/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                    : 'hover:border-emerald-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs font-mono">
                      {app.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">{app.name}</h4>
                      <p className="text-[11px] text-slate-400 font-mono truncate max-w-[220px]">
                        {app.packageName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-medium text-emerald-400 block">
                      {app.sizeMb} Mo
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {app.isSystem ? 'Système' : 'Utilisateur'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected App Detail Panel */}
        <div className="lg:col-span-5">
          {selectedApp ? (
            <div className="glass-panel rounded-xl p-5 space-y-4 sticky top-20">
              <div className="flex items-center gap-3 border-b border-emerald-500/20 pb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-extrabold text-sm font-mono">
                  {selectedApp.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{selectedApp.name}</h3>
                  <p className="text-xs text-emerald-400 font-mono">{selectedApp.packageName}</p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Version</span>
                  <span className="font-mono text-white">{selectedApp.version}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Taille de l'application</span>
                  <span className="font-mono text-white">{selectedApp.sizeMb} Mo</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Cible SDK Android</span>
                  <span className="font-mono text-emerald-300">API {selectedApp.targetSdk}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Type de package</span>
                  <span className="font-mono text-white">
                    {selectedApp.isSystem ? 'Application Préinstallée Système' : 'Application Utilisateur'}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  Autorisations Déclarées ({selectedApp.permissions.length})
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {selectedApp.permissions.map((perm) => (
                    <div
                      key={perm}
                      className="bg-black/40 border border-white/5 px-2.5 py-1.5 rounded text-[11px] font-mono text-slate-300 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate">android.permission.{perm}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel rounded-xl p-8 text-center text-xs text-slate-400">
              Sélectionnez une application pour inspecter ses permissions
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
