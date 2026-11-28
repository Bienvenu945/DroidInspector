import React, { useState, useEffect } from 'react';
import { ScreenId, DeviceData } from './types';
import { detectLiveDevice, DEVICE_PRESETS } from './data/deviceData';
import { APP_THEMES, AppTheme } from './data/themes';
import { TopNav } from './components/TopNav';
import { DashboardView } from './components/DashboardView';
import { HardwareView } from './components/HardwareView';
import { BatteryView } from './components/BatteryView';
import { SensorLabView } from './components/SensorLabView';
import { AppManagerView } from './components/AppManagerView';
import { StorageView } from './components/StorageView';
import { SystemView } from './components/SystemView';
import { ReportView } from './components/ReportView';
import { AboutView } from './components/AboutView';
import { CodeExplorerModal } from './components/CodeExplorerModal';
import {
  Smartphone,
  Cpu,
  BatteryCharging,
  Activity,
  HardDrive,
  Laptop,
  Download,
} from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('dashboard');
  const [device, setDevice] = useState<DeviceData>(DEVICE_PRESETS.pixel);
  const [activePresetKey, setActivePresetKey] = useState<string>('pixel');
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'cockpit' | 'phone'>('cockpit');
  const [activeTheme, setActiveTheme] = useState<AppTheme>(APP_THEMES[0]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--di-primary', activeTheme.primary);
    root.style.setProperty('--di-secondary', activeTheme.secondary);
    root.style.setProperty('--di-bg', activeTheme.bg);
    root.style.setProperty('--di-surface', activeTheme.surface);
    root.style.setProperty('--di-card', activeTheme.card);
    root.style.setProperty('--di-border', activeTheme.border);
    root.style.setProperty('--di-text', activeTheme.text);
    root.style.setProperty('--di-text-muted', activeTheme.textMuted);
    root.style.setProperty('--di-glow', activeTheme.glow);

    if (activeTheme.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [activeTheme]);

  useEffect(() => {
    try {
      if ('getBattery' in navigator) {
        (navigator as unknown as { getBattery: () => Promise<{ level: number; charging: boolean }> })
          .getBattery()
          .then((battery) => {
            setDevice((prev) => ({
              ...prev,
              batteryLevel: Math.round(battery.level * 100),
              batteryIsCharging: battery.charging,
            }));
          })
          .catch(() => {});
      }
    } catch {
      // Fallback
    }
  }, []);

  const handleSelectPreset = (key: string) => {
    setActivePresetKey(key);
    if (key === 'live') {
      setDevice(detectLiveDevice());
    } else if (DEVICE_PRESETS[key]) {
      setDevice(DEVICE_PRESETS[key]);
    }
  };

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardView device={device} onNavigate={setCurrentScreen} />;
      case 'hardware':
        return <HardwareView device={device} />;
      case 'battery':
        return <BatteryView device={device} />;
      case 'sensors':
        return <SensorLabView />;
      case 'applications':
        return <AppManagerView />;
      case 'storage':
        return <StorageView device={device} />;
      case 'system':
        return <SystemView device={device} />;
      case 'reports':
        return <ReportView device={device} />;
      case 'about':
        return <AboutView activeTheme={activeTheme} onSelectTheme={setActiveTheme} />;
      default:
        return <DashboardView device={device} onNavigate={setCurrentScreen} />;
    }
  };

  const mobileNavItems: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'hardware', label: 'Hardware', icon: <Cpu className="w-4 h-4" /> },
    { id: 'battery', label: 'Batterie', icon: <BatteryCharging className="w-4 h-4" /> },
    { id: 'sensors', label: 'Capteurs', icon: <Activity className="w-4 h-4" /> },
    { id: 'storage', label: 'Stockage', icon: <HardDrive className="w-4 h-4" /> },
  ];

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-300"
      style={{
        backgroundColor: activeTheme.bg,
        color: activeTheme.text,
      }}
    >
      <TopNav
        currentScreen={currentScreen}
        onSelectScreen={setCurrentScreen}
        onOpenCodeExplorer={() => setIsCodeModalOpen(true)}
        activeTheme={activeTheme}
        onSelectTheme={setActiveTheme}
      />

      {/* Cupertino Sub-Header Toolbar */}
      <div
        className="border-b backdrop-blur-xl px-4 sm:px-6 lg:px-8 py-2.5 transition-colors"
        style={{
          borderColor: 'var(--di-border)',
          backgroundColor: activeTheme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.65)',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-300">
            <span className="font-semibold text-emerald-400">CUPERTINO PRO · 6 THÈMES</span>
            <span aria-hidden="true">·</span>
            <span>Room + Réseau + JSON/PDF</span>
            <span aria-hidden="true">·</span>
            <span>GitHub Actions CI/CD</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-300 font-bold">@Bienvenu</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 justify-between lg:justify-end">
            <a
              href="/DroidInspectorX-Complete.zip"
              download="DroidInspectorX-Complete.zip"
              className="px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: activeTheme.primary,
                color: activeTheme.isDark ? '#000000' : '#FFFFFF',
                boxShadow: `0 4px 14px -4px ${activeTheme.glow}`,
              }}
              title="Télécharger l'archive ZIP complète prête pour Android Studio et GitHub Actions"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger ZIP Complet</span>
            </a>

            {/* Mobile 6-Theme Selector */}
            <div
              className="flex sm:hidden items-center gap-1.5 px-2.5 py-1.5 rounded-full border"
              style={{ borderColor: 'var(--di-border)' }}
            >
              {APP_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setActiveTheme(theme)}
                  aria-label={theme.name}
                  className={`w-3.5 h-3.5 rounded-full ${theme.id === activeTheme.id ? 'scale-125' : 'opacity-65'}`}
                  style={{ backgroundColor: theme.primary }}
                />
              ))}
            </div>

            {/* Device Preset Segmented Switcher */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl border"
              style={{
                backgroundColor: activeTheme.isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.05)',
                borderColor: 'var(--di-border)',
              }}
            >
              {[
                { key: 'pixel', label: 'Pixel 9 Pro' },
                { key: 'samsung', label: 'S24 Ultra' },
                { key: 'nothing', label: 'Nothing (2)' },
                { key: 'live', label: 'Hôte Direct' },
              ].map((preset) => {
                const active = activePresetKey === preset.key;
                return (
                  <button
                    key={preset.key}
                    onClick={() => handleSelectPreset(preset.key)}
                    className={`px-2.5 py-1 rounded-lg text-xs transition-all ${
                      active ? 'font-semibold' : 'text-slate-400 hover:text-white'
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
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* View Mode Toggle: Cockpit vs iPhone-style Frame */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl border"
              style={{
                backgroundColor: activeTheme.isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.05)',
                borderColor: 'var(--di-border)',
              }}
            >
              <button
                onClick={() => setViewMode('cockpit')}
                title="Affichage Studio Plein Écran"
                className="p-1.5 rounded-lg transition-colors"
                style={
                  viewMode === 'cockpit'
                    ? {
                        backgroundColor: activeTheme.primary,
                        color: activeTheme.isDark ? '#000000' : '#FFFFFF',
                      }
                    : undefined
                }
              >
                <Laptop className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('phone')}
                title="Affichage Cadre Mobile Cupertino"
                className="p-1.5 rounded-lg transition-colors"
                style={
                  viewMode === 'phone'
                    ? {
                        backgroundColor: activeTheme.primary,
                        color: activeTheme.isDark ? '#000000' : '#FFFFFF',
                      }
                    : undefined
                }
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'cockpit' ? (
          <div>{renderActiveScreen()}</div>
        ) : (
          <div className="flex flex-col items-center justify-center py-4">
            <div
              className="w-[385px] h-[790px] border-[5px] border-slate-800 rounded-[52px] flex flex-col overflow-hidden relative transition-colors"
              style={{
                backgroundColor: activeTheme.bg,
                boxShadow: `0 0 60px ${activeTheme.glow}`,
              }}
            >
              {/* iOS Dynamic Island */}
              <div className="h-8 w-full flex items-center justify-center relative shrink-0 pt-2 z-30">
                <div className="w-28 h-6 rounded-full bg-black border border-white/10 flex items-center justify-end pr-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700" />
                </div>
              </div>

              {/* Status Bar */}
              <div className="h-5 px-7 flex items-center justify-between text-[11px] font-semibold shrink-0">
                <span>01:08</span>
                <div className="flex items-center gap-2 font-mono">
                  <span>5G</span>
                  <span>{device.batteryLevel}%</span>
                </div>
              </div>

              {/* Scrollable Screen Content */}
              <div className="flex-1 overflow-y-auto px-4 py-3">{renderActiveScreen()}</div>

              {/* iOS Frosted Tab Bar */}
              <div
                className="h-16 border-t backdrop-blur-xl px-3 flex items-center justify-around shrink-0 z-30"
                style={{
                  backgroundColor: activeTheme.isDark ? 'rgba(11, 15, 20, 0.88)' : 'rgba(255, 255, 255, 0.9)',
                  borderColor: 'var(--di-border)',
                }}
              >
                {mobileNavItems.map((item) => {
                  const isSelected = currentScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentScreen(item.id)}
                      className="flex flex-col items-center justify-center gap-1 transition-colors"
                      style={{ color: isSelected ? activeTheme.primary : activeTheme.textMuted }}
                    >
                      {item.icon}
                      <span className={`text-[10px] ${isSelected ? 'font-semibold' : 'font-normal'}`}>
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* iOS Home Indicator */}
              <div
                className="h-4 w-full flex items-center justify-center pb-1"
                style={{ backgroundColor: activeTheme.isDark ? 'rgba(11, 15, 20, 0.88)' : 'rgba(255, 255, 255, 0.9)' }}
              >
                <div
                  className="w-32 h-1 rounded-full"
                  style={{ backgroundColor: activeTheme.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.25)' }}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <CodeExplorerModal isOpen={isCodeModalOpen} onClose={() => setIsCodeModalOpen(false)} />
    </div>
  );
}
