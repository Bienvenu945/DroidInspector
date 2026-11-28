import React from 'react';
import { DeviceData } from '../types';
import { Cpu, Monitor, Zap, Layers, Server } from 'lucide-react';

interface HardwareViewProps {
  device: DeviceData;
}

export const HardwareView: React.FC<HardwareViewProps> = ({ device }) => {
  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Module 02 · Hardware Explorer</h2>
            <p className="text-xs text-slate-300">
              Extraction bas niveau de l'architecture processeur, mémoire, GPU et affichage
            </p>
          </div>
        </div>
      </div>

      {/* CPU Section */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Processeur (CPU / SoC)</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">Runtime.getRuntime()</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Architecture</span>
            <span className="font-mono text-white font-medium">{device.cpuArchitecture}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Nombre de Cœurs Actifs</span>
            <span className="font-mono text-emerald-300 font-medium">{device.cpuCores} Cœurs</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Fréquence Max</span>
            <span className="font-mono text-white font-medium">{device.cpuClockSpeed}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Jeu d'Instructions ABIs</span>
            <span className="font-mono text-white font-medium">arm64-v8a, armeabi-v7a, armeabi</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Gouverneur CPU</span>
            <span className="font-mono text-white font-medium">schedutil (Dynamique)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Type de Micro-Architecture</span>
            <span className="font-mono text-white font-medium">ARM DynamIQ Tri-Cluster</span>
          </div>
        </div>
      </div>

      {/* GPU Section */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Graphismes & Rendu GPU</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">WebGL & OpenGL ES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Vendeur GPU</span>
            <span className="font-mono text-white font-medium">{device.gpuVendor}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Rendu Graphique Actif</span>
            <span className="font-mono text-emerald-300 font-medium">{device.gpuRenderer}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Version Vulkan Supportée</span>
            <span className="font-mono text-white font-medium">Vulkan 1.3.268 (Shader Float16)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Version OpenGL ES</span>
            <span className="font-mono text-white font-medium">OpenGL ES 3.2 v1.r38p0</span>
          </div>
        </div>
      </div>

      {/* Display & Screen Section */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Monitor className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Écran & Métriques D'Affichage</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">DisplayMetrics</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Résolution Physique</span>
            <span className="font-mono text-white font-medium">
              {device.screenWidth} x {device.screenHeight} px
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Densité de Pixels (DPI)</span>
            <span className="font-mono text-emerald-300 font-medium">
              {device.screenDensityDpi} dpi (xxxhdpi)
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Taux de Rafraîchissement</span>
            <span className="font-mono text-white font-medium">
              {device.screenRefreshRateHz} Hz (LTPO Adaptatif)
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Prise en charge HDR</span>
            <span className="font-mono text-white font-medium">HDR10+, HLG, Dolby Vision</span>
          </div>
        </div>
      </div>
    </div>
  );
};
