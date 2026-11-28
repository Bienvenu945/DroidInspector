import React from 'react';
import { DeviceData, ScreenId } from '../types';
import { MetricCircularGauge } from './MetricCircularGauge';
import {
  Smartphone,
  Cpu,
  BatteryCharging,
  HardDrive,
  Activity,
  Layers,
  FileText,
  ChevronRight,
  Wifi,
} from 'lucide-react';

interface DashboardViewProps {
  device: DeviceData;
  onNavigate: (screen: ScreenId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ device, onNavigate }) => {
  const ramPercent = (device.ramUsedGb / device.ramTotalGb) * 100;
  const storagePercent = (device.storageUsedGb / device.storageTotalGb) * 100;

  const quickModules: {
    id: ScreenId;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'hardware',
      title: 'Hardware Explorer',
      description: `${device.cpuCores} cœurs · ${device.cpuArchitecture.split(' ')[0]}`,
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
    },
    {
      id: 'battery',
      title: 'Battery Monitor',
      description: `${device.batteryLevel}% · ${device.batteryTempC}°C · Courbe Room`,
      icon: <BatteryCharging className="w-5 h-5 text-emerald-400" />,
    },
    {
      id: 'sensors',
      title: 'Sensor Lab',
      description: '6 capteurs matériels actifs en temps réel',
      icon: <Activity className="w-5 h-5 text-emerald-400" />,
    },
    {
      id: 'storage',
      title: 'Storage Analyzer',
      description: `${device.storageTotalGb - device.storageUsedGb} Go libres sur ${device.storageTotalGb} Go`,
      icon: <HardDrive className="w-5 h-5 text-emerald-400" />,
    },
    {
      id: 'applications',
      title: 'App Manager',
      description: 'Analyse des packages et permissions',
      icon: <Layers className="w-5 h-5 text-emerald-400" />,
    },
    {
      id: 'reports',
      title: 'PDF & JSON Export',
      description: 'Génération certifiée avec @Bienvenu',
      icon: <FileText className="w-5 h-5 text-emerald-400" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* iOS Large Header Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-7 relative overflow-hidden emerald-glow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono tracking-wider">
              <span>{device.manufacturer.toUpperCase()}</span>
              <span>·</span>
              <span>ANDROID {device.apiLevel}</span>
              <span>·</span>
              <span className="text-slate-400">CUPERTINO PRO</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {device.name}
            </h2>
            <p className="text-sm text-slate-300">
              Modèle : <span className="font-mono text-emerald-300">{device.model}</span> · Build :{' '}
              <span className="font-mono text-slate-400">{device.buildNumber}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-400 border"
              style={{ borderColor: 'var(--di-border)', backgroundColor: 'rgba(255,255,255,0.04)' }}
            >
              <Smartphone className="w-6 h-6" />
            </div>
            <button
              onClick={() => onNavigate('system')}
              className="text-xs font-semibold px-3.5 py-2.5 rounded-2xl border transition-colors flex items-center gap-1.5 text-emerald-400"
              style={{ borderColor: 'var(--di-border)', backgroundColor: 'rgba(255,255,255,0.04)' }}
            >
              <Wifi className="w-3.5 h-3.5" />
              <span>Système & Réseau</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Activity Rings */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Anneaux Système en Direct
          </h3>
          <span className="text-xs text-emerald-400 font-mono">
            Room · BatteryManager · StatFs
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            onClick={() => onNavigate('battery')}
            className="glass-panel-subtle glass-card-hover rounded-3xl p-5 cursor-pointer flex flex-col items-center justify-between"
          >
            <MetricCircularGauge
              value={device.batteryLevel}
              label="Batterie"
              size={110}
              strokeWidth={9}
            />
            <div className="mt-3 text-center">
              <p className="text-xs font-semibold text-emerald-400">
                {device.batteryIsCharging ? 'En recharge active' : 'Sur accumulateur'}
              </p>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                {device.batteryVoltageMv} mV · {device.batteryTempC}°C
              </p>
            </div>
          </div>

          <div
            onClick={() => onNavigate('hardware')}
            className="glass-panel-subtle glass-card-hover rounded-3xl p-5 cursor-pointer flex flex-col items-center justify-between"
          >
            <MetricCircularGauge
              value={ramPercent}
              label="RAM"
              size={110}
              strokeWidth={9}
            />
            <div className="mt-3 text-center">
              <p className="text-xs font-semibold text-white">
                {device.ramUsedGb} Go / {device.ramTotalGb} Go
              </p>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                Libre : {(device.ramTotalGb - device.ramUsedGb).toFixed(1)} Go
              </p>
            </div>
          </div>

          <div
            onClick={() => onNavigate('storage')}
            className="glass-panel-subtle glass-card-hover rounded-3xl p-5 cursor-pointer flex flex-col items-center justify-between"
          >
            <MetricCircularGauge
              value={storagePercent}
              label="Stockage"
              size={110}
              strokeWidth={9}
            />
            <div className="mt-3 text-center">
              <p className="text-xs font-semibold text-white">
                {device.storageUsedGb} Go / {device.storageTotalGb} Go
              </p>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                Disponible : {(device.storageTotalGb - device.storageUsedGb).toFixed(1)} Go
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SoC & Core Status */}
      <div className="glass-panel-subtle rounded-3xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <h4 className="text-sm font-semibold text-white">Processeur & Affichage</h4>
          </div>
          <span className="text-xs font-mono text-emerald-400">
            {device.cpuCores} Cœurs actifs
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="bg-black/40 border border-white/5 rounded-2xl p-3">
            <span className="text-[10px] text-slate-400 block">Architecture</span>
            <span className="text-xs font-semibold text-white font-mono">{device.cpuArchitecture.split(' ')[0]}</span>
          </div>
          <div className="bg-black/40 border border-white/5 rounded-2xl p-3">
            <span className="text-[10px] text-slate-400 block">Horloge</span>
            <span className="text-xs font-semibold text-white font-mono">{device.cpuClockSpeed.split(' ')[0]} GHz</span>
          </div>
          <div className="bg-black/40 border border-white/5 rounded-2xl p-3">
            <span className="text-[10px] text-slate-400 block">GPU</span>
            <span className="text-xs font-semibold text-white font-mono truncate block" title={device.gpuRenderer}>
              {device.gpuRenderer.split(' ')[0]}
            </span>
          </div>
          <div className="bg-black/40 border border-white/5 rounded-2xl p-3">
            <span className="text-[10px] text-slate-400 block">Écran</span>
            <span className="text-xs font-semibold text-white font-mono">{device.screenRefreshRateHz} Hz LTPO</span>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Modules de Diagnostic
          </h3>
          <span className="text-xs text-slate-400">Architecture Cupertino</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {quickModules.map((mod) => (
            <div
              key={mod.id}
              onClick={() => onNavigate(mod.id)}
              className="glass-panel-subtle glass-card-hover rounded-3xl p-4 cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                  style={{ borderColor: 'var(--di-border)', backgroundColor: 'rgba(255,255,255,0.04)' }}
                >
                  {mod.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                    {mod.title}
                  </h4>
                  <p className="text-xs text-slate-400 truncate max-w-[200px]">
                    {mod.description}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
        <span>DROID INSPECTOR X</span>
        <span>·</span>
        <span className="text-emerald-400 font-medium">Développé par @Bienvenu</span>
      </div>
    </div>
  );
};
