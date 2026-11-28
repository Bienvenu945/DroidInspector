import React, { useState } from 'react';
import { DeviceData } from '../types';
import { FileText, Download, Printer, CheckCircle, Share2, Shield } from 'lucide-react';

interface ReportViewProps {
  device: DeviceData;
}

export const ReportView: React.FC<ReportViewProps> = ({ device }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportedSuccess, setExportedSuccess] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleExportPdf = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportedSuccess(true);
      window.print();
      setTimeout(() => setExportedSuccess(false), 4000);
    }, 600);
  };

  const currentDate = new Date().toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Module 08 · Report Generator</h2>
              <p className="text-xs text-slate-300">
                Génération de rapport de diagnostic officiel au format PDF certifié
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={handleExportPdf}
              disabled={isExporting}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold rounded-lg transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? 'Génération...' : 'Imprimer / Exporter PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      {exportedSuccess && (
        <div className="glass-panel p-4 rounded-xl border-emerald-500/50 flex items-center gap-3 text-xs text-emerald-300">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>Rapport compilé avec succès. Utilisez la boîte de dialogue d'impression pour "Enregistrer au format PDF".</span>
        </div>
      )}

      {/* Printable Certificate Document Preview */}
      <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-6 sm:p-10 text-slate-100 shadow-2xl space-y-8 font-sans print:bg-white print:text-black print:border-none print:shadow-none">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-emerald-500/20 pb-6 print:border-black/20">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-xs bg-emerald-500" />
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white print:text-black">
                DROID INSPECTOR X
              </h1>
            </div>
            <p className="text-xs text-emerald-400 print:text-emerald-700 font-semibold uppercase tracking-wider">
              RAPPORT OFFICIEL D'INSPECTION & DIAGNOSTIC MATÉRIEL
            </p>
            <p className="text-xs text-slate-400 print:text-slate-600">
              Généré le {currentDate} · Session #DX-{Math.floor(100000 + Math.random() * 900000)}
            </p>
          </div>

          <div className="text-right text-xs space-y-1">
            <span className="inline-block px-2.5 py-1 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 print:bg-slate-100 print:text-black font-mono">
              CONFORME PHASE 1
            </span>
            <p className="text-[11px] text-slate-400 print:text-slate-600">
              Auteur : <span className="text-white print:text-black font-semibold">@Bienvenu</span>
            </p>
          </div>
        </div>

        {/* Section 1: Device Identity */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-emerald-700 border-b border-emerald-500/10 pb-1">
            1. Identification du Terminal
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Appareil</span>
              <span className="font-semibold text-white print:text-black">{device.name}</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Modèle</span>
              <span className="font-mono text-white print:text-black">{device.model}</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Constructeur</span>
              <span className="font-semibold text-white print:text-black">{device.manufacturer}</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Version Android</span>
              <span className="font-semibold text-white print:text-black">{device.androidVersion}</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Niveau API SDK</span>
              <span className="font-mono text-white print:text-black">API {device.apiLevel}</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Correctif Sécurité</span>
              <span className="font-mono text-white print:text-black">{device.securityPatch}</span>
            </div>
          </div>
        </div>

        {/* Section 2: Hardware & SoC */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-emerald-700 border-b border-emerald-500/10 pb-1">
            2. Matériel, Cœurs & Mémoire
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Architecture CPU</span>
              <span className="font-mono text-white print:text-black">{device.cpuArchitecture.split(' ')[0]}</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Nombre de Cœurs</span>
              <span className="font-semibold text-white print:text-black">{device.cpuCores} Cœurs</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">RAM Installée</span>
              <span className="font-mono text-white print:text-black">{device.ramTotalGb} Go LPDDR5X</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Stockage Total</span>
              <span className="font-mono text-white print:text-black">{device.storageTotalGb} Go UFS</span>
            </div>
          </div>
        </div>

        {/* Section 3: Battery & Diagnostics */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-emerald-700 border-b border-emerald-500/10 pb-1">
            3. Batterie & Accumulateur
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Niveau de Charge</span>
              <span className="font-mono font-bold text-emerald-400 print:text-emerald-700">{device.batteryLevel}%</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">État de Santé</span>
              <span className="font-medium text-white print:text-black">{device.batteryHealth}</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Température</span>
              <span className="font-mono text-white print:text-black">{device.batteryTempC} °C</span>
            </div>
            <div className="bg-black/30 print:bg-slate-50 p-2.5 rounded">
              <span className="text-slate-400 print:text-slate-500 block text-[10px]">Tension</span>
              <span className="font-mono text-white print:text-black">{device.batteryVoltageMv} mV</span>
            </div>
          </div>
        </div>

        {/* Mandatory Footer with Signature */}
        <div className="border-t border-emerald-500/30 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 print:text-slate-600 print:border-black/20 gap-2">
          <div className="font-bold text-emerald-400 print:text-emerald-700 text-sm tracking-wide">
            DROID INSPECTOR X — @Bienvenu
          </div>
          <div className="text-[11px] font-mono">
            Document généré localement sans transmission de données privées
          </div>
        </div>
      </div>
    </div>
  );
};
