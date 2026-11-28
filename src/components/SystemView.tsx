import React from 'react';
import { DeviceData } from '../types';
import { Smartphone, Shield, Lock, Terminal, Cpu } from 'lucide-react';

interface SystemViewProps {
  device: DeviceData;
}

export const SystemView: React.FC<SystemViewProps> = ({ device }) => {
  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Module 07 · System Information</h2>
            <p className="text-xs text-slate-300">
              Extraction des paramètres du firmware, build Android, noyau Linux et intégrité de l'OS
            </p>
          </div>
        </div>
      </div>

      {/* OS & Firmware Properties */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Version Android & Plateforme</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">Build.VERSION</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Version du Système d'Exploitation</span>
            <span className="font-mono text-white font-medium">{device.androidVersion}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Niveau API SDK</span>
            <span className="font-mono text-emerald-300 font-bold">API {device.apiLevel}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Niveau du Correctif de Sécurité</span>
            <span className="font-mono text-white font-medium">{device.securityPatch}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Numéro de Build ROM</span>
            <span className="font-mono text-white font-medium">{device.buildNumber}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Version du Noyau Linux</span>
            <span className="font-mono text-emerald-400 font-medium truncate max-w-[280px]" title={device.kernelVersion}>
              {device.kernelVersion}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Moteur d'Exécution Java / Kotlin</span>
            <span className="font-mono text-white font-medium">ART 2.1.0 (Ahead-Of-Time + JIT)</span>
          </div>
        </div>
      </div>

      {/* Device Hardware Identifiers */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Identifiants Matériels & ROM</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">android.os.Build</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Constructeur</span>
            <span className="font-mono text-white font-medium">{device.manufacturer}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Modèle Commercial</span>
            <span className="font-mono text-white font-medium">{device.model}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Nom de Carte Mère (Board)</span>
            <span className="font-mono text-white font-medium">tensor-g4 / kalama</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Version Bootloader</span>
            <span className="font-mono text-white font-medium">g4-boot-241101-release</span>
          </div>
        </div>
      </div>

      {/* Security & Integrity Indicators */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Sécurité & Chiffrement</h3>
          </div>
          <span className="text-xs font-mono text-emerald-400">Intégrité Matérielle</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Chiffrement Matériel du Disque</span>
            <span className="font-mono text-emerald-400 font-semibold">Activé (File-Based Encryption)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Statut SELinux</span>
            <span className="font-mono text-emerald-400 font-semibold">Enforcing (Mode Strict)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Détection d'Accès Root</span>
            <span className="font-mono text-white font-medium">Non détecté (Image Originale)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-slate-400">Google Play Protect</span>
            <span className="font-mono text-emerald-400 font-semibold">Appareil Certifié CTS</span>
          </div>
        </div>
      </div>
    </div>
  );
};
